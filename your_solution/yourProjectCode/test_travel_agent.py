import json
from copy import deepcopy
from pathlib import Path

from data_store import DataStore
from travel_agent import TravelAgent


class TestClient:
    planner_model = "test-double"
    review_model = "test-double"

    def generate_json(self, prompt, data, model=None):
        if "candidates" in data:
            return {
                "candidate_id": data["candidates"][0]["candidate_id"],
                "reason": "Deterministic integration test selection"
            }

        return {
            "recommendation": "Correct the inconsistent total."
        }


class FaultInjectionPlanner:
    def __init__(self, planner, always=False):
        self.planner = planner
        self.always = always
        self.calls = 0

    def propose(self, *args, **kwargs):
        self.calls += 1

        result = deepcopy(
            self.planner.propose(*args, **kwargs)
        )

        if result["status"] == "proposed" and (
            self.calls == 1 or self.always
        ):
            result["plan"]["budget"]["total"] += 100

        return result


def run_test(always=False):
    store = DataStore()
    scenario = store.load_scenario("s1")

    agent = TravelAgent(store, TestClient())

    agent.planning = FaultInjectionPlanner(
        agent.planning, always=always
    )

    if not always:
        plan, trace = agent.run(scenario)

        assert plan["status"] == "feasible"

        assert any(
            e["agent"] == "budget"
            and e["action"] == "veto"
            and e["round"] == 1
            for e in trace
        )

        assert any(
            e["agent"] == "planning"
            and e["action"] == "revise"
            and e["round"] == 2
            for e in trace
        )

        assert trace[-1]["agent"] == "travel_agent"
        assert trace[-1]["action"] == "approve"
        assert trace[-1]["round"] == 2

        return trace

    try:
        agent.run(scenario)

    except RuntimeError as error:
        assert str(error).startswith("Search exhausted")

    else:
        raise AssertionError("Invalid plans must not be approved")

    trace = agent.trace

    assert max(e["round"] for e in trace) == 3
    assert trace[-1]["action"] == "escalate"

    assert not any(
        e["agent"] == "travel_agent"
        and e["action"] == "approve"
        for e in trace
    )

    return trace


retry_trace = run_test()
stop_trace = run_test(always=True)

test_dir = (
    Path(__file__).resolve().parent.parent
    / "stage4-travel-agent"
)

test_dir.mkdir(parents=True, exist_ok=True)

(test_dir / "integration-test.json").write_text(
    json.dumps({
        "test_type": "Fault injection with simulated model",
        "fault": "Add 100 ILS to the claimed plan total",
        "retry_test": {
            "status": "passed",
            "trace": retry_trace
        },
        "stop_test": {
            "status": "passed",
            "trace": stop_trace
        }
    }, ensure_ascii=False, indent=2),
    encoding="utf-8"
)

print("Budget veto: PASSED")
print("Feedback and revision: PASSED")
print("Approval after correction: PASSED")
print("Three-round stop: PASSED")
print("Integration tests passed")

print("\nProduction run selection sources:")

output_dir = test_dir.parent / "outputs"

for path in sorted(output_dir.glob("trace_s*.json")):
    trace = json.loads(path.read_text(encoding="utf-8"))

    sources = [
        e["details"]["selection_source"]
        for e in trace
        if "selection_source" in e.get("details", {})
    ]

    print(path.name, sources)