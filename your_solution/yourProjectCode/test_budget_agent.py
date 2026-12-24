import json
from pathlib import Path

from data_store import DataStore, load_json
from budget_agent import BudgetAgent
from llm_client import LLMClient

solution_dir = Path(__file__).resolve().parent.parent

store = DataStore()
agent = BudgetAgent(store, LLMClient())

scenario = store.load_scenario("s3")

plan = load_json(
    solution_dir / "stage1-single-agent" / "raw_s3.json"
)

result = agent.review(scenario, plan)

test_dir = solution_dir / "stage3-agents" / "budget-agent"
test_dir.mkdir(parents=True, exist_ok=True)

(test_dir / "test_input.json").write_text(
    json.dumps(
        {"scenario": scenario, "plan": plan},
        ensure_ascii=False,
        indent=2
    ),
    encoding="utf-8"
)

(test_dir / "test_output.json").write_text(
    json.dumps(result, ensure_ascii=False, indent=2),
    encoding="utf-8"
)

print(json.dumps(result, ensure_ascii=False, indent=2))

assert result["status"] == "veto"
assert result["total"] == 18600

print("Budget Agent test passed")