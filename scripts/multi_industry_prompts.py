#!/usr/bin/env python3
"""Multi-Industry Plain-English Prompt Library for all 60 Supply Chain AI Agents.

Provides 5 industry verticals (Retail & Consumer Packaged Goods, Automotive OEM,
Industrial & Heavy Manufacturing, Pharmaceuticals & Life Sciences, High-Tech
Electronics & Logistics), with 2 conversational, plain-English business prompts
per industry per agent (600 industry-specific prompts total).

Strictly avoids internal table names, Python function names, or snake_case
developer syntax, and spells out domain abbreviations on first use.
"""

from __future__ import annotations

from typing import Any, Dict, List

INDUSTRY_VERTICALS: List[Dict[str, str]] = [
    {
        "key": "retail_cpg",
        "label": "Retail & CPG",
        "icon": "🛒",
        "org": "Global Retail & Consumer Packaged Goods",
        "accent": "#2563eb",
    },
    {
        "key": "automotive",
        "label": "Automotive OEM",
        "icon": "🚗",
        "org": "Cymbal Automotive",
        "accent": "#dc2626",
    },
    {
        "key": "industrial_mfg",
        "label": "Industrial Mfg",
        "icon": "🏭",
        "org": "Cymbal Heavy Industries",
        "accent": "#d97706",
    },
    {
        "key": "pharma",
        "label": "Pharma & Life Sciences",
        "icon": "💊",
        "org": "Cymbal BioPharma",
        "accent": "#059669",
    },
    {
        "key": "hightech_logistics",
        "label": "High-Tech & Logistics",
        "icon": "💻",
        "org": "Cymbal Semiconductor & Logistics",
        "accent": "#7c3aed",
    },
]

