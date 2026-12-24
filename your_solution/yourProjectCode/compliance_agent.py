
from calendar import monthrange
from collections import Counter, defaultdict
from datetime import date, timedelta

DAYS = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")

COMPLIANCE_PROMPT = """
You are the Compliance Agent.
Explain the reported violations and suggest a repair in Hebrew.
Use only the supplied findings.
Do not change the verdict or relax constraints.
Return a JSON object with a recommendation string.
"""


def add_months(day, months):
    year, month = divmod(day.year * 12 + day.month - 1 + months, 12)
    month += 1
    return date(year, month, min(day.day, monthrange(year, month)[1]))


def minutes(value):
    hour, minute = map(int, value.split(":"))

    if not (0 <= hour <= 23 and 0 <= minute <= 59):
        raise ValueError("Invalid time")

    return hour * 60 + minute


class ComplianceAgent:
    def __init__(self, store, llm=None):
        self.store = store
        self.llm = llm

    def preflight(self, scenario, traveler_ids=None, relaxes=()):
        travelers = {t["id"]: t for t in scenario["travelers"]}
        ids = list(travelers) if traveler_ids is None else traveler_ids
        end = date.fromisoformat(scenario["trip"]["end_date"])

        eligible, rejected = [], {}

        for city in scenario["destinations_allowed"]:
            info = self.store.rules["destinations"][city]
            reasons = []

            if scenario["abroad_only"] and not info["abroad"] and "abroad_only" not in relaxes:
                reasons.append({
                    "code": "abroad_only",
                    "message": "Domestic destination is not allowed"
                })

            passport = info["passport"]

            if passport and "passport" not in relaxes:
                required = end

                if passport["type"] == "schengen":
                    required = add_months(
                        end,
                        passport["min_validity_months_after_departure"]
                    )

                for person in ids:
                    expiry = date.fromisoformat(
                        travelers[person]["passport_expires"]
                    )

                    if expiry < required:
                        reasons.append({
                            "code": "passport",
                            "traveler_id": person,
                            "message": f"{city}: passport valid until {expiry}; required {required}"
                        })

            if reasons:
                rejected[city] = reasons
            else:
                eligible.append(city)

        return {
            "eligible_destinations": eligible,
            "rejected_destinations": rejected
        }

    def review(self, scenario, plan, relaxes=()):
        violations = []

        def fail(code, message):
            violations.append({
                "code": code,
                "message": message
            })

        try:
            self._check(scenario, plan, relaxes, fail)

        except (KeyError, TypeError, ValueError, AttributeError, ArithmeticError) as error:
            fail("invalid_plan", str(error))

        report = {
            "agent": "compliance",
            "status": "veto" if violations else "approve",
            "violations": violations
        }

        if self.llm is not None and violations:
            try:
                advice = self.llm.generate_json(
                    COMPLIANCE_PROMPT,
                    report,
                    model=self.llm.review_model
                )

                report["recommendation"] = str(
                    advice.get("recommendation", "")
                )
                report["recommendation_source"] = "llm"

            except Exception as error:
                report["recommendation"] = "Correct the reported constraint violations."
                report["recommendation_source"] = "fallback"
                report["llm_error_type"] = type(error).__name__

        return report

    def _check(self, scenario, plan, relaxes, fail):
        travelers = {t["id"]: t for t in scenario["travelers"]}
        ids = plan.get("traveler_ids", list(travelers))

        if not ids or len(ids) != len(set(ids)) or not set(ids) <= set(travelers):
            raise ValueError("Invalid traveler list")

        if set(ids) != set(travelers) and "everyone_travels" not in relaxes:
            fail("everyone_travels", "Some travelers are missing")

        if plan["scenario_id"] != scenario["scenario_id"] or plan["status"] != "feasible":
            fail("schema", "Invalid scenario ID or plan status")

        city = plan["destination"]

        if city not in scenario["destinations_allowed"]:
            fail("destination", f"Destination {city} is not allowed")
            return

        preflight = self.preflight(scenario, ids, relaxes)

        for violation in preflight["rejected_destinations"].get(city, []):
            fail(violation["code"], violation["message"])

        rules = self.store.rules
        info = rules["destinations"][city]
        start = date.fromisoformat(scenario["trip"]["start_date"])
        end = date.fromisoformat(scenario["trip"]["end_date"])

        dates = [
            start + timedelta(days=i)
            for i in range((end - start).days + 1)
        ]

        def participants(item):
            who = item["traveler_ids"]

            if not who or len(who) != len(set(who)) or not set(who) <= set(ids):
                raise ValueError("Invalid participant list")

            return who

        def check_steps(item, who):
            for person in who:
                cap = travelers[person]["max_steps"]

                if cap is not None and item["steps"] > cap:
                    fail(
                        "accessibility",
                        f"{person}: {item['id']} has {item['steps']} steps; limit {cap}"
                    )

        documents = defaultdict(set)

        for item in plan["documents"]:
            doc = item["doc_id"]

            if doc not in info["documents"]:
                fail("documents", f"Unexpected document: {doc}")

            documents[doc].update(participants(item))

        for doc in info["documents"]:
            if documents[doc] != set(ids):
                fail("documents", f"Missing {doc} for some travelers")

        tickets = Counter()
        arrival, departure = {}, {}

        for item in plan["transport"]:
            t = self.store.transport[item["transport_id"]]
            day = date.fromisoformat(item["date"])
            direction = t["direction"]

            if t["city"] != city:
                fail("transport", f"{t['id']} belongs to a different destination")

            if DAYS[day.weekday()] not in t["days"] or day != (start if direction == "outbound" else end):
                fail("transport", f"{t['id']} is unavailable on {day}")

            for person in participants(item):
                tickets[person, direction] += 1

                if direction == "outbound":
                    arrival[person] = minutes(t["arrive"]) + info["transfer_min"]

                else:
                    buffer = (
                        rules["timing"]["flight_checkin_buffer_min"]
                        if t["mode"] == "flight"
                        else rules["timing"]["bus_buffer_min"]
                    )

                    departure[person] = (
                        minutes(t["depart"]) - buffer - info["transfer_min"]
                    )

        for person in ids:
            for direction in ("outbound", "return"):
                if tickets[person, direction] != 1:
                    fail(
                        "transport",
                        f"{person}: expected exactly one {direction} ticket"
                    )

        beds = Counter()

        for item in plan["lodging"]:
            hotel = self.store.hotels[item["hotel_id"]]
            ci = date.fromisoformat(item["check_in"])
            co = date.fromisoformat(item["check_out"])

            if hotel["city"] != city:
                fail("lodging", f"{hotel['id']} belongs to a different destination")

            if not start <= ci < co <= end:
                fail("lodging", f"Invalid dates for {hotel['id']}")
                continue

            for room in item["rooms"]:
                who = participants(room)
                room_type = room["room_type"]

                if room_type not in hotel["room_price_per_night"] or len(who) > rules["room_types"][room_type]:
                    fail("lodging", f"Invalid room in {hotel['id']}")

                check_steps(hotel, who)

                for person in who:
                    for offset in range((co - ci).days):
                        beds[person, ci + timedelta(days=offset)] += 1

        for person in ids:
            for day in dates[:-1]:
                if beds[person, day] != 1:
                    fail("lodging", f"{person}: expected one bed on {day}")

        seen = Counter()
        busy = defaultdict(list)

        for day_plan in plan["days"]:
            day = date.fromisoformat(day_plan["date"])
            seen[day] += 1
            weekday = DAYS[day.weekday()]

            for item in day_plan["items"]:
                activity = self.store.activities[item["activity_id"]]
                who = participants(item)

                begin = minutes(item["start"])
                finish = minutes(item["end"])

                opening, closing = activity.get(
                    "hours_override", {}
                ).get(
                    weekday,
                    [activity["open"], activity["close"]]
                )

                if activity["city"] != city:
                    fail("activity", f"{activity['id']} belongs to another destination")

                if (
                    weekday not in activity["days"]
                    or begin < minutes(opening)
                    or finish > minutes(closing)
                    or finish - begin < activity["duration_min"]
                ):
                    fail(
                        "opening_hours",
                        f"{activity['id']} is unavailable at the planned time"
                    )

                check_steps(activity, who)

                for person in who:
                    if (
                        travelers[person]["dietary"] == "vegetarian"
                        and activity["category"] == "food"
                        and not activity["vegetarian_ok"]
                    ):
                        fail("dietary", f"{person}: unsuitable meal at {activity['id']}")

                    if day == start and person in arrival and begin < arrival[person]:
                        fail("timing", f"{person}: activity starts before arrival")

                    if day == end and person in departure and finish > departure[person]:
                        fail("timing", f"{person}: activity ends too late")

                    if any(
                        begin < stop and previous < finish
                        for previous, stop in busy[person, day]
                    ):
                        fail("overlap", f"{person}: overlapping activities on {day}")

                    busy[person, day].append((begin, finish))

        if seen != Counter(dates):
            fail("days", "Each trip date must appear exactly once")
