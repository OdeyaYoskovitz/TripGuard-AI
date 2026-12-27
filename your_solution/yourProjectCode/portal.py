
"""Unified local interface for TripGuard AI."""

import json
from http.server import HTTPServer
from urllib.parse import urlsplit

import chat_agent
import human_review as review
import what_if

PORT = 8770
DASHBOARD = what_if.PROJECT / "dashboard"

ASSETS = {
    "/styles.css": "text/css",
    "/replay-flow.css": "text/css",
    "/data.js": "text/javascript",
    "/app.js": "text/javascript",
    "/replay-flow.js": "text/javascript",
    "/chat-widget.css": "text/css",
    "/chat-widget.js": "text/javascript",
}

NAV_ITEMS = (
    ("/", "מרכז הבקרה"),
    ("/replay", "פעילות הסוכנים"),
    ("/what-if", "מעבדת תרחישים"),
    ("/human", "החלטה אנושית"),
    ("/chat", "צ'אט עם הסוכן"),
)

NAV_STYLE = """
<style>
.portal-nav {
    direction: rtl;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    padding: 12px 20px;
    background: #222a49;
    border-bottom: 1px solid #414c72;
}

.portal-nav a {
    display: block;
    text-decoration: none;
    color: #bbc2d8;
    font: 600 14px/1.5 "Segoe UI", system-ui, sans-serif;
    padding: 9px 16px;
    border-radius: 8px;
    border: 1px solid transparent;
}

.portal-nav a:hover,
.portal-nav a:focus-visible {
    color: #f5f4fc;
    border-color: #f49ab5;
}

.portal-nav a[aria-current="page"] {
    background: #3a3051;
    border-color: #f49ab5;
    color: #f49ab5;
}

body.portal-page .topbar {
    position: static;
}

body.portal-page .sidebar {
    top: 0;
    height: 100vh;
}

@media(max-width: 720px) {
    .portal-nav {
        padding: 8px;
        gap: 5px;
    }

    .portal-nav a {
        padding: 7px 10px;
        font-size: 12px;
    }

    body.portal-page .sidebar {
        height: auto;
        position: static;
    }
}
</style>
"""

DASHBOARD_SCRIPT = """
<script>
document.addEventListener("DOMContentLoaded", () => {
    const replay = document.getElementById("replay");

    const overviewLink = document.querySelector(
        '.portal-nav a[href="/"]'
    );

    const replayLink = document.querySelector(
        '.portal-nav a[href="/replay"]'
    );

    if (!replay || !overviewLink || !replayLink) return;

    function syncNav() {
        overviewLink.removeAttribute("aria-current");
        replayLink.removeAttribute("aria-current");

        const active = replay.hidden
            ? overviewLink
            : replayLink;

        active.setAttribute("aria-current", "page");
    }

    if (location.pathname === "/replay") {
        document.querySelector(
            '.tab[data-view="replay"]'
        )?.click();
    }

    new MutationObserver(syncNav).observe(replay, {
        attributes: true,
        attributeFilter: ["hidden"]
    });

    syncNav();
});
</script>
"""


def add_navigation(page, active):
    links = []

    for path, label in NAV_ITEMS:
        current = (
            ' aria-current="page"'
            if path == active
            else ""
        )

        links.append(
            f'<a href="{path}"{current}>{label}</a>'
        )

    nav = (
        '<nav class="portal-nav" aria-label="ניווט ראשי">'
        + "".join(links)
        + '</nav>'
    )

    widget_assets = (
        '<link rel="stylesheet" href="/chat-widget.css">'
        '<script src="/chat-widget.js" defer></script>'
    )

    page = page.replace(
        "</head>",
        NAV_STYLE + widget_assets + "</head>",
        1
    )

    page = page.replace(
        "<body>",
        '<body class="portal-page">',
        1
    )

    page = page.replace(
        "</header>",
        "</header>" + nav,
        1
    )

    if active in ("/", "/replay"):
        page = page.replace(
            "</body>",
            DASHBOARD_SCRIPT + "</body>",
            1
        )

    return page.encode("utf-8")


