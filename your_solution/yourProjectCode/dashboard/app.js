"use strict";

const DATA = window.TRIPGUARD_DATA;
const $ = id => document.getElementById(id);

const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
}[char]));

const money = value => value == null
    ? "N/A"
    : "₪" + Number(value).toLocaleString("en-US", {
        maximumFractionDigits: 2
    });

const cities = {
    ETH: "Eilat",
    ATH: "Athens",
    LON: "London"
};

const agents = {
    travel_agent: ["Orchestrator", "Coordination"],
    budget: ["Budget", "Cost verification"],
    compliance: ["Compliance", "Hard constraints"],
    planning: ["Planning", "Candidate selection"],
    human: ["Human", "Decision"]
};

const label = id => agents[id]?.[0] || id || "N/A";
const name = id => DATA.catalog[id] || id;

const badge = (text, state) =>
    `<span class="badge ${escape(state)}">${escape(text)}</span>`;

const stat = (title, value) =>
    `<div class="statline">
        <span>${escape(title)}</span>
        <strong>${escape(value)}</strong>
    </div>`;

const list = items =>
    `<ul class="clean-list">
        ${items.map(item =>
            `<li dir="auto">${escape(item)}</li>`
        ).join("")}
    </ul>`;

const progress = (value, limit, color = "") => {
    const percentage = limit > 0
        ? Math.min(100, Math.max(0, value / limit * 100))
        : 0;

    return `<div class="progress">
        <span class="${color}" style="width:${percentage}%"></span>
    </div>`;
};

const panel = (title, content) =>
    `<section class="panel">
        <h2>${escape(title)}</h2>
        ${content}
    </section>`;

if (!DATA?.runs?.length) {
    $("data-status").textContent = "Data unavailable";
    $("hero-subtitle").textContent =
        "Run export_dashboard.py to generate data.js.";

    throw new Error("Dashboard data is missing");
}

const tests = [
    {
        id: "retry_test",
        title: "Veto & recovery",
        description: "Injected cost error, then corrected"
    },
    {
        id: "stop_test",
        title: "Three-round limit",
        description: "Persistent error, safe termination"
    }
].filter(test => DATA.integration?.[test.id]?.trace?.length);

let selected = { type: "run", index: 0 };
let view = "overview";
let cursor = 0;
let timer = null;


/* Data access */

function currentRun() {
    return selected.type === "run"
        ? DATA.runs[selected.index]
        : null;
}

function currentTrace() {
    return currentRun()?.trace
        || DATA.integration[tests[selected.index].id].trace;
}

function sources(trace) {
    return trace
        .map(event => event.details?.selection_source)
        .filter(Boolean);
}

function metric(title, value, subtitle) {
    return `<div class="metric">
        <span class="metric-label">${escape(title)}</span>
        <strong class="metric-value">${escape(value)}</strong>
        <small>${escape(subtitle)}</small>
    </div>`;
}


/* Navigation */

function renderNavigation() {
    $("scenario-list").innerHTML = DATA.runs.map((run, index) => `
        <button
            class="nav-item ${
                selected.type === "run" &&
                selected.index === index ? "active" : ""
            }"
            data-run="${index}">
            <span class="nav-icon">
                ${escape(run.scenario.scenario_id.toUpperCase())}
            </span>
            <span class="nav-info">
                <strong dir="auto">
                    ${escape(
                        run.scenario.title.replace(/^תרחיש\s*\d+:\s*/, "")
                    )}
                </strong>
                <small>${escape(run.plan.status)}</small>
            </span>
        </button>
    `).join("");

    $("test-list").innerHTML = tests.map((test, index) => `
        <button
            class="nav-item ${
                selected.type === "test" &&
                selected.index === index ? "active" : ""
            }"
            data-test="${index}">
            <span class="nav-icon">T${index + 1}</span>
            <span class="nav-info">
                <strong>${escape(test.title)}</strong>
                <small>Simulated model</small>
            </span>
        </button>
    `).join("");

    document.querySelectorAll("[data-run]").forEach(button =>
        button.addEventListener("click", () =>
            select("run", Number(button.dataset.run))
        )
    );

    document.querySelectorAll("[data-test]").forEach(button =>
        button.addEventListener("click", () =>
            select("test", Number(button.dataset.test))
        )
    );
}

