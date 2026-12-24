
# TripGuard AI - Team Architecture

```mermaid
flowchart TD
    S[Scenario JSON] --> O[Orchestrator]

    O <-->|Budget limits and validation| B[Budget Agent]
    O <-->|Constraints and validation| C[Compliance Agent]
    O <-->|Proposal and revision| P[Planner Agent]

    D[(Travel Dataset)] --> B
    D --> C
    D --> P

    O --> T[(Execution Trace)]
    O -->|Approved| R[Trip Plan]
    O -->|Infeasible| H[Human Decision]
```

ה-Orchestrator מנהל את סדר העבודה, מעביר הצעות לבדיקה ומחזיר הצעות שנפסלו לתיקון.

הסוכנים אינם מתקשרים ישירות זה עם זה. כל התקשורת עוברת דרך ה-Orchestrator ונרשמת ביומן הריצה.
