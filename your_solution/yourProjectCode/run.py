import argparse
import json
from pathlib import Path

from data_store import DataStore
from llm_client import LLMClient
from travel_agent import TravelAgent


SCENARIOS = ("s1", "s2", "s3", "s4")


def save_json(path, data):
    path.write_text(
        json.dumps(data, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )


def main():
    parser = argparse.ArgumentParser(
        description="TripGuard-AI multi-agent travel planner"
    )

    parser.add_argument(
        "--scenario",
        choices=(*SCENARIOS, "all"),
        default="all"
    )

    args = parser.parse_args()

    selected = (
        SCENARIOS
        if args.scenario == "all"
        else (args.scenario,)
    )

    output_dir = (
        Path(__file__).resolve().parent.parent
        / "outputs"
    )

    output_dir.mkdir(parents=True, exist_ok=True)

    store = DataStore()
    llm = LLMClient()

    print("TripGuard-AI")
    print("-" * 45)

    for scenario_id in selected:
        print(f"\nRunning {scenario_id}...", flush=True)

        scenario = store.load_scenario(scenario_id)
        agent = TravelAgent(store, llm)

        plan, trace = agent.run(scenario)

        save_json(
            output_dir / f"trip_plan_{scenario_id}.json",
            plan
        )

        save_json(
            output_dir / f"trace_{scenario_id}.json",
            trace
        )

        print(f"Status: {plan['status']}")
        print(f"Trace events: {len(trace)}")
        print(f"Rounds: {max(e['round'] for e in trace)}")

        sources = [
            e["details"]["selection_source"]
            for e in trace
            if "selection_source" in e.get("details", {})
        ]

        print(f"Selection sources: {', '.join(sources)}")

        if plan["status"] == "feasible":
            print(f"Destination: {plan['destination']}")
            print(f"Total cost: {plan['budget']['total']} ILS")
        else:
            print(f"Alternatives: {len(plan['alternatives'])}")
            print("Human approval required")

    print("\nExecution completed.")
    print(f"Results saved to: {output_dir}")


if __name__ == "__main__":
    main()