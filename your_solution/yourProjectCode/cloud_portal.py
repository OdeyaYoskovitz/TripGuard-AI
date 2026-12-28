
"""TripGuard AI public cloud demo."""

import json
import os
import re
import secrets
import time
from collections import deque
from http import HTTPStatus
from http.cookies import SimpleCookie, CookieError
from threading import Lock
from urllib.parse import parse_qs, urlsplit

import portal
import human_review as review
import what_if
import chat_agent
import cloud_ai


PORT = int(os.getenv("PORT", "8780"))

ORIGIN = os.getenv(
    "CLOUD_ORIGIN",
    f"http://127.0.0.1:{PORT}"
).rstrip("/")

URL = urlsplit(ORIGIN)

if (
    not URL.hostname
    or URL.username
    or URL.password
    or URL.path
    or URL.query
    or URL.fragment
    or (
        URL.scheme != "https"
        and ORIGIN != f"http://127.0.0.1:{PORT}"
    )
):
    raise RuntimeError(
        "CLOUD_ORIGIN must be an exact HTTPS origin."
    )

MAX_BODY = 8192
REQUESTS = deque()
LOCK = Lock()


def allowed():
    now = time.monotonic()

    with LOCK:
        while REQUESTS and REQUESTS[0] <= now - 60:
            REQUESTS.popleft()

        if len(REQUESTS) >= 60:
            return False

        REQUESTS.append(now)
        return True


def reply(
    start,
    status,
    body,
    kind="application/json",
    extra=()
):
    if isinstance(body, dict):
        body = json.dumps(
            body, ensure_ascii=False
        ).encode("utf-8")

    if isinstance(body, str):
        body = body.encode("utf-8")

    headers = [
        ("Content-Type", kind + "; charset=utf-8"),
        ("Content-Length", str(len(body))),
        ("Cache-Control", "no-store"),
        ("X-Content-Type-Options", "nosniff"),
        ("X-Frame-Options", "SAMEORIGIN"),
        ("Referrer-Policy", "same-origin"),
        (
            "Content-Security-Policy",
            "default-src 'self'; "
            "script-src 'self' 'unsafe-inline'; "
            "style-src 'self' 'unsafe-inline'; "
            "img-src 'self' data:; "
            "frame-src 'self'; "
            "frame-ancestors 'self'; "
            "object-src 'none'; "
            "base-uri 'none'; "
            "form-action 'self'"
        ),
    ]

    start(
        f"{status} {HTTPStatus(status).phrase}",
        headers + list(extra)
    )

    return [body]


def error(start, status, message):
    return reply(start, status, {"error": message})


def human_page(content):
    page = review.document(content).replace(
        "Local review",
        "Cloud demo"
    )

    return portal.add_navigation(page, "/human")