# Context profiles per pillar x industry so every agent gets rich, domain-accurate
# natural business English prompts tailored to its exact sub-pillar and agent focus.
_PILLAR_INDUSTRY_CONTEXT: Dict[str, Dict[str, Dict[str, str]]] = {
    "demand_sop": {
        "retail_cpg": {
            "entity": "national retail chains and regional grocery distribution centers",
            "products": "fast-moving beverage, snack, and household personal-care lines",
            "signal": "weekend Point-of-Sale (POS) velocity spikes, seasonal weather swings, and trade promotions",
            "kpi": "On-Shelf Availability (OSA) and Forecast Accuracy",
        },
        "automotive": {
            "entity": "Cymbal Automotive dealer networks and regional vehicle assembly plants",
            "products": "electric vehicle (EV) powertrains, Sport Utility Vehicle (SUV) trims, and genuine spare parts",
            "signal": "dealer showroom booking surges, financing incentives, and fleet order backlogs",
            "kpi": "Order-to-Delivery (OTD) lead time and Vehicle Mix Accuracy",
        },
        "industrial_mfg": {
            "entity": "Cymbal Heavy Industries regional fabrication plants and equipment distributors",
            "products": "hydraulic pumps, CNC-machined turbine housings, and industrial switchgear",
            "signal": "capital-project tender wins, infrastructure backlog shifts, and aftermarket maintenance cycles",
            "kpi": "Sales and Operations Planning (S&OP) Plan Adherence and Backlog Coverage",
        },
        "pharma": {
            "entity": "Cymbal BioPharma hospital networks and specialty cold-chain distributors",
            "products": "biologics, temperature-sensitive vaccines, and chronic-care sterile injectables",
            "signal": "regional clinical demand surges, seasonal flu incidence, and hospital formulary tenders",
            "kpi": "Patient Fill Rate and Cold-Chain Forecast Precision",
        },
        "hightech_logistics": {
            "entity": "Cymbal Semiconductor enterprise hyperscale accounts and global contract manufacturers",
            "products": "AI accelerator modules, enterprise server racks, and optical transceivers",
            "signal": "hyperscale data-center buildouts, product generation transitions, and channel sell-through",
            "kpi": "Allocation Accuracy and New Product Introduction (NPI) Ramp Readiness",
        },
    },
    "sourcing_procurement": {
        "retail_cpg": {
            "entity": "co-packers, corrugated packaging mills, and agricultural ingredient suppliers",
            "products": "recyclable PET bottles, specialty food ingredients, and retail display cartons",
            "signal": "resin index swings, harvest volatility, and contract price-variance alerts",
            "kpi": "Should-Cost Savings and Supplier On-Time Delivery",
        },
        "automotive": {
            "entity": "Cymbal Automotive Tier-1 and Tier-2 casting, stamping, and battery-cell suppliers",
            "products": "lithium-ion battery modules, automotive-grade microcontrollers, and stamped body panels",
            "signal": "lithium and aluminum market shifts, single-source tooling bottlenecks, and port delays",
            "kpi": "Line-Stop Risk Avoidance and Material Cost Variance",
        },
        "industrial_mfg": {
            "entity": "Cymbal Heavy Industries specialty steel mills, foundries, and precision bearings vendors",
            "products": "high-tensile alloy steel plates, industrial castings, and high-voltage copper windings",
            "signal": "London Metal Exchange (LME) commodity spikes, foundry capacity constraints, and tariff changes",
            "kpi": "Total Landed Cost and Dual-Source Resilience",
        },
        "pharma": {
            "entity": "Cymbal BioPharma Good Manufacturing Practice (GMP) Active Pharmaceutical Ingredient (API) vendors",
            "products": "sterile glass vials, single-use bioreactor bags, and high-purity active ingredients",
            "signal": "regulatory audit expirations, single-site qualification limits, and cold-chain supplier delays",
            "kpi": "Quality Compliance Rate and Continuity of Supply",
        },
        "hightech_logistics": {
            "entity": "Cymbal Semiconductor wafer foundries, Outsourced Semiconductor Assembly and Test (OSAT) partners",
            "products": "advanced silicon wafers, high-bandwidth memory substrates, and precision thermal modules",
            "signal": "foundry wafer allocation tightening, geopolitical export controls, and lead-time extensions",
            "kpi": "Wafer Allocation Security and Purchase Order (PO) Cycle Time",
        },
    },
    "manufacturing_prod": {
        "retail_cpg": {
            "entity": "high-speed bottling, packaging, and food processing lines",
            "products": "multi-flavor beverage runs and seasonal promotional multipacks",
            "signal": "allergen washdown changeovers, filler micro-stops, and vision-detected label defects",
            "kpi": "Overall Equipment Effectiveness (OEE) and First-Pass Yield",
        },
        "automotive": {
            "entity": "Cymbal Automotive press shops, robotic body-in-white welding lines, and paint booths",
            "products": "compact electric crossovers, hybrid powertrains, and multi-trim passenger vehicles",
            "signal": "die-changeover sequences, paint-color batching constraints, and welding-robot vibration drift",
            "kpi": "Jobs Per Hour (JPH), Overall Equipment Effectiveness (OEE), and Zero-Defect Pass Rate",
        },
        "industrial_mfg": {
            "entity": "Cymbal Heavy Industries multi-axis CNC machining cells and heavy assembly bays",
            "products": "industrial compressors, hydraulic assemblies, and modular power skids",
            "signal": "spindle bearing wear alerts, fixture changeover setup times, and operator certification rules",
            "kpi": "Schedule Attainment and Unplanned Downtime Reduction",
        },
        "pharma": {
            "entity": "Cymbal BioPharma sterile fill-finish suites and bioreactor cleanrooms",
            "products": "aseptic biologic vials, lyophilized injectables, and oral solid dosage batches",
            "signal": "cleanroom sterilization windows, batch-release quality holds, and environmental excursion alerts",
            "kpi": "Right-First-Time Batch Release and Cleanroom Utilization",
        },
        "hightech_logistics": {
            "entity": "Cymbal Semiconductor Surface-Mount Technology (SMT) lines and automated burn-in test cells",
            "products": "high-density server motherboards, networking switches, and power-delivery modules",
            "signal": "feeder reel changeovers, automated optical inspection (AOI) yield drift, and tester bottlenecks",
            "kpi": "Line Yield, Throughput Velocity, and Cycle-Time Compression",
        },
    },
    "inventory_warehouse": {
        "retail_cpg": {
            "entity": "regional distribution centers, automated fulfillment hubs, and store backrooms",
            "products": "high-velocity grocery, ambient consumer goods, and chilled fresh assortments",
            "signal": "seasonal buffer imbalances, slow-moving slotting congestion, and peak-week wave backlogs",
            "kpi": "Inventory Turns, Pick Productivity, and Perfect Order Rate",
        },
        "automotive": {
            "entity": "Cymbal Automotive regional parts distribution centers and lineside sequencing warehouses",
            "products": "Just-in-Sequence (JIS) cockpit modules, service spare parts, and high-voltage battery packs",
            "signal": "lineside safety-stock gaps, dealer urgent backorders, and hazardous-material storage limits",
            "kpi": "Spare-Parts Fill Rate, Days of Inventory on Hand (DOH), and Dock-to-Stock Speed",
        },
        "industrial_mfg": {
            "entity": "Cymbal Heavy Industries central spare-parts depots and heavy-rack yard warehouses",
            "products": "high-value MRO assemblies, serialized motors, and oversized steel sub-assemblies",
            "signal": "multi-echelon stock imbalances, crane-bay congestion, and slow-moving excess capital tie-up",
            "kpi": "Working Capital Release and Critical Spares Availability",
        },
        "pharma": {
            "entity": "Cymbal BioPharma validated 2–8°C cold-storage vaults and regional clinical depots",
            "products": "expiry-tracked biologics, serialized prescription cartons, and clinical trial kits",
            "signal": "First-Expired First-Out (FEFO) lot aging, temperature-zone capacity limits, and quarantine holds",
            "kpi": "Expiry-Zero Compliance, Cold-Vault Utilization, and Lot Traceability",
        },
        "hightech_logistics": {
            "entity": "Cymbal Semiconductor bonded regional hubs and electrostatic-discharge (ESD) safe fulfillment centers",
            "products": "serialized networking hardware, high-value silicon trays, and cloud rack integration kits",
            "signal": "global Available-to-Promise (ATP) allocation conflicts, cycle-count variances, and expedited order surges",
            "kpi": "Global Order Promising Accuracy and Hub Throughput",
        },
    },
    "logistics_fleet": {
        "retail_cpg": {
            "entity": "multi-drop regional delivery fleets and national store replenishment corridors",
            "products": "mixed-case grocery pallets, chilled dairy loads, and promotional store rollouts",
            "signal": "urban delivery time-window congestion, under-utilized trailers, and carrier accessorial overcharges",
            "kpi": "On-Time In-Full (OTIF), Truck Cube Utilization, and Freight Cost per Case",
        },
        "automotive": {
            "entity": "Cymbal Automotive inbound milk-run corridors, car-carrier fleets, and dealer parts shuttles",
            "products": "Just-in-Time (JIT) component racks, finished vehicles, and overnight dealer service parts",
            "signal": "milk-run dock delays, border customs bottlenecks, and carrier detention billing disputes",
            "kpi": "Inbound Line-Feed Reliability, Fleet Fill Rate, and Freight Audit Recovery",
        },
        "industrial_mfg": {
            "entity": "Cymbal Heavy Industries flatbed heavy-haul carriers, intermodal rail corridors, and ocean freight lanes",
            "products": "oversized machinery skids, containerized industrial equipment, and project-site deliveries",
            "signal": "port demurrage exposure, route weight-permit restrictions, and spot-rate spikes",
            "kpi": "On-Time Project Delivery, Demurrage Avoidance, and Intermodal Freight Savings",
        },
        "pharma": {
            "entity": "Cymbal BioPharma validated temperature-controlled air-cargo lanes and refrigerated linehaul fleets",
            "products": "2–8°C biologics, ultra-cold gene therapies, and priority hospital restock shipments",
            "signal": "ambient tarmac temperature spikes, cold-pack thermal decay, and customs clearance holds",
            "kpi": "Zero Thermal Excursions, Cold-Chain On-Time Delivery, and Lane Compliance",
        },
        "hightech_logistics": {
            "entity": "Cymbal Semiconductor high-security air freight lanes and express parcel fulfillment hubs",
            "products": "high-value server racks, wafer shipments, and time-definite enterprise hardware deliveries",
            "signal": "air-cargo capacity crunches, high-value route security risks, and customs tariff surcharges",
            "kpi": "Time-Definite Delivery Performance, Air-to-Ocean Mix Optimization, and Freight Spend Accuracy",
        },
    },
    "circular_enable": {
        "retail_cpg": {
            "entity": "store return desks, regional reclamation centers, and reusable pallet pools",
            "products": "near-expiry fresh assortments, e-commerce returns, and Returnable Transport Items (RTIs)",
            "signal": "short-dated inventory approaching markdown thresholds, return fraud patterns, and Scope 3 emissions",
            "kpi": "Margin Recovery, Waste Diversion Rate, and Scope 3 Carbon Intensity",
        },
        "automotive": {
            "entity": "Cymbal Automotive remanufacturing hubs, dealer warranty desks, and returnable component-rack loops",
            "products": "remanufactured EV battery packs, warranty return cores, and steel component stillages",
            "signal": "dealer core-return backlogs, unreturned reusable steel racks, and battery circularity compliance",
            "kpi": "Core Recovery Value, Reusable Rack Turnaround, and Lifecycle Carbon Reduction",
        },
        "industrial_mfg": {
            "entity": "Cymbal Heavy Industries field-service return depots and equipment refurbishment centers",
            "products": "refurbishable hydraulic valves, warranty motors, and heavy-duty returnable shipping frames",
            "signal": "warranty claim anomalies, scrap metal recovery opportunities, and Carbon Border Adjustment Mechanism (CBAM) reporting",
            "kpi": "Warranty Leakage Reduction, Asset Refurbishment Yield, and Regulatory ESG Readiness",
        },
        "pharma": {
            "entity": "Cymbal BioPharma returns processing centers and reusable thermal-shipper refurbishment depots",
            "products": "short-dated pharmacy lots, validated reusable cold-chain shippers, and recalled batch returns",
            "signal": "expiry credit claims, unreturned passive thermal containers, and regulatory destruction compliance",
            "kpi": "Thermal Shipper Recovery Rate, Expiry Loss Prevention, and Auditable Disposition Compliance",
        },
        "hightech_logistics": {
            "entity": "Cymbal Semiconductor enterprise hardware return hubs and certified IT Asset Disposition (ITAD) centers",
            "products": "returned server blades, RMA networking hardware, and reusable anti-static transport totes",
            "signal": "advance-replacement RMA bottlenecks, component harvesting potential, and e-waste Scope 3 compliance",
            "kpi": "Hardware Refurbishment Recovery, RMA Turnaround Time, and Circular E-Waste Diversion",
        },
    },
}