function renderHero() {
    const run = currentRun();

    if (run) {
        $("hero-eyebrow").textContent =
            "SCENARIO / " + run.scenario.scenario_id.toUpperCase();

        $("hero-title").textContent = run.scenario.title;
        $("hero-subtitle").textContent = run.scenario.story;

        $("hero-status").innerHTML =
            badge(run.plan.status.toUpperCase(), run.plan.status)
            + badge(
                run.validation.passed ? "VALIDATED" : "CHECK FAILED",
                run.validation.passed ? "passed" : "failed"
            );

    } else {
        const test = tests[selected.index];

        $("hero-eyebrow").textContent =
            "RELIABILITY LAB / SIMULATED MODEL";

        $("hero-title").textContent = test.title;
        $("hero-subtitle").textContent = test.description;

        const passed = DATA.integration[test.id].status === "passed";

        $("hero-status").innerHTML = badge(
            passed ? "TEST PASSED" : "TEST FAILED",
            passed ? "passed" : "failed"
        );
    }
}


/* Validation and budget */

function validationPanel(run) {
    const v = run.validation;

    const title = run.plan.status === "infeasible"
        ? "Infeasible output validation"
        : "Official validation";

    return panel(title,
        stat("Hard violations detected", v.failures.length)
        + stat("Advisory warnings", v.warnings.length)
        + stat("Result", v.passed ? "PASS" : "FAIL")
        + (v.failures.length ? list(v.failures) : "")
        + (v.warnings.length
            ? `<details>
                <summary>Warnings</summary>
                ${list(v.warnings)}
               </details>`
            : "")
        + (run.plan.status === "infeasible"
            ? `<p class="muted">
                Validation of the submitted infeasible response
                does not mean the original trip is feasible.
               </p>`
            : "")
    );
}

function budgetPanel(run) {
    const computed = run.validation.computed;
    const total = computed?.total ?? run.plan.budget.total;
    const limit = run.scenario.group_budget_ils;

    const categories = computed?.by_category
        || run.plan.budget.by_category
        || {};

    return panel("Budget verification", `
        <div class="budget-total">
            <strong>${money(total)}</strong>
            <span class="muted">/ ${money(limit)}</span>
        </div>

        ${progress(total, limit, total <= limit ? "green" : "amber")}

        <div class="statline">
            <span>Remaining budget</span>
            <strong>${money(limit - total)}</strong>
        </div>

        ${Object.entries(categories).map(([key, value]) => `
            <div class="bar-row">
                <div class="bar-label">
                    <span>${escape(key.replaceAll("_", " "))}</span>
                    <span>${money(value)}</span>
                </div>
                ${progress(value, total)}
            </div>
        `).join("")}
    `);
}

function travelerPanel(run) {
    const cost = run.validation.computed?.per_traveler || {};

    // Use the same scale for every traveler.
    const scale = Math.max(1, ...Object.values(cost));

    return panel("Individual cost",
        `<p class="muted">Common scale: ${money(scale)}</p>`

        + run.scenario.travelers.map(person => {
            const value = cost[person.id];
            const limit = person.personal_budget_ils;

            const color = limit != null
                ? (value <= limit ? "green" : "amber")
                : "";

            return `<div class="bar-row">
                <div class="bar-label">
                    <span dir="auto">${escape(person.name)}</span>
                    <span>${money(value)}</span>
                </div>

                ${progress(value || 0, scale, color)}

                <small>
                    ${limit != null
                        ? "Personal limit: " + money(limit)
                        : "No personal cap"}
                </small>
            </div>`;
        }).join("")
    );
}


/* Trip details */

