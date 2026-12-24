# TripGuard AI — How to run

1. From this directory, create and activate a Python 3.14 virtual environment and install dependencies using `python -m pip install -r requirements.txt`.
2. Copy `.env.example` to `.env` and configure `OPENAI_API_KEY`, `PLANNER_MODEL=gpt-6.1-terra` and `REVIEW_MODEL=gpt-6-luna`.
3. Run `python run.py --scenario all` to generate all scenario outputs.
4. Run `python test_offline.py`, `python test_travel_agent.py` and `python ../../instructions_and_data/selfValidationTool/validate.py` to verify reliability.
5. Run `python export_dashboard.py` and open `dashboard/index.html`. For human approval, run `python human_review.py` and visit `http://127.0.0.1:8765`.