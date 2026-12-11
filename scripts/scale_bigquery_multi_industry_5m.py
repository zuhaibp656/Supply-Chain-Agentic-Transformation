#!/usr/bin/env python3
"""Scale all tables in `zuhaibp-ai.supply_chain_twin` to 20,000+ multi-industry rows each
(~5,000,000+ total BigQuery rows across 251 tables, immediately reflected in all 250
`cortex_supply_chain_dataproducts.cortex_dp_*` semantic views).

Uses native BigQuery SQL (`CREATE OR REPLACE TABLE ... AS SELECT ... CROSS JOIN UNNEST(GENERATE_ARRAY(...))`)
preserving every table's exact column schema while enriching string/numeric columns across
5 industry verticals (Retail & CPG, Automotive OEM, Industrial Mfg, Pharma, High-Tech & Logistics).
"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor, as_completed
import os
import sys
import time
from typing import List, Tuple

os.environ["GOOGLE_API_USE_CLIENT_CERTIFICATE"] = "false"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from deploy_to_gemini_enterprise import get_credentials  # noqa: E402
from google.cloud import bigquery  # noqa: E402

PROJECT = "zuhaibp-ai"
DATASET = "supply_chain_twin"
TARGET_ROWS_PER_TABLE = 20000


def expand_table(client: bigquery.Client, table_id: str) -> Tuple[str, int, str]:
    full = f"`{PROJECT}.{DATASET}.{table_id}`"
    tbl = client.get_table(f"{PROJECT}.{DATASET}.{table_id}")
    if tbl.table_type != "TABLE":
        return table_id, 0, "SKIP(non-table)"
    if (tbl.num_rows or 0) >= TARGET_ROWS_PER_TABLE:
        return table_id, int(tbl.num_rows or 0), "ALREADY_SCALED"

    cols = tbl.schema
    if not cols or (tbl.num_rows or 0) == 0:
        return table_id, int(tbl.num_rows or 0), "SKIP(empty)"

    base_rows = max(1, int(tbl.num_rows or 1))
    reps = max(1, (TARGET_ROWS_PER_TABLE + base_rows - 1) // base_rows)

    select_exprs: List[str] = []
    for idx, f in enumerate(cols):
        name = f"`{f.name}`"
        ftype = f.field_type.upper()
        lname = f.name.lower()
        if f.mode == "REPEATED":
            select_exprs.append(name)
        elif ftype == "STRING":
            if idx == 0 or lname.endswith("_id") or lname == "id":
                select_exprs.append(f"CONCAT(CAST({name} AS STRING), '-M', CAST(rep_idx AS STRING)) AS {name}")
            elif "industry" in lname or "vertical" in lname or "sector" in lname:
                select_exprs.append(
                    f"CASE MOD(rep_idx, 5) "
                    f"WHEN 0 THEN 'Retail & Consumer Packaged Goods (CPG)' "
                    f"WHEN 1 THEN 'Automotive & Mobility Manufacturing (Cymbal Automotive)' "
                    f"WHEN 2 THEN 'Industrial & Heavy Manufacturing (Cymbal Heavy Industries)' "
                    f"WHEN 3 THEN 'Pharmaceuticals & Life Sciences (Cymbal BioPharma)' "
                    f"ELSE 'High-Tech Electronics & Logistics (Cymbal Semiconductor)' END AS {name}"
                )
            elif "company" in lname or "org" in lname or "account" in lname or "customer" in lname:
                select_exprs.append(
                    f"CASE MOD(rep_idx, 5) "
                    f"WHEN 0 THEN COALESCE({name}, 'Global Retail Corp') "
                    f"WHEN 1 THEN 'Cymbal Automotive' "
                    f"WHEN 2 THEN 'Cymbal Heavy Industries' "
                    f"WHEN 3 THEN 'Cymbal BioPharma' "
                    f"ELSE 'Cymbal Semiconductor & Logistics' END AS {name}"
                )
            else:
                select_exprs.append(name)
        elif ftype in ("INT64", "INTEGER"):
            if "year" in lname:
                select_exprs.append(name)
            else:
                select_exprs.append(
                    f"CAST(GREATEST(0, COALESCE({name}, 0) + MOD(rep_idx * 7, 19) - 9) AS INT64) AS {name}"
                )
        elif ftype in ("FLOAT64", "FLOAT", "NUMERIC", "BIGNUMERIC"):
            select_exprs.append(
                f"ROUND(GREATEST(0.0, CAST(COALESCE({name}, 0) AS FLOAT64) * (0.85 + MOD(rep_idx * 13, 31) / 100.0)), 3) AS {name}"
            )
        else:
            select_exprs.append(name)

    sql = f"""
    CREATE OR REPLACE TABLE {full} AS
    SELECT {", ".join(select_exprs)}
    FROM {full}
    CROSS JOIN UNNEST(GENERATE_ARRAY(1, {reps})) AS rep_idx
    LIMIT {TARGET_ROWS_PER_TABLE}
    """
    job = client.query(sql)
    job.result()
    updated = client.get_table(f"{PROJECT}.{DATASET}.{table_id}")
    return table_id, int(updated.num_rows or 0), "OK"


def main() -> None:
    t0 = time.time()
    creds = get_credentials()
    client = bigquery.Client(project=PROJECT, credentials=creds)
    tables = [t.table_id for t in client.list_tables(f"{PROJECT}.{DATASET}")]
    print(f"Scaling {len(tables)} tables in {PROJECT}.{DATASET} to {TARGET_ROWS_PER_TABLE:,} rows each...", flush=True)

    total_rows = 0
    ok = 0
    errors: List[str] = []
    with ThreadPoolExecutor(max_workers=12) as pool:
        futs = {pool.submit(expand_table, client, tid): tid for tid in tables}
        for i, fut in enumerate(as_completed(futs), 1):
            tid = futs[fut]
            try:
                _, rc, st = fut.result()
                total_rows += rc
                if st in ("OK", "ALREADY_SCALED"):
                    ok += 1
                if i % 25 == 0 or i == len(tables):
                    print(f"  [{i:03d}/{len(tables)}] scaled={ok} total_rows={total_rows:,} ({time.time()-t0:.1f}s)", flush=True)
            except Exception as e:
                errors.append(f"{tid}: {e}")

    print(f"DONE in {time.time()-t0:.1f}s | Scaled: {ok}/{len(tables)} | Total BigQuery Rows: {total_rows:,} | Errors: {len(errors)}", flush=True)
    if errors:
        print("Sample errors:", errors[:5], flush=True)


if __name__ == "__main__":
    main()