function itinerary(plan) {
    return `<div class="schedule">
        ${plan.days.map(day => `
            <div class="day">
                <strong>${escape(day.date)}</strong>

                <div>
                    ${day.items.length
                        ? day.items.map(item => `
                            <div class="activity">
                                <span dir="auto">
                                    ${escape(name(item.activity_id))}
                                </span>
                                <small>
                                    ${escape(item.start)}–${escape(item.end)}
                                    · ${escape(item.traveler_ids.join(", "))}
                                </small>
                            </div>
                        `).join("")
                        : '<span class="muted">No scheduled activity</span>'
                    }
                </div>
            </div>
        `).join("")}
    </div>`;
}

function travelDetails(plan) {
    return `
        <details>
            <summary>Transport and accommodation</summary>

            ${plan.transport.map(t =>
                stat(t.date, name(t.transport_id))
            ).join("")}

            ${plan.lodging.map(h =>
                stat(
                    h.check_in + " → " + h.check_out,
                    name(h.hotel_id)
                )
            ).join("")}
        </details>

        <details>
            <summary>Daily itinerary</summary>
            ${itinerary(plan)}
        </details>

        <details>
            <summary>Recorded tradeoffs</summary>
            ${list(plan.tradeoffs.map(t =>
                [t.issue, t.decision, t.reason].join(" | ")
            ))}
        </details>
    `;
}


/* Overview */

function renderOverview() {
    const traces = DATA.runs.flatMap(run => run.trace);
    const allSources = sources(traces);

    const valid = DATA.runs.filter(
        run => run.validation.passed
    ).length;

    $("global-metrics").innerHTML =
        metric(
            "Validated scenarios",
            valid + "/" + DATA.runs.length,
            "Official Quest validator"
        )
        + metric(
            "AI selections",
            allSources.filter(s => s === "llm").length
                + "/" + allSources.length,
            "Actual scenario runs"
        )
        + metric(
            "Veto events",
            traces.filter(e => e.action === "veto").length,
            "Across all scenario runs"
        )
        + metric(
            "Agent team",
            "3 + 1",
            "Specialists + orchestrator"
        );

    const run = currentRun();

    if (!run) {
        $("overview-content").innerHTML = panel(
            "Fault injection test", `
                <div class="notice">
                    This test uses a simulated model.
                    It does not modify the challenge outputs
                    or consume API credits.
                </div>

                ${stat("Injected fault", DATA.integration.fault)}
                ${stat("Recorded messages", currentTrace().length)}
                ${stat(
                    "Rounds",
                    Math.max(...currentTrace().map(e => e.round))
                )}

                <button
                    class="button primary"
                    id="open-test-replay">
                    Inspect recorded test
                </button>
            `
        );

        $("open-test-replay").onclick = () => showView("replay");
        return;
    }

    const plan = run.plan;

    const summary = panel("Run summary",
        stat("Status", plan.status)
        + stat("Destination", cities[plan.destination] || "Not selected")
        + stat("Executed rounds", Math.max(...run.trace.map(e => e.round)))
        + stat("Trace events", run.trace.length)
        + stat(
            "Selection source",
            sources(run.trace).join(", ") || "No selection"
        )
    );

    let content = `
        <div class="columns">
            ${summary}
            ${validationPanel(run)}
        </div>
    `;

    if (plan.status === "feasible") {
        content = `
            <div class="columns">
                ${budgetPanel(run)}
                ${travelerPanel(run)}
            </div>
        ` + content;

        content += panel("Approved plan", travelDetails(plan));

    } else {
        content += panel(
            "Blocking constraints",
            list(plan.violated_constraints)
        );

        const alternatives = run.alternatives.map((entry, index) => {
            const p = entry.plan;

            return `<article class="alternative">
                <header>
                    <h3>
                        Option ${index + 1} ·
                        ${escape(cities[p.destination] || p.destination)}
                    </h3>
                    ${badge("PENDING", "pending")}
                </header>

                <strong>
                    ${money(entry.computed?.total ?? p.budget.total)}
                </strong>

                <p class="muted">
                    Relaxes: ${escape(p.relaxes.join(", "))}
                </p>

                <p>
                    ${badge(
                        entry.passed
                            ? "Verified conditionally"
                            : "Check failed",
                        entry.passed ? "passed" : "failed"
                    )}
                </p>

                ${travelDetails(p)}
            </article>`;
        }).join("");

        content += panel("Verified conditional alternatives", `
            <div class="alternative-grid">
                ${alternatives}
            </div>

            <div class="question" dir="auto">
                ${escape(plan.question_for_human)}
            </div>

            <p class="muted" style="margin-top:10px">
                No alternative has been authorized.
                This dashboard is a read-only execution record.
            </p>
        `);
    }

    $("overview-content").innerHTML = content;
}


