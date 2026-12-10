#!/usr/bin/env python3
"""In-Place Updater for all 37 Deployed Supply Chain Agents on Vertex AI Agent Engine
& Gemini Enterprise (`zuhaibp-ai`, `us-central1`).

Strictly updates each existing Reasoning Engine in-place via `.reasoning_engine_id`
(`agent_engines.get(existing).update(...)`) — never creates duplicate deployments.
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

# 6 agents whose display names were generalized — also refresh GE registration
RENAMED_IDS = {
    "promo_lift_simulator",
    "atp_order_promising_agent",
    "aisle_aligned_pallet_agent",
    "store_capacity_agent",
    "dynamic_markdown_agent",
    "food_waste_esg_copilot",
}


def update_one(agent_id: str) -> Tuple[str, int, str, float]:
    t0 = time.time()
    re_file = REPO_ROOT / "agents" / agent_id / ".reasoning_engine_id"
    if not re_file.exists():
        return agent_id, 0, "SKIP (no .reasoning_engine_id)", 0.0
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
    if agent_id not in RENAMED_IDS:
        cmd.append("--skip-ge")
    proc = subprocess.run(cmd, cwd=str(REPO_ROOT), capture_output=True, text=True)
    out = (proc.stdout or "") + ("\n" + proc.stderr if proc.stderr else "")
    return agent_id, proc.returncode, out, round(time.time() - t0, 1)


def main() -> None:
    meta = json.loads((REPO_ROOT / "deployment_metadata.json").read_text(encoding="utf-8"))
    deployed_ids: List[str] = [a["agent_id"] for a in meta.get("agents_deployed", []) if a.get("agent_id")]
    print(f"Syncing Argolis ADC & updating {len(deployed_ids)} existing Vertex AI Agent Engines in-place...", flush=True)
    sync_gcloud_db_to_argolis_adc(PROJECT)
    enable_apis(PROJECT)
    ensure_bucket(PROJECT, REGION, STAGING_BUCKET)
    ensure_bucket(PROJECT, REGION, MEDIA_BUCKET)

    ok: List[str] = []
    failed: List[str] = []
    with ThreadPoolExecutor(max_workers=6) as pool:
        futs = {pool.submit(update_one, aid): aid for aid in deployed_ids}
        done = 0
        for fut in as_completed(futs):
            done += 1
            aid, rc, log_out, secs = fut.result()
            tail = [ln.strip() for ln in log_out.splitlines() if ln.strip()][-2:]
            status = "OK" if rc == 0 else f"FAIL(rc={rc})"
            print(f"[{done:02d}/{len(deployed_ids)}] {aid}: {status} in {secs}s | {' | '.join(tail)}", flush=True)
            if rc == 0:
                ok.append(aid)
            else:
                failed.append(aid)

    # Single retry for any transient failures
    if failed:
        print(f"Retrying {len(failed)} failed updates sequentially...", flush=True)
        still_failed: List[str] = []
        for aid in failed:
            _, rc, log_out, secs = update_one(aid)
            tail = [ln.strip() for ln in log_out.splitlines() if ln.strip()][-2:]
            print(f"[RETRY] {aid}: {'OK' if rc == 0 else f'FAIL(rc={rc})'} in {secs}s | {' | '.join(tail)}", flush=True)
            if rc == 0:
                ok.append(aid)
            else:
                still_failed.append(aid)
        failed = still_failed

    print(f"\nSUMMARY: {len(ok)}/{len(deployed_ids)} updated in-place. Failed ({len(failed)}): {failed}", flush=True)
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