def get_multi_industry_prompts(
    ag_id: str,
    ag_name: str,
    dept_id: str,
    sub_pillar: str,
    persona: str,
) -> Dict[str, List[Dict[str, str]]]:
    """Return 5 industry tabs x 2 plain-English business prompts per agent."""
    pillar_ctx = _PILLAR_INDUSTRY_CONTEXT.get(
        dept_id, _PILLAR_INDUSTRY_CONTEXT["demand_sop"]
    )
    sp_lower = sub_pillar.lower()
    result: Dict[str, List[Dict[str, str]]] = {}

    for vert in INDUSTRY_VERTICALS:
        vkey = vert["key"]
        ctx = pillar_ctx[vkey]
        org = vert["org"]
        p1 = (
            f"Acting as {persona} for {org}, analyze our current {sp_lower} performance across "
            f"{ctx['entity']} covering {ctx['products']}. Highlight where {ctx['signal']} are "
            f"creating the largest risk to {ctx['kpi']}, show a clean summary table of the top "
            f"priority exceptions, and recommend the highest-impact actions first."
        )
        p2 = (
            f"For {org}, generate an executive visual comparison chart contrasting our current "
            f"baseline against the optimized {ag_name} target across {ctx['products']}, then "
            f"stage the top recommended operational adjustment with full financial impact, "
            f"safety guardrails, and approval summary before committing any change."
        )
        result[vkey] = [
            {
                "tag": f"{vert['label']} · Operational Diagnostic & Exception Table",
                "output_hint": "Summary Table + Priority Ranking",
                "text": p1,
            },
            {
                "tag": f"{vert['label']} · Visual Optimization Chart & Governed Action",
                "output_hint": "2-Panel Visual Chart + Governed Proposal",
                "text": p2,
            },
        ]

    return result
