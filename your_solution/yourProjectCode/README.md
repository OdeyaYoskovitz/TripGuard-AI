# TripGuard AI

Reliable multi-agent travel planning with deterministic validation,
explainable decisions, human oversight and automated testing.

Developed for Place-IL Academy Quest #2 — The Trip Quest.

## How to run

1. From this directory, create and activate a Python 3.14 virtual environment and install dependencies using `python -m pip install -r requirements.txt`.
2. For live AI execution, copy `.env.example` to `.env` and configure `OPENAI_API_KEY`, `PLANNER_MODEL=gpt-6.1-terra` and `REVIEW_MODEL=gpt-6-luna`.
3. Run `python run.py --scenario all` to regenerate the four official scenario outputs.
4. Run `python export_dashboard.py` to refresh the dashboard from the saved outputs, then run `python portal.py` to launch the unified application.
5. Open `http://127.0.0.1:8770/` in a browser. The recorded dashboard, offline simulator and saved-run human review work without live API access.

## Architecture

The system uses three specialized agents coordinated by a central
Travel Agent (Orchestrator).

| Agent | Responsibility |
|---|---|
| Travel Agent | Coordination, message routing, retry management and human escalation |
| Budget Agent | Independent cost calculation and budget verification |
| Compliance Agent | Passport, accessibility, dietary and other hard constraints |
| Planning Agent | Candidate generation, evaluation and selection |

```mermaid
flowchart TD
    S[Scenario] --> O[Travel Agent]
    O <--> B[Budget Agent]
    O <--> C[Compliance Agent]
    O <--> P[Planning Agent]
    O --> D{Approved plan?}
    D -->|Yes| F[Feasible trip plan]
    D -->|Retry available| O
    D -->|Confirmed infeasible| H[Alternatives and human review]
    D -->|Search incomplete| U[Unresolved - human review required]
    H --> R[Human decision record]
```

All communication between specialized agents is routed through
the orchestrator and recorded in the execution trace.

## Application modules

### Mission Control

A dashboard presenting the four recorded Quest scenarios,
their budgets, validation results, agent decisions and alternatives.

### Agent Replay

An interactive execution replay showing:

- Agent communication and message routing.
- Proposals, approvals, vetoes and revisions.
- Execution rounds and escalation events.
- Structured JSON trace messages.
- Recorded reliability test scenarios.

The dashboard distinguishes recorded scenario runs from
simulated fault-injection tests.

### What-If Lab

An offline simulator for experimenting with:

- Group budget.
- Individual budget.
- Accessibility constraints.
- Domestic or international travel requirements.
- Hypothetical passport expiration dates.

The simulator compares the original scenario with a modified
scenario using deterministic fallback selection.

Experiments do not modify the original Quest data or submission outputs.

### Human Decision Gate

When reviewing the saved infeasible S4 scenario, the organizer can:

- Review the violated constraints.
- Compare conditional alternatives.
- Explicitly accept the conditions of an alternative.
- Reject all alternatives.

Human decisions are stored separately in `human_decisions/`.

Conditional approval does not authorize bookings or confirm
that the outstanding conditions have been satisfied.

The original infeasible scenario output remains unchanged.

### Performance Analytics

Run:

```bash
python performance.py --runs 5 --save
```

The benchmark measures:

- Minimum, median and maximum execution time.
- Number of orchestration rounds.
- Trace events and vetoes.
- Validation results.
- Consistency across repeated runs.
- Integrity of official input and output files.

The optional benchmark report is saved to:

`performance/benchmark.json`

Measurements cover offline data loading, agent execution and
validation. They do not include live API latency or browser rendering.

## Local application routes

Start the unified portal:

```bash
python portal.py
```

| Route | Module |
|---|---|
| `/` | Mission Control |
| `/replay` | Agent Replay |
| `/what-if` | What-If Lab |
| `/human` | Human Decision Gate |

The application listens on `127.0.0.1:8770` for local access.

The dashboard can also be opened directly through
`dashboard/index.html` as an offline snapshot.

## Automated testing

Run the following commands from the `yourProjectCode` directory:

```bash
python test_offline.py
python test_travel_agent.py
python test_what_if.py
python test_human_review.py
python test_stress.py
python performance.py --runs 5
python ../../instructions_and_data/selfValidationTool/validate.py
```

| Test suite | Coverage |
|---|---|
| Offline regression | Original scenarios, fallback and invalid candidate IDs |
| Fault injection | Budget veto, correction, retry and three-round stop |
| What-If | Modified constraints, input validation and data integrity |
| Human review | Explicit consent, conditional approval, rejection and revalidation |
| Stress tests | Extreme constraints, budget boundaries, malformed model responses and repeated execution |
| Performance | Timing, repeatability, round limits and validation |
| Official validator | Quest trip plans and execution traces |

The fault-injection test regenerates the separate Stage 4
integration-test report.

## Continuous integration

GitHub Actions automatically runs:

- Python syntax checks.
- Offline regression tests.
- Fault-injection tests.
- What-if simulator tests.
- Human decision tests.
- Stress and edge-case tests.
- Offline performance measurements.
- Official submission validation.
- JavaScript syntax checks.
- Tracked official file integrity checks.

The CI workflow does not require an OpenAI API key.

## Reliability principles

- Hard constraints cannot be silently relaxed.
- Specialized agents can independently veto proposals.
- The orchestrator executes at most three rounds.
- Invalid model responses trigger deterministic fallback.
- Travel facts are derived from the supplied Quest dataset.
- Incomplete heuristic search is distinguished from proven infeasibility.
- Conditional human approval is recorded separately.
- Experimental runs preserve official submission files.

The official validator verifies submitted plan constraints and
the required structure of infeasible responses. It does not
independently prove that no feasible solution exists.

## Project structure

```text
yourProjectCode/
├── dashboard/
│   ├── index.html
│   ├── app.js
│   ├── data.js
│   ├── styles.css
│   ├── replay-flow.js
│   ├── replay-flow.css
│   └── what-if.html
├── human_decisions/
├── performance/
├── budget_agent.py
├── compliance_agent.py
├── planning_agent.py
├── travel_agent.py
├── candidate_search.py
├── data_store.py
├── llm_client.py
├── check_api.py
├── run.py
├── export_dashboard.py
├── human_review.py
├── what_if.py
├── portal.py
├── performance.py
├── test_budget_agent.py
├── test_compliance_agent.py
├── test_planning_agent.py
├── test_offline.py
├── test_travel_agent.py
├── test_what_if.py
├── test_human_review.py
├── test_stress.py
├── requirements.txt
├── .env.example
└── README.md
```

## Technology stack

- Python 3.14
- OpenAI API
- GPT-6.1 Terra and GPT-6 Luna
- HTML, CSS and JavaScript
- Python unittest
- Git and GitHub
- GitHub Actions
- Mermaid

## Security and data integrity

- API credentials remain in the local `.env` file.
- Only the `.env.example` configuration template is committed.
- Human review requires explicit acceptance of conditions.
- The local portal is restricted to loopback access.
- The official Quest data and saved outputs are preserved during
  simulations and offline benchmarks.

## Design

TripGuard AI uses a navy and pink visual theme inspired by
the Place-IL Academy color palette, while preserving its own
application identity.