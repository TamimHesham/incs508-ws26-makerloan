"""Build the source download and standalone Sites Worker."""
import base64
import json
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
OUTPUT = ROOT / "build"
MEDIA_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".webp": "image/webp",
    ".zip": "application/zip",
}
static = sorted(p for p in DIST.iterdir() if p.suffix in MEDIA_TYPES and p.suffix != ".zip")
download = DIST / "makerloan-source.zip"
with ZipFile(download, "w", ZIP_DEFLATED) as archive:
    for path in static:
        archive.write(path, path.relative_to(ROOT))
    sources = [".gitignore", "README.md", "AI-USE-NOTE.md", "worker/server.js", "drizzle/0000_demo_state.sql", "scripts/build.py", "scripts/serve-local.mjs", "tests/test_api.py", "tests/test_browser.py"]
    for name in sources:
        archive.write(ROOT / name, name)

assets = {
    "/" + path.name: (MEDIA_TYPES[path.suffix], base64.b64encode(path.read_bytes()).decode("ascii"))
    for path in [*static, download]
}
output = OUTPUT / "server" / "index.js"
output.parent.mkdir(parents=True, exist_ok=True)
bundle = (
    (DIST / "rules.js").read_text()
    + "\nconst assets = " + json.dumps(assets, separators=(",", ":")) + ";\n"
    + (ROOT / "worker" / "server.js").read_text()
)
output.write_text(bundle)
site_output = DIST / "server" / "index.js"
site_output.parent.mkdir(parents=True, exist_ok=True)
site_output.write_text(bundle)
