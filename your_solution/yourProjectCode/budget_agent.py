from datetime import date
from decimal import Decimal

CATEGORIES = (
    "transport", "lodging", "activities",
    "documents", "local_transport"
)

BUDGET_PROMPT = """
You are the Budget Agent.
Use the deterministic budget report.
Suggest a short repair based on the violations.
Do not change the reported costs, status, or budget limits.
Return a JSON object with a recommendation string in Hebrew.
"""


class BudgetAgent:
    def __init__(self, store, llm=None):
        self.store = store
        self.llm = llm

    def limits(self, scenario):
        return {
            "group_budget_ils": scenario["group_budget_ils"],
            "personal_budgets": {
                t["id"]: t["personal_budget_ils"]
                for t in scenario["travelers"]
                if t["personal_budget_ils"] is not None
            }
        }

    def calculate(self, scenario, plan):
        travelers = {t["id"] for t in scenario["travelers"]}
        ids = plan.get("traveler_ids", sorted(travelers))

        if not ids or len(ids) != len(set(ids)) or not set(ids) <= travelers:
            raise ValueError("Invalid traveler list")

        costs = {i: Decimal(0) for i in ids}
        categories = {c: Decimal(0) for c in CATEGORIES}

        def charge(category, amount, participants, shared=False):
            if not participants or len(participants) != len(set(participants)):
                raise ValueError("Invalid participant list")

            if not set(participants) <= set(costs):
                raise ValueError("Unknown participant")

            amount = Decimal(str(amount))
            per_person = amount / len(participants) if shared else amount

            for person in participants:
                costs[person] += per_person
                categories[category] += per_person

        for item in plan["transport"]:
            price = self.store.transport[item["transport_id"]]["price_pp"]
            charge("transport", price, item["traveler_ids"])

        for item in plan["lodging"]:
            hotel = self.store.hotels[item["hotel_id"]]

            nights = (
                date.fromisoformat(item["check_out"]) -
                date.fromisoformat(item["check_in"])
            ).days

            if nights <= 0:
                raise ValueError("Invalid hotel dates")

            for room in item["rooms"]:
                price = hotel["room_price_per_night"][room["room_type"]]

                charge(
                    "lodging",
                    price * nights,
                    room["traveler_ids"],
                    shared=True
                )

        for day in plan["days"]:
            for item in day["items"]:
                price = self.store.activities[item["activity_id"]]["price_pp"]
                charge("activities", price, item["traveler_ids"])

        docs = {}

        for item in plan["documents"]:
            docs.setdefault(
                item["doc_id"], set()
            ).update(item["traveler_ids"])

        for doc_id, participants in docs.items():
            fee = self.store.rules["documents"][doc_id]["fee_pp_ils"]
            charge("documents", fee, sorted(participants))

        trip = scenario["trip"]

        duration = (
            date.fromisoformat(trip["end_date"]) -
            date.fromisoformat(trip["start_date"])
        ).days + 1

        daily = self.store.rules["destinations"][plan["destination"]][
            "local_transport_pp_per_day"
        ]

        charge("local_transport", daily * duration, ids)

        return sum(categories.values()), categories, costs

    def review(self, scenario, plan, relaxes=()):
        violations = []
        limits = self.limits(scenario)

        try:
            total, categories, costs = self.calculate(scenario, plan)
            claimed = Decimal(str(plan["budget"]["total"]))

            if not claimed.is_finite() or claimed != total:
                violations.append({
                    "code": "budget_total_mismatch",
                    "claimed": float(claimed) if claimed.is_finite() else None,
                    "actual": float(total)
                })

            for key, value in plan["budget"].get("by_category", {}).items():
                if key in categories and Decimal(str(value)) != categories[key]:
                    violations.append({
                        "code": "category_cost_mismatch",
                        "category": key,
                        "actual": float(categories[key])
                    })

            if "budget" not in relaxes:
                if total > limits["group_budget_ils"]:
                    violations.append({
                        "code": "group_budget_exceeded",
                        "actual": float(total),
                        "limit": limits["group_budget_ils"]
                    })

                for person, cap in limits["personal_budgets"].items():
                    if person in costs and costs[person] > cap:
                        violations.append({
                            "code": "personal_budget_exceeded",
                            "traveler_id": person,
                            "actual": float(costs[person]),
                            "limit": cap
                        })

            report = {
                "agent": "budget",
                "status": "veto" if violations else "approve",
                "total": float(total),
                "by_category": {
                    k: float(v) for k, v in categories.items()
                },
                "per_traveler": {
                    k: float(v) for k, v in costs.items()
                },
                "limits": limits,
                "violations": violations
            }

        except (KeyError, TypeError, ValueError, ArithmeticError) as error:
            report = {
                "agent": "budget",
                "status": "veto",
                "violations": [{
                    "code": "invalid_cost_input",
                    "message": str(error)
                }]
            }

        if self.llm is not None and report["status"] == "veto":
            try:
                advice = self.llm.generate_json(
                    BUDGET_PROMPT,
                    report,
                    model=self.llm.review_model
                )

                report["recommendation"] = str(
                    advice.get("recommendation", "")
                )
                report["recommendation_source"] = "llm"

            except Exception as error:
                report["recommendation"] = "Review the reported cost violations."
                report["recommendation_source"] = "fallback"
                report["llm_error_type"] = type(error).__name__

        return report

    def preflight(self, scenario, destinations, relaxes=(), traveler_ids=None):
        from candidate_search import CandidateSearch

        bounds = CandidateSearch(self.store).lower_bounds(
            scenario, destinations, traveler_ids
        )

        eligible, rejected = [], {}
        limit = scenario["group_budget_ils"]

        for city, bound in bounds.items():
            if bound is None:
                rejected[city] = {
                    "code": "unavailable",
                    "message": "No available transport or lodging"
                }

            elif "budget" not in relaxes and bound > limit:
                rejected[city] = {
                    "code": "budget",
                    "lower_bound": bound,
                    "limit": limit,
                    "message": (
                        f"Minimum possible cost {bound:.0f} exceeds {limit}"
                    )
                }

            else:
                eligible.append(city)

        return {
            "eligible_destinations": eligible,
            "rejected_destinations": rejected,
            "lower_bounds": bounds
        }