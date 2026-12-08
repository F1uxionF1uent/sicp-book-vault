"""Configure the disposable Quartz build while leaving the vault untouched."""
import json
import os
from pathlib import Path
import sys
from urllib.parse import urlsplit

build = Path(sys.argv[1])
settings = json.loads(Path("site.json").read_text())
repo = os.getenv("GITHUB_REPOSITORY", "")
owner, _, name = repo.partition("/")
default_host = owner.lower() + ".github.io"
default_url = default_host + ("/" + name if name.lower() != default_host else "")
url = settings.get("baseUrl") or os.getenv("PAGES_BASE_URL") or (default_url if repo else "localhost:8080")
url = url.removeprefix("https://").removeprefix("http://").rstrip("/")
if not urlsplit("https://" + url).netloc or any(c in url for c in " ?#"):
    raise ValueError("Invalid site.json baseUrl")
vault = build / "content"
route = "wiki-review"
while (vault / (route + ".md")).exists() or (vault / route).exists():
    route += "-tools"
(vault / (route + ".md")).write_text("---\ntitle: دفتر بازبینی\n---\n")
if not (vault / "index.md").exists():
    (vault / "index.md").write_text("---\ntitle: " + json.dumps(settings["title"], ensure_ascii=False) + "\n---\n\nصفحه‌ها را از فهرست باز کن یا با جست‌وجو پیدا کن.\n")
info = dict(title=settings["title"], baseUrl=url, review=route, repository=repo,
            revision=os.getenv("GITHUB_SHA") or os.getenv("GITHUB_REF_NAME") or "main",
            generatedHome=not Path("content/index.md").exists())
(build / "site-runtime.json").write_text(json.dumps(info, ensure_ascii=False))
config = build / "quartz.config.yaml"
config.write_text(config.read_text().replace('"SITE_TITLE"', json.dumps(settings["title"], ensure_ascii=False)).replace('"SITE_BASE_URL"', json.dumps(url)))