/* Evaluation */

function renderEvaluation() {
    const baseline = DATA.baseline;

    const comparable = DATA.runs.filter(run =>
        baseline.some(b =>
            b.scenario_id === run.scenario.scenario_id
        )
    );

    const rows = baseline.map(b => {
        const final = DATA.runs.find(run =>
            run.scenario.scenario_id === b.scenario_id
        );

        const actual = b.computed?.total;

        const delta = actual != null && b.claimed_total != null
            ? b.claimed_total - actual
            : null;

        return `<tr>
            <td>${escape(b.name)}</td>

            <td>
                ${badge(
                    b.passed ? "PASS" : "FAIL",
                    b.passed ? "passed" : "failed"
                )}
                · ${b.failures.length}
            </td>

            <td>${money(b.claimed_total)}</td>
            <td>${money(actual)}</td>

            <td class="${delta ? "delta" : ""}">
                ${money(delta)}
            </td>

            <td>
                ${badge(
                    final?.validation.passed ? "PASS" : "FAIL",
                    final?.validation.passed ? "passed" : "failed"
                )}
            </td>
        </tr>`;
    }).join("");

    $("evaluation-content").innerHTML = `
        <div class="columns">
            ${panel("Single-agent baseline",
                stat("Recorded attempts", baseline.length)
                + stat(
                    "Validated attempts",
                    baseline.filter(b => b.passed).length
                )
            )}

            ${panel("Multi-agent result",
                stat("Comparable scenarios", comparable.length)
                + stat(
                    "Validated scenarios",
                    comparable.filter(r => r.validation.passed).length
                )
            )}
        </div>
    `

    + panel("Baseline vs multi-agent", `
        <p class="muted">
            Comparison uses the saved original outputs
            and the official validator.
            Repeated baseline attempts are listed separately.
        </p>

        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Baseline run</th>
                        <th>Result / failures</th>
                        <th>Claimed cost</th>
                        <th>Verified cost</th>
                        <th>Difference</th>
                        <th>Final result</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows || `
                        <tr>
                            <td colspan="6">No baseline files exported</td>
                        </tr>
                    `}
                </tbody>
            </table>
        </div>
    `)

    + panel("Baseline failure evidence",
        baseline.map(b => `
            <details>
                <summary>
                    ${escape(b.name)}
                    · ${b.failures.length} hard violations
                </summary>

                ${b.failures.length
                    ? list(b.failures)
                    : '<p class="muted">No hard violations detected.</p>'
                }
            </details>
        `).join("")
    )

    + panel("Integration tests",
        tests.map(t =>
            stat(t.title, DATA.integration[t.id].status.toUpperCase())
        ).join("")
        + `<p class="muted">
            Controlled fault injection with a simulated model.
           </p>`
    );
}


/* Agent replay */

function renderTimeline() {
    $("timeline").innerHTML = currentTrace().map((event, index) => `
        <button class="event-row" data-step="${index}">
            <span class="event-index">
                ${String(event.step).padStart(2, "0")}
            </span>

            <div>
                <div class="event-head">
                    <strong>${escape(label(event.agent))}</strong>

                    ${badge(
                        event.action.toUpperCase(),
                        event.action
                    )}
                </div>

                <p dir="auto">${escape(event.summary)}</p>
            </div>
        </button>
    `).join("");

    document.querySelectorAll("[data-step]").forEach(button =>
        button.addEventListener("click", () => {
            stopPlayback();
            setStep(Number(button.dataset.step));
        })
    );
}

