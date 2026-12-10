#!/usr/bin/env python3
"""Multi-Industry Demo Data Enrichment & Cross-Industry Agent Generalization Engine.

Upgrades ALL 67 Supply Chain ADK agents under `agents/` so every agent works
authentically across 5 major enterprise verticals (not just Retail & CPG):
  1. Retail & Consumer Packaged Goods (CPG / FMCG)
  2. Automotive & Mobility Manufacturing (Cymbal Automotive OEM)
  3. Industrial & Heavy Manufacturing (Steel, Cement & Precision Machinery)
  4. Pharmaceuticals & Life Sciences (Cymbal BioPharma)
  5. High-Tech Electronics, E-Commerce & Logistics (Cymbal Cloud Hardware & Freight)

What this script does deterministically (idempotent — safe to re-run):
  1. Enriches `fixtures/master/xyz_enterprise_backbone.json` across all 67 agents
     with multi-industry facilities, materials, suppliers, customers, carriers,
     and golden threads while keeping all original records intact.
  2. Enriches all 270 JSON fixture tables under `agents/*/fixtures/tables/*.json`
     from 32 rows -> 80 rows (+48 schema-exact multi-industry rows per table:
     12 Automotive OEM, 12 Industrial Manufacturing, 12 Pharma & Life Sciences,
     12 High-Tech & Logistics) preserving exact column schemas, numeric ranges,
     and ID patterns so every tool and solver works seamlessly.
  3. Appends a concise CROSS-INDUSTRY & ORGANIZATION-ADAPTIVE OPERATING PROTOCOL
     to every agent's `_INSTRUCTION` in `agents/*/app/agent.py`.
  4. Generalizes the 6 retail-biased canonical agent display names in
     `data/supply_chain_catalog.json` and `deployment_metadata.json` so internal
     agent names remain universal while Enterprise Twins rename them per customer.
"""

from __future__ import annotations

import copy
import hashlib
import json
from pathlib import Path
import re
from typing import Any, Dict, List, Tuple

ROOT = Path(__file__).resolve().parent.parent
AGENTS_DIR = ROOT / "agents"
CATALOG_PATH = ROOT / "data" / "supply_chain_catalog.json"
DEPLOY_META_PATH = ROOT / "deployment_metadata.json"

TARGET_ROWS_PER_TABLE = 80

# 6 retail/CPG-named catalog agents -> universal industry-agnostic internal names
GENERIC_AGENT_RENAMES: Dict[str, str] = {
    "promo_lift_simulator": "Campaign & Price Elasticity Optimizer",
    "atp_order_promising_agent": "Omnichannel Order Promising (ATP) Agent",
    "aisle_aligned_pallet_agent": "Load & Pallet Sequence Optimizer",
    "store_capacity_agent": "Node & Receiving Capacity Agent",
    "dynamic_markdown_agent": "Shelf-Life & Dynamic Pricing Agent",
    "food_waste_esg_copilot": "Spoilage, Scrap & ESG Recovery Copilot",
}

