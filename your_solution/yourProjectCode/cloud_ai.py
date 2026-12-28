"""Bounded live chat for the public cloud demo."""

import hashlib
import hmac
import json
import os
import re
import secrets
import time
from datetime import datetime, timezone

from collections import deque
from http.cookies import CookieError, SimpleCookie
from threading import Lock


MODEL = "gpt-6-luna"

MAX_INPUT_BYTES = 24000
MAX_OUTPUT_TOKENS = 1200
MAX_CALLS = 50
MAX_BROWSER_CALLS = 5
MAX_PER_MINUTE = 3

COOKIE = "tg_ai_demo"
SIGNING_KEY = secrets.token_bytes(32)


def enabled():
    if not (
        os.getenv("CLOUD_AI_ENABLED") == "1"
        and bool(os.getenv("CLOUD_OPENAI_API_KEY", "").strip())
    ):
        return False

    try:
        expires = datetime.fromisoformat(
            os.environ["CLOUD_AI_EXPIRES_AT"]
        )
        return (
            expires.tzinfo is not None
            and datetime.now(timezone.utc) < expires
        )
    except (KeyError, ValueError, OverflowError):
        return False


def signature(value):
    return hmac.new(
        SIGNING_KEY,
        value.encode("ascii"),
        hashlib.sha256
    ).hexdigest()


def browser_id(env):
    try:
        cookies = SimpleCookie()
        cookies.load(env.get("HTTP_COOKIE", ""))

        raw = cookies[COOKIE].value

        if not re.fullmatch(
            r"[a-f0-9]{32}\.[a-f0-9]{64}", raw
        ):
            return None

        value, tag = raw.split(".")

        if hmac.compare_digest(tag, signature(value)):
            return value

        return None

    except (KeyError, CookieError, ValueError):
        return None


def new_cookie(secure):
    value = secrets.token_hex(16)

    cookie = (
        f"{COOKIE}={value}.{signature(value)}; "
        "Path=/; HttpOnly; SameSite=Strict"
    )

    return cookie + ("; Secure" if secure else "")


class DemoUnavailable(RuntimeError):
    pass


class Quota:
    def __init__(self):
        self.lock = Lock()
        self.total = 0
        self.browsers = {}
        self.recent = deque()
        self.busy = False

    def reserve(self, user):
        with self.lock:
            now = time.monotonic()

            while (
                self.recent
                and self.recent[0] <= now - 60
            ):
                self.recent.popleft()

            if (
                not user
                or self.busy
                or self.total >= MAX_CALLS
                or self.browsers.get(user, 0)
                >= MAX_BROWSER_CALLS
                or len(self.recent) >= MAX_PER_MINUTE
            ):
                return False

            # Count attempts before making an API call.
            self.total += 1
            self.browsers[user] = (
                self.browsers.get(user, 0) + 1
            )
            self.recent.append(now)
            self.busy = True

            return True

    def release(self):
        with self.lock:
            self.busy = False


QUOTA = Quota()


class CloudAIClient:
    planner_model = review_model = MODEL

    def __init__(self, user):
        self.user = user
        self.notice = ""

    def generate_json(self, prompt, data, model=None):

        instructions = (
            prompt + "\nReturn a JSON object only."
        )

        content = (
            "Return a valid JSON object.\n\n"
            + json.dumps(data, ensure_ascii=False)
        )

        if not enabled() or model not in (None, MODEL):
            self.notice = "Live AI is unavailable."
            raise DemoUnavailable(self.notice)

        input_size = (
            len(instructions.encode("utf-8"))
            + len(content.encode("utf-8"))
        )

        if input_size > MAX_INPUT_BYTES:
            self.notice = "Demo input limit exceeded."
            raise DemoUnavailable(self.notice)

        if not QUOTA.reserve(self.user):
            self.notice = (
                "Live AI demo quota or rate limit reached."
            )
            raise DemoUnavailable(self.notice)

        try:
            from openai import OpenAI

            with OpenAI(
                api_key=os.environ["CLOUD_OPENAI_API_KEY"],
                timeout=30,
                max_retries=0
            ) as client:

                response = client.responses.create(
                    model=MODEL,
                    instructions=instructions,
                    input=content,
                    text={
                        "format": {
                            "type": "json_object"
                        }
                    },
                    reasoning={"effort": "low"},
                    max_output_tokens=MAX_OUTPUT_TOKENS,
                    service_tier="default",
                    store=False
                )

            if response.status != "completed":
                raise ValueError("Incomplete response")

            result = json.loads(response.output_text)

            if not isinstance(result, dict):
                raise ValueError("Expected JSON object")

            return result

        except Exception:
            self.notice = (
                "Live AI unavailable; using offline data."
            )
            raise

        finally:
            QUOTA.release()