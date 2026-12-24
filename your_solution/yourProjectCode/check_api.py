import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(timeout=30, max_retries=2)

response = client.responses.create(
    model=os.getenv("PLANNER_MODEL", "gpt-6.1-terra"),
    input="Reply with exactly: API_OK",
    max_output_tokens=128,
    reasoning={"effort": "none"},
    store=False
)

print(response.output_text)