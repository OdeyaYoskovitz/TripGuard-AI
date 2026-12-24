# Compliance Agent

## Responsibility

Validate travel plans against the scenario constraints and the supplied travel dataset.

## Input

- Scenario JSON
- Proposed trip plan
- Explicitly authorized constraint relaxations

## Output

A structured validation report containing the approval status, detected violations and repair recommendations.

## Tools and data

- rules.json
- transport.json
- hotels.json
- activities.json
- Python constraint validation
- OpenAI Responses API for repair recommendations

## Guardrails

The agent cannot modify the proposed plan, invent dataset items or authorize constraint relaxations.

The AI recommendation cannot override the deterministic validation result.

## Veto authority

The agent can reject proposals that violate entry requirements, accessibility, dietary restrictions, opening hours, transportation schedules or traveler coverage.

## Test findings

The independent test identified the passport restriction and rejected a deliberately injected accessibility violation. This demonstrates that hard constraints can be enforced without relying on the language model's judgment.