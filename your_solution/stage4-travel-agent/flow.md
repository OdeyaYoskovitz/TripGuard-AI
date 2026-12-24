# תרשים זרימה

```mermaid
flowchart TD
    S["Scenario Input"] --> TA["Travel Agent"]
    TA --> B["Budget Agent: Limits"]
    B --> C["Compliance Agent: Screening"]
    C --> LB["Budget Agent: Lower Bound"]

    LB --> Q{"Eligible Destinations?"}

    Q -->|Yes| P["Planning Agent"]
    P --> V["Budget and Compliance Reviews"]

    V --> OK{"Both Approved?"}

    OK -->|Yes| F["Feasible Trip Plan"]
    OK -->|No| R{"Rounds Remaining?"}

    R -->|Yes| FB["Orchestrator: Forward Feedback"]
    FB --> P

    R -->|No| STOP["Stop: Human Review"]

    Q -->|No| I["Proven Infeasible"]
    I --> A["Generate Conditional Alternatives"]
    A --> AV["Independent Alternative Reviews"]
    AV --> H["Question for Human"]

    classDef core fill:#1e40af,stroke:#60a5fa,color:white
    classDef success fill:#166534,stroke:#4ade80,color:white
    classDef warning fill:#92400e,stroke:#fbbf24,color:white

    class TA core
    class F success
    class I,H,STOP warning
```