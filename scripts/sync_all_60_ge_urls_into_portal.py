#!/usr/bin/env python3
"""Sync all live Gemini Enterprise URLs from `deployment_metadata.json` into
`AGENT_GE_URLS` inside `index.html` (and copy verbatim to `docs/` & `zipline_dist/`),
validate JS syntax via `node --check`, and rebuild the ultra-clean Playbook HTML.
"""
from __future__ import annotations

import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent.parent
GE_CID = "47d2d150-f788-4afc-af12-df8dd05ed34a"


def main() -> None:
    meta = json.loads((ROOT / "deployment_metadata.json").read_text(encoding="utf-8"))
    html_path = ROOT / "index.html"
    html = html_path.read_text(encoding="utf-8")

    m = re.search(r"(const AGENT_GE_URLS = )(\{[^\n]+\})(;)", html)
    if not m:
        raise RuntimeError("Could not locate `const AGENT_GE_URLS = {...};` in index.html")

    ge_urls = json.loads(m.group(2))
    added = 0
    for entry in meta.get("agents_deployed", []):
        aid = entry.get("agent_id")
        ge_full = entry.get("gemini_enterprise_agent", "")
        if aid and ge_full:
            ge_short = ge_full.split("/")[-1]
            url = f"https://vertexaisearch.cloud.google.com/home/cid/{GE_CID}/r/agent/{ge_short}/session/-?mods="
            if ge_urls.get(aid) != url:
                added += 1
            ge_urls[aid] = url

    new_line = m.group(1) + json.dumps(ge_urls, separators=(",", ":")) + m.group(3)
    html = html[: m.start()] + new_line + html[m.end() :]

    # Validate inline JS syntax
    for idx, sc in enumerate(re.findall(r"<script(?![^>]*src=)[^>]*>(.*?)</script>", html, flags=re.DOTALL | re.IGNORECASE)):
        if not sc.strip():
            continue
        with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as tmp:
            tmp.write(sc)
            tp = tmp.name
        r = subprocess.run(["node", "--check", tp], capture_output=True, text=True)
        Path(tp).unlink(missing_ok=True)
        if r.returncode != 0:
            raise RuntimeError(f"JS syntax error in script #{idx}: {r.stderr}")

    html_path.write_text(html, encoding="utf-8")
    for dest in [ROOT / "docs" / "index.html", ROOT / "zipline_dist" / "index.html"]:
        if dest.parent.exists():
            dest.write_text(html, encoding="utf-8")

    print(f"✅ Synced AGENT_GE_URLS ({len(ge_urls)} total live GE links, {added} newly added/updated) into index.html + docs/ + zipline_dist/ — JS verified!")

    # Rebuild Playbook with all live links
    subprocess.run([sys.executable, str(ROOT / "scripts" / "rebuild_simplified_playbook.py")], check=True)


if __name__ == "__main__":
    main()