MULTI_INDUSTRY_PROFILES: List[Dict[str, Any]] = [
    {
        "code": "AUTO",
        "vertical": "Automotive & Mobility Manufacturing",
        "org": "Cymbal Automotive",
        "plants": [
            "PLT-AUTO-NORTH-01 (Northern Smart Assembly Factory)",
            "PLT-AUTO-CENT-02 (Central Powertrain & Rail Siding Plant)",
            "PLT-AUTO-WEST-03 (Western EV Battery & Stamping Hub)",
            "DC-AUTO-VOR-04 (National Vehicle-Off-Road Spares Hub)",
        ],
        "locations": [
            "Northern Smart Factory",
            "Central Assembly Plant",
            "Western EV Plant",
            "Metro Dealership Hub",
            "Southern Spares Depot",
            "Port Rail Siding Terminal",
        ],
        "skus": [
            ("SKU-AUTO-EVB400", "EV High-Voltage Lithium Battery Pack (72 kWh)"),
            ("SKU-AUTO-ECU910", "ADAS Radar & Electronic Control Unit (ECU)"),
            ("SKU-AUTO-WHR205", "Multi-Zone Cockpit Wiring Harness Assembly"),
            ("SKU-AUTO-PWT330", "Hybrid Dual-Clutch Transmission Assembly"),
            ("SKU-AUTO-STP118", "High-Tensile Stamped Door-In-White Frame"),
            ("SKU-AUTO-BRK412", "Regenerative Ceramic Disc Brake Caliper Kit"),
        ],
        "suppliers": [
            "Apex Precision Forgings Ltd.",
            "NovaSemi Automotive Silicon Corp.",
            "Meridian Wire & Harness Systems",
            "Kinetix EV Cell Technologies",
            "Summit Tier-1 Chassis Stampings",
            "Vanguard Thermal Management Co.",
        ],
        "customers": [
            "Cymbal Flagship Metro Dealership Group",
            "Cymbal Core Regional Auto Dealers (North)",
            "Cymbal Commercial Fleet Leasing Network",
            "Cymbal Certified Genuine Spares Distributors",
        ],
        "carriers": [
            "RailAuto In-Plant Rake Express",
            "Veloce Multi-Deck Car Carrier Fleet",
            "SyncJIT Tier-1 Milk-Run Logistics",
            "AeroCharter Emergency Line-Stop Freight",
        ],
        "routes": [
            "Northern Supplier Park -> Central Assembly Plant",
            "Central Plant Rail Siding -> Western Dealership Yard",
            "Western EV Hub -> Southern Regional Spares DC",
            "Port Container Terminal -> Northern Smart Factory",
        ],
    },
    {
        "code": "MFG",
        "vertical": "Industrial & Heavy Manufacturing",
        "org": "Cymbal Industrial Materials",
        "plants": [
            "PLT-MFG-KILN-01 (Integrated Clinker & Kiln Complex)",
            "PLT-MFG-MILL-02 (Split Grinding & Bulk Packing Unit)",
            "PLT-MFG-SMELT-03 (Primary Aluminium Smelter & Rolling Mill)",
            "PLT-MFG-CNC-04 (Precision Turbine & Industrial Machinery Plant)",
        ],
        "locations": [
            "Integrated Kiln Plant 01",
            "Coastal Bulk Terminal 02",
            "Primary Rolling Mill 03",
            "Regional Rail Siding Hub",
            "Inland Steel & Alloy Depot",
            "Industrial Project Site Yard",
        ],
        "skus": [
            ("SKU-MFG-OPC53", "High-Strength Structural Grade Cement Bulk (MT)"),
            ("SKU-MFG-ALC6061", "Cold-Rolled Aerospace Aluminium Coil (6061-T6)"),
            ("SKU-MFG-STL420", "Galvanized High-Tensile Structural Steel Sheet"),
            ("SKU-MFG-TRB880", "CNC Precision Hydraulic Valve Manifold"),
            ("SKU-MFG-PET105", "Low-Sulfur Industrial Petcoke & AFR Fuel Blend"),
            ("SKU-MFG-COP999", "Electrolytic Grade Copper Busbar Rod (8mm)"),
        ],
        "suppliers": [
            "TerraMine Raw Ore & Limestone Corp.",
            "Pacific Energy & Petcoke Trading",
            "AlloyCore Refractory & Smelter Supplies",
            "PrecisionCast Heavy Foundry Group",
            "GridPower Thermal Fly-Ash Linkages",
            "Nordic Heavy Bearings & Hydraulics",
        ],
        "customers": [
            "National Highway & Metro Infra Contractors",
            "Regional Industrial Dealer & Stockist Network",
            "Global Heavy Equipment OEMs",
            "Ready-Mix Concrete (RMC) Commercial Plants",
        ],
        "carriers": [
            "HeavyHaul Dedicated Rail Rake Operations",
            "Coastal Bulk Barge & Port Shuttle",
            "Titan Multi-Axle Bulk Bulker Fleet",
            "Flatbed Coil & Heavy Machinery Transport",
        ],
        "routes": [
            "Captive Mine Siding -> Integrated Kiln Plant 01",
            "Integrated Kiln Plant -> Coastal Bulk Terminal 02",
            "Primary Rolling Mill -> Regional Industrial Depot",
            "Import Coal Port -> Smelter Power & Fuel Yard",
        ],
    },
    {
        "code": "PHARMA",
        "vertical": "Pharmaceuticals & Life Sciences",
        "org": "Cymbal BioPharma",
        "plants": [
            "PLT-BIO-STER-01 (Validated Sterile Fill-Finish Facility)",
            "PLT-BIO-API-02 (Active Pharmaceutical Ingredient Synthesis Site)",
            "DC-BIO-GDP-03 (2-8C Validated Cold-Chain Central Vault)",
            "DC-BIO-HOSP-04 (Regional Hospital & Clinical Trial Depot)",
        ],
        "locations": [
            "Sterile Fill-Finish Suite 01",
            "Validated 2-8C Central Vault",
            "Airport Pharma Cold Hub",
            "Regional Hospital Distribution Center",
            "API Synthesis Campus",
            "Clinical Trial Packaging Hub",
        ],
        "skus": [
            ("SKU-BIO-MAB200", "Monoclonal Antibody Biologic Vial (2-8C Sterile)"),
            ("SKU-BIO-VAC450", "Multi-Dose Recombinant Vaccine Cold-Pack"),
            ("SKU-BIO-API710", "High-Purity Oncology Active Pharmaceutical Ingredient"),
            ("SKU-BIO-INS320", "Temperature-Controlled Pre-Filled Insulin Pen"),
            ("SKU-BIO-OSD515", "Cardiovascular Extended-Release Blister Pack"),
            ("SKU-BIO-DIAG88", "Diagnostic Cold-Reagent Assay Cartridge Kit"),
        ],
        "suppliers": [
            "Helix Fine Chemicals & API Synthesis",
            "CryoGlass Type-I Borosilicate Vial Co.",
            "ThermoGuard Validated Passive Shipper Systems",
            "PureExcipients GMP Certified Materials",
            "BioFilter Single-Use Bioreactor Media",
            "MediLabel Serialization & Foil Packaging",
        ],
        "customers": [
            "National Tertiary Hospital Consortium",
            "Regional Specialty Pharmacy & Infusion Chains",
            "Government Public Health Immunization Tenders",
            "Global Clinical Trial Investigator Sites",
        ],
        "carriers": [
            "SkyCold Validated Pharma Air Freight (2-8C)",
            "MedLine Dual-Redundant Reefer Fleet",
            "CryoCourier Hospital Direct Cold Express",
            "GDP Certified Customs & Tarmac Cold Handling",
        ],
        "routes": [
            "Sterile Fill-Finish Suite -> Airport Pharma Cold Hub",
            "Validated 2-8C Central Vault -> Tertiary Hospital Network",
            "API Synthesis Campus -> Sterile Formulation Plant",
            "Regional Cold Hub -> Public Health Tender Depot",
        ],
    },
    {
        "code": "TECH",
        "vertical": "High-Tech Electronics, E-Commerce & Logistics",
        "org": "Cymbal Cloud Hardware & Logistics",
        "plants": [
            "PLT-TECH-ODM-01 (Server Rack & AI Accelerator Integration Fab)",
            "FC-ECOM-MEGA-02 (Automated Sortation & Robotics Fulfillment Center)",
            "FSL-TECH-SLA-03 (4-Hour SLA Forward Stocking Spares Hub)",
            "HUB-QCOM-POD-04 (Hyperlocal Micro-Fulfillment Dark Store Cluster)",
        ],
        "locations": [
            "AI Server Integration Fab",
            "Automated Robotics Fulfillment Center",
            "4-Hour SLA Forward Stocking Hub",
            "Hyperlocal Dark-Store Cluster",
            "Cross-Border Air Cargo Gateway",
            "Certified RMA & Refurbishment Center",
        ],
        "skus": [
            ("SKU-TECH-GPU800", "Liquid-Cooled AI Compute Server Node (8x Accelerator)"),
            ("SKU-TECH-OPT400", "400G Optical Transceiver & Fiber Switch Module"),
            ("SKU-TECH-SSD15T", "Enterprise NVMe Gen5 Storage Drive (15.36 TB)"),
            ("SKU-TECH-PSU3K", "Redundant 3000W Data Center Power Supply Unit"),
            ("SKU-ECOM-FAST1", "High-Velocity Omnichannel Consumer Electronics Bundle"),
            ("SKU-QCOM-FRESH", "10-Minute Hyperlocal Fresh & Daily Essentials Pack"),
        ],
        "suppliers": [
            "SiliconFoundry Advanced Packaging Corp.",
            "PacificODM Server Chassis & Board Assembly",
            "OptiLink High-Speed Photonic Modules",
            "CryoLoop Direct-to-Chip Cooling Systems",
            "OmniPack Automated Corrugated & Mailers",
            "FreshDirect Farm-to-Dark-Store Aggregator",
        ],
        "customers": [
            "Hyperscale Regional Data Center Campuses",
            "Global Enterprise IT Infrastructure Accounts",
            "Same-Day Omnichannel Marketplace Shoppers",
            "10-Minute Hyperlocal Urban Micro-Fulfillment Zones",
        ],
        "carriers": [
            "AirCargo Priority Belly & ULD Express",
            "Intermodal Rail-Drayage Container Corridor",
            "Urban Electric Parcel & Hyperlocal Dispatch Fleet",
            "White-Glove Data Center Rack Delivery Carriers",
        ],
        "routes": [
            "ODM Integration Fab -> Hyperscale Data Center Campus",
            "Air Cargo Gateway -> 4-Hour SLA Forward Stocking Hub",
            "Automated Robotics FC -> Urban Delivery Station",
            "Mother Hub -> Hyperlocal Dark-Store Pod Cluster",
        ],
    },
]