def handle(env, start):
    path = env.get("PATH_INFO", "/")
    method = env.get("REQUEST_METHOD", "GET")

    if path == "/health" and method == "GET":
        return reply(start, 200, {"status": "ok"})

    if env.get("HTTP_HOST", "").lower() != URL.netloc.lower():
        return error(start, 403, "Invalid host.")

    if method == "GET":
        pages = {
            "/": "index.html",
            "/replay": "index.html",
            "/what-if": "what-if.html",
            "/chat": "chat.html",
        }

        if path in pages:
            page = (
                portal.DASHBOARD / pages[path]
            ).read_text(encoding="utf-8-sig")

            extra = []

            if path == "/chat":
                if not cloud_ai.enabled():
                    page = re.sub(
                        r'<option\s+value="ai"[^>]*>.*?</option>',
                        "",
                        page,
                        flags=re.S
                    )
                elif cloud_ai.browser_id(env) is None:
                    extra.append((
                        "Set-Cookie",
                        cloud_ai.new_cookie(URL.scheme == "https")
                    ))

            return reply(
                start,
                200,
                portal.add_navigation(page, path),
                "text/html",
                extra=extra
            )

        if path in portal.ASSETS:
            return reply(
                start,
                200,
                (portal.DASHBOARD / path[1:]).read_bytes(),
                portal.ASSETS[path]
            )

        if path == "/api/scenarios":
            store = what_if.DataStore()

            return reply(start, 200, {
                "scenarios": [
                    what_if.settings(store.load_scenario(s))
                    for s in what_if.SCENARIOS
                ]
            })

        if path == "/human":
            if not allowed():
                return error(
                    start, 429, "Please try again shortly."
                )

            session = review.ReviewSession()

            cookie = (
                f"tg_review={session.token}; "
                "Path=/; HttpOnly; SameSite=Strict"
            )

            if URL.scheme == "https":
                cookie += "; Secure"

            notice = (
                '<section class="panel">'
                '<p>הדגמה בלבד. לא יישמרו החלטות בשרת.</p>'
                '</section>'
            )

            return reply(
                start,
                200,
                human_page(notice + session.page()),
                "text/html",
                [("Set-Cookie", cookie)]
            )

        return error(start, 404, "Not found.")

    if method != "POST":
        return error(start, 405, "Method not allowed.")

    if path not in (
        "/api/chat",
        "/api/simulate",
        "/decision"
    ):
        return error(start, 404, "Not found.")

    if env.get("HTTP_ORIGIN") != ORIGIN:
        return error(start, 403, "Invalid origin.")

    try:
        length = int(env.get("CONTENT_LENGTH", "0"))
    except ValueError:
        return error(start, 400, "Invalid request length.")

    if not 0 < length <= MAX_BODY:
        return error(start, 413, "Invalid request size.")

    if not allowed():
        return reply(
            start,
            429,
            {"error": "Please try again shortly."},
            extra=[("Retry-After", "60")]
        )

    kind = (
        env.get("CONTENT_TYPE", "")
        .split(";", 1)[0]
        .strip()
        .lower()
    )

    expected = (
        "application/x-www-form-urlencoded"
        if path == "/decision"
        else "application/json"
    )

    if kind != expected:
        return error(start, 415, "Invalid content type.")

    body = env["wsgi.input"].read(length)

    if len(body) != length:
        return error(start, 400, "Incomplete request.")

    if path == "/decision":
        form = parse_qs(
            body.decode("utf-8"),
            max_num_fields=8
        )

        cookie = SimpleCookie()
        cookie.load(env.get("HTTP_COOKIE", ""))

        token = form.get("token", [""])[0]
        saved = cookie.get("tg_review")

        if (
            not saved
            or not token
            or not secrets.compare_digest(token, saved.value)
        ):
            return error(start, 403, "Invalid review session.")

        session = review.ReviewSession()
        choice = form.get("choice", [""])[0]
        acknowledged = form.get("ack") == ["yes"]

        if choice != "reject" and not acknowledged:
            return reply(
                start,
                400,
                human_page("""
                    <section class="panel">
                        <h1>נדרש אישור מפורש</h1>
                        <p>יש לסמן את תיבת האישור לפני המשך.</p>
                        <a href="/human">חזרה לבחירת חלופה</a>
                    </section>
                """),
                "text/html"
            )

        try:
            record, _ = session.decide(
                choice,
                acknowledged,
                persist=False
            )
        except ValueError:
            return reply(
                start,
                400,
                human_page("""
                    <section class="panel">
                        <h1>לא ניתן לאשר את החלופה</h1>
                        <p>יש לבדוק את הבחירה ולנסות שוב.</p>
                        <a href="/human">חזרה לבחירת חלופה</a>
                    </section>
                """),
                "text/html"
            )

        state = (
            "החלופה אושרה בכפוף לתנאים"
            if record["decision"] == "conditionally_approved"
            else "כל החלופות נדחו"
        )

        conditions = "".join(
            f"<li>{review.esc(item)}</li>"
            for item in record.get("pending_conditions", [])
        )

        return reply(
            start,
            200,
            human_page(f"""
                <section class="panel">
                    <h1>{state}</h1>
                    <ul>{conditions}</ul>
                    <p>
                        הדגמה בלבד. לא נכתבה החלטה לקובץ
                        ולא בוצעה הזמנה.
                        הפלט המקורי נשאר infeasible.
                    </p>
                    <a href="/human">החלטה חדשה</a>
                </section>
            """),
            "text/html"
        )

    payload = json.loads(body)

    if not isinstance(payload, dict):
        return error(start, 400, "JSON object required.")

    if path == "/api/chat":
        mode = payload.get("mode", "offline")

        if mode not in ("offline", "ai"):
            return error(start, 400, "Invalid chat mode.")

        if mode == "ai":
            if not cloud_ai.enabled():
                return error(
                    start,
                    403,
                    "Live AI is disabled in the public demo."
                )

            client = cloud_ai.CloudAIClient(
                cloud_ai.browser_id(env)
            )

            return reply(
                start, 200,
                chat_agent.ask(payload, client=client)
            )

        return reply(start, 200, chat_agent.ask(payload))

    return reply(start, 200, what_if.simulate(payload))


def application(env, start):
    try:
        return handle(env, start)

    except (ValueError, TypeError, CookieError):
        return error(start, 400, "Invalid request.")

    except Exception as exc:
        print(
            f"Cloud request failed: {type(exc).__name__}",
            flush=True
        )

        return error(start, 500, "Request failed safely.")


if __name__ == "__main__":
    from waitress import serve

    print(f"TripGuard Cloud Demo: {ORIGIN}", flush=True)

    serve(
        application,
        host=(
            "0.0.0.0"
            if URL.scheme == "https"
            else "127.0.0.1"
        ),
        port=PORT,
        threads=4,
        connection_limit=50,
        max_request_body_size=MAX_BODY,
        max_request_header_size=16384,
        channel_timeout=30,
        expose_tracebacks=False
    )
