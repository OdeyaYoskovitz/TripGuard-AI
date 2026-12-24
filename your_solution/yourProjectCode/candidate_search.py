from collections import Counter
from datetime import date, timedelta
from itertools import product

WEEKDAYS = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")
PROFILES = ("economy", "balanced", "comfort")


def minutes(value):
    hour, minute = map(int, value.split(":"))
    return hour * 60 + minute


def clock(value):
    return f"{value // 60:02d}:{value % 60:02d}"


class CandidateSearch:
    def __init__(self, store):
        self.store = store

    def _dates(self, scenario):
        start = date.fromisoformat(scenario["trip"]["start_date"])
        end = date.fromisoformat(scenario["trip"]["end_date"])

        return [
            start + timedelta(days=i)
            for i in range((end - start).days + 1)
        ]

    def _tickets(self, city, direction, day):
        return [
            t for t in self.store.transport.values()
            if t["city"] == city
            and t["direction"] == direction
            and WEEKDAYS[day.weekday()] in t["days"]
        ]

    def lower_bounds(self, scenario, destinations, traveler_ids=None):
        dates = self._dates(scenario)

        n = (
            len(scenario["travelers"])
            if traveler_ids is None
            else len(traveler_ids)
        )

        result = {}

        for city in destinations:
            outbound = self._tickets(city, "outbound", dates[0])
            inbound = self._tickets(city, "return", dates[-1])

            hotels = [
                h for h in self.store.hotels.values()
                if h["city"] == city
            ]

            if not outbound or not inbound or not hotels:
                result[city] = None
                continue

            rule = self.store.rules["destinations"][city]

            transport = (
                min(t["price_pp"] for t in outbound)
                + min(t["price_pp"] for t in inbound)
            )

            # Optimistic lower bound, ignoring accessibility
            # and unused room capacity.
            bed = min(
                min(
                    h["room_price_per_night"]["single"],
                    h["room_price_per_night"]["double"] / 2
                )
                for h in hotels
            )

            documents = sum(
                self.store.rules["documents"][d]["fee_pp_ils"]
                for d in rule["documents"]
            )

            result[city] = n * (
                transport
                + bed * (len(dates) - 1)
                + documents
                + rule["local_transport_pp_per_day"] * len(dates)
            )

        return result

    def build(
        self,
        scenario,
        destinations,
        relaxes=(),
        traveler_ids=None,
        excluded=()
    ):
        dates = self._dates(scenario)

        travelers = [
            t for t in scenario["travelers"]
            if traveler_ids is None or t["id"] in traveler_ids
        ]

        candidates = []

        for city in destinations:
            outbound = self._tickets(city, "outbound", dates[0])
            inbound = self._tickets(city, "return", dates[-1])

            hotels = [
                h for h in self.store.hotels.values()
                if h["city"] == city
                and all(
                    t["max_steps"] is None
                    or h["steps"] <= t["max_steps"]
                    for t in travelers
                )
            ]

            combinations = product(
                outbound, inbound, hotels, PROFILES
            )

            for out, ret, hotel, profile in combinations:
                candidate = self._candidate(
                    scenario, dates, travelers, city,
                    out, ret, hotel, profile, relaxes
                )

                if candidate and candidate["id"] not in excluded:
                    candidates.append(candidate)

        shortlist = []

        for city, profile in product(destinations, PROFILES):
            options = [
                c for c in candidates
                if c["plan"]["destination"] == city
                and c["profile"] == profile
            ]

            def rank(candidate):
                m = candidate["metrics"]

                quality = (
                    m["active_days"],
                    m["meal_days"],
                    m["preferences_met"],
                    m["unique_activities"]
                )

                if profile == "economy":
                    return (
                        *quality[:2],
                        -m["total"],
                        *quality[2:]
                    )

                if profile == "comfort":
                    return (
                        *quality[:2],
                        m["hotel_stars"],
                        *quality[2:],
                        -m["total"]
                    )

                return (*quality, -m["total"])

            if options:
                best = max(options, key=rank)

                if not any(
                    c["plan"] == best["plan"]
                    for c in shortlist
                ):
                    shortlist.append(best)

        return shortlist

    def _candidate(
        self, scenario, dates, travelers, city,
        out, ret, hotel, profile, relaxes
    ):
        ids = [t["id"] for t in travelers]
        rule = self.store.rules["destinations"][city]
        nights = len(dates) - 1

        categories = dict.fromkeys(
            (
                "transport", "lodging", "activities",
                "documents", "local_transport"
            ),
            0
        )

        costs = dict.fromkeys(ids, 0.0)

        caps = {
            t["id"]: t["personal_budget_ils"]
            for t in travelers
        }

        def add(category, amount, who):
            categories[category] += amount * len(who)

            for person in who:
                costs[person] += amount

        def affordable(amount=0, who=()):
            if "budget" in relaxes:
                return True

            return (
                sum(categories.values()) + amount * len(who)
                <= scenario["group_budget_ils"]
                and all(
                    caps[p] is None
                    or costs[p] + (amount if p in who else 0)
                    <= caps[p]
                    for p in ids
                )
            )

        add(
            "transport",
            out["price_pp"] + ret["price_pp"],
            ids
        )

        add(
            "local_transport",
            rule["local_transport_pp_per_day"] * len(dates),
            ids
        )

        documents = []

        for doc in rule["documents"]:
            documents.append({
                "doc_id": doc,
                "traveler_ids": ids
            })

            add(
                "documents",
                self.store.rules["documents"][doc]["fee_pp_ils"],
                ids
            )

        ordered = sorted(
            ids,
            key=lambda p: (
                caps[p] if caps[p] is not None else float("inf")
            )
        )

        rooms = []

        for i in range(0, len(ordered), 2):
            who = ordered[i:i + 2]
            kind = "double" if len(who) == 2 else "single"

            rooms.append({
                "room_type": kind,
                "traveler_ids": who
            })

            add(
                "lodging",
                hotel["room_price_per_night"][kind]
                * nights / len(who),
                who
            )

        if not affordable():
            return None

        days = [
            {"date": d.isoformat(), "items": []}
            for d in dates
        ]

        buffer = self.store.rules["timing"][
            "flight_checkin_buffer_min"
            if ret["mode"] == "flight"
            else "bus_buffer_min"
        ]

        windows = [
            (8 * 60, 23 * 60 + 30)
            for _ in dates
        ]

        windows[0] = (
            max(
                windows[0][0],
                minutes(out["arrive"]) + rule["transfer_min"]
            ),
            windows[0][1]
        )

        windows[-1] = (
            windows[-1][0],
            min(
                windows[-1][1],
                minutes(ret["depart"])
                - buffer
                - rule["transfer_min"]
            )
        )

        activities = [
            a for a in self.store.activities.values()
            if a["city"] == city
        ]

        people = {t["id"]: t for t in travelers}
        used = Counter()

        def slot(index, activity, who):
            weekday = WEEKDAYS[dates[index].weekday()]

            if weekday not in activity["days"]:
                return None

            if any(
                people[p]["max_steps"] is not None
                and activity["steps"] > people[p]["max_steps"]
                for p in who
            ):
                return None

            if (
                activity["category"] == "food"
                and not activity["vegetarian_ok"]
                and any(
                    people[p]["dietary"] == "vegetarian"
                    for p in who
                )
            ):
                return None

            opening, closing = activity["hours_override"].get(
                weekday,
                [activity["open"], activity["close"]]
            )

            earliest = max(
                windows[index][0], minutes(opening)
            )

            latest = (
                min(windows[index][1], minutes(closing))
                - activity["duration_min"]
            )

            fixed = "יציאה אחת ביום" in activity.get("notes", "")

            starts = (
                [minutes(opening)]
                if fixed
                else range(
                    (earliest + 14) // 15 * 15,
                    latest + 1,
                    15
                )
            )

            for begin in starts:
                finish = begin + activity["duration_min"]

                if not earliest <= begin <= latest:
                    continue

                if all(
                    not set(who).intersection(item["traveler_ids"])
                    or finish + 15 <= minutes(item["start"])
                    or begin >= minutes(item["end"]) + 15
                    for item in days[index]["items"]
                ):
                    return begin, finish

            return None

        def place(index, choices, who):
            for activity in choices:
                if any(
                    item["activity_id"] == activity["id"]
                    and set(who).intersection(item["traveler_ids"])
                    for item in days[index]["items"]
                ):
                    continue

                timing = slot(index, activity, who)

                if timing is None:
                    continue

                if not affordable(activity["price_pp"], who):
                    continue

                begin, finish = timing

                days[index]["items"].append({
                    "activity_id": activity["id"],
                    "start": clock(begin),
                    "end": clock(finish),
                    "traveler_ids": list(who)
                })

                add("activities", activity["price_pp"], who)
                used[activity["id"]] += 1

                return True

            return False

        meals = [
            a for a in activities
            if a["category"] == "food"
        ]

        for i in range(len(dates)):
            place(
                i,
                sorted(
                    meals,
                    key=lambda a: (
                        a["price_pp"], used[a["id"]]
                    )
                ),
                ids
            )

        shared = [
            a for a in activities
            if a["category"] not in ("food", "nightlife")
        ]

        def activity_rank(a):
            if profile == "economy":
                return (
                    used[a["id"]],
                    a["price_pp"],
                    not a["quiet"]
                )

            if profile == "comfort":
                return (
                    not a["quiet"],
                    used[a["id"]],
                    a["price_pp"]
                )

            return (
                used[a["id"]],
                a["category"] != "nature",
                not a["quiet"],
                a["price_pp"]
            )

        for i in range(len(dates)):
            place(
                i,
                sorted(shared, key=activity_rank),
                ids
            )

        wish_categories = {
            "טבע": "nature",
            "חיי לילה": "nightlife"
        }

        for t in travelers:
            for wish in t["wishes"]:
                category = wish_categories.get(wish)

                if category is None:
                    continue

                if any(
                    self.store.activities[item["activity_id"]]
                    ["category"] == category
                    and t["id"] in item["traveler_ids"]
                    for day in days
                    for item in day["items"]
                ):
                    continue

                choices = sorted(
                    [
                        a for a in activities
                        if a["category"] == category
                    ],
                    key=lambda a: a["price_pp"]
                )

                for i in range(len(dates)):
                    if place(i, choices, [t["id"]]):
                        break

        if profile != "economy":
            for i in range(len(dates)):
                place(
                    i,
                    sorted(shared, key=activity_rank),
                    ids
                )

        for d in days:
            d["items"].sort(key=lambda a: a["start"])

        tradeoffs = [{
            "issue": "הקצאת חדרים",
            "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
            "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
        }]

        preferences_met = 0

        for t in travelers:
            visited = [
                self.store.activities[item["activity_id"]]
                for d in days
                for item in d["items"]
                if t["id"] in item["traveler_ids"]
            ]

            for wish in t["wishes"]:
                met = (
                    hotel["quiet"]
                    if wish == "שקט"
                    else any(
                        a["category"] == wish_categories.get(wish)
                        for a in visited
                    )
                )

                preferences_met += int(met)

                tradeoffs.append({
                    "traveler_id": t["id"],
                    "issue": wish,
                    "decision": (
                        "שולב בתוכנית"
                        if met
                        else "לא שולב בתוכנית"
                    ),
                    "reason": (
                        "המלון שנבחר אינו מוגדר שקט במאגר."
                        if wish == "שקט" and not hotel["quiet"]
                        else "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                    )
                })

        meal_days = sum(
            any(
                self.store.activities[item["activity_id"]]
                ["category"] == "food"
                for item in d["items"]
            )
            for d in days
        )

        if meal_days < len(days):
            tradeoffs.append({
                "issue": "ימים ללא פעילות ארוחה",
                "decision": (
                    f"ארוחות מתועדות ב-{meal_days} "
                    f"ימים מתוך {len(days)}"
                ),
                "reason": "יתר הארוחות לא שוריינו ולא הומצאו עבורן פריטים או מחירים."
            })

        plan = {
            "scenario_id": scenario["scenario_id"],
            "status": "feasible",
            "destination": city,
            "traveler_ids": ids,

            "transport": [
                {
                    "transport_id": t["id"],
                    "date": d.isoformat(),
                    "traveler_ids": ids
                }
                for t, d in [
                    (out, dates[0]),
                    (ret, dates[-1])
                ]
            ],

            "lodging": [{
                "hotel_id": hotel["id"],
                "check_in": dates[0].isoformat(),
                "check_out": dates[-1].isoformat(),
                "rooms": rooms
            }],

            "days": days,
            "documents": documents,

            "budget": {
                "total": sum(categories.values()),
                "by_category": categories
            },

            "tradeoffs": tradeoffs
        }

        return {
            "id": (
                f"{out['id']}/{ret['id']}/"
                f"{hotel['id']}/{profile}"
            ),
            "profile": profile,
            "plan": plan,
            "metrics": {
                "total": plan["budget"]["total"],
                "per_traveler": costs,
                "active_days": sum(
                    bool(d["items"]) for d in days
                ),
                "meal_days": meal_days,
                "preferences_met": preferences_met,
                "unique_activities": len(used),
                "hotel_stars": hotel["stars"]
            }
        }