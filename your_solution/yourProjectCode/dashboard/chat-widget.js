"use strict";

(() => {

    const params = new URLSearchParams(location.search);

    const isChatPage =
        location.pathname === "/chat";

    if (isChatPage) {

        if (params.get("embed") === "1") {

            document.body.classList.add(
                "tg-embedded"
            );
        }

        const sid = params.get("scenario");

        const select =
            document.getElementById("scenario");

        if (select && /^s[1-4]$/.test(sid || "")) {

            select.value = sid;

            select.dispatchEvent(
                new Event("change")
            );
        }

        return;
    }

    function currentScenario() {

        const active = document.querySelector(
            "#scenario-list .nav-item.active .nav-icon"
        );

        const select =
            document.getElementById("scenario");

        const candidate = (
            active?.textContent
            || select?.value
            || "s4"
        ).trim().toLowerCase();

        return /^s[1-4]$/.test(candidate)
            ? candidate
            : "s4";
    }

    const widget = document.createElement("div");

    widget.className = "tg-widget";

    const panel = document.createElement("section");

    panel.className = "tg-window";
    panel.id = "tg-chat-window";
    panel.hidden = true;

    panel.setAttribute(
        "aria-label",
        "חלון שיחה עם סוכן הנסיעות"
    );

    const bar = document.createElement("div");

    bar.className = "tg-window-bar";

    const title = document.createElement("strong");

    title.textContent = "Ask TripGuard AI";

    const actions = document.createElement("div");

    actions.className = "tg-window-actions";

    const full = document.createElement("button");
    full.type = "button";
    full.setAttribute("aria-pressed", "false");

    full.textContent = "מסך מלא";

    const close = document.createElement("button");

    close.type = "button";
    close.textContent = "−";

    close.setAttribute(
        "aria-label",
        "מזעור הצ'אט"
    );

    actions.append(full, close);

    bar.append(title, actions);

    const frame = document.createElement("iframe");

    frame.className = "tg-frame";

    frame.title = "צ'אט עם סוכן הנסיעות";

    panel.append(bar, frame);

    const launcher = document.createElement("button");

    launcher.className = "tg-launcher";
    launcher.type = "button";

    launcher.setAttribute(
        "aria-controls",
        panel.id
    );

    launcher.setAttribute(
        "aria-expanded",
        "false"
    );

    const icon = document.createElement("span");

    icon.className = "tg-launch-icon";
    icon.textContent = "TG";

    icon.setAttribute(
        "aria-hidden",
        "true"
    );

    const label = document.createElement("span");

    label.textContent = "צ'אט עם הסוכן";

    launcher.append(icon, label);

    widget.append(panel, launcher);

    document.body.append(widget);

    let loaded = false;
    let expanded = false;

    function syncLayout() {
        const body = frame.contentDocument?.body;
        if (body) {
            body.classList.toggle("tg-expanded", expanded);
        }
    }

    function setExpanded(value) {
        expanded = value;

        widget.classList.toggle(
            "tg-widget-expanded", expanded
        );

        full.textContent = expanded
            ? "חזרה לחלון קטן"
            : "מסך מלא";

        full.setAttribute(
            "aria-pressed", String(expanded)
        );

        syncLayout();
    }

    frame.addEventListener("load", syncLayout);

    full.addEventListener("click", () => {
        setExpanded(!expanded);
    });

    function toggle(open) {

        if (open && !loaded) {

            const sid = currentScenario();

            frame.src =
                "/chat?embed=1&scenario=" + sid;

            full.href =
                "/chat?scenario=" + sid;

            loaded = true;
        }

        if (!open) setExpanded(false);
        panel.hidden = !open;

        launcher.setAttribute(
            "aria-expanded",
            String(open)
        );

        label.textContent = open
            ? "מזעור צ'אט"
            : "צ'אט עם הסוכן";
    }

    launcher.addEventListener("click", () => {

        toggle(panel.hidden);
    });

    close.addEventListener("click", () => {

        toggle(false);

        launcher.focus({
            preventScroll: true
        });
    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape"
            && !panel.hidden
        ) {

            toggle(false);

            launcher.focus({
                preventScroll: true
            });
        }
    });

})();