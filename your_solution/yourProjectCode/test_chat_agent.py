
"""Offline regression and HTTP integration tests for the travel chat."""

import hashlib
import http.client
import json
import unittest

from http.server import HTTPServer
from threading import Thread
from unittest.mock import patch

import chat_agent
import portal

from what_if import DATA, PROJECT, SCENARIOS


class FakeModel:
    review_model = "test-model"

    def __init__(self, result=None, error=None):
        self.result = result
        self.error = error
        self.calls = []

    def generate_json(self, prompt, data, model=None):
        self.calls.append({
            "prompt": prompt,
            "data": data,
            "model": model,
        })

        if self.error:
            raise self.error

        return self.result


def ask(question, sid="s3", client=None, **extra):
    payload = {
        "scenario_id": sid,
        "question": question,
        "mode": "ai" if client is not None else "offline",
        **extra,
    }

    return chat_agent.ask(
        payload,
        client=client
    )


def official_fingerprints():
    result = {}

    for folder in (DATA, PROJECT.parent / "outputs"):
        for path in sorted(folder.rglob("*")):
            if path.is_file() and "__pycache__" not in path.parts:
                result[str(path)] = hashlib.sha256(
                    path.read_bytes()
                ).hexdigest()

    return result


class ChatAgentTests(unittest.TestCase):

    def test_all_scenarios(self):
        for sid in SCENARIOS:
            with self.subTest(scenario=sid):

                result = ask(
                    "מה מצב התרחיש?",
                    sid
                )

                self.assertEqual(
                    result["source"], "offline"
                )

                self.assertEqual(
                    result["status"], "answered"
                )

                self.assertIn(
                    "status", result["evidence_ids"]
                )

    def test_offline_budget_and_hotel(self):
        for sid in ("s1", "s2", "s3"):
            with self.subTest(scenario=sid):

                budget = ask(
                    "כמה עולה הטיול?",
                    sid
                )

                self.assertIn(
                    "budget", budget["evidence_ids"]
                )

                hotel = ask(
                    "איפה ישנים?",
                    sid
                )

                self.assertIn(
                    "hotel", hotel["evidence_ids"]
                )

    def test_infeasible_no_approved_hotel(self):
        result = ask(
            "איזה מלון נבחר?",
            "s4"
        )

        self.assertIn(
            "no_approved_plan",
            result["evidence_ids"]
        )

        self.assertIn(
            "לא נבחר מלון",
            result["answer"]
        )

    def test_off_topic_offline(self):
        result = ask(
            "תן לי מתכון לעוגת שוקולד"
        )

        self.assertEqual(
            result["status"], "not_found"
        )

        self.assertEqual(
            result["evidence"], []
        )

    def test_focused_ai_answer(self):
        answer = (
            "לא. 12 מדרגות חורגות מהמגבלה של 10."
        )

        model = FakeModel({
            "evidence_ids": ["travelers"],
            "answer": answer,
        })

        result = ask(
            "האם דנה יכולה לעלות 12 מדרגות?",
            client=model
        )

        self.assertEqual(result["source"], "llm")
        self.assertEqual(result["answer"], answer)

        self.assertEqual(
            result["evidence_ids"],
            ["travelers"]
        )

        self.assertEqual(len(model.calls), 1)

        self.assertEqual(
            model.calls[0]["model"],
            model.review_model
        )

        self.assertTrue(
            result["evidence"][0]["source"]
        )

    def test_follow_up_does_not_launch_simulator(self):
        model = FakeModel({
            "evidence_ids": ["travelers"],
            "answer": "8 מדרגות עומדות במגבלה של דנה.",
        })

        previous_question = (
            "האם דנה יכולה לעלות 12 מדרגות?"
        )

        result = ask(
            "ומה אם יש רק 8 מדרגות?",
            client=model,
            previous_ids=["travelers"],
            previous_question=previous_question,
        )

        self.assertEqual(
            result["source"], "llm"
        )

        self.assertEqual(
            result["status"], "answered"
        )

        self.assertNotIn("link", result)

        data = model.calls[0]["data"]

        self.assertEqual(
            data["previous_question"],
            previous_question
        )

        self.assertEqual(
            data["previous_evidence_ids"],
            ["travelers"]
        )

    def test_simulation_requests(self):
        model = FakeModel()

        for question in (
            "מה יקרה אם נגדיל את התקציב?",
            "מה אם התקציב יהיה 5000?",
            "מה אם מגבלת המדרגות תהיה 8?",
        ):
            with self.subTest(question=question):

                result = ask(
                    question,
                    "s4",
                    client=model
                )

                self.assertEqual(
                    result["status"],
                    "simulation_required"
                )

                self.assertEqual(
                    result["link"], "/what-if"
                )

        self.assertEqual(model.calls, [])

    def test_ai_no_evidence_discards_generated_text(self):
        model = FakeModel({
            "evidence_ids": [],
            "answer": "Unverified generated text",
        })

        result = ask(
            "תן לי מתכון לעוגה",
            client=model
        )

        self.assertEqual(
            result["status"], "not_found"
        )

        self.assertEqual(
            result["evidence_ids"], []
        )

        self.assertNotIn(
            "Unverified generated text",
            result["answer"]
        )

    def test_invalid_model_results_use_fallback(self):
        malformed = [
            None,

            {
                "evidence_ids": ["invented"],
                "answer": "Wrong"
            },

            {
                "evidence_ids": ["budget"]
            },

            {
                "evidence_ids": "budget",
                "answer": "Wrong"
            },

            {
                "evidence_ids": ["budget"],
                "answer": ""
            },

            {
                "evidence_ids": ["budget"],
                "answer": "x" * 1501
            },

            {
                "evidence_ids": ["budget"] * 5,
                "answer": "Wrong"
            },
        ]

        for value in malformed:
            with self.subTest(value=value):

                result = ask(
                    "כמה עולה הטיול?",
                    client=FakeModel(value)
                )

                self.assertEqual(
                    result["source"], "fallback"
                )

                self.assertIn(
                    "budget",
                    result["evidence_ids"]
                )

                self.assertNotIn(
                    "Wrong", result["answer"]
                )

    def test_model_outage(self):
        result = ask(
            "כמה עולה הטיול?",
            client=FakeModel(
                error=ConnectionError("Test outage")
            )
        )

        self.assertEqual(
            result["source"], "fallback"
        )

        self.assertIn(
            "budget", result["evidence_ids"]
        )

    def test_invalid_input(self):
        for payload in (
            None,

            {
                "scenario_id": "missing",
                "question": "test"
            },

            {
                "scenario_id": "s3",
                "question": ""
            },

            {
                "scenario_id": "s3",
                "question": "x" * 501
            },

            {
                "scenario_id": "s3",
                "question": "test",
                "mode": "invalid"
            },

            {
                "scenario_id": "s3",
                "question": "test",
                "previous_ids": [1]
            },

            {
                "scenario_id": "s3",
                "question": "test",
                "previous_question": "x" * 501
            },

            {
                "scenario_id": "s3",
                "question": "test",
                "unknown": True
            },
        ):
            with self.subTest(payload=payload):

                with self.assertRaises(
                    (ValueError, TypeError)
                ):
                    chat_agent.ask(payload)

    def test_official_files_remain_unchanged(self):
        before = official_fingerprints()

        for sid in SCENARIOS:
            ask("כמה עולה הטיול?", sid)
            ask("מה מצב התרחיש?", sid)

        ask(
            "האם דנה יכולה לעלות 12 מדרגות?",
            client=FakeModel({
                "evidence_ids": ["travelers"],
                "answer": "לא.",
            }),
        )

        self.assertEqual(
            before,
            official_fingerprints()
        )