class PortalHandler(what_if.Handler, review.ReviewHandler):

    def local_host(self):
        port = self.server.server_port

        return self.headers.get("Host") in (
            f"127.0.0.1:{port}",
            f"localhost:{port}",
        )

    def send_html(self, content, status=200):
        content = content.replace(
            'href="/"',
            'href="/human"'
        )

        page = review.document(content)

        self.respond(
            status,
            add_navigation(page, "/human"),
            "text/html"
        )

    def send_header(self, keyword, value):
        if (
            keyword.lower() == "location"
            and self.path == "/decision"
            and value == "/"
        ):
            value = "/human"

        super().send_header(keyword, value)

    def chat_request(self):
        origin = self.headers.get("Origin")

        if origin and origin != f"http://{self.headers.get('Host')}":
            return self.respond(
                403,
                {"error": "Local origin required."}
            )

        if self.headers.get_content_type() != "application/json":
            return self.respond(
                415,
                {"error": "JSON required."}
            )

        try:
            length = int(
                self.headers.get("Content-Length", "0")
            )

            if not 0 < length <= 8192:
                raise ValueError("Invalid request size.")

            payload = json.loads(
                self.rfile.read(length)
            )

            result = chat_agent.ask(payload)

        except (ValueError, TypeError) as error:
            return self.respond(
                400,
                {"error": str(error)}
            )

        except Exception:
            return self.respond(
                500,
                {"error": "Chat request failed safely."}
            )

        return self.respond(200, result)

    def do_GET(self):
        if not self.local_host():
            return self.respond(
                403,
                {"error": "Local access only."}
            )

        self.path = urlsplit(self.path).path

        if self.path in ("/", "/replay"):
            page = (
                DASHBOARD / "index.html"
            ).read_text(encoding="utf-8-sig")

            return self.respond(
                200,
                add_navigation(page, self.path),
                "text/html"
            )

        if self.path == "/what-if":
            page = (
                DASHBOARD / "what-if.html"
            ).read_text(encoding="utf-8-sig")

            return self.respond(
                200,
                add_navigation(page, "/what-if"),
                "text/html"
            )

        if self.path == "/chat":
            page = (
                DASHBOARD / "chat.html"
            ).read_text(encoding="utf-8-sig")

            return self.respond(
                200,
                add_navigation(page, "/chat"),
                "text/html"
            )

        if self.path == "/human":
            try:
                if self.server.session is None:
                    self.server.session = review.ReviewSession()

                return self.send_html(
                    self.server.session.page()
                )

            except (ValueError, OSError, KeyError, TypeError):
                return self.send_html(
                    '<section class="panel">'
                    '<h1>מסך ההחלטה אינו זמין</h1>'
                    '<p>יש לוודא שקיימים תוצרי S4 תקינים.</p>'
                    '</section>',
                    409
                )

        if self.path in ASSETS:
            try:
                content = (
                    DASHBOARD / self.path[1:]
                ).read_bytes()

            except OSError:
                return self.respond(
                    404,
                    {"error": "File not found."}
                )

            return self.respond(
                200,
                content,
                ASSETS[self.path]
            )

        if self.path == "/api/scenarios":
            return what_if.Handler.do_GET(self)

        return self.respond(
            404,
            {"error": "Not found."}
        )

    def do_POST(self):
        if not self.local_host():
            return self.respond(
                403,
                {"error": "Local access only."}
            )

        self.path = urlsplit(self.path).path

        if self.path == "/api/simulate":
            return what_if.Handler.do_POST(self)

        if self.path == "/api/chat":
            return self.chat_request()

        if self.path == "/decision":
            if self.server.session is None:
                return self.send_html(
                    '<section class="panel">'
                    '<p>פתחי תחילה את מסך ההחלטה.</p>'
                    '<a href="/human">מעבר למסך ההחלטה</a>'
                    '</section>',
                    400
                )

            return review.ReviewHandler.do_POST(self)

        return self.respond(
            404,
            {"error": "Not found."}
        )


if __name__ == "__main__":
    with HTTPServer(
        ("127.0.0.1", PORT),
        PortalHandler
    ) as server:

        server.session = None

        print(f"TripGuard AI: http://127.0.0.1:{PORT}/")
        print("Local access only. Press Ctrl+C to stop.")

        try:
            server.serve_forever()

        except KeyboardInterrupt:
            print("\nTripGuard AI stopped.")
