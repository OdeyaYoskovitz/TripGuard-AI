"""Local human approval gate for the saved infeasible S4 run."""

import hashlib
import html
import importlib.util
import json
import secrets
import uuid
from copy import deepcopy
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs

PROJECT = Path(__file__).resolve().parent
SOLUTION = PROJECT.parent
DATA = SOLUTION.parent / "instructions_and_data"
PLAN_PATH = SOLUTION / "outputs" / "trip_plan_s4.json"
TRACE_PATH = SOLUTION / "outputs" / "trace_s4.json"
DECISIONS = PROJECT / "human_decisions"

spec = importlib.util.spec_from_file_location(
    "quest_validator",
    DATA / "selfValidationTool" / "validate.py"
)

validator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(validator)


CITIES = {
    "ETH": "אילת",
    "ATH": "אתונה",
    "LON": "לונדון"
}

CONDITIONS = {
    "passport": "חידוש הדרכון של יעל ואימות תוקפו לפני הנסיעה",
    "abroad_only": "קבלת אישור הנהלה ליעד בארץ לפני ביצוע הזמנות",
    "budget": "קבלת אישור לתקציב החלופי לפני ביצוע הזמנות",
    "everyone_travels": "אישור שינוי הרכב המשתתפים לפני הנסיעה",
}


def read_json(path):
    return json.loads(
        path.read_text(encoding="utf-8-sig")
    )


def fingerprint(path):
    return hashlib.sha256(
        path.read_bytes()
    ).hexdigest()


def esc(value):
    return html.escape(str(value))


