from copy import deepcopy

from budget_agent import BudgetAgent
from compliance_agent import ComplianceAgent
from planning_agent import PlanningAgent


MAX_ROUNDS = 3


class TravelAgent:
    def __init__(self, store, llm):
        self.budget = BudgetAgent(store, llm)
        self.compliance = ComplianceAgent(store, llm)
        self.planning = PlanningAgent(store, llm)
        self.trace = []

    def log(
        self, agent, action, summary,
        round_no, to=None, **details
    ):
        self.trace.append({
            "step": len(self.trace) + 1,
            "agent": agent,
            "action": action,
            "summary": summary,
            "round": round_no,
            "from": agent,
            "to": to or "travel_agent",
            "details": details
        })

    def screen(self, scenario, round_no, relaxes=()):
        scope = {"relaxes": list(relaxes)}

        self.log(
            "travel_agent", "propose",
            "בקשת מסגרת תקציב",
            round_no, "budget", **scope
        )

        limits = self.budget.limits(scenario)

        self.log(
            "budget", "propose",
            "מסגרת התקציב הקבוצתי והאישי",
            round_no, limits=limits, **scope
        )

        self.log(
            "travel_agent", "propose",
            "בדיקת היעדים המותרים",
            round_no, "compliance",
            destinations=scenario["destinations_allowed"],
            **scope
        )

        compliance = self.compliance.preflight(
            scenario, relaxes=relaxes
        )

        for city, reasons in compliance["rejected_destinations"].items():
            self.log(
                "compliance", "veto",
                f"יעד {city} נפסל לפי אילוצי התרחיש",
                round_no,
                destination=city,
                violations=reasons,
                **scope
            )

        eligible = compliance["eligible_destinations"]

        self.log(
            "compliance",
            "approve" if eligible else "propose",
            "תוצאת בדיקת הכניסה",
            round_no, destinations=eligible, **scope
        )

        self.log(
            "travel_agent", "propose",
            "בדיקת חסם תחתון לעלות",
            round_no, "budget",
            destinations=eligible, **scope
        )

        budget = self.budget.preflight(
            scenario, eligible, relaxes
        )

        for city, reason in budget["rejected_destinations"].items():
            self.log(
                "budget", "veto",
                f"יעד {city} נפסל בבדיקת העלות המקדימה",
                round_no,
                destination=city,
                violation=reason,
                **scope
            )

        destinations = budget["eligible_destinations"]

        self.log(
            "budget",
            "approve" if destinations else "propose",
            "תוצאת סינון תקציבי מקדים בלבד",
            round_no,
            destinations=destinations,
            lower_bounds=budget["lower_bounds"],
            **scope
        )

        if (
            compliance["rejected_destinations"]
            or budget["rejected_destinations"]
        ):
            self.log(
                "travel_agent", "revise",
                "הסרת יעדים שנפסלו",
                round_no, "planning",
                destinations=destinations,
                **scope
            )

        return destinations, compliance, budget

    def attempt(
        self, scenario, destinations, round_no,
        relaxes=(), excluded=(), feedback=None
    ):
        scope = {"relaxes": list(relaxes)}

        self.log(
            "travel_agent",
            "revise" if feedback else "propose",
            "בקשת הצעת מסלול",
            round_no, "planning",
            destinations=destinations,
            excluded=list(excluded),
            feedback=feedback or [],
            **scope
        )

        result = self.planning.propose(
            scenario,
            destinations,
            relaxes=relaxes,
            excluded=excluded,
            feedback=feedback
        )

        if result["status"] != "proposed":
            self.log(
                "planning", "propose",
                "החיפוש לא יצר מועמד",
                round_no, result=result, **scope
            )

            return None, None, []

        plan = result["plan"]

        self.log(
            "planning",
            "revise" if feedback else "propose",
            "הצעת מסלול מתוך המועמדים",
            round_no,
            candidate_id=result["candidate_id"],
            selection_source=result["selection_source"],
            candidate_count=result["candidate_count"],
            reason=result["reason"],
            plan=plan,
            fallback_reason=result.get("fallback_reason"),
            **scope
        )

        reports = []

        for name, agent in (
            ("budget", self.budget),
            ("compliance", self.compliance)
        ):
            self.log(
                "travel_agent", "propose",
                "בקשת בדיקה עצמאית",
                round_no, name,
                candidate_id=result["candidate_id"],
                **scope
            )

            report = agent.review(
                scenario, plan, relaxes
            )

            reports.append(report)

            self.log(
                name,
                report["status"],
                "אישור הבדיקה"
                if report["status"] == "approve"
                else "פסילת ההצעה",
                round_no,
                report=report,
                **scope
            )

        violations = [
            r for r in reports
            if r["status"] != "approve"
        ]

        if violations:
            return None, result["candidate_id"], violations

        return plan, result["candidate_id"], []

    def run(self, scenario):
        self.trace = []

        self.log(
            "travel_agent", "propose",
            "פתיחת משימת תכנון",
            1, scenario_id=scenario["scenario_id"]
        )

        destinations, compliance, budget = self.screen(
            scenario, 1
        )

        if not destinations:
            return self.escalate(
                scenario, compliance, budget
            )

        excluded, feedback = [], []

        for round_no in range(1, MAX_ROUNDS + 1):
            plan, candidate_id, feedback = self.attempt(
                scenario,
                destinations,
                round_no,
                excluded=excluded,
                feedback=feedback
            )

            if plan is not None:
                self.log(
                    "travel_agent", "approve",
                    "התוכנית עברה את שתי הבדיקות העצמאיות",
                    round_no,
                    total=plan["budget"]["total"]
                )

                return plan, self.trace

            if candidate_id:
                excluded.append(candidate_id)

            if not feedback:
                break

        # An incomplete search is not proof of infeasibility.
        self.log(
            "travel_agent", "escalate",
            "החיפוש הסתיים ללא תוכנית מאושרת",
            round_no, "human"
        )

        raise RuntimeError(
            "Search exhausted without proof of infeasibility; "
            "human review required."
        )

    def escalate(self, scenario, compliance, budget):
        reasons = []
        codes = set()

        names = {
            t["id"]: t["name"]
            for t in scenario["travelers"]
        }

        for city, violations in compliance["rejected_destinations"].items():
            for violation in violations:
                code = violation["code"]
                codes.add(code)

                if code == "abroad_only":
                    reasons.append(
                        f"{city}: היעד בארץ בניגוד לדרישת ההנהלה."
                    )

                elif code == "passport":
                    name = names.get(
                        violation.get("traveler_id"),
                        "מטייל"
                    )

                    reasons.append(
                        f"{city}: תוקף הדרכון של {name} אינו מספיק. "
                        f"{violation['message']}"
                    )

                else:
                    reasons.append(
                        f"{city}: {violation['message']}"
                    )

        for city, violation in budget["rejected_destinations"].items():
            codes.add(violation["code"])

            if violation["code"] == "budget":
                reasons.append(
                    f"{city}: חסם תחתון לעלות "
                    f"{violation['lower_bound']:.0f} ש״ח, "
                    f"מעל לתקציב {violation['limit']} ש״ח."
                )

            else:
                reasons.append(
                    f"{city}: {violation['message']}"
                )

        self.log(
            "travel_agent", "escalate",
            "כל היעדים נפסלו באילוצים הכרחיים",
            1, "human", violations=reasons
        )

        alternatives = []

        options = [
            (
                "passport",
                "חידוש דרכון ואימות תוקפו לפני הנסיעה"
            ),
            (
                "abroad_only",
                "אישור הנהלה ליעד בארץ"
            ),
            (
                "budget",
                "אישור הגדלת מסגרת התקציב הקבוצתית והאישית"
            )
        ]

        round_no = 1

        for relaxation, description in options:
            if relaxation not in codes or round_no >= MAX_ROUNDS:
                continue

            round_no += 1

            self.log(
                "travel_agent", "revise",
                f"בדיקת חלופה מותנית: {description}",
                round_no, "planning",
                relaxes=[relaxation]
            )

            eligible, _, _ = self.screen(
                scenario,
                round_no,
                relaxes=(relaxation,)
            )

            if not eligible:
                continue

            plan, _, feedback = self.attempt(
                scenario,
                eligible,
                round_no,
                relaxes=(relaxation,)
            )

            if plan is None:
                continue

            alternative = deepcopy(plan)
            alternative["relaxes"] = [relaxation]

            alternative["tradeoffs"].append({
                "issue": "שינוי אילוץ מקורי",
                "decision": description,
                "reason": (
                    "חלופה היפותטית בלבד, מותנית באישור אנושי."
                )
            })

            if relaxation == "passport":
                alternative["tradeoffs"].append({
                    "issue": "עלות חידוש דרכון",
                    "decision": "אינה נכללת בסכום",
                    "reason": "מחיר החידוש אינו מופיע בחבילת הנתונים."
                })

            alternatives.append(alternative)

            self.log(
                "travel_agent", "propose",
                "חלופה מלאה שעברה בדיקה תחת תנאי מפורש",
                round_no, "human",
                relaxes=[relaxation],
                total=alternative["budget"]["total"]
            )

        if len(alternatives) < 2:
            raise RuntimeError(
                "Could not construct two verified alternatives."
            )

        descriptions = dict(options)

        choices = " או ".join(
            f"{descriptions[a['relaxes'][0]]} "
            f"({a['destination']}, {a['budget']['total']:.0f} ש״ח)"
            for a in alternatives
        )

        question = f"נועה, איזו חלופה תרצי לאשר: {choices}?"

        self.log(
            "travel_agent", "escalate",
            "ממתין להחלטת נועה; שום חלופה לא אושרה לביצוע",
            round_no, "human",
            question=question
        )

        return {
            "scenario_id": scenario["scenario_id"],
            "status": "infeasible",
            "violated_constraints": reasons,
            "alternatives": alternatives,
            "question_for_human": question
        }, self.trace