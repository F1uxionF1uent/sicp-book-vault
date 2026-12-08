"""Serve the built artifact with GitHub Pages-style extensionless URLs."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
from urllib.parse import urlsplit

build = Path(__file__).resolve().parents[2] / ".quartz-build"
base = urlsplit("https://" + json.loads((build / "site-runtime.json").read_text())["baseUrl"]).path.rstrip("/")


class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, request_path):
        route = urlsplit(request_path).path
        if base:
            if route == base:
                route = "/"
            elif route.startswith(base + "/"):
                route = route[len(base):]
            else:
                return str(build / "public" / ".missing")
        path = Path(super().translate_path(route))
        html = Path(str(path) + ".html")
        return str(html if not path.exists() and html.is_file() else path)


if __name__ == "__main__":
    print(f"http://localhost:8080{base}/", flush=True)
    ThreadingHTTPServer(("127.0.0.1", 8080), partial(Handler, directory=build / "public")).serve_forever()
