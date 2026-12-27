"use strict";

(() => {
    const root = document.getElementById("agent-flow");
    const inspector = document.getElementById("event-json");

    if (!root || !inspector) return;

    const labels = {
        travel_agent: "Orchestrator",
        budget: "Budget",
        compliance: "Compliance",
        planning: "Planning",
        human: "Human approval"
    };

    const actionNames = {
        propose: "Proposal",
        approve: "Approval",
        veto: "Veto",
        revise: "Revision",
        escalate: "Escalation"
    };

    const nodes = [...root.querySelectorAll("[data-flow-node]")];
    const links = [...root.querySelectorAll("[data-flow-link]")];
    const roundButtons = [...root.querySelectorAll("[data-round]")];
    const jumpButtons = [...root.querySelectorAll("[data-jump]")];

    const route = root.querySelector("#flow-route");
    const summary = root.querySelector("#flow-summary");
    const kind = root.querySelector("#flow-action");
    const meta = root.querySelector("#flow-meta");

    function jumpTo(index) {
        if (index < 0) return;

        document.querySelector(`[data-step="${index}"]`)?.click();
    }

    function render() {
        if (!inspector.textContent.trim()) return;

        let event;

        try {
            event = JSON.parse(inspector.textContent);
        } catch {
            return;
        }

        const trace = currentTrace();
        const from = event.from || event.agent;
        const to = event.to;

        root.dataset.action = event.action;

        kind.textContent =
            actionNames[event.action] || event.action;

        route.textContent =
            (labels[from] || from || "N/A")
            + " → "
            + (labels[to] || to || "N/A");

        summary.textContent = event.summary;

        meta.textContent =
            `Round ${event.round} / 3 · Event ${event.step}`;

        nodes.forEach(node => {
            const id = node.dataset.flowNode;
            const sending = id === from;
            const receiving = id === to;

            node.classList.toggle("sending", sending);
            node.classList.toggle("receiving", receiving);

            node.querySelector(".flow-role").textContent =
                sending && receiving ? "PROCESSING"
                : sending ? "SENDER"
                : receiving ? "RECEIVER"
                : "";
        });

        links.forEach(link => {
            const id = link.dataset.flowLink;

            const connected =
                (from === "travel_agent" && to === id)
                || (to === "travel_agent" && from === id);

            link.classList.toggle("connected", connected);

            link.classList.toggle(
                "incoming",
                connected && from === id
            );
        });

        roundButtons.forEach(button => {
            const round = Number(button.dataset.round);

            const count = trace.filter(
                item => item.round === round
            ).length;

            button.disabled = count === 0;

            button.classList.toggle(
                "current",
                round === event.round
            );

            button.setAttribute(
                "aria-pressed",
                String(round === event.round)
            );

            button.querySelector("small").textContent =
                count ? `${count} events` : "Not used";
        });

        jumpButtons.forEach(button => {
            const count = trace.filter(
                item => item.action === button.dataset.jump
            ).length;

            button.disabled = count === 0;
            button.querySelector("span").textContent = count;
        });

        root.hidden = false;
        document.getElementById("agent-strip").hidden = true;
    }

    roundButtons.forEach(button => {
        button.addEventListener("click", () => {
            const round = Number(button.dataset.round);

            jumpTo(
                currentTrace().findIndex(
                    item => item.round === round
                )
            );
        });
    });

    jumpButtons.forEach(button => {
        button.addEventListener("click", () => {
            const trace = currentTrace();
            const action = button.dataset.jump;
            const event = JSON.parse(inspector.textContent);

            const current = trace.findIndex(
                item => item.step === event.step
            );

            const next = trace.findIndex(
                (item, index) =>
                    index > current && item.action === action
            );

            jumpTo(
                next >= 0
                    ? next
                    : trace.findIndex(
                        item => item.action === action
                    )
            );
        });
    });

    new MutationObserver(render).observe(inspector, {
        childList: true,
        characterData: true,
        subtree: true
    });

    render();
})();