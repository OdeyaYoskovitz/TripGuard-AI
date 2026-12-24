import json
from pathlib import Path

from data_store import DataStore, load_json
from compliance_agent import ComplianceAgent
from llm_client import LLMClient


solution_dir = Path(__file__).resolve().parent.parent

store = DataStore()
agent = ComplianceAgent(store, LLMClient())

scenario = store.load_scenario("s3")

plan = load_json(
    solution_dir / "stage1-single-agent" / "raw_s3.json"
)

# Inject an accessibility violation into the test fixture.
plan["days"][0]["items"][0]["activity_id"] = "A-ETH-03"

preflight = agent.preflight(scenario)
result = agent.review(scenario, plan)

test_dir = solution_dir / "stage3-agents" / "compliance-agent"
test_dir.mkdir(parents=True, exist_ok=True)

test_input = {
    "scenario": scenario,
    "plan": plan,
    "test_note": "Intentional accessibility violation"
}

test_output = {
    "preflight": preflight,
    "review": result
}

for filename, data in [
    ("test_input.json", test_input),
    ("test_output.json", test_output)
]:
    (test_dir / filename).write_text(
        json.dumps(data, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

assert "ATH" not in preflight["eligible_destinations"]
assert result["status"] == "veto"

assert any(
    violation["code"] == "accessibility"
    for violation in result["violations"]
)

print("Passport validation: PASSED")
print("Accessibility validation: PASSED")
print("Veto mechanism: PASSED")
print("Compliance Agent test passed")