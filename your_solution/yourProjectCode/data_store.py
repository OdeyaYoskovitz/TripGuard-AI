import json
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parent
REPO_ROOT = PROJECT_DIR.parents[1]
DATA_ROOT = REPO_ROOT / "instructions_and_data"


def load_json(path):
    with open(path, encoding="utf-8-sig") as file:
        return json.load(file)


class DataStore:
    def __init__(self):
        data_dir = DATA_ROOT / "data"

        self.transport = self._index(data_dir / "transport.json")
        self.hotels = self._index(data_dir / "hotels.json")
        self.activities = self._index(data_dir / "activities.json")
        self.rules = load_json(data_dir / "rules.json")

    @staticmethod
    def _index(path):
        items = load_json(path)
        indexed = {item["id"]: item for item in items}

        if len(indexed) != len(items):
            raise ValueError(f"Duplicate IDs in {path.name}")

        return indexed

    def load_scenario(self, scenario_id):
        if scenario_id not in {"s1", "s2", "s3", "s4"}:
            raise ValueError(f"Unknown scenario: {scenario_id}")

        return load_json(
            DATA_ROOT / "scenarios" / f"{scenario_id}.json"
        )

    def context_for(self, city):
        return {
            "transport": [
                item for item in self.transport.values()
                if item["city"] == city
            ],
            "hotels": [
                item for item in self.hotels.values()
                if item["city"] == city
            ],
            "activities": [
                item for item in self.activities.values()
                if item["city"] == city
            ],
            "rules": self.rules
        }


if __name__ == "__main__":
    store = DataStore()

    print("Transport:", len(store.transport))
    print("Hotels:", len(store.hotels))
    print("Activities:", len(store.activities))
    print("Scenario:", store.load_scenario("s1")["title"])