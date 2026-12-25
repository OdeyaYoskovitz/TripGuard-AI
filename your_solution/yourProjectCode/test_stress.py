"""Offline edge-case and fault-tolerance tests."""

import unittest
from copy import deepcopy

from budget_agent import BudgetAgent
from data_store import DataStore
from performance import benchmark, fingerprints
from travel_agent import TravelAgent
from what_if import (
    DATA, SCENARIOS, OfflineModel,
    evaluate, modify, settings, validator,
)


class BrokenModel(OfflineModel):

    def __init__(self, response):
        self.response = response

    def generate_json(self, prompt, data, model=None):
        return self.response


class StressTests(unittest.TestCase):

    def setUp(self):
        self.store = DataStore()
        before = fingerprints()

        self.addCleanup(
            lambda: self.assertEqual(fingerprints(), before)
        )

    def check_result(self, result, must_block=False):
        state = result["state"]
        trace = result["trace"]

        self.assertIn(
            state, {"feasible", "infeasible", "unresolved"}
        )

        self.assertTrue(trace)
        self.assertLessEqual(max(e["round"] for e in trace), 3)

        self.assertEqual(
            [e["step"] for e in trace],
            list(range(1, len(trace) + 1))
        )

        for event in trace:
            self.assertTrue(
                event["from"] == "travel_agent"
                or event["to"] == "travel_agent"
            )

        if must_block:
            self.assertNotEqual(state, "feasible")

        if state != "feasible":
            self.assertTrue(any(
                e["action"] == "escalate" and e["to"] == "human"
                for e in trace
            ))

            self.assertFalse(any(
                e["agent"] == "travel_agent"
                and e["action"] == "approve"
                for e in trace
            ))

        if state == "infeasible":
            plan = result["plan"]
            self.assertGreaterEqual(len(plan["alternatives"]), 2)
            self.assertTrue(plan["question_for_human"].strip())

            for alternative in plan["alternatives"]:
                self.assertTrue(alternative["relaxes"])

        elif state == "unresolved":
            self.assertIsNone(result["plan"])
            self.assertTrue(result["reason"])

    def check_scenarios(self, changes, must_block=False):
        for sid in SCENARIOS:
            with self.subTest(scenario=sid, changes=changes):
                original = self.store.load_scenario(sid)

                scenario = modify(
                    original, dict(settings(original), **changes)
                )

                result = evaluate(self.store, scenario)
                self.check_result(result, must_block)

    def test_zero_group_budget(self):
        self.check_scenarios(
            {"group_budget_ils": 0}, must_block=True
        )

    def test_zero_personal_budget(self):
        self.check_scenarios(
            {"personal_budget_ils": 0}, must_block=True
        )

    def test_zero_stairs(self):
        self.check_scenarios({"max_steps": 0})

    def test_expired_passport_abroad(self):
        self.check_scenarios({
            "abroad_only": True,
            "passport_expires": "2020-01-01",
        }, must_block=True)

    def test_combined_conflicting_constraints(self):
        self.check_scenarios({
            "group_budget_ils": 0,
            "personal_budget_ils": 0,
            "max_steps": 0,
            "abroad_only": True,
            "passport_expires": "2020-01-01",
        }, must_block=True)

    def test_high_budget_does_not_bypass_constraints(self):
        self.check_scenarios({"group_budget_ils": 1000000})

    def test_exact_budget_boundary(self):
        original = self.store.load_scenario("s1")
        result = evaluate(self.store, original)

        self.assertEqual(result["state"], "feasible")

        plan = result["plan"]
        budget = BudgetAgent(self.store)

        total, _, costs = budget.calculate(original, plan)

        scenario = deepcopy(original)
        scenario["group_budget_ils"] = total

        ran = next(
            t for t in scenario["travelers"]
            if t["id"] == "ran"
        )

        ran["personal_budget_ils"] = costs["ran"]

        self.assertEqual(
            budget.review(scenario, plan)["status"], "approve"
        )

        scenario["group_budget_ils"] = total - 1

        self.assertEqual(
            budget.review(scenario, plan)["status"], "veto"
        )

        scenario["group_budget_ils"] = total
        ran["personal_budget_ils"] = costs["ran"] - 1

        self.assertEqual(
            budget.review(scenario, plan)["status"], "veto"
        )

    def test_malformed_model_responses(self):
        scenario = self.store.load_scenario("s1")

        responses = [
            None,
            [],
            "not a JSON object",
            {},
            {"candidate_id": "UNKNOWN", "reason": "Invalid ID"},
        ]

        for response in responses:
            with self.subTest(response=response):

                plan, trace = TravelAgent(
                    self.store, BrokenModel(response)
                ).run(deepcopy(scenario))

                self.assertEqual(plan["status"], "feasible")

                sources = [
                    e["details"]["selection_source"]
                    for e in trace
                    if "selection_source" in e["details"]
                ]

                self.assertTrue(sources)

                self.assertEqual(
                    set(sources), {"fallback"}
                )

                world = validator.World(str(DATA / "data"))

                failures, _ = validator.check_trip_plan(
                    world, scenario, plan
                )

                trace_failures, _ = validator.check_trace(
                    trace, scenario, plan["status"]
                )

                self.assertEqual(
                    failures + trace_failures, []
                )

    def test_repeated_runs(self):
        report = benchmark(runs=10)

        self.assertEqual(report["total_runs"], 40)
        self.assertTrue(report["passed"])

        self.assertTrue(
            report["official_files_unchanged"]
        )


if __name__ == "__main__":
    unittest.main(verbosity=2)