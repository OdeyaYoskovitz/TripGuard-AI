import importlib.util
import json
from copy import deepcopy
from datetime import datetime, timezone
from pathlib import Path


PROJECT = Path(__file__).resolve().parent
SOLUTION = PROJECT.parent
DATA_ROOT = SOLUTION.parent / "instructions_and_data"
DASHBOARD = PROJECT / "dashboard"


def read_json(path):
    return json.loads(
        path.read_text(encoding="utf-8-sig")
    )


def load_validator():
    path = DATA_ROOT / "selfValidationTool" / "validate.py"

    spec = importlib.util.spec_from_file_location(
        "quest_validator", path
    )

    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)

    return module


validator = load_validator()

world = validator.World(str(DATA_ROOT / "data"))


def audit(scenario, plan, trace=None):
    checked = deepcopy(plan)

    failures, warnings = validator.check_trip_plan(
        world, scenario, checked
    )

    if trace is not None:
        trace_failures, trace_warnings = validator.check_trace(
            trace, scenario, plan["status"]
        )

        failures += trace_failures
        warnings += trace_warnings

    return {
        "passed": not failures,
        "failures": failures,
        "warnings": warnings,
        "computed": checked.get("_computed")
    }


def main():
    runs = []
    scenarios = {}

    for sid in ("s1", "s2", "s3", "s4"):
        scenario = read_json(
            DATA_ROOT / "scenarios" / f"{sid}.json"
        )

        scenarios[sid] = scenario

        plan = read_json(
            SOLUTION / "outputs" / f"trip_plan_{sid}.json"
        )

        trace = read_json(
            SOLUTION / "outputs" / f"trace_{sid}.json"
        )

        reviews = audit(scenario, plan, trace)

        alternatives = []

        for alternative in plan.get("alternatives", []):
            checked = deepcopy(alternative)
            checked["_relax"] = alternative["relaxes"]

            failures = []

            validator.compute(
                world, scenario, checked, failures
            )

            alternatives.append({
                "plan": alternative,
                "passed": not failures,
                "failures": failures,
                "computed": checked.get("_computed")
            })

        runs.append({
            "scenario": scenario,
            "plan": plan,
            "trace": trace,
            "validation": reviews,
            "alternatives": alternatives
        })

    baseline = []

    for path in sorted(
        (SOLUTION / "stage1-single-agent").glob("raw_*.json")
    ):
        plan = read_json(path)
        sid = plan["scenario_id"]

        if sid not in scenarios:
            continue

        result = audit(scenarios[sid], plan)

        baseline.append({
            "name": path.stem,
            "scenario_id": sid,
            "claimed_total": plan.get("budget", {}).get("total"),
            **result
        })

    integration_path = (
        SOLUTION / "stage4-travel-agent" / "integration-test.json"
    )

    integration = (
        read_json(integration_path)
        if integration_path.exists()
        else None
    )

    catalog = {}

    for filename in ("transport", "hotels", "activities"):
        for item in read_json(
            DATA_ROOT / "data" / f"{filename}.json"
        ):
            catalog[item["id"]] = item["name"]

    dashboard_data = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "runs": runs,
        "baseline": baseline,
        "integration": integration,
        "catalog": catalog
    }

    DASHBOARD.mkdir(parents=True, exist_ok=True)

    (DASHBOARD / "data.js").write_text(
        "window.TRIPGUARD_DATA = "
        + json.dumps(
            dashboard_data,
            ensure_ascii=False,
            indent=2,
            allow_nan=False
        )
        + ";\n",
        encoding="utf-8"
    )

    print(f"Exported {len(runs)} scenario runs")
    print(f"Exported {len(baseline)} baseline runs")

    passed = sum(
        r["validation"]["passed"]
        for r in runs
    )

    print(f"Official validation: {passed}/{len(runs)}")
    print(f"Dashboard data: {DASHBOARD / 'data.js'}")


if __name__ == "__main__":
    main()