class ReviewSession:

    def __init__(self):

        self.plan = read_json(PLAN_PATH)
        self.trace = read_json(TRACE_PATH)

        self.scenario = read_json(
            DATA / "scenarios" / "s4.json"
        )

        self.world = validator.World(
            str(DATA / "data")
        )

        self.source_hash = fingerprint(PLAN_PATH)
        self.trace_hash = fingerprint(TRACE_PATH)

        self.token = secrets.token_urlsafe(32)
        self.receipt = None

        if self.plan["status"] != "infeasible":
            raise ValueError(
                "S4 does not require human approval."
            )

        failures, _ = validator.check_trip_plan(
            self.world,
            self.scenario,
            deepcopy(self.plan)
        )

        trace_failures, _ = validator.check_trace(
            self.trace,
            self.scenario,
            self.plan["status"]
        )

        if failures or trace_failures:
            raise ValueError(
                "Source run failed validation."
            )


    def verify_source(self):

        if (
            fingerprint(PLAN_PATH) != self.source_hash
            or fingerprint(TRACE_PATH) != self.trace_hash
        ):
            raise ValueError(
                "Source files changed. Restart the review."
            )


    def decide(self, choice, acknowledged, *, persist=True):

        if self.receipt is not None:
            raise ValueError(
                "A decision has already been recorded."
            )

        self.verify_source()

        record = {
            "scenario_id": self.plan["scenario_id"],
            "timestamp_utc": datetime.now(
                timezone.utc
            ).isoformat(),
            "agent": "human",
            "to": "travel_agent",
            "source_status": "infeasible",
            "source_plan_sha256": self.source_hash,
            "source_trace_sha256": self.trace_hash,
            "booking_authorized": False,
        }

        if choice == "reject":

            record["decision"] = "rejected_all"
            record["conditional_plan"] = None

        else:

            if not choice.isdigit():
                raise ValueError(
                    "Choose a valid option."
                )

            index = int(choice)

            if not 0 <= index < len(
                self.plan["alternatives"]
            ):
                raise ValueError(
                    "Unknown alternative."
                )

            if not acknowledged:
                raise ValueError(
                    "Explicit acceptance of conditions is required."
                )

            alternative = deepcopy(
                self.plan["alternatives"][index]
            )

            checked = deepcopy(alternative)
            checked["_relax"] = alternative["relaxes"]

            failures = []

            validator.compute(
                self.world,
                self.scenario,
                checked,
                failures
            )

            if failures:
                raise ValueError(
                    "Selected alternative failed revalidation."
                )

            record.update({
                "decision": "conditionally_approved",
                "alternative_number": index + 1,
                "authorized_relaxations": alternative["relaxes"],
                "pending_conditions": [
                    CONDITIONS.get(key, key)
                    for key in alternative["relaxes"]
                ],
                "condition_verification": "pending",
                "validation": "passed_under_relaxations",
                "conditional_plan": alternative,
            })

        if not persist:
            return record, None

        DECISIONS.mkdir(exist_ok=True)

        path = DECISIONS / (
            f"decision_s4_{uuid.uuid4().hex[:12]}.json"
        )

        with path.open("x", encoding="utf-8") as file:

            json.dump(
                record,
                file,
                ensure_ascii=False,
                indent=2
            )

        self.receipt = (record, path)

        return self.receipt


    def page(self):

        if self.receipt:

            record, path = self.receipt

            state = (
                "החלופה אושרה בכפוף לתנאים"
                if record["decision"] == "conditionally_approved"
                else "כל החלופות נדחו"
            )

            remaining = "".join(
                f"<li>{esc(item)}</li>"
                for item in record.get(
                    "pending_conditions", []
                )
            )

            return f"""
                <section class="panel">

                    <div class="eyebrow">
                        DECISION RECORDED
                    </div>

                    <h1>{state}</h1>

                    <p>
                        ההחלטה נשמרה ביומן נפרד.
                    </p>

                    <ul>{remaining}</ul>

                    <p class="notice">
                        לא בוצעה הזמנה.
                        תנאי הסף טרם אומתו.
                        הפלט המקורי נשאר infeasible.
                    </p>

                    <pre dir="ltr">{esc(path.relative_to(PROJECT))}</pre>

                    <p class="muted">
                        להחלטה חדשה, עצרי והפעילי מחדש את השרת.
                    </p>

                </section>
            """

        options = []

        for i, alt in enumerate(
            self.plan["alternatives"]
        ):

            city = CITIES.get(
                alt["destination"],
                alt["destination"]
            )

            conditions = " · ".join(
                CONDITIONS.get(key, key)
                for key in alt["relaxes"]
            )

            amount = f'{alt["budget"]["total"]:,.0f}'

            options.append(f"""
                <label class="alternative option">

                    <input
                        type="radio"
                        name="choice"
                        value="{i}"
                        required
                    >

                    <span class="badge pending">
                        CONDITIONAL
                    </span>

                    <h2>
                        חלופה {i + 1}: {esc(city)}
                    </h2>

                    <strong>{amount} ₪</strong>

                    <p>{esc(conditions)}</p>

                </label>
            """)

        blockers = "".join(
            f'<li dir="auto">{esc(item)}</li>'
            for item in self.plan["violated_constraints"]
        )

        return f"""

            <section class="panel">

                <div class="eyebrow">
                    HUMAN-IN-THE-LOOP · S4
                </div>

                <h1>ממתין להחלטת נועה</h1>

                <p class="question">
                    {esc(self.plan["question_for_human"])}
                </p>

                <details>

                    <summary>
                        מדוע התוכנית המקורית נפסלה?
                    </summary>

                    <ul>{blockers}</ul>

                </details>

            </section>

            <form
                method="post"
                action="/decision"
                class="panel"
            >

                <input
                    type="hidden"
                    name="token"
                    value="{esc(self.token)}"
                >

                <h2>בחירת חלופה</h2>

                <div class="alternative-grid">
                    {''.join(options)}
                </div>

                <label class="reject">

                    <input
                        type="radio"
                        name="choice"
                        value="reject"
                        required
                    >

                    דחיית כל החלופות

                </label>

                <label class="ack">

                    <input
                        type="checkbox"
                        name="ack"
                        value="yes"
                    >

                    אני מאשרת את השינוי המוצג בחלופה,
                    בכפוף לאימות התנאים.
                    זה אינו אישור לביצוע הזמנות.

                </label>

                <button
                    class="button primary"
                    type="submit"
                >
                    תיעוד ההחלטה
                </button>

            </form>
        """