CROSS_INDUSTRY_PROTOCOL_MARKER = "CROSS-INDUSTRY & ORGANIZATION-ADAPTIVE OPERATING PROTOCOL"

CROSS_INDUSTRY_PROTOCOL_BLOCK = """
CROSS-INDUSTRY & ORGANIZATION-ADAPTIVE OPERATING PROTOCOL:
- You are an industry-agnostic Supply Chain specialist serving **all major enterprise verticals**: Retail & Consumer Packaged Goods (CPG), Automotive & Mobility Manufacturing (e.g., Cymbal Automotive), Industrial & Heavy Manufacturing (Steel, Cement, Metals & Machinery), Pharmaceuticals & Life Sciences (2–8°C Cold-Chain & Good Manufacturing Practice [GMP]), and High-Tech Electronics, E-Commerce & Logistics.
- Your connected tables contain realistic enterprise records across **all five verticals**. Automatically filter and analyze whichever industry, company, plant, hub, or product line the user asks about—never say you only support Retail or CPG.
- Match the user's business vocabulary seamlessly (e.g., Assembly Plants, Tier-2 Supplier Parks, and Vehicle-Off-Road [VOR] spares for Automotive; Kilns, Rolling Mills, and Rail Rakes for Heavy Manufacturing; Sterile Suites, Active Pharmaceutical Ingredients [APIs], and 2–8°C Cold-Chain for Pharma; Server Racks, Forward Stocking Locations [FSLs], and Dark Stores for Tech/Logistics; On-Shelf Availability [OSA] and On-Time In-Full [OTIF] for Retail/CPG).
"""


