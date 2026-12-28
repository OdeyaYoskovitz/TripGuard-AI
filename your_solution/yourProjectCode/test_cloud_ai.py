import io
import json
import os
import sys
import unittest

from collections import deque
from unittest.mock import MagicMock, patch

import cloud_ai as ai
import cloud_portal as portal


class CloudAITests(unittest.TestCase):

    def setUp(self):
        self.enterContext(patch.dict(os.environ, {
            "CLOUD_AI_ENABLED": "1",
            "CLOUD_OPENAI_API_KEY": "mock-key",
            "CLOUD_AI_EXPIRES_AT": "2099-01-01T00:00:00+00:00"
        }))

        self.enterContext(
            patch.object(ai, "QUOTA", ai.Quota())
        )

        self.enterContext(
            patch.object(portal, "REQUESTS", deque())
        )

        self.sdk = MagicMock()

        self.enterContext(
            patch.dict(sys.modules, {"openai": self.sdk})
        )

        self.api = (
            self.sdk.OpenAI.return_value
            .__enter__.return_value
        )

        response = self.api.responses.create.return_value
        response.status = "completed"
        response.output_text = '{"answer":"test"}'

        self.cookie = ai.new_cookie(False).split(";")[0]

        self.user = ai.browser_id({
            "HTTP_COOKIE": self.cookie
        })

    def request(self, path, payload=None, cookie="", origin=None):
        body = (
            json.dumps(payload).encode()
            if payload is not None else b""
        )

        response = {}

        env = {
            "PATH_INFO": path,
            "REQUEST_METHOD": (
                "POST" if payload is not None else "GET"
            ),
            "HTTP_HOST": portal.URL.netloc,
            "HTTP_ORIGIN": (
                portal.ORIGIN if origin is None else origin
            ),
            "HTTP_COOKIE": cookie,
            "CONTENT_TYPE": "application/json",
            "CONTENT_LENGTH": str(len(body)),
            "wsgi.input": io.BytesIO(body)
        }

        def start(status, headers):
            response.update(status=status, headers=headers)

        response["body"] = b"".join(
            portal.application(env, start)
        ).decode()

        return response

    def test_disabled_by_default(self):
        del os.environ["CLOUD_AI_ENABLED"]

        self.assertFalse(ai.enabled())

        self.assertNotIn(
            'value="ai"', self.request("/chat")["body"]
        )

        result = self.request("/api/chat", {"mode": "ai"})

        self.assertTrue(result["status"].startswith("403"))
        self.sdk.OpenAI.assert_not_called()

    def test_invalid_or_expired_deadline(self):
        for deadline in (
            None,
            "invalid",
            "2099-01-01T00:00:00",
            "2000-01-01T00:00:00+00:00"
        ):
            with self.subTest(deadline=deadline):
                if deadline is None:
                    os.environ.pop("CLOUD_AI_EXPIRES_AT", None)
                else:
                    os.environ["CLOUD_AI_EXPIRES_AT"] = deadline

                self.assertFalse(ai.enabled())
                self.assertNotIn(
                    'value="ai"', self.request("/chat")["body"]
                )
                result = self.request("/api/chat", {"mode": "ai"})
                self.assertTrue(result["status"].startswith("403"))
                self.sdk.OpenAI.assert_not_called()

    def test_signed_cookie(self):
        self.assertIsNotNone(self.user)

        self.assertIsNone(ai.browser_id({
            "HTTP_COOKIE": self.cookie + "0"
        }))

        response = self.request("/chat")

        self.assertIn('value="ai"', response["body"])

        self.assertTrue(any(
            k == "Set-Cookie"
            for k, _ in response["headers"]
        ))

    def test_live_api_configuration(self):
        result = ai.CloudAIClient(
            self.user
        ).generate_json("test", {})

        self.assertEqual(result, {"answer": "test"})

        self.assertEqual(
            self.sdk.OpenAI.call_args.kwargs["max_retries"], 0
        )

        args = self.api.responses.create.call_args.kwargs

        self.assertEqual(args["model"], ai.MODEL)
        self.assertEqual(args["max_output_tokens"], 1200)
        self.assertFalse(args["store"])

    def test_rate_and_browser_limits(self):
        client = ai.CloudAIClient(self.user)

        for _ in range(3):
            client.generate_json("test", {})

        with self.assertRaises(ai.DemoUnavailable):
            client.generate_json("test", {})

        ai.QUOTA.recent.clear()

        for _ in range(2):
            client.generate_json("test", {})

        with self.assertRaises(ai.DemoUnavailable):
            client.generate_json("test", {})

        self.assertEqual(
            self.api.responses.create.call_count, 5
        )

    def test_global_and_concurrency_limits(self):
        self.assertTrue(ai.QUOTA.reserve(self.user))

        self.assertFalse(ai.QUOTA.reserve("other-user"))

        ai.QUOTA.release()
        ai.QUOTA.total = ai.MAX_CALLS

        self.assertFalse(ai.QUOTA.reserve("other-user"))

    def test_oversized_input(self):
        with self.assertRaises(ai.DemoUnavailable):
            ai.CloudAIClient(self.user).generate_json(
                "x" * 25000, {}
            )

        self.sdk.OpenAI.assert_not_called()

    def test_failed_api_releases_lock(self):
        self.api.responses.create.side_effect = RuntimeError(
            "mock failure"
        )

        with self.assertRaises(RuntimeError):
            ai.CloudAIClient(self.user).generate_json(
                "test", {}
            )

        self.assertFalse(ai.QUOTA.busy)
        self.assertEqual(ai.QUOTA.total, 1)

    def test_portal_routes(self):
        payload = {
            "scenario_id": "s1",
            "question": "budget",
            "mode": "ai"
        }

        with patch.object(
            portal.chat_agent,
            "ask",
            return_value={"source": "fallback"}
        ) as ask:

            result = self.request(
                "/api/chat", payload, self.cookie
            )

            self.assertTrue(
                result["status"].startswith("200")
            )

            client = ask.call_args.kwargs["client"]

            self.assertIsInstance(client, ai.CloudAIClient)
            self.assertEqual(client.user, self.user)

            payload["mode"] = "offline"

            result = self.request("/api/chat", payload)

            self.assertTrue(
                result["status"].startswith("200")
            )

            self.assertEqual(ask.call_args.kwargs, {})

        self.sdk.OpenAI.assert_not_called()

    def test_offline_fallback(self):
        self.api.responses.create.side_effect = RuntimeError(
            "mock failure"
        )

        result = self.request("/api/chat", {
            "scenario_id": "s1",
            "question": "budget",
            "mode": "ai"
        }, self.cookie)

        self.assertTrue(result["status"].startswith("200"))

        self.assertEqual(
            json.loads(result["body"])["source"],
            "fallback"
        )

        self.api.responses.create.assert_called_once()

    def test_missing_cookie_blocks_api(self):
        with self.assertRaises(ai.DemoUnavailable):
            ai.CloudAIClient(None).generate_json("test", {})

        self.sdk.OpenAI.assert_not_called()

    def test_origin_rejected(self):
        result = self.request(
            "/api/chat",
            {"mode": "ai"},
            origin="https://example.com"
        )

        self.assertTrue(result["status"].startswith("403"))
        self.sdk.OpenAI.assert_not_called()


if __name__ == "__main__":
    unittest.main(verbosity=2)