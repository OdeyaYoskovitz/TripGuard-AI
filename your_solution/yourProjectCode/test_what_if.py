"""Offline regression tests for the What-If Simulator."""

import hashlib
import unittest
from copy import deepcopy

from data_store import DataStore
from what_if import DATA, PROJECT, modify, settings, simulate


class WhatIfTests(unittest.TestCase):

    def setUp(self):
        self.store = DataStore()
        self.original = self.store.load_scenario("s4")
        self.payload = settings(self.original)

    def test_original_scenarios(self):
        expected = {
            "s1": "feasible",
            "s2": "feasible",
            "s3": "feasible",
            "s4": "infeasible",
        }

        for sid, state in expected.items():
            with self.subTest(scenario=sid):
                result = simulate(
                    settings(self.store.load_scenario(sid))
                )

                self.assertEqual(
                    result["baseline"]["state"], state
                )

                self.assertEqual(
                    result["experiment"]["state"], state
                )

                self.assertEqual(
                    result["baseline"]["plan"],
                    result["experiment"]["plan"],
                )

    def test_allow_domestic_travel(self):
        result = simulate(
            dict(self.payload, abroad_only=False)
        )

        self.assertEqual(
            result["baseline"]["state"], "infeasible"
        )

        experiment = result["experiment"]

        self.assertEqual(
            experiment["state"], "feasible"
        )

        self.assertEqual(
            experiment["plan"]["destination"], "ETH"
        )

        self.assertEqual(
            experiment["plan"]["budget"]["total"], 15840
        )

        self.assertLessEqual(
            experiment["plan"]["budget"]["total"], 17000
        )

    def test_hypothetical_passport_renewal(self):
        result = simulate(
            dict(self.payload, passport_expires="2030-01-01")
        )

        experiment = result["experiment"]

        self.assertEqual(
            experiment["state"], "feasible"
        )

        self.assertEqual(
            experiment["plan"]["destination"], "ATH"
        )

        self.assertEqual(
            experiment["plan"]["budget"]["total"], 16885
        )

    def test_impossible_budget_fails_safely(self):
        result = simulate(
            dict(self.payload, group_budget_ils=100)
        )

        self.assertIn(
            result["experiment"]["state"],
            {"infeasible", "unresolved"}
        )

    def test_reject_invalid_input(self):
        invalid_changes = [
            {"group_budget_ils": -1},
            {"group_budget_ils": 3.5},
            {"personal_budget_ils": -100},
            {"max_steps": True},
            {"abroad_only": "false"},
            {"passport_expires": "invalid-date"},
            {"scenario_id": "s99"},
            {"unexpected": "field"},
        ]

        for changes in invalid_changes:
            with self.subTest(changes=changes):
                with self.assertRaises(ValueError):
                    simulate(
                        dict(self.payload, **changes)
                    )

    def test_modify_does_not_mutate_original(self):
        snapshot = deepcopy(self.original)

        modified = modify(
            self.original,
            dict(self.payload, abroad_only=False)
        )

        self.assertEqual(self.original, snapshot)
        self.assertTrue(self.original["abroad_only"])
        self.assertFalse(modified["abroad_only"])

    def test_official_files_remain_unchanged(self):

        def fingerprints():
            files = (
                sorted(DATA.glob("scenarios/*.json"))
                + sorted(DATA.glob("data/*.json"))
                + sorted(
                    (PROJECT.parent / "outputs").glob("*.json")
                )
            )

            return {
                path: hashlib.sha256(
                    path.read_bytes()
                ).hexdigest()
                for path in files
            }

        before = fingerprints()

        simulate(
            dict(self.payload, abroad_only=False)
        )

        simulate(
            dict(
                self.payload,
                passport_expires="2030-01-01"
            )
        )

        simulate(
            dict(self.payload, group_budget_ils=100)
        )

        self.assertEqual(fingerprints(), before)

    def test_offline_selection_is_explicit(self):
        result = simulate(
            dict(self.payload, abroad_only=False)
        )

        selections = [
            event["details"]["selection_source"]
            for event in result["experiment"]["trace"]
            if "selection_source" in event["details"]
        ]

        self.assertTrue(selections)

        self.assertTrue(
            all(
                source == "fallback"
                for source in selections
            )
        )


if __name__ == "__main__":
    unittest.main(verbosity=2)