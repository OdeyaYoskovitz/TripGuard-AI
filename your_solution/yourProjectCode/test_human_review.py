"""Offline regression tests for the human decision gate."""

import json
import shutil
import tempfile
import threading
import unittest

from http.client import HTTPConnection
from http.server import HTTPServer
from pathlib import Path
from unittest.mock import patch
from urllib.parse import urlencode

import human_review as review


class HumanReviewTests(unittest.TestCase):

    def setUp(self):

        self.original_files = {
            path: review.fingerprint(path)
            for path in (review.PLAN_PATH, review.TRACE_PATH)
        }

        temp = tempfile.TemporaryDirectory(dir=review.PROJECT)

        self.addCleanup(temp.cleanup)

        root = Path(temp.name)

        self.plan_path = root / "trip_plan_s4.json"
        self.trace_path = root / "trace_s4.json"
        self.decisions = root / "decisions"

        shutil.copyfile(review.PLAN_PATH, self.plan_path)
        shutil.copyfile(review.TRACE_PATH, self.trace_path)

        overrides = patch.multiple(
            review,
            PLAN_PATH=self.plan_path,
            TRACE_PATH=self.trace_path,
            DECISIONS=self.decisions,
        )

        overrides.start()
        self.addCleanup(overrides.stop)

        self.session = review.ReviewSession()


    def tearDown(self):

        for path, expected in self.original_files.items():

            self.assertEqual(
                review.fingerprint(path),
                expected
            )


    def saved_decisions(self):

        return list(self.decisions.glob("*.json"))


    def test_conditional_approval(self):

        for index, alternative in enumerate(
            self.session.plan["alternatives"]
        ):

            with self.subTest(alternative=index + 1):

                session = review.ReviewSession()

                record, path = session.decide(
                    str(index), True
                )

                self.assertEqual(
                    record["decision"],
                    "conditionally_approved"
                )

                self.assertEqual(
                    record["alternative_number"],
                    index + 1
                )

                self.assertEqual(
                    record["source_status"],
                    "infeasible"
                )

                self.assertEqual(
                    record["authorized_relaxations"],
                    alternative["relaxes"]
                )

                self.assertEqual(
                    record["conditional_plan"],
                    alternative
                )

                self.assertEqual(
                    record["condition_verification"],
                    "pending"
                )

                self.assertTrue(
                    record["pending_conditions"]
                )

                self.assertFalse(
                    record["booking_authorized"]
                )

                self.assertEqual(
                    record["source_plan_sha256"],
                    session.source_hash
                )

                self.assertEqual(
                    record["source_trace_sha256"],
                    session.trace_hash
                )

                self.assertEqual(
                    json.loads(
                        path.read_text(encoding="utf-8")
                    ),
                    record
                )


    def test_reject_all(self):

        record, path = self.session.decide(
            "reject", False
        )

        self.assertEqual(
            record["decision"],
            "rejected_all"
        )

        self.assertIsNone(
            record["conditional_plan"]
        )

        self.assertFalse(
            record["booking_authorized"]
        )

        self.assertTrue(path.is_file())


    def test_explicit_consent_required(self):

        with self.assertRaisesRegex(
            ValueError,
            "Explicit acceptance"
        ):
            self.session.decide("0", False)

        self.assertIsNone(self.session.receipt)

        self.assertEqual(
            self.saved_decisions(),
            []
        )


    def test_invalid_alternative(self):

        for choice in (
            "",
            "-1",
            "not-an-option",
            "999"
        ):

            with self.subTest(choice=choice):

                with self.assertRaises(ValueError):
                    self.session.decide(choice, True)

        self.assertEqual(
            self.saved_decisions(),
            []
        )


    def test_duplicate_decision_rejected(self):

        self.session.decide("0", True)

        with self.assertRaisesRegex(
            ValueError,
            "already been recorded"
        ):
            self.session.decide("reject", False)

        self.assertEqual(
            len(self.saved_decisions()),
            1
        )


    def test_changed_source_rejected(self):

        for path in (
            self.plan_path,
            self.trace_path
        ):

            with self.subTest(file=path.name):

                original = path.read_bytes()

                try:

                    path.write_bytes(original + b"\n")

                    with self.assertRaisesRegex(
                        ValueError,
                        "Source files changed"
                    ):
                        self.session.decide("0", True)

                finally:

                    path.write_bytes(original)

        self.assertEqual(
            self.saved_decisions(),
            []
        )


    def test_alternative_is_revalidated(self):

        self.session.plan["alternatives"][0]["budget"]["total"] += 1000

        with self.assertRaisesRegex(
            ValueError,
            "failed revalidation"
        ):
            self.session.decide("0", True)

        self.assertEqual(
            self.saved_decisions(),
            []
        )


    def test_http_session_and_consent(self):

        server = HTTPServer(
            ("127.0.0.1", 0),
            review.ReviewHandler
        )

        server.session = self.session

        thread = threading.Thread(
            target=server.serve_forever,
            daemon=True
        )

        thread.start()

        self.addCleanup(server.server_close)
        self.addCleanup(thread.join, 5)
        self.addCleanup(server.shutdown)

        def submit(token, acknowledged):

            fields = {
                "token": token,
                "choice": "0"
            }

            if acknowledged:
                fields["ack"] = "yes"

            connection = HTTPConnection(
                "127.0.0.1",
                server.server_port,
                timeout=5
            )

            try:

                connection.request(
                    "POST",
                    "/decision",
                    body=urlencode(fields),
                    headers={
                        "Content-Type":
                            "application/x-www-form-urlencoded"
                    }
                )

                response = connection.getresponse()
                response.read()

                return response.status

            finally:

                connection.close()

        self.assertEqual(
            submit("wrong-token", True),
            400
        )

        self.assertEqual(
            submit(self.session.token, False),
            400
        )

        self.assertEqual(
            self.saved_decisions(),
            []
        )

        self.assertEqual(
            submit(self.session.token, True),
            303
        )

        self.assertEqual(
            len(self.saved_decisions()),
            1
        )

        self.assertEqual(
            submit(self.session.token, True),
            400
        )

        self.assertEqual(
            len(self.saved_decisions()),
            1
        )


if __name__ == "__main__":
    unittest.main(verbosity=2)