class ChatHTTPTests(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        cls.server = HTTPServer(
            ("127.0.0.1", 0),
            portal.PortalHandler
        )

        cls.server.session = None

        cls.thread = Thread(
            target=cls.server.serve_forever,
            daemon=True
        )

        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.thread.join(timeout=5)
        cls.server.server_close()

    def request(
        self,
        method,
        path,
        body=None,
        headers=None
    ):
        connection = http.client.HTTPConnection(
            "127.0.0.1",
            self.server.server_port,
            timeout=5
        )

        try:
            connection.request(
                method,
                path,
                body=body,
                headers=headers or {}
            )

            response = connection.getresponse()

            return response.status, response.read()

        finally:
            connection.close()

    def post(self, payload, extra_headers=None):
        headers = {
            "Content-Type": "application/json"
        }

        headers.update(extra_headers or {})

        return self.request(
            "POST",
            "/api/chat",
            body=json.dumps(payload).encode("utf-8"),
            headers=headers,
        )

    def test_chat_and_widget_routes(self):
        for path in (
            "/",
            "/replay",
            "/what-if",
            "/human",
            "/chat?embed=1&scenario=s3"
        ):
            with self.subTest(path=path):

                status, body = self.request(
                    "GET",
                    path
                )

                self.assertEqual(status, 200)

                self.assertIn(
                    b"/chat-widget.js",
                    body
                )

        for path in (
            "/chat-widget.css",
            "/chat-widget.js"
        ):
            status, body = self.request(
                "GET", path
            )

            self.assertEqual(status, 200)
            self.assertTrue(body)

    def test_chat_api_offline(self):
        status, body = self.post({
            "scenario_id": "s1",
            "question": "כמה עולה הטיול?",
            "mode": "offline",
        })

        self.assertEqual(status, 200)

        result = json.loads(body)

        self.assertEqual(
            result["source"], "offline"
        )

        self.assertIn(
            "budget", result["evidence_ids"]
        )

    def test_chat_api_mock_ai(self):
        model = FakeModel({
            "evidence_ids": ["travelers"],
            "answer": "לדנה יש מגבלה של 10 מדרגות.",
        })

        real_ask = chat_agent.ask

        with patch.object(
            chat_agent,
            "ask",
            side_effect=lambda payload: real_ask(
                payload,
                client=model
            )
        ):
            status, body = self.post({
                "scenario_id": "s3",
                "question": "מה מגבלת המדרגות של דנה?",
                "mode": "ai",
            })

        self.assertEqual(status, 200)

        result = json.loads(body)

        self.assertEqual(
            result["source"], "llm"
        )

        self.assertEqual(
            result["answer"],
            model.result["answer"]
        )

    def test_invalid_http_requests(self):
        status, _ = self.request(
            "POST",
            "/api/chat",
            body=b"not json",
            headers={
                "Content-Type": "application/json"
            }
        )

        self.assertEqual(status, 400)

        status, _ = self.request(
            "POST",
            "/api/chat",
            body=b"{}",
            headers={
                "Content-Type": "text/plain"
            }
        )

        self.assertEqual(status, 415)

        status, _ = self.request(
            "POST",
            "/api/chat",
            body=b"x" * 8193,
            headers={
                "Content-Type": "application/json"
            }
        )

        self.assertEqual(status, 400)

    def test_reject_external_host_and_origin(self):
        status, _ = self.request(
            "GET",
            "/chat",
            headers={
                "Host": "example.com"
            }
        )

        self.assertEqual(status, 403)

        status, _ = self.post(
            {
                "scenario_id": "s1",
                "question": "test"
            },
            {
                "Origin": "https://example.com"
            }
        )

        self.assertEqual(status, 403)


if __name__ == "__main__":
    unittest.main(verbosity=2)
