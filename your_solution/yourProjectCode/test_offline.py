"""Regression tests for the orchestration layer, without API access."""

import importlib.util
import unittest
from pathlib import Path

from data_store import DataStore
from planning_agent import PlanningAgent
from travel_agent import TravelAgent


ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "instructions_and_data"

spec = importlib.util.spec_from_file_location(
    "quest_validator",
    DATA / "selfValidationTool" / "validate.py"
)

validator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(validator)


class OfflineModel:
    planner_model = "offline-test"
    review_model = "offline-test"

    def generate_json(self, prompt, data, model=None):
        if "candidates" in data:
            return {
                "candidate_id": data["candidates"][0]["candidate_id"],
                "reason": "Deterministic test selection",
            }

        return {
            "recommendation": "Review the reported violations."
        }


class UnknownCandidateModel(OfflineModel):
    def generate_json(self, prompt, data, model=None):
        return {
            "candidate_id": "NOT_IN_CATALOG",
            "reason": "Test invalid ID"
        }


class UnavailableModel(OfflineModel):
    def generate_json(self, prompt, data, model=None):
        raise ConnectionError("Simulated model outage")


class OfflineRegressionTests(unittest.TestCase):

    def setUp(self):
        self.store = DataStore()
        self.world = validator.World(str(DATA / "data"))

    def test_all_scenarios(self):
        expected = {
            "s1": "feasible",
            "s2": "feasible",
            "s3": "feasible",
            "s4": "infeasible",
        }

        for scenario_id, status in expected.items():
            with self.subTest(scenario=scenario_id):
                scenario = self.store.load_scenario(scenario_id)

                plan, trace = TravelAgent(
                    self.store,
                    OfflineModel()
                ).run(scenario)

                self.assertEqual(plan["status"], status)

                failures, _ = validator.check_trip_plan(
                    self.world, scenario, plan
                )

                trace_failures, _ = validator.check_trace(
                    trace, scenario, status
                )

                self.assertEqual(
                    failures + trace_failures,
                    []
                )

                self.assertLessEqual(
                    max(e["round"] for e in trace),
                    3
                )

                self.assertEqual(
                    [e["step"] for e in trace],
                    list(range(1, len(trace) + 1)),
                )

                for event in trace:
                    self.assertTrue(
                        event["from"] == "travel_agent"
                        or event["to"] == "travel_agent",
                        event,
                    )

                if status == "infeasible":
                    self.assertGreaterEqual(
                        len(plan["alternatives"]),
                        2
                    )

                    self.assertTrue(
                        plan["question_for_human"].strip()
                    )

                    self.assertEqual(
                        trace[-1]["action"],
                        "escalate"
                    )

                    self.assertEqual(
                        trace[-1]["to"],
                        "human"
                    )

    def test_fallback_rejects_unknown_candidate(self):
        scenario = self.store.load_scenario("s1")

        result = PlanningAgent(
            self.store,
            UnknownCandidateModel()
        ).propose(scenario, ["ETH"])

        self.assertEqual(
            result["status"],
            "proposed"
        )

        self.assertEqual(
            result["selection_source"],
            "fallback"
        )

        self.assertIn(
            result["candidate_id"],
            {
                item["candidate_id"]
                for item in result["shortlist"]
            },
        )

    def test_fallback_during_model_outage(self):
        scenario = self.store.load_scenario("s1")

        plan, trace = TravelAgent(
            self.store,
            UnavailableModel()
        ).run(scenario)

        self.assertEqual(plan["status"], "feasible")

        selections = [
            e["details"]["selection_source"]
            for e in trace
            if "selection_source" in e["details"]
        ]

        self.assertTrue(selections)

        self.assertTrue(
            all(source == "fallback" for source in selections)
        )

        failures, _ = validator.check_trip_plan(
            self.world, scenario, plan
        )

        self.assertEqual(failures, [])


if __name__ == "__main__":
    unittest.main(verbosity=2)