def document(content):

    return f"""<!DOCTYPE html>
<html lang="he" dir="rtl">

<head>

    <meta charset="utf-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1"
    >

    <title>TripGuard AI | Human Review</title>

    <link rel="stylesheet" href="/styles.css">

    <style>

        main {{
            max-width: 900px;
            margin: 32px auto;
            padding: 0 20px;
        }}

        .option {{
            display: block;
            cursor: pointer;
            transition:
                background 0.2s,
                border-color 0.2s;
        }}

        .option:hover {{
            border-color: var(--accent);
        }}

        .option:has(input:checked) {{
            border-color: var(--accent);
            background: #3a3051;
            box-shadow: 0 0 0 1px var(--accent);
        }}

        input[type="radio"],
        input[type="checkbox"] {{
            accent-color: var(--accent);
        }}

        .option input {{
            margin-left: 10px;
        }}

        .reject, .ack {{
            display: flex;
            align-items: start;
            gap: 10px;
            padding: 16px 0;
            cursor: pointer;
        }}

        .ack {{
            border-top: 1px solid var(--stroke);
        }}

        .panel p {{
            margin-top: 12px;
        }}

        .topbar {{
            direction: ltr;
        }}

        a {{
            color: var(--accent);
        }}

        .button.primary:hover {{
            background: #ffb8cd;
        }}

        @media (max-width: 600px) {{

            main {{
                margin: 20px auto;
                padding: 0 14px;
            }}

            .alternative-grid {{
                grid-template-columns: 1fr;
            }}

        }}

    </style>

</head>

<body>

    <header class="topbar">

        <div class="brand">

            <span class="brand-mark">TG</span>

            <div>

                <strong>
                    TripGuard
                    <span class="accent">AI</span>
                </strong>

                <small>Human Decision Gate</small>

            </div>

        </div>

        <span class="muted">
            Local review
        </span>

    </header>

    <main>{content}</main>

</body>

</html>"""


class ReviewHandler(BaseHTTPRequestHandler):

    def send_html(self, content, status=200):

        body = document(content).encode("utf-8")

        self.send_response(status)

        self.send_header(
            "Content-Type",
            "text/html; charset=utf-8"
        )

        self.send_header(
            "Cache-Control",
            "no-store"
        )

        self.send_header(
            "Content-Length",
            str(len(body))
        )

        self.end_headers()
        self.wfile.write(body)


    def do_GET(self):

        if self.path == "/styles.css":

            body = (
                PROJECT / "dashboard" / "styles.css"
            ).read_bytes()

            self.send_response(200)

            self.send_header(
                "Content-Type",
                "text/css"
            )

            self.send_header(
                "Content-Length",
                str(len(body))
            )

            self.end_headers()
            self.wfile.write(body)

        elif self.path == "/":

            self.send_html(
                self.server.session.page()
            )

        else:

            self.send_error(404)


    def do_POST(self):

        if self.path != "/decision":

            self.send_error(404)
            return

        session = self.server.session

        try:

            size = int(
                self.headers.get("Content-Length", "0")
            )

            if not 1 <= size <= 8192:

                raise ValueError(
                    "Invalid request size."
                )

            form = parse_qs(
                self.rfile.read(size).decode("utf-8")
            )

            token = form.get("token", [""])[0]

            if not secrets.compare_digest(
                token,
                session.token
            ):
                raise ValueError(
                    "Invalid review session."
                )

            choice = form.get("choice", [""])[0]

            acknowledged = form.get("ack") == ["yes"]

            record, path = session.decide(
                choice,
                acknowledged
            )

            print(
                f"Decision recorded: "
                f"{record['decision']} -> {path.name}"
            )

            self.send_response(303)

            self.send_header(
                "Location",
                "/"
            )

            self.end_headers()

        except (ValueError, OSError) as error:

            self.send_html(

                f"""
                <section class="panel">

                    <p class="notice">
                        {esc(error)}
                    </p>

                    <a href="/">
                        חזרה למסך ההחלטה
                    </a>

                </section>
                """,

                400
            )


if __name__ == "__main__":

    server = HTTPServer(
        ("127.0.0.1", 8765),
        ReviewHandler
    )

    server.session = ReviewSession()

    print("Human review: http://127.0.0.1:8765")
    print("Press Ctrl+C to stop.")

    try:

        server.serve_forever()

    except KeyboardInterrupt:

        pass

    finally:

        server.server_close()