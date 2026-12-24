import json
from pathlib import Path

from data_store import DataStore
from llm_client import LLMClient
from planning_agent import PlanningAgent


class InvalidResponseClient:
    planner_model = "mock"

    def generate_json(self, prompt, data, model=None):
        return {
            "candidate_id": "INVENTED-CANDIDATE",
            "reason": "Invalid test response"
        }


store = DataStore()
scenario = store.load_scenario("s3")

destinations = ["ETH", "LON"]

agent = PlanningAgent(store, LLMClient())

result = agent.propose(scenario, destinations)

# Simulate an invalid model response to test the guardrail.
guardrail_agent = PlanningAgent(
    store,
    InvalidResponseClient()
)

guardrail_result = guardrail_agent.propose(
    scenario,
    destinations
)

test_dir = (
    Path(__file__).resolve().parent.parent
    / "stage3-agents"
    / "planning-agent"
)

test_dir.mkdir(parents=True, exist_ok=True)

test_input = {
    "scenario": scenario,
    "eligible_destinations": destinations,
    "guardrail_test": "Simulated unknown candidate ID"
}

test_output = {
    "planning_result": result,
    "guardrail_result": {
        "selection_source": guardrail_result["selection_source"],
        "candidate_id": guardrail_result["candidate_id"],
        "fallback_reason": guardrail_result.get("fallback_reason")
    }
}

for filename, data in [
    ("test_input.json", test_input),
    ("test_output.json", test_output)
]:
    (test_dir / filename).write_text(
        json.dumps(data, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

assert result["status"] == "proposed"
assert result["selection_source"] == "llm"

assert result["candidate_id"] in {
    c["candidate_id"]
    for c in result["shortlist"]
}

assert guardrail_result["selection_source"] == "fallback"

print("Candidate generation: PASSED")
print("AI selection: PASSED")
print("Unknown candidate guardrail: PASSED")
print("Fallback mechanism: PASSED")
print("Planning Agent test passed")