function setStep(index) {
    const trace = currentTrace();

    if (!trace.length) return;

    cursor = Math.max(0, Math.min(trace.length - 1, index));

    const event = trace[cursor];

    $("replay-position").textContent =
        `Event ${cursor + 1} / ${trace.length}`;

    $("replay-slider").max = trace.length - 1;
    $("replay-slider").value = cursor;
    $("prev-step").disabled = cursor === 0;
    $("next-step").disabled = cursor === trace.length - 1;

    $("agent-strip").innerHTML = Object.entries(agents)
        .filter(([key]) => key !== "human")
        .map(([key, [title, subtitle]]) => `
            <div class="agent ${
                event.agent === key
                    ? "active"
                    : event.to === key ? "target" : ""
            }">
                <strong>${escape(title)}</strong>
                <small>${escape(subtitle)}</small>
            </div>
        `).join("");

    document.querySelectorAll("[data-step]").forEach(button =>
        button.classList.toggle(
            "active",
            Number(button.dataset.step) === cursor
        )
    );

    const active = $("timeline").querySelector(".active");

    if (view === "replay" && active) {
        active.scrollIntoView({ block: "nearest" });
    }

    const selectionSource = event.details?.selection_source;

    $("event-summary").innerHTML = `
        <div class="event-meta">
            ${badge(event.action.toUpperCase(), event.action)}
            <span class="muted">Round ${event.round}</span>
        </div>

        <h3 dir="auto">${escape(event.summary)}</h3>

        <div class="route">
            ${escape(label(event.from || event.agent))}
            →
            ${escape(label(event.to))}
        </div>

        ${selectionSource
            ? stat(
                "Selection source",
                selected.type === "test"
                    ? "Simulated model"
                    : selectionSource
              )
            : ""
        }

        ${event.details?.reason
            ? `<p dir="auto">${escape(event.details.reason)}</p>`
            : ""
        }
    `;

    $("event-json").textContent = JSON.stringify(event, null, 2);
}

function stopPlayback() {
    clearInterval(timer);
    timer = null;
    $("play-replay").textContent = "Play replay";
}

function showView(next) {
    stopPlayback();
    view = next;

    document.querySelectorAll(".tab").forEach(button =>
        button.classList.toggle(
            "active",
            button.dataset.view === view
        )
    );

    document.querySelectorAll(".view").forEach(section => {
        section.hidden = section.id !== view;
    });

    if (view === "replay") {
        setStep(cursor);
    }
}

function select(type, index) {
    stopPlayback();

    selected = { type, index };
    cursor = 0;

    renderNavigation();
    renderHero();
    renderOverview();
    renderTimeline();
    setStep(0);

    showView(type === "test" ? "replay" : view);
}


/* Event handlers */

document.querySelectorAll(".tab").forEach(button =>
    button.addEventListener("click", () =>
        showView(button.dataset.view)
    )
);

$("prev-step").onclick = () => {
    stopPlayback();
    setStep(cursor - 1);
};

$("next-step").onclick = () => {
    stopPlayback();
    setStep(cursor + 1);
};

$("replay-slider").oninput = event => {
    stopPlayback();
    setStep(Number(event.target.value));
};

$("play-replay").onclick = () => {
    if (timer) {
        stopPlayback();
        return;
    }

    if (cursor === currentTrace().length - 1) {
        setStep(0);
    }

    $("play-replay").textContent = "Pause";

    timer = setInterval(() => {
        if (cursor >= currentTrace().length - 1) {
            stopPlayback();
        } else {
            setStep(cursor + 1);
        }
    }, 750);
};


/* Initialization */

$("data-status").textContent =
    `${DATA.runs.length} recorded scenarios · Offline snapshot`;

$("snapshot-time").textContent =
    new Date(DATA.generated_at).toLocaleString();

renderEvaluation();
select("run", 0);