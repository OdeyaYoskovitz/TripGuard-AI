from candidate_search import CandidateSearch

PLANNING_PROMPT = """
You are the Planning Agent of TripGuard-AI.
Select one existing candidate from the supplied shortlist.
Compare traveler preferences, itinerary coverage, cost,
and reviewer feedback.
Hard constraints cannot be relaxed unless explicitly
authorized in the input.
Consider the cost and quality tradeoffs; do not assume
spending more is better.
Never modify a candidate plan, invent items, or create
a new candidate ID.
Return a JSON object containing only candidate_id and reason.
The reason must be a short Hebrew explanation grounded
in the candidate data.
"""


class PlanningAgent:
    def __init__(self, store, llm):
        self.search = CandidateSearch(store)
        self.llm = llm

    def propose(
        self,
        scenario,
        destinations,
        relaxes=(),
        traveler_ids=None,
        excluded=(),
        feedback=None
    ):
        lower_bounds = self.search.lower_bounds(
            scenario, destinations, traveler_ids
        )

        candidates = self.search.build(
            scenario,
            destinations,
            relaxes,
            traveler_ids,
            excluded
        )

        report = {
            "agent": "planning",
            "candidate_count": len(candidates),
            "lower_bounds": lower_bounds,
            "shortlist": [
                {
                    "candidate_id": c["id"],
                    "profile": c["profile"],
                    "destination": c["plan"]["destination"],
                    "metrics": c["metrics"],
                    "tradeoffs": c["plan"]["tradeoffs"],
                    "hotel_id": c["plan"]["lodging"][0]["hotel_id"],
                    "days": c["plan"]["days"]
                }
                for c in candidates
            ]
        }

        if not candidates:
            return {
                **report,
                "status": "no_candidate",
                "reason": "No candidate produced by the current search."
            }

        by_id = {
            c["id"]: c
            for c in candidates
        }

        try:
            answer = self.llm.generate_json(
                PLANNING_PROMPT,
                {
                    "scenario": scenario,
                    "authorized_relaxations": list(relaxes),
                    "feedback": feedback or [],
                    "candidates": report["shortlist"]
                },
                model=self.llm.planner_model
            )

            selected = by_id.get(answer.get("candidate_id"))

            if selected is None:
                raise ValueError("Model returned an unknown candidate ID")

            reason = answer.get("reason")

            if not isinstance(reason, str) or not reason.strip():
                raise ValueError("Model returned no explanation")

            source = "llm"

        except Exception as error:
            selected = max(
                candidates,
                key=lambda c: (
                    c["metrics"]["active_days"],
                    c["metrics"]["meal_days"],
                    c["metrics"]["preferences_met"],
                    c["metrics"]["unique_activities"],
                    -c["metrics"]["total"]
                )
            )

            reason = "Selected through deterministic fallback ranking."
            source = "fallback"
            report["fallback_reason"] = type(error).__name__

        return {
            **report,
            "status": "proposed",
            "candidate_id": selected["id"],
            "selection_source": source,
            "reason": reason,
            "plan": selected["plan"]
        }