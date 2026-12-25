"""Local what-if experiments without changing official outputs."""

import importlib.util
import json
from copy import deepcopy
from datetime import date
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

from data_store import DataStore
from travel_agent import TravelAgent


PROJECT = Path(__file__).resolve().parent
DATA = PROJECT.parents[1] / "instructions_and_data"
SCENARIOS = ("s1", "s2", "s3", "s4")

spec = importlib.util.spec_from_file_location(
    "quest_validator",
    DATA / "selfValidationTool" / "validate.py"
)

validator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(validator)


class OfflineModel:
    planner_model = review_model = "offline"

    def generate_json(self, prompt, data, model=None):
        raise ConnectionError(
            "Offline simulation: use deterministic fallback"
        )


def settings(scenario):
    people = {
        t["id"]: t
        for t in scenario["travelers"]
    }

    return {
        "scenario_id": scenario["scenario_id"],
        "group_budget_ils": scenario["group_budget_ils"],
        "personal_budget_ils": people["ran"]["personal_budget_ils"],
        "max_steps": people["dana"]["max_steps"],
        "abroad_only": scenario["abroad_only"],
        "passport_expires": people["yael"]["passport_expires"],
    }


def checked_integer(value, maximum, nullable=False):
    if nullable and value is None:
        return value

    if type(value) is not int or not 0 <= value <= maximum:
        raise ValueError(
            f"Enter an integer between 0 and {maximum}."
        )

    return value


def modify(original, changes):
    if set(changes) != set(settings(original)):
        raise ValueError("Invalid simulation fields.")

    if changes["scenario_id"] != original["scenario_id"]:
        raise ValueError("Scenario mismatch.")

    result = deepcopy(original)

    people = {
        t["id"]: t
        for t in result["travelers"]
    }

    result["group_budget_ils"] = checked_integer(
        changes["group_budget_ils"], 1000000
    )

    people["ran"]["personal_budget_ils"] = checked_integer(
        changes["personal_budget_ils"], 1000000, True
    )

    people["dana"]["max_steps"] = checked_integer(
        changes["max_steps"], 10000, True
    )

    if type(changes["abroad_only"]) is not bool:
        raise ValueError("Invalid destination constraint.")

    result["abroad_only"] = changes["abroad_only"]

    expiry = changes["passport_expires"]

    if not isinstance(expiry, str):
        raise ValueError(
            "Enter a valid passport expiration date."
        )

    people["yael"]["passport_expires"] = (
        date.fromisoformat(expiry).isoformat()
    )

    return result


def evaluate(store, scenario):
    agent = TravelAgent(store, OfflineModel())

    try:
        plan, trace = agent.run(deepcopy(scenario))

    except RuntimeError as error:
        if str(error) not in (
            "Search exhausted without proof of infeasibility; human review required.",
            "Could not construct two verified alternatives.",
        ):
            raise

        return {
            "state": "unresolved",
            "reason": str(error),
            "trace": agent.trace,
            "plan": None,
        }

    world = validator.World(str(DATA / "data"))

    failures, warnings = validator.check_trip_plan(
        world,
        scenario,
        deepcopy(plan)
    )

    trace_failures, trace_warnings = validator.check_trace(
        trace,
        scenario,
        plan["status"]
    )

    if failures or trace_failures:
        return {
            "state": "unverified",
            "plan": None,
            "trace": trace,
            "failures": failures + trace_failures,
        }

    return {
        "state": plan["status"],
        "plan": plan,
        "trace": trace,
        "warnings": warnings + trace_warnings,
    }


def simulate(payload):
    if not isinstance(payload, dict):
        raise ValueError("Expected a JSON object.")

    sid = payload.get("scenario_id")

    if sid not in SCENARIOS:
        raise ValueError("Unknown scenario.")

    store = DataStore()

    original = store.load_scenario(sid)
    modified = modify(original, payload)

    return {
        "original_settings": settings(original),
        "modified_settings": settings(modified),
        "baseline": evaluate(store, original),
        "experiment": evaluate(store, modified),
    }


class Handler(BaseHTTPRequestHandler):

    def respond(
        self,
        status,
        content,
        content_type="application/json"
    ):
        if isinstance(content, dict):
            content = json.dumps(
                content,
                ensure_ascii=False
            ).encode("utf-8")

        self.send_response(status)

        self.send_header(
            "Content-Type",
            content_type + "; charset=utf-8"
        )

        self.send_header(
            "Content-Length",
            str(len(content))
        )

        self.send_header(
            "Cache-Control",
            "no-store"
        )

        self.send_header(
            "X-Content-Type-Options",
            "nosniff"
        )

        self.end_headers()
        self.wfile.write(content)

    def local_host(self):
        return self.headers.get("Host") in (
            "127.0.0.1:8766",
            "localhost:8766"
        )

    def do_GET(self):
        if not self.local_host():
            return self.respond(
                403,
                {"error": "Local access only."}
            )

        if self.path == "/":
            return self.respond(
                200,
                (
                    PROJECT / "dashboard" / "what-if.html"
                ).read_bytes(),
                "text/html"
            )

        if self.path == "/api/scenarios":
            store = DataStore()

            return self.respond(
                200,
                {
                    "scenarios": [
                        settings(store.load_scenario(s))
                        for s in SCENARIOS
                    ]
                }
            )

        self.respond(
            404,
            {"error": "Not found."}
        )

    def do_POST(self):
        if not self.local_host():
            return self.respond(
                403,
                {"error": "Local access only."}
            )

        if self.path != "/api/simulate":
            return self.respond(
                404,
                {"error": "Not found."}
            )

        if self.headers.get_content_type() != "application/json":
            return self.respond(
                415,
                {"error": "JSON required."}
            )

        try:
            length = int(
                self.headers.get("Content-Length", "0")
            )

            if not 0 < length <= 8192:
                raise ValueError("Invalid request size.")

            data = json.loads(
                self.rfile.read(length)
            )

            result = simulate(data)

        except (ValueError, TypeError) as error:
            return self.respond(
                400,
                {"error": str(error)}
            )

        except Exception:
            return self.respond(
                500,
                {"error": "Simulation failed safely."}
            )

        self.respond(200, result)


if __name__ == "__main__":
    print("What-If Simulator: http://127.0.0.1:8766")

    print(
        "Offline mode. Original data and official "
        "outputs remain unchanged."
    )

    with HTTPServer(
        ("127.0.0.1", 8766),
        Handler
    ) as server:
        try:
            server.serve_forever()

        except KeyboardInterrupt:
            print("\nSimulator stopped.")