"""Repeatable local performance measurements (no API calls)."""

import argparse
import hashlib
import json
import platform
from collections import Counter
from datetime import datetime, timezone
from statistics import median
from time import perf_counter_ns

from data_store import DataStore
from what_if import DATA, PROJECT, SCENARIOS, evaluate

EXPECTED = {
    "s1": "feasible",
    "s2": "feasible",
    "s3": "feasible",
    "s4": "infeasible",
}


def fingerprints():
    paths = (
        sorted(DATA.glob("scenarios/*.json"))
        + sorted(DATA.glob("data/*.json"))
        + sorted((PROJECT.parent / "outputs").glob("*.json"))
    )

    return {
        path: hashlib.sha256(path.read_bytes()).hexdigest()
        for path in paths
    }


def plan_hash(plan):
    content = json.dumps(
        plan,
        sort_keys=True,
        ensure_ascii=False,
        separators=(",", ":")
    ).encode("utf-8")

    return hashlib.sha256(content).hexdigest()


def benchmark(runs=5):

    if type(runs) is not int or not 1 <= runs <= 50:
        raise ValueError("Runs must be an integer from 1 to 50.")

    before = fingerprints()
    summaries = []

    for sid in SCENARIOS:

        samples = []
        states = Counter()
        sources = Counter()
        hashes = set()

        for _ in range(runs):

            start = perf_counter_ns()

            store = DataStore()
            scenario = store.load_scenario(sid)
            result = evaluate(store, scenario)

            elapsed_ms = (
                perf_counter_ns() - start
            ) / 1_000_000

            state = result["state"]
            trace = result.get("trace", [])

            states[state] += 1

            if result.get("plan") is not None:
                hashes.add(plan_hash(result["plan"]))

            selections = [
                event["details"]["selection_source"]
                for event in trace
                if "selection_source" in event.get("details", {})
            ]

            sources.update(selections)

            samples.append({
                "duration_ms": round(elapsed_ms, 3),
                "state": state,
                "rounds": max(
                    (event["round"] for event in trace),
                    default=0
                ),
                "trace_events": len(trace),
                "vetoes": sum(
                    event["action"] == "veto"
                    for event in trace
                ),
            })

        durations = [
            sample["duration_ms"]
            for sample in samples
        ]

        stable = (
            states[EXPECTED[sid]] == runs
            and len(hashes) == 1
        )

        round_limit_ok = all(
            1 <= sample["rounds"] <= 3
            for sample in samples
        )

        offline_only = bool(sources) and (
            set(sources) == {"fallback"}
        )

        summaries.append({
            "scenario_id": sid,
            "expected_state": EXPECTED[sid],
            "states": dict(states),
            "verified_runs": (
                states["feasible"] + states["infeasible"]
            ),
            "expected_runs": states[EXPECTED[sid]],
            "median_ms": round(median(durations), 3),
            "min_ms": min(durations),
            "max_ms": max(durations),
            "max_rounds": max(s["rounds"] for s in samples),
            "max_trace_events": max(
                s["trace_events"] for s in samples
            ),
            "max_vetoes": max(s["vetoes"] for s in samples),
            "selection_sources": dict(sources),
            "stable_plan": stable,
            "round_limit_ok": round_limit_ok,
            "offline_only": offline_only,
            "passed": stable and round_limit_ok and offline_only,
            "samples": samples,
        })

    if fingerprints() != before:
        raise RuntimeError("Official input or output files changed.")

    return {
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "mode": "offline_deterministic_fallback",
        "timing_scope": (
            "Data loading, agent execution and official validation; "
            "excludes dashboard rendering and live API latency."
        ),
        "python_version": platform.python_version(),
        "platform": platform.system(),
        "runs_per_scenario": runs,
        "total_runs": runs * len(SCENARIOS),
        "official_files_unchanged": True,
        "passed": all(row["passed"] for row in summaries),
        "scenarios": summaries,
    }


def print_report(report):

    print("\nTRIPGUARD AI | OFFLINE PERFORMANCE")
    print("=" * 83)

    print(
        f"{'Scenario':<10} {'Verified':<10} {'Median ms':>10} "
        f"{'Rounds':>8} {'Events':>8} {'Vetoes':>8} {'Result':>8}"
    )

    print("-" * 83)

    for row in report["scenarios"]:

        verified = (
            f"{row['verified_runs']}/{report['runs_per_scenario']}"
        )

        status = "PASS" if row["passed"] else "FAIL"

        print(
            f"{row['scenario_id'].upper():<10} "
            f"{verified:<10} "
            f"{row['median_ms']:>10.3f} "
            f"{row['max_rounds']:>8} "
            f"{row['max_trace_events']:>8} "
            f"{row['max_vetoes']:>8} "
            f"{status:>8}"
        )

    print("=" * 83)
    print(f"Total runs: {report['total_runs']}")
    print("Mode: Offline fallback - no live API calls")
    print("Official files unchanged: YES")
    print("Overall:", "PASS" if report["passed"] else "FAIL")


if __name__ == "__main__":

    parser = argparse.ArgumentParser(
        description="TripGuard AI offline performance benchmark"
    )

    parser.add_argument("--runs", type=int, default=5)

    parser.add_argument(
        "--save",
        action="store_true",
        help="Save a separate JSON benchmark report"
    )

    args = parser.parse_args()

    if not 1 <= args.runs <= 50:
        parser.error("--runs must be between 1 and 50")

    report = benchmark(args.runs)
    print_report(report)

    if args.save:

        directory = PROJECT / "performance"
        directory.mkdir(exist_ok=True)

        path = directory / "benchmark.json"

        path.write_text(
            json.dumps(report, ensure_ascii=False, indent=2),
            encoding="utf-8"
        )

        print(f"Report saved: {path}")

    raise SystemExit(0 if report["passed"] else 1)