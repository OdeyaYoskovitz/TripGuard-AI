import json
import os
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI


load_dotenv(Path(__file__).resolve().parent / ".env")


class LLMClient:
    def __init__(self):
        self.client = OpenAI(
            timeout=120,
            max_retries=2
        )

        self.planner_model = os.getenv(
            "PLANNER_MODEL", "gpt-6.1-terra"
        )

        self.review_model = os.getenv(
            "REVIEW_MODEL", "gpt-6-luna"
        )

    def generate_json(self, prompt, data, model=None):
        response = self.client.responses.create(
            model=model or self.planner_model,
            instructions=prompt + "\nReturn a JSON object only.",
            input="Return a valid JSON object.\n\n" + json.dumps(data, ensure_ascii=False),
            text={"format": {"type": "json_object"}},
            reasoning={"effort": "low"},
            max_output_tokens=8000,
            store=False
        )

        if response.status != "completed":
            raise RuntimeError(
                f"Incomplete response: {response.status}"
            )

        result = json.loads(response.output_text)

        if not isinstance(result, dict):
            raise ValueError("Expected a JSON object")

        return result