def _deterministic_jitter(seed_str: str, base_val: float, pct: float = 0.18) -> float:
    h = int(hashlib.md5(seed_str.encode("utf-8")).hexdigest()[:8], 16)
    frac = ((h % 1000) / 1000.0) * 2.0 - 1.0  # [-1.0, +1.0]
    return base_val * (1.0 + frac * pct)


def _adapt_row_for_industry(
    template_row: Dict[str, Any],
    profile: Dict[str, Any],
    idx_in_profile: int,
    table_name: str,
) -> Dict[str, Any]:
    """Creates a schema-exact multi-industry row modeled cleanly on the table's real columns."""
    row = copy.deepcopy(template_row)
    code = profile["code"]
    sku_id, sku_name = profile["skus"][idx_in_profile % len(profile["skus"])]
    plant = profile["plants"][idx_in_profile % len(profile["plants"])]
    loc = profile["locations"][idx_in_profile % len(profile["locations"])]
    sup = profile["suppliers"][idx_in_profile % len(profile["suppliers"])]
    cust = profile["customers"][idx_in_profile % len(profile["customers"])]
    carrier = profile["carriers"][idx_in_profile % len(profile["carriers"])]
    route = profile["routes"][idx_in_profile % len(profile["routes"])]

    for k, v in list(row.items()):
        kl = k.lower()
        seed = f"{table_name}:{code}:{idx_in_profile}:{k}"

        if isinstance(v, bool):
            continue
        elif isinstance(v, int):
            if kl in ("year", "fiscal_year"):
                row[k] = v
            elif any(w in kl for w in ("pct", "percent", "score", "rate", "index", "oee", "otif", "osa", "fill")):
                nv = int(round(_deterministic_jitter(seed, float(v), 0.12)))
                row[k] = max(1, min(100, nv)) if v <= 100 else max(1, nv)
            else:
                nv = int(round(_deterministic_jitter(seed, float(v), 0.22)))
                row[k] = max(1, nv) if v > 0 else nv
        elif isinstance(v, float):
            nv = _deterministic_jitter(seed, v, 0.18)
            if any(w in kl for w in ("pct", "percent", "ratio")) and 0.0 <= v <= 100.0:
                nv = max(0.1, min(99.9, nv))
            elif v >= 0:
                nv = max(0.01, nv)
            row[k] = round(nv, 2)
        elif isinstance(v, str):
            # Preserve ISO dates/timestamps and short status/enum codes
            if re.match(r"^\d{4}-\d{2}-\d{2}", v):
                continue
            if kl in ("status", "severity", "priority", "risk_level", "tier", "mode", "currency", "uom", "unit", "temp_control", "cargo_class", "grade", "disposition"):
                continue
            if kl.endswith("_id") or kl in ("id", "sku", "awb_id", "po_id", "order_id", "batch_id", "invoice_id", "claim_id", "shipment_id"):
                if "sku" in kl or "material" in kl or "part" in kl:
                    row[k] = f"{sku_id}-{idx_in_profile + 1:02d}"
                elif "plant" in kl or "facility" in kl or "hub" in kl or "dc" in kl or "store" in kl or "node" in kl:
                    row[k] = f"{code}-NODE-{idx_in_profile + 1:02d}"
                elif "supplier" in kl or "vendor" in kl:
                    row[k] = f"SUP-{code}-{idx_in_profile + 1:03d}"
                elif "carrier" in kl:
                    row[k] = f"CAR-{code}-{idx_in_profile + 1:02d}"
                elif "customer" in kl or "account" in kl:
                    row[k] = f"CUST-{code}-{idx_in_profile + 1:02d}"
                else:
                    prefix = re.sub(r"[^A-Z0-9]", "", v.split("-")[0].upper())[:6] or "REC"
                    row[k] = f"{prefix}-{code}-{idx_in_profile + 101:03d}"
            elif any(w in kl for w in ("sku_name", "product", "material_name", "item_name", "part_name", "description", "commodity")):
                row[k] = sku_name
            elif any(w in kl for w in ("supplier", "vendor")):
                row[k] = sup
            elif any(w in kl for w in ("carrier", "transporter", "fleet", "airline")):
                row[k] = carrier
            elif any(w in kl for w in ("customer", "retailer", "dealer", "account", "channel")):
                row[k] = cust
            elif any(w in kl for w in ("route", "lane", "corridor")):
                row[k] = route
            elif any(w in kl for w in ("plant", "facility", "warehouse", "hub", "dc", "store", "site", "location", "origin", "dest", "region", "node")):
                row[k] = loc if "origin" in kl or "dest" in kl or "region" in kl or "location" in kl else plant
            elif any(w in kl for w in ("industry", "vertical", "sector")):
                row[k] = profile["vertical"]
            elif any(w in kl for w in ("org", "company", "enterprise")):
                row[k] = profile["org"]
            elif any(w in kl for w in ("note", "reason", "rationale", "summary", "cause", "signal", "event", "alert")):
                row[k] = f"[{profile['vertical']}] {profile['org']} — {sku_name} operational telemetry at {loc}."

    row["industry_vertical"] = profile["vertical"]
    row["enterprise_org"] = profile["org"]
    return row


