#!/usr/bin/env python3
"""Deploy all 23 remaining catalog Supply Chain Agents to Vertex AI Agent Engine
(with google-adk==2.9.2 exact parity) AND register them in Gemini Enterprise
(`gemini-enterprise-zuhaibp_1784012666241`) so all 60/60 agents are LIVE!
"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor, as_completed
import json
import os
from pathlib import Path
import socket
import subprocess
import sys
import time
from typing import List, Tuple

_orig_getaddrinfo = socket.getaddrinfo
socket.getaddrinfo = lambda host, port, family=0, type=0, proto=0, flags=0: _orig_getaddrinfo(
    host, port, socket.AF_INET, type, proto, flags
)
os.environ["GOOGLE_API_USE_CLIENT_CERTIFICATE"] = "false"

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "scripts"))
sys.path.insert(0, str(REPO_ROOT))

from deploy_to_gemini_enterprise import (  # noqa: E402
    enable_apis,
    ensure_bucket,
    sync_gcloud_db_to_argolis_adc,
)

PROJECT = "zuhaibp-ai"
REGION = "us-central1"
STAGING_BUCKET = f"{PROJECT}-agent-staging"
MEDIA_BUCKET = f"{PROJECT}-supply-chain-media"


def deploy_one(agent_id: str) -> Tuple[str, int, str, float]:
    t0 = time.time()
    cmd = [
        sys.executable,
        "-u",
        str(REPO_ROOT / "scripts" / "deploy_to_gemini_enterprise.py"),
        "--agent",
        agent_id,
        "--project",
        PROJECT,
        "--region",
        REGION,
        "--staging-bucket",
        STAGING_BUCKET,
        "--media-bucket",
        MEDIA_BUCKET,
    ]
    proc = subprocess.run(cmd, cwd=str(REPO_ROOT), capture_output=True, text=True)
    out = (proc.stdout or "") + ("\n" + proc.stderr if proc.stderr else "")
    return agent_id, proc.returncode, out, round(time.time() - t0, 1)


def main() -> None:
    cat = json.loads((REPO_ROOT / "data" / "supply_chain_catalog.json").read_text(encoding="utf-8"))
    dep = json.loads((REPO_ROOT / "deployment_metadata.json").read_text(encoding="utf-8"))
    dep_ids = {a["agent_id"] for a in dep.get("agents_deployed", [])}
    missing = [aid for aid in cat.get("agents", {}) if aid not in dep_ids]
    print(f"Deploying {len(missing)} remaining catalog agents to Vertex AI + Gemini Enterprise (8 workers)...", flush=True)

    sync_gcloud_db_to_argolis_adc(PROJECT)
    enable_apis(PROJECT)
    ensure_bucket(PROJECT, REGION, STAGING_BUCKET)
    ensure_bucket(PROJECT, REGION, MEDIA_BUCKET)

    ok: List[str] = []
    failed: List[str] = []
    with ThreadPoolExecutor(max_workers=8) as pool:
        futs = {pool.submit(deploy_one, aid): aid for aid in missing}
        for i, fut in enumerate(as_completed(futs), 1):
            aid, rc, log_out, secs = fut.result()
            tail = [ln.strip() for ln in log_out.splitlines() if ln.strip()][-2:]
            print(f"[{i:02d}/{len(missing)}] {aid}: {'OK' if rc==0 else f'FAIL({rc})'} in {secs}s | {' | '.join(tail)}", flush=True)
            (ok if rc == 0 else failed).append(aid)

    if failed:
        print(f"Retrying {len(failed)} failed deploys sequentially...", flush=True)
        still: List[str] = []
        for aid in failed:
            _, rc, log_out, secs = deploy_one(aid)
            tail = [ln.strip() for ln in log_out.splitlines() if ln.strip()][-2:]
            print(f"[RETRY] {aid}: {'OK' if rc==0 else f'FAIL({rc})'} in {secs}s | {' | '.join(tail)}", flush=True)
            (ok if rc == 0 else still).append(aid)
        failed = still

    print(f"\nSUMMARY: {len(ok)}/{len(missing)} newly deployed & registered in GE. Failed ({len(failed)}): {failed}", flush=True)
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
