# TripGuard AI | Setup and Execution

## 1. Environment Setup

Use Python 3.14.

From this directory, create a virtual environment.

```powershell
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install the dependencies:

```powershell
python -m pip install -r requirements.txt
```

## 2. API Configuration

For live AI functionality, copy `.env.example` to `.env` and configure:

```env
OPENAI_API_KEY=your_api_key
PLANNER_MODEL=gpt-6.1-terra
REVIEW_MODEL=gpt-6-luna
```

Never commit the `.env` file or API credentials.

The recorded dashboard, simulator and offline chat can be used without live API calls.

## 3. Launch the Application

```powershell
python portal.py
```

Open:

http://127.0.0.1:8770/

The portal provides access to:

| Page | Purpose |
|---|---|
| `/` | Mission Control dashboard |
| `/replay` | Agent execution replay |
| `/what-if` | Interactive constraint simulation |
| `/human` | Human approval and decision recording |
| `/chat` | Travel Chat |

The application is intended for local access.

## 4. Travel Chat

The chat provides two response modes:

- Offline: retrieves documented information without API calls.
- AI: generates focused explanations based on project data and displays supporting sources.

The chat supports free-text questions, follow-up questions and a floating expandable window.

If the model is unavailable or returns invalid data, the system uses an offline fallback.

The chat does not modify submitted trip plans or authorize bookings.

## 5. Generate Trip Plans

To generate outputs for all four scenarios:

```powershell
python run.py --scenario all
```

To run a specific scenario:

```powershell
python run.py --scenario s4
```

These commands regenerate scenario outputs.

## 6. Automated Tests

```powershell
python test_offline.py
python test_travel_agent.py
python test_what_if.py
python test_human_review.py
python test_stress.py
python test_chat_agent.py
```

Run the official Quest validator:

```powershell
python ../../instructions_and_data/selfValidationTool/validate.py
```

## 7. Performance Benchmark

```powershell
python performance.py --runs 5
```

The benchmark executes five offline runs per scenario and reports verification results, median execution time, agent rounds, events and vetoes.

These measurements represent offline execution rather than live API latency.

## 8. Reliability Principles

- Deterministic verification of hard constraints.
- Independent agent vetoes.
- Bounded planning iterations.
- Explicit human approval when required.
- Safe fallback during model failures.
- Source-based chat responses.
- Protection of original Quest data and submitted outputs during simulations.

## 9. Continuous Integration

GitHub Actions runs Python syntax checks, automated tests, performance benchmarks, JavaScript syntax checks and the official Quest validator.