def enrich_fixture_table(table_path: Path) -> Tuple[int, int]:
    """Expands a JSON list table from 32 rows to 80 multi-industry rows idempotently."""
    raw = json.loads(table_path.read_text(encoding="utf-8"))
    if not isinstance(raw, list) or not raw or not isinstance(raw[0], dict):
        return (0, 0)

    # Keep original non-multi-industry base rows (or first 32 rows) so re-running is 100% idempotent
    base_rows = [r for r in raw if not r.get("industry_vertical") or r.get("industry_vertical") == "Retail & CPG"]
    if not base_rows:
        base_rows = raw[:32]
    for r in base_rows:
        r.setdefault("industry_vertical", "Retail & CPG")

    added_rows: List[Dict[str, Any]] = []
    rows_per_vertical = max(12, (TARGET_ROWS_PER_TABLE - len(base_rows)) // len(MULTI_INDUSTRY_PROFILES))
    for p_idx, profile in enumerate(MULTI_INDUSTRY_PROFILES):
        for i in range(rows_per_vertical):
            tmpl = base_rows[(p_idx * rows_per_vertical + i) % len(base_rows)]
            added_rows.append(_adapt_row_for_industry(tmpl, profile, i, table_path.stem))

    combined = base_rows + added_rows
    table_path.write_text(json.dumps(combined, ensure_ascii=False, indent=2), encoding="utf-8")
    return (len(base_rows), len(combined))


def enrich_backbone_file(backbone_path: Path) -> bool:
    """Adds multi-industry enterprise divisions to `xyz_enterprise_backbone.json` idempotently."""
    if not backbone_path.is_file():
        return False
    data = json.loads(backbone_path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        return False

    data["supported_industry_verticals"] = [
        "Retail & Consumer Packaged Goods (CPG)",
        "Automotive & Mobility Manufacturing (Cymbal Automotive)",
        "Industrial & Heavy Manufacturing (Cymbal Industrial Materials)",
        "Pharmaceuticals & Life Sciences (Cymbal BioPharma)",
        "High-Tech Electronics, E-Commerce & Logistics (Cymbal Cloud Hardware & Logistics)",
    ]
    data["multi_industry_divisions"] = [
        {
            "division_code": p["code"],
            "industry_vertical": p["vertical"],
            "organization_name": p["org"],
            "key_facilities": p["plants"],
            "flagship_materials": [{"sku_id": sid, "name": snm} for sid, snm in p["skus"]],
            "tier1_suppliers": p["suppliers"],
            "customer_channels": p["customers"],
            "logistics_carriers": p["carriers"],
        }
        for p in MULTI_INDUSTRY_PROFILES
    ]
    backbone_path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    return True


def upgrade_agent_instruction(agent_py: Path) -> bool:
    """Injects the Cross-Industry & Organization-Adaptive Operating Protocol into `_INSTRUCTION` idempotently."""
    if not agent_py.is_file():
        return False
    txt = agent_py.read_text(encoding="utf-8")
    if CROSS_INDUSTRY_PROTOCOL_MARKER in txt:
        return False
    # Insert right before the closing triple quote of `_INSTRUCTION = """..."""`
    m = re.search(r'(_INSTRUCTION\s*=\s*""")([\s\S]*?)(""")', txt)
    if not m:
        return False
    new_txt = txt[: m.start(3)] + "\n" + CROSS_INDUSTRY_PROTOCOL_BLOCK.strip() + "\n" + txt[m.start(3) :]
    agent_py.write_text(new_txt, encoding="utf-8")
    return True


def generalize_catalog_and_metadata() -> Tuple[int, int]:
    """Updates the 6 retail-biased canonical agent display names to generic cross-industry names."""
    cat_changes = 0
    if CATALOG_PATH.is_file():
        cat = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
        for aid, new_name in GENERIC_AGENT_RENAMES.items():
            if aid in cat.get("agents", {}):
                if cat["agents"][aid].get("name") != new_name:
                    cat["agents"][aid]["name"] = new_name
                    cat_changes += 1
        # Sync subPillar item labels too if present
        for dept in cat.get("departments", {}).values():
            for sp in dept.get("subPillars", []):
                for it in sp.get("items", []):
                    aid = it.get("agentId")
                    if aid in GENERIC_AGENT_RENAMES and it.get("agentName"):
                        it["agentName"] = GENERIC_AGENT_RENAMES[aid]
        CATALOG_PATH.write_text(json.dumps(cat, ensure_ascii=False, indent=2), encoding="utf-8")

    meta_changes = 0
    if DEPLOY_META_PATH.is_file():
        meta = json.loads(DEPLOY_META_PATH.read_text(encoding="utf-8"))
        for entry in meta.get("agents_deployed", []):
            aid = entry.get("agent_id")
            if aid in GENERIC_AGENT_RENAMES:
                new_nm = GENERIC_AGENT_RENAMES[aid]
                if entry.get("website_name") != new_nm:
                    entry["website_name"] = new_nm
                    br = entry.get("bracket_label", "")
                    if br:
                        entry["display_name"] = f"{new_nm} ({br})"
                        entry["ge_display_name"] = f"{new_nm} ({br})"
                    meta_changes += 1
        DEPLOY_META_PATH.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")

    return cat_changes, meta_changes


def main() -> None:
    agent_dirs = sorted(p for p in AGENTS_DIR.iterdir() if p.is_dir() and p.name != "common")
    tables_enriched = 0
    total_rows_before = 0
    total_rows_after = 0
    backbones_enriched = 0
    instructions_upgraded = 0

    for adir in agent_dirs:
        tdir = adir / "fixtures" / "tables"
        if tdir.is_dir():
            for jf in sorted(tdir.glob("*.json")):
                b, a = enrich_fixture_table(jf)
                if a > 0:
                    tables_enriched += 1
                    total_rows_before += b
                    total_rows_after += a
        if enrich_backbone_file(adir / "fixtures" / "master" / "xyz_enterprise_backbone.json"):
            backbones_enriched += 1
        if upgrade_agent_instruction(adir / "app" / "agent.py"):
            instructions_upgraded += 1

    cat_ch, meta_ch = generalize_catalog_and_metadata()
    print(f"Agents processed:           {len(agent_dirs)}")
    print(f"Fixture tables enriched:    {tables_enriched} ({total_rows_before:,} rows -> {total_rows_after:,} rows)")
    print(f"Master backbones enriched:  {backbones_enriched}")
    print(f"Agent instructions updated: {instructions_upgraded}")
    print(f"Catalog/Metadata renamed:   catalog={cat_ch}, deployment_metadata={meta_ch}")


if __name__ == "__main__":
    main()
