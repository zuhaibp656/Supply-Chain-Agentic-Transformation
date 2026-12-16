#!/usr/bin/env python3
"""Validate modular CSS/JS files and sync index.html, css/, and js/ to docs/ and zipline_dist/.

Usage:
    python3 scripts/sync_portal_dist.py
"""
import pathlib
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
TARGETS = [ROOT / "docs", ROOT / "zipline_dist"]


def validate_css() -> None:
    css_files = sorted((ROOT / "css").glob("*.css"))
    assert css_files, "No CSS files found under css/"
    for f in css_files:
        text = f.read_text(encoding="utf-8")
        diff = text.count("{") - text.count("}")
        if diff != 0:
            raise SystemExit(f"CSS brace mismatch in {f.relative_to(ROOT)}: diff={diff}")
    print(f"[OK] {len(css_files)} CSS modules verified (balanced braces).")


def validate_js() -> None:
    js_files = sorted((ROOT / "js").rglob("*.js"))
    assert js_files, "No JS files found under js/"
    combined = []
    for f in js_files:
        res = subprocess.run(["node", "--check", str(f)], capture_output=True, text=True)
        if res.returncode != 0:
            raise SystemExit(f"JS syntax error in {f.relative_to(ROOT)}:\n{res.stderr}")
        combined.append(f.read_text(encoding="utf-8"))

    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as tmp:
        tmp.write("\n".join(combined))
        tmp_path = pathlib.Path(tmp.name)
    try:
        res = subprocess.run(["node", "--check", str(tmp_path)], capture_output=True, text=True)
        if res.returncode != 0:
            raise SystemExit(f"Combined JS check failed (duplicate top-level const/let?):\n{res.stderr}")
    finally:
        tmp_path.unlink(missing_ok=True)
    print(f"[OK] {len(js_files)} JS modules + combined bundle passed node --check.")


def sync_targets() -> None:
    for target in TARGETS:
        if not target.exists():
            continue
        shutil.copy2(ROOT / "index.html", target / "index.html")
        for sub in ("css", "js"):
            dst = target / sub
            if dst.exists():
                shutil.rmtree(dst)
            shutil.copytree(ROOT / sub, dst)
        print(f"[OK] Synced index.html, css/, js/ -> {target.relative_to(ROOT)}/")


if __name__ == "__main__":
    validate_css()
    validate_js()
    sync_targets()
