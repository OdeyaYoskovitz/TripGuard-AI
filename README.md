# TripGuard AI

A reliable multi-agent travel planning system developed for Place-IL Academy Quest #2.

TripGuard AI combines AI-based planning with deterministic validation, independent agent vetoes, bounded retries and human approval.

## Features

- Multi-agent planning, budget and compliance agents.
- Independent constraint validation and veto mechanisms.
- Automatic revision with a maximum of three planning rounds.
- Human-in-the-loop decision gate.
- Interactive Mission Control dashboard.
- Visual agent execution replay.
- What-If Simulator for exploring constraint changes.
- Travel Chat with source-based answers and follow-up questions.
- Expandable floating chat window.
- Offline fallback during model failures.
- Automated reliability tests and performance benchmarking.
- Continuous integration with GitHub Actions.

## Architecture

```mermaid
flowchart TD
    S[Travel Scenario] --> O[Orchestrator]
    O <--> P[Planning Agent]
    O <--> B[Budget Agent]
    O <--> C[Compliance Agent]
    O --> V[Deterministic Validation]
    V --> F[Verified Trip Plan]
    V --> H[Human Decision Gate]
```

## Validation Results

| Check | Result |
|---|---|
| Official Quest validator | 4/4 passed |
| Automated tests | 45/45 passed |
| Fault-injection tests | Passed |
| Offline benchmark | 20/20 verified runs |

Scenario S4 is reported as infeasible under its original constraints.
The official validator checks its output structure and conditional alternatives.

## Technologies

Python 3.14, OpenAI API, JavaScript, HTML, CSS, JSON, Git and GitHub Actions.

## Getting Started

See the [setup and execution guide](your_solution/yourProjectCode/README.md).

## Scope

The interactive extensions preserve the original Quest data and submitted outputs during simulations.

The system uses the supplied travel dataset rather than live booking services. AI-generated explanations should be checked against their displayed sources.

---

## זכויות יוצרים

כל החומרים בריפו זה הם קניינה של **Place IL**. אסור להעתיק או לעשות בהם שימוש מחוץ לאתגר ללא אישור מראש ובכתב מ-Place IL.

© Place IL
