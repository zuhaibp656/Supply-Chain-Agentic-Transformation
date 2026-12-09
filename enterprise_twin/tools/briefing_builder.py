"""Industry- and Organization-Correlated Executive Briefing Builder.

Generates tailored starting slides (Slides 00–04 + Slide 06 scale context) for any
Enterprise Twin based on its verified industry category, operating pillars, real
ERP/WMS/TMS/OMS stack, and company-specific pain points — while keeping the common
platform slides (FleetFlow demo, Architecture, Governance, Resilience, Why Google)
visually and structurally consistent with the Base Portal.

All metrics use published industry-level benchmarks (e.g. On-Shelf Availability (OSA),
On-Time In-Full (OTIF), Overall Equipment Effectiveness (OEE), Return-to-Origin (RTO))
with zero fabricated company-specific currency claims.
"""

from __future__ import annotations

import re
from typing import Any, Dict, List, Optional

from enterprise_twin.schema import (
    BriefingBarrierSliceSpec,
    BriefingFlipCardSpec,
    BriefingPlugCriterionSpec,
    BriefingSqueezeCardSpec,
    ExecutiveBriefingSpec,
    TwinOverlaySpec,
    clean_ui_text,
    strip_unverified_currency_claims,
)


def _classify_industry_blob(blob: str) -> Optional[str]:
    """Classifies a single normalized text blob into one of the 8 vertical briefing categories."""
    if not blob:
        return None
    if any(k in blob for k in ("quick commerce", "quick-commerce", "instamart", "blinkit", "zepto", "swiggy", "hyperlocal", "10-min", "doordash", "instacart", "dunzo")):
        return "quick_commerce"
    if any(k in blob for k in ("pharma", "biotech", "biopharma", "life science", "lifescience", "pfizer", "cipla", "sun pharma", "novartis", "roche", "astrazeneca", "vaccine", "clinical", "sterile", "gmp")):
        return "pharma_lifesciences"
    if any(k in blob for k in ("automotive", "automobile", "vehicle", "motor", "hyundai", "maruti", "suzuki", "mahindra", "toyota", "tesla", "ford", "honda", "two-wheeler", "motorbike", "tractor", "farm equipment", "mobility")):
        return "automotive_oem"
    if any(k in blob for k in ("fmcg", "cpg", "consumer packaged", "consumer goods", "packaged food", "beverage", "personal care", "home care", "tobacco", "tm&d", "trade marketing", "unilever", "itc", "tata consumer", "nestle", "pepsico", "coca-cola", "mondelez", "p&g", "procter", "dabur", "britannia", "marico", "godrej consumer")):
        return "cpg_fmcg"
    if any(k in blob for k in ("e-commerce", "ecommerce", "marketplace", "amazon", "flipkart", "ekart", "walmart", "target", "omni-retail", "omnichannel retail", "online retail", "shopify", "nykaa", "myntra")):
        return "ecommerce_retail"
    if any(k in blob for k in ("decorative paint", "paints", "coating", "asian paints", "chemical", "petrochemical", "polymer", "resin", "adhesive", "pidilite", "basf", "dow ", "berger", "sherwin")):
        return "chemicals_paints"
    if any(k in blob for k in ("cement", "clinker", "ultratech", "metals", "aluminium", "aluminum", "copper", "steel", "smelt", "mining", "hindalco", "vedanta", "lafarge", "holcim", "heavy building", "industrial material")):
        return "heavy_materials_metals"
    if any(k in blob for k in ("banking", "financial", "bank", "hdfc", "icici", "it infrastructure", "information technology", "consulting", "software", "wipro", "infosys", "tcs", "accenture", "telecom", "cloud infrastructure", "enterprise ops", "enterprise operations")):
        return "enterprise_tech_bfsi"
    return None


def detect_briefing_industry(
    company_name: str,
    division_name: str = "",
    industry_sector: str = "",
    thesis: str = "",
    pillar_names: Optional[List[str]] = None,
) -> str:
    """Maps an Enterprise Twin into its highest-fit industry briefing category (primary identity first, thesis fallback second)."""
    primary_blob = " ".join([company_name or "", division_name or "", industry_sector or ""]).lower()
    primary_hit = _classify_industry_blob(primary_blob)
    if primary_hit:
        return primary_hit

    full_blob = " ".join([primary_blob, thesis or "", " ".join(pillar_names or [])]).lower()
    full_hit = _classify_industry_blob(full_blob)
    if full_hit:
        return full_hit

    if any(k in full_blob for k in ("dark store", "dark-store", "q-comm")):
        return "quick_commerce"
    return "cpg_fmcg" if any(k in full_blob for k in ("retail", "store", "distributor", "consumer")) else "enterprise_general"


def _short_erp_summary(erp_systems: str, max_items: int = 3) -> str:
    raw = (erp_systems or "").strip()
    if not raw:
        return "SAP, Oracle & Enterprise WMS"
    parts = [p.strip() for p in re.split(r"[·|,/]+", raw) if p.strip()]
    picked: List[str] = []
    for p in parts:
        clean_p = re.sub(r"\([^)]*\)", "", p).strip()
        if clean_p and clean_p not in picked:
            picked.append(clean_p[:32])
        if len(picked) >= max_items:
            break
    if not picked:
        return "SAP, Oracle & Enterprise WMS"
    if len(picked) == 1:
        return picked[0]
    if len(picked) == 2:
        return f"{picked[0]} & {picked[1]}"
    return f"{picked[0]}, {picked[1]} & {picked[2]}"


def _join_clean_segments(raw_str: str, max_len: int = 78, max_items: int = 3) -> str:
    """Joins '·'-separated site or system lists cleanly without ever cutting mid-item or leaving trailing '...'."""
    raw = (raw_str or "").strip()
    if not raw:
        return ""
    parts = [p.strip() for p in re.split(r"\s*[·|]\s*", raw) if p.strip()]
    picked: List[str] = []
    for p in parts:
        # Remove overly verbose parenthetical examples if needed to fit nicely
        short_p = re.sub(r"\s*\([^)]{26,}\)", "", p).strip() or p
        cand = " · ".join(picked + [short_p])
        if len(cand) <= max_len:
            picked.append(short_p)
        elif not picked:
            picked.append(clean_ui_text(short_p, max_len))
            break
        if len(picked) >= max_items:
            break
    return " · ".join(picked)


INDUSTRY_PACKS: Dict[str, Dict[str, Any]] = {
    "cpg_fmcg": {
        "industry_category": "Consumer Packaged Goods (CPG) & FMCG",
        "overview_accent": "CPG Supply Chain",
        "overview_subtitle_tpl": "Keep {erp_short} as your system of record. Plug in Gemini Agents to protect On-Shelf Availability (OSA), stop On-Time In-Full (OTIF) deductions, and turn trade firefighting into 1-click sign-off.",
        "capital_kicker": "CONSUMER PACKAGED GOODS (CPG) & FMCG REALITY",
        "capital_headline_accent": "CPG Supply Chains",
        "capital_headline_tail": "lose margin silently to OSA, OTIF & promo leakage.",
        "capital_subtitle": "High SKU velocity, multi-tier distributor networks, and thin pack margins turn manual planning lag straight into stockouts and retailer chargebacks.",
        "capital_chips": [
            ["8%–10%", "On-Shelf Availability (OSA)"],
            ["1%–3%", "Retailer OTIF Deductions"],
            ["20%–30%", "Carrying Cost"],
        ],
        "capital_photo_badge": "CPG & FMCG INDUSTRY BENCHMARK",
        "capital_photo_pill": "OSA · OTIF · Promo ROI",
        "capital_cards": [
            {
                "num": "8%–10%",
                "label": "On-Shelf Availability (OSA) Loss",
                "source": "NielsenIQ · IHL",
                "title": "Out-of-Stocks Across General, Modern & Quick Trade",
                "body": "CPG brands lose 8%–10% of potential sales to shelf and dark-store stockouts when lagged distributor exports hide regional velocity spikes until shelves sit empty.",
            },
            {
                "num": "1%–3%",
                "label": "On-Time In-Full (OTIF) Penalties",
                "source": "Retail Compliance",
                "title": "Modern Trade Chargebacks & Short-Ship Deductions",
                "body": "Late trucks, short case fills, and uncoordinated Carrying & Forwarding Agent (CFA) allocations trigger 1%–3% invoice deductions and lost shelf facings across Modern Trade chains.",
            },
            {
                "num": "59% Waste",
                "label": "Trade Promotions Not Breaking Even",
                "source": "NielsenIQ",
                "title": "Trade Spend & Distributor Scheme Leakage",
                "body": "Nearly 6 in 10 trade promotions fail to generate incremental lift due to distributor forward-buying, unverified display claims, and disconnected demand-supply execution.",
            },
            {
                "num": "20%–30%",
                "label": "Working Capital & Freshness Cost",
                "source": "Working Capital",
                "title": "Carrying Cost & Near-Expiry Write-Offs",
                "body": "Static safety stocks across plants, mother godowns, and distributor depots burn 20%–30% annually in carrying cost while driving avoidable First-Expired-First-Out (FEFO) write-offs.",
            },
        ],
        "barriers_kicker": "CPG DEFENSE-IN-DEPTH BARRIER MODEL",
        "barriers_headline_lead": "A shelf stockout or OTIF miss is",
        "barriers_headline_accent": "never a single failure.",
        "barriers_subtitle_bad": "Aligned gaps across promo planning, sourcing, manufacturing & distributor delivery — click any slice to expand.",
        "barriers_subtitle_good": "Gemini Enterprise agents seal every CPG seam from demand sensing to distributor replenishment — click any slice to expand.",
        "barriers_slices": [
            {
                "plate_tag": "01 · DEMAND & PROMO",
                "layer": "01 · DEMAND & TRADE PROMO",
                "bad_num": "8%–10% OSA",
                "bad_label": "Stockouts & Promo Blindspots",
                "bad_body": "Disconnected distributor sell-out feeds, seasonal peaks, and uncalibrated trade schemes drive 20%–50% forecast error and chronic stockouts on hero SKUs.",
                "good_num": "-20% to -50%",
                "good_label": "Forecast Error & OSA Lift",
                "good_body": "Demand Sensing & Promo Lift agents fuse POS velocity, weather, and distributor orders daily to rebalance stock before shelves run dry.",
            },
            {
                "plate_tag": "02 · AGRI & PACKS",
                "layer": "02 · COMMODITY & PACKAGING",
                "bad_num": "Tier-1 Only",
                "bad_label": "Commodity & Laminate Shocks",
                "bad_body": "Siloed procurement misses raw-material harvest volatility, edible oil/resin swings, and flexible-laminate lead-time slips until packing lines halt.",
                "good_num": "Tier-N Live",
                "good_label": "Early Risk & Split-PO Staging",
                "good_body": "Commodity & Tier-N Risk agents detect supplier disruptions early and stage alternate Purchase Order splits inside pre-approved contract slabs.",
            },
            {
                "plate_tag": "03 · PLANT OEE",
                "layer": "03 · PLANTS & QUALITY",
                "bad_num": "55%–60%",
                "bad_label": "Overall Equipment Effectiveness (OEE)",
                "bad_body": "Frequent pack-size changeovers, unpredicted line stops, and manual quality checks trap 20+ points of plant capacity and inflate unit conversion cost.",
                "good_num": "+10–15% OEE",
                "good_label": "Optimal Scheduling & Vision QA",
                "good_body": "Finite Line Scheduling & Inline Quality Vision agents sequence changeovers mathematically and flag seal/weight defects in real time.",
            },
            {
                "plate_tag": "04 · CFA & OTIF",
                "layer": "04 · CFA, FLEET & CLAIMS",
                "bad_num": "1%–3% OTIF",
                "bad_label": "Deductions & 20%–35% Empty Miles",
                "bad_body": "Manual primary/secondary truck loading, unaudited freight invoices, and slow distributor damage claim checks erode net realized trade margin.",
                "good_num": "-15% Freight",
                "good_label": "3D LIFO Dispatch & Auto-Audit",
                "good_body": "OR-Tools Route/Load & Freight Audit agents maximize truck fill, defend On-Time In-Full (OTIF) SLAs, and catch overbilling pre-settlement.",
            },
        ],
        "squeeze_kicker": "THE CPG EXECUTION SQUEEZE",
        "squeeze_headline_accent": "SKU & channel complexity",
        "squeeze_headline_tail": "grows faster than teams can reconcile.",
        "squeeze_subtitle": "Multi-channel On-Time In-Full (OTIF) SLAs, quick-commerce replenishment, and trade schemes keep accelerating — spreadsheet workflows cannot keep up.",
        "squeeze_chart_label": "SKU / Promo / OTIF Velocity",
        "squeeze_cards": [
            {
                "num": "40%–60% / wk",
                "label": "Planner Time in Spreadsheets (APQC)",
                "body": "Demand, CFA, and trade-ops planners spend half their week exporting Distributor Management System (DMS) and ERP CSVs instead of resolving real stockout and OTIF exceptions.",
            },
            {
                "num": "62% Faster",
                "label": "Stockout & Shock Recovery (WEF)",
                "body": "Autonomous sensing and solver-backed reallocation collapse multi-day crisis fire-drills into hours with cited margin and fill-rate trade-offs.",
            },
            {
                "num": "+3%–5% OSA",
                "label": "Shelf Availability & Margin Lift",
                "body": "Sealing demand sensing, Multi-Echelon Inventory Optimization (MEIO), and secondary dispatch unlocks immediate revenue recovery without adding working capital.",
            },
        ],
        "plug_headline_tail": "seal {co}'s OSA & OTIF gaps — without ripping out {erp_short}.",
        "plug_criteria": [
            {"short_sub": "OSA & OTIF value seams", "body": "Targeted directly at high-leakage CPG seams: promo lift calibration, CFA safety-stock norms, changeover scheduling, and pre-settlement freight & trade claim audits."},
            {"short_sub": "24/7 sell-out triggers", "body": "Agents continuously monitor distributor orders, Modern Trade POS velocity, and plant telemetry — surfacing exceptions before shelves stock out."},
            {"short_sub": "Unified ERP + DMS context", "body": "Joins SAP/ERP ledgers, Distributor Management System (DMS) feeds, and external weather/commodity signals into one governed reasoning layer."},
            {"short_sub": "1-click Planner Sign-Off", "body": "Every stock transfer order, Purchase Order split, or trade claim credit is staged with full citations for a named manager to approve in one click."},
            {"short_sub": "TimesFM & OR-Tools math", "body": "Deterministic forecasting, Multi-Echelon Inventory Optimization (MEIO), and 3D LIFO truck loading compute exact numbers — never LLM guesses."},
        ],
        "plug_outcome_headline": "Higher OSA & OTIF",
        "plug_outcome_sub": "-62% Shock Recovery · Lower Working Capital",
        "plug_layer3_leads": "Demand · Plant · CFA & Trade Logistics Leads",
    },
    "quick_commerce": {
        "industry_category": "Quick Commerce & Hyperlocal Delivery",
        "overview_accent": "Quick Commerce Supply Chain",
        "overview_subtitle_tpl": "Keep {erp_short} as your operational core. Plug in Gemini Agents to protect 10-minute dark-store On-Shelf Availability (OSA), slash perishable shrinkage, and automate pod replenishment.",
        "capital_kicker": "QUICK COMMERCE & HYPERLOCAL REALITY",
        "capital_headline_accent": "Quick Commerce networks",
        "capital_headline_tail": "win or lose on dark-store OSA and fresh shrink.",
        "capital_subtitle": "Ultra-fast delivery promises leave zero buffer — a single missed replenishment wave or vendor short-fill turns straight into abandoned carts and expired fresh produce.",
        "capital_chips": [
            ["8%–12%", "Dark-Store OSA Risk"],
            ["6%–12%", "Perishable Shrinkage"],
            ["10–15 Min", "Promise SLA Window"],
        ],
        "capital_photo_badge": "QUICK COMMERCE INDUSTRY BENCHMARK",
        "capital_photo_pill": "Dark-Store OSA · Shrink · SLA",
        "capital_cards": [
            {
                "num": "8%–12%",
                "label": "Dark-Store On-Shelf Availability (OSA)",
                "source": "Q-Comm Benchmark",
                "title": "Peak-Hour Stockouts on Top-Velocity SKUs",
                "body": "When evening or rain-surge demand spikes hit micro-fulfillment pods, lagged mother-warehouse replenishment leaves hero SKUs unavailable and drives immediate cart abandonment.",
            },
            {
                "num": "6%–12%",
                "label": "Fresh & Perishable Shrinkage",
                "source": "Cold-Chain Audit",
                "title": "Fruits, Vegetables & Dairy Expiry Write-Offs",
                "body": "Over-ordering short-shelf-life staples and produce into low-turn pods creates 6%–12% spoilage and markdown erosion without hyperlocal First-Expired-First-Out (FEFO) intelligence.",
            },
            {
                "num": "25%–35%",
                "label": "Last-Mile Rider & Batching Drag",
                "source": "Fleet Efficiency",
                "title": "Sub-Optimal Dispatch, Idle Wait & SLA Breaches",
                "body": "Picker-to-rider handoff delays, suboptimal multi-order batching, and unpredicted traffic bottlenecks inflate per-order delivery cost and miss 10-minute promises.",
            },
            {
                "num": "40%–60%",
                "label": "City Planner Time in Spreadsheets",
                "source": "APQC · Ops Audit",
                "title": "Manual Pod Allocation & Vendor Chase Toil",
                "body": "Category and city ops teams spend half their week reconciling mother-warehouse inventory, vendor fill-rate misses, and manual inter-pod stock transfers.",
            },
        ],
        "barriers_kicker": "QUICK COMMERCE DEFENSE-IN-DEPTH BARRIER MODEL",
        "barriers_headline_lead": "A dark-store stockout or late order is",
        "barriers_headline_accent": "never a single miss.",
        "barriers_subtitle_bad": "Aligned gaps across hyperlocal forecasting, vendor fill-rates, pod slotting & rider dispatch — click any slice to expand.",
        "barriers_subtitle_good": "Gemini Enterprise agents seal every quick-commerce handoff from mother warehouse to doorstep — click any slice to expand.",
        "barriers_slices": [
            {
                "plate_tag": "01 · HYPERLOCAL",
                "layer": "01 · POD DEMAND & ASSORTMENT",
                "bad_num": "8%–12% OSA",
                "bad_label": "Evening & Weather Peak Stockouts",
                "bad_body": "Static daily forecasts miss hyperlocal weather, match-day, and festival surges across hundreds of dark stores, leaving fast-moving items stocked out during peak hours.",
                "good_num": "98%+ OSA",
                "good_label": "Live Pod-Level Demand Sensing",
                "good_body": "Hyperlocal Demand Sensing fuses 15-minute cart velocity, weather radar, and local events to trigger proactive mother-hub replenishment waves.",
            },
            {
                "plate_tag": "02 · VENDOR FILL",
                "layer": "02 · VENDOR & FRESH SOURCING",
                "bad_num": "15%–25%",
                "bad_label": "Vendor Fill-Rate & Fresh Shortfalls",
                "bad_body": "Late FMCG brand deliveries and variable mandi fresh-produce arrivals leave mother hubs short before morning dark-store milk-runs depart.",
                "good_num": "+12% Fill",
                "good_label": "Automated Split-PO & Vendor Triage",
                "good_body": "Vendor Fill-Rate Sentinel predicts short-deliveries early and automatically stages backup distributor Purchase Orders within approved rate cards.",
            },
            {
                "plate_tag": "03 · DARK STORE",
                "layer": "03 · POD SLOTTING & FRESHNESS",
                "bad_num": "6%–12% Shrink",
                "bad_label": "Perishable Expiry & Picker Congestion",
                "bad_body": "Poor bin slotting slows 90-second pick times while unmonitored short-dated lots expire silently inside cramped micro-fulfillment racks.",
                "good_num": "-30% Shrink",
                "good_label": "FEFO Slotting & Dynamic Markdowns",
                "good_body": "Slotting & Dynamic Markdown agents position top-velocity SKUs near packing benches and auto-trigger targeted flash promos before expiry.",
            },
            {
                "plate_tag": "04 · 10-MIN FLEET",
                "layer": "04 · MILK-RUN & LAST-MILE DISPATCH",
                "bad_num": "25%–35% Drag",
                "bad_label": "Sub-Optimal Waves & Return-to-Origin (RTO)",
                "bad_body": "Uncoordinated mother-to-pod van routing, rider idle wait times, and wrong-address cancellations erode unit contribution margin.",
                "good_num": "-15% Cost",
                "good_label": "OR-Tools Milk-Run & Live Dispatch",
                "good_body": "OR-Tools Routing & Address Intelligence agents optimize multi-pod replenishment vans and tighten picker-to-rider handoff precision.",
            },
        ],
        "squeeze_kicker": "THE HYPERLOCAL EXECUTION SQUEEZE",
        "squeeze_headline_accent": "Pod & SKU velocity",
        "squeeze_headline_tail": "compounds faster than ops teams can rebalance.",
        "squeeze_subtitle": "Expanding dark-store footprints, 10,000+ SKU catalogs, and 10-minute delivery SLAs outpace manual spreadsheets and static reorder points.",
        "squeeze_chart_label": "Pod / SKU / Weather Velocity",
        "squeeze_cards": [
            {
                "num": "40%–60% / wk",
                "label": "Manual Pod & Vendor Rebalance Toil",
                "body": "City ops and inventory teams spend hours every day chasing vendor appointment delays, inter-pod stockouts, and manual expiry audits across hundreds of dark stores.",
            },
            {
                "num": "62% Faster",
                "label": "Stockout & Surge Recovery (WEF)",
                "body": "Event-driven AI agents detect velocity anomalies and stage mother-warehouse wave transfers in minutes rather than waiting for next-day batch runs.",
            },
            {
                "num": "-25% to -35%",
                "label": "Perishable Shrink & Spill Reduction",
                "body": "Combining pod-level TimesFM forecasting with automated First-Expired-First-Out (FEFO) transfers and markdowns protects fresh category gross margin.",
            },
        ],
        "plug_headline_tail": "seal {co}'s dark-store & fulfillment gaps — without ripping out {erp_short}.",
        "plug_criteria": [
            {"short_sub": "Dark-store OSA & shrink seams", "body": "Targets the highest-impact quick-commerce margin levers: peak-hour SKU availability, perishable FEFO rotation, vendor fill-rate recovery, and milk-run van fill."},
            {"short_sub": "Real-time pod event triggers", "body": "Reacts within minutes to rain surges, sudden SKU stockouts, or vendor dock delays instead of waiting for overnight batch replenishment jobs."},
            {"short_sub": "Unified OMS + WMS + Maps", "body": "Connects order telemetry, dark-store bin balances, mother-hub stock, and live traffic/weather feeds into one shared operational brain."},
            {"short_sub": "1-click City Ops Sign-Off", "body": "Stages replenishment waves, dynamic markdowns, and backup vendor Purchase Orders with clear ROI math for instant manager approval."},
            {"short_sub": "TimesFM & OR-Tools solvers", "body": "Deterministic time-series forecasting and multi-drop vehicle routing compute exact pod allocations and van sequences reliably at scale."},
        ],
        "plug_outcome_headline": "98%+ Dark-Store OSA",
        "plug_outcome_sub": "-30% Fresh Shrink · Faster 10-Min SLA",
        "plug_layer3_leads": "Category · Dark-Store · City Dispatch Leads",
    },
    "ecommerce_retail": {
        "industry_category": "E-Commerce & Omnichannel Retail",
        "overview_accent": "E-Commerce Supply Chain",
        "overview_subtitle_tpl": "Keep {erp_short} as your system of record. Plug in Gemini Agents to maximize On-Shelf Availability (OSA), cut split shipments, and slash Return-to-Origin (RTO) leakage.",
        "capital_kicker": "E-COMMERCE & OMNICHANNEL RETAIL REALITY",
        "capital_headline_accent": "Digital Retail networks",
        "capital_headline_tail": "bleed contribution margin on split shipments & returns.",
        "capital_subtitle": "Millions of SKUs, festival surges, and next-day delivery promises turn regional inventory imbalances straight into long-zone freight burn and lost conversion.",
        "capital_chips": [
            ["8%–11%", "Inventory Distortion Loss"],
            ["15%–30%", "Return-to-Origin (RTO) Rate"],
            ["18%–28%", "Split-Shipment Freight Drag"],
        ],
        "capital_photo_badge": "E-COMMERCE & RETAIL BENCHMARK",
        "capital_photo_pill": "Local Placement · Lower RTO",
        "capital_cards": [
            {
                "num": "8%–11%",
                "label": "On-Shelf Availability (OSA) Distortion",
                "source": "IHL Group",
                "title": "Out-of-Stocks & Overstocks Across Fulfillment Centers",
                "body": "Misaligned regional Fulfillment Center (FC) placement leaves fast-moving SKUs stocked out in top demand zones while tying up cash in slow-moving clusters.",
            },
            {
                "num": "15%–30%",
                "label": "Return-to-Origin (RTO) & Reverse Drag",
                "source": "Retail Returns Audit",
                "title": "Failed Deliveries, Returns & Grading Backlog",
                "body": "Address errors, Cash-on-Delivery (COD) refusals, and slow reverse-logistics grading trap 15%–30% of shipped volume in expensive round-trip freight.",
            },
            {
                "num": "18%–28%",
                "label": "Split-Order & Long-Zone Shipping",
                "source": "Parcel Benchmark",
                "title": "Avoidable Air/Express Freight Burn",
                "body": "When multi-item carts cannot be fulfilled from a single regional hub, split parcels and long-zone air shipments erase unit order profitability.",
            },
            {
                "num": "40%–60%",
                "label": "Planner Time in Peak Spreadsheets",
                "source": "APQC Benchmark",
                "title": "Manual Festival Slot & Carrier Reconciliations",
                "body": "Category, Fulfillment Center (FC), and hub managers spend half their week managing inbound dock bottlenecks, carrier caps, and manual inventory re-allocation.",
            },
        ],
        "barriers_kicker": "E-COMMERCE DEFENSE-IN-DEPTH BARRIER MODEL",
        "barriers_headline_lead": "A missed delivery promise or split parcel is",
        "barriers_headline_accent": "never a single failure.",
        "barriers_subtitle_bad": "Aligned gaps across demand sensing, seller inbound, FC placement & last-mile hubs — click any slice to expand.",
        "barriers_subtitle_good": "Gemini Enterprise agents synchronize placement, promise accuracy, and last-mile delivery end to end — click any slice to expand.",
        "barriers_slices": [
            {
                "plate_tag": "01 · DEMAND & PEAK",
                "layer": "01 · DEMAND & PROMO FORECAST",
                "bad_num": "8%–11% OSA",
                "bad_label": "Festival Surge & Long-Tail Drift",
                "bad_body": "Static forecasts miss viral spikes and mega-sale elasticity, causing rapid regional stockouts on flagship products and post-sale overstock overhangs.",
                "good_num": "-30% Stockout",
                "good_label": "Live Clickstream & Demand Sensing",
                "good_body": "TimesFM Demand Sensing blends browse velocity, price promos, and regional seasonality to pre-position stock ahead of demand waves.",
            },
            {
                "plate_tag": "02 · SELLER INBOUND",
                "layer": "02 · SELLER & VENDOR INBOUND",
                "bad_num": "20%+ Delays",
                "bad_label": "Dock Congestion & PO Short-Fills",
                "bad_body": "Unpredictable seller/vendor ASN arrivals create receiving dock queues while missing inventory delays online catalog availability.",
                "good_num": "Sync Inbound",
                "good_label": "Automated Dock & Compliance Triage",
                "good_body": "Inbound & Vendor Agents predict late ASNs, auto-rebook receiving slots, and reroute high-priority Purchase Orders to alternate hubs.",
            },
            {
                "plate_tag": "03 · FC PLACEMENT",
                "layer": "03 · FULFILLMENT CENTER PLACEMENT",
                "bad_num": "18%–28% Split",
                "bad_label": "Long-Zone Transfers & Pick Bottlenecks",
                "bad_body": "Inventory parked in the wrong geographic zone forces expensive air linehaul, multi-box split shipments, and congested FC pick paths.",
                "good_num": "Local-First",
                "good_label": "Regional Placement & Smart Slotting",
                "good_body": "Multi-Echelon Placement & Slotting agents keep 85%+ of multi-item orders single-box fulfilled from the nearest local Fulfillment Center.",
            },
            {
                "plate_tag": "04 · LAST MILE & RTO",
                "layer": "04 · SORTATION, FLEET & RETURNS",
                "bad_num": "15%–30% RTO",
                "bad_label": "Failed Drops & Reverse Logistics Cost",
                "bad_body": "Bad geocodes, overloaded delivery stations, and slow return liquidation turn reverse logistics into a silent margin drain.",
                "good_num": "-20% RTO Cost",
                "good_label": "Address AI, OR-Tools & Keep-It Routing",
                "good_body": "Geocoding, Route Optimization, and Returns Triage agents lift first-attempt delivery success and route returns to highest-recovery channels.",
            },
        ],
        "squeeze_kicker": "THE E-COMMERCE EXECUTION SQUEEZE",
        "squeeze_headline_accent": "Order & promise velocity",
        "squeeze_headline_tail": "outpaces manual fulfillment orchestration.",
        "squeeze_subtitle": "Same-day delivery expectations, massive seller catalogs, and festival volume surges stretch static rules and spreadsheet planning to the breaking point.",
        "squeeze_chart_label": "SKU / Promise / Peak Velocity",
        "squeeze_cards": [
            {
                "num": "40%–60% / wk",
                "label": "Manual FC & Hub Exception Toil",
                "body": "Network planners spend half their week firefighting carrier capacity caps, misrouted linehaul loads, and stalled reverse-logistics claims across disconnected tools.",
            },
            {
                "num": "62% Faster",
                "label": "Network Bottleneck Recovery (WEF)",
                "body": "Autonomous rerouting across Fulfillment Centers, mother hubs, and carriers absorbs weather or peak shocks before customer delivery promises slip.",
            },
            {
                "num": "-15% to -20%",
                "label": "Fulfillment & Return Cost Reduction",
                "body": "Local-first inventory placement, 3D linehaul consolidation, and automated RTO/returns triage compound directly into contribution margin.",
            },
        ],
        "plug_headline_tail": "seal {co}'s placement, promise & RTO gaps — without ripping out {erp_short}.",
        "plug_criteria": [
            {"short_sub": "Placement, promise & RTO seams", "body": "Targets the highest-ROI e-commerce levers: regional FC placement, Available-to-Promise (ATP) accuracy, linehaul cube fill, and Return-to-Origin (RTO) prevention."},
            {"short_sub": "24/7 peak & carrier triggers", "body": "Monitors cart velocity, FC backlog queues, and hub load factors continuously so imbalances are corrected before cut-off times pass."},
            {"short_sub": "Unified OMS + WMS + Carrier", "body": "Synthesizes order streams, warehouse capacity, seller scorecards, and live courier telemetry in one governed intelligence layer."},
            {"short_sub": "1-click Network Ops Sign-Off", "body": "Stages stock rebalance transfers, carrier re-allocations, and seller actions with transparent cost-vs-SLA math for one-click approval."},
            {"short_sub": "OR-Tools & TimesFM math", "body": "Deterministic routing, 3D load packing, and probabilistic demand solvers ensure reliable, auditable execution at peak scale."},
        ],
        "plug_outcome_headline": "Higher Local Fill & SLA",
        "plug_outcome_sub": "Fewer Split Orders · Lower RTO Cost",
        "plug_layer3_leads": "Inventory · Fulfillment Center · Last-Mile Leads",
    },
    "automotive_oem": {
        "industry_category": "Automotive & Mobility Manufacturing",
        "overview_accent": "Automotive Supply Chain",
        "overview_subtitle_tpl": "Keep {erp_short} as your system of record. Plug in Gemini Agents to prevent Tier-N line stoppages, lift plant Overall Equipment Effectiveness (OEE), and eliminate expedite freight.",
        "capital_kicker": "AUTOMOTIVE & MOBILITY REALITY",
        "capital_headline_accent": "Automotive Supply Chains",
        "capital_headline_tail": "cannot afford a single Tier-N part stoppage.",
        "capital_subtitle": "Just-in-Time (JIT) mixed-model assembly, thousands of Tier-1/2/3 components, and dealer variant shifts leave zero tolerance for supplier or shop-floor blind spots.",
        "capital_chips": [
            ["55%–65%", "Avg. Plant OEE Baseline"],
            ["Tier-1 Only", "Legacy Supplier Visibility"],
            ["15%–25%", "Expedite & VOR Freight Drag"],
        ],
        "capital_photo_badge": "AUTOMOTIVE OEM BENCHMARK",
        "capital_photo_pill": "Zero Line-Stop · OEE · JIT",
        "capital_cards": [
            {
                "num": "Zero Stop",
                "label": "Line-Stoppage Margin Exposure",
                "source": "Siemens · OEM Audit",
                "title": "Single Missing Part Halts Mixed-Model Assembly",
                "body": "A single delayed Tier-2 semiconductor, wiring harness, or casting halts high-speed assembly lines within hours — erasing daily vehicle output and dealer allocation commitments.",
            },
            {
                "num": "55%–65%",
                "label": "Overall Equipment Effectiveness (OEE)",
                "source": "Manufacturing Audit",
                "title": "Trapped Press, Weld & Paint-Shop Capacity",
                "body": "Unplanned robotic maintenance, paint-color changeover losses, and manual takt re-sequencing leave 20+ percentage points of plant capacity unrealized vs. best-in-class.",
            },
            {
                "num": "Tier-N Risk",
                "label": "Sub-Tier Component Blind Spots",
                "source": "Supply Network Audit",
                "title": "Hidden Tier-2/3 Forge, Chip & Port Bottlenecks",
                "body": "Traditional ERP release schedules only see Tier-1 vendor parks — leaving upstream alloy, electronic control unit (ECU), and port disruptions hidden until buffers run dry.",
            },
            {
                "num": "15%–25%",
                "label": "Expedite & Vehicle-Off-Road (VOR) Cost",
                "source": "Inbound & Spares",
                "title": "Emergency Air Freight & Imbalanced Spares",
                "body": "Premium expedite charters for inbound shortages and poorly positioned aftermarket genuine-parts depots inflate logistics cost and slow dealer repair turnaround.",
            },
        ],
        "barriers_kicker": "AUTOMOTIVE DEFENSE-IN-DEPTH BARRIER MODEL",
        "barriers_headline_lead": "An assembly line stop or dealer delay is",
        "barriers_headline_accent": "never a single miss.",
        "barriers_subtitle_bad": "Aligned gaps across dealer trim mix, Tier-N parts, plant OEE & inbound/spares logistics — click any slice to expand.",
        "barriers_subtitle_good": "Gemini Enterprise agents protect Just-in-Time (JIT) continuity from Tier-N suppliers to dealer showrooms — click any slice to expand.",
        "barriers_slices": [
            {
                "plate_tag": "01 · DEALER MIX",
                "layer": "01 · BOOKING & VARIANT S&OP",
                "bad_num": "20%–35%",
                "bad_label": "Trim, Powertrain & Variant Drift",
                "bad_body": "Slow dealer-booking consolidation creates overproduction of slow trims while high-demand EV/SUV variants face long customer waiting lists.",
                "good_num": "-30% Drift",
                "good_label": "Live Booking & Trim-Mix Sensing",
                "good_body": "Variant Demand & S&OP agents sync live dealership bookings with plant build slots and long-lead powertrain/battery supply.",
            },
            {
                "plate_tag": "02 · TIER-N PARTS",
                "layer": "02 · TIER-N SUPPLIER NETWORK",
                "bad_num": "Tier-1 Only",
                "bad_label": "Hidden Chip, Alloy & Tooling Risks",
                "bad_body": "EDI schedules miss Tier-2/3 capacity constraints, port delays, and engineering change order (ECO) cutover mismatches across vendor parks.",
                "good_num": "Tier-N Graph",
                "good_label": "Early Sub-Tier Risk & Dual-Sourcing",
                "good_body": "Tier-N Risk Sentinel maps sub-tier BOM dependencies early and stages approved alternate vendor allocations before line buffers drop.",
            },
            {
                "plate_tag": "03 · PLANT OEE",
                "layer": "03 · ASSEMBLY, PAINT & QUALITY",
                "bad_num": "55%–65% OEE",
                "bad_label": "Downtime & Paint Changeover Loss",
                "bad_body": "Unplanned weld/press stoppages, sub-optimal paint batching, and late quality defect detection drive costly rework and lost takt throughput.",
                "good_num": "+10–15% OEE",
                "good_label": "Mixed-Model Takt & Vision QA",
                "good_body": "Finite Sequencer & Predictive OEE agents optimize paint/assembly runs mathematically and detect weld/torque anomalies before end-of-line.",
            },
            {
                "plate_tag": "04 · MILK-RUN & VOR",
                "layer": "04 · INBOUND, OUTBOUND & SPARES",
                "bad_num": "15%–25% Drag",
                "bad_label": "Expedite Freight & Spares Imbalance",
                "bad_body": "Under-filled vendor milk-runs, unreturned steel racks/dunnage, and Vehicle-Off-Road (VOR) dealer stockouts erode logistics and aftermarket margins.",
                "good_num": "-15% Freight",
                "good_label": "Milk-Run Math & VOR Placement",
                "good_body": "OR-Tools Milk-Run, Auto-Carrier, and Spares MEIO agents maximize truck cube fill, reconcile returnable racks, and boost dealer parts fill rate.",
            },
        ],
        "squeeze_kicker": "THE AUTOMOTIVE EXECUTION SQUEEZE",
        "squeeze_headline_accent": "Variant & Tier-N complexity",
        "squeeze_headline_tail": "compounds faster than material planners can expedite.",
        "squeeze_subtitle": "Electrification transitions, software-defined vehicle BOMs, and global Tier-N volatility overwhelm static MRP runs and manual expediting spreadsheets.",
        "squeeze_chart_label": "Variant / Tier-N / BOM Velocity",
        "squeeze_cards": [
            {
                "num": "40%–60% / wk",
                "label": "Material Control Expediting Toil",
                "body": "Material planners and vendor schedulers spend half their week chasing ASN discrepancies, tracking emergency shipments, and manually re-sequencing build schedules.",
            },
            {
                "num": "62% Faster",
                "label": "Supplier Shock Recovery (WEF)",
                "body": "Multi-agent BOM impact analysis and automated alternate-part allocation cut supplier disruption response from multi-day war rooms down to hours.",
            },
            {
                "num": "+10–15% OEE",
                "label": "Shop-Floor & Logistics Efficiency",
                "body": "Synchronizing mixed-model line scheduling, vendor milk-runs, and returnable dunnage tracking lifts throughput while slashing premium expedite freight.",
            },
        ],
        "plug_headline_tail": "protect {co}'s assembly & Tier-N flow — without ripping out {erp_short}.",
        "plug_criteria": [
            {"short_sub": "Zero line-stop & OEE seams", "body": "Targets high-value automotive pain points: Tier-N BOM risk, mixed-model paint/assembly sequencing, vendor milk-run fill, and aftermarket VOR spares."},
            {"short_sub": "24/7 ASN & shop-floor triggers", "body": "Continuously monitors EDI 856/ASN delays, vendor park readiness, and robotic PLC health to intervene hours before assembly starvation."},
            {"short_sub": "Unified ERP + MES + BOM Graph", "body": "Links SAP/MRP ledgers, Manufacturing Execution Systems (MES), and multi-tier supplier graphs into one governed decision layer."},
            {"short_sub": "1-click Plant & Material Sign-Off", "body": "Stages schedule revisions, alternate vendor releases, and expedite trade-offs with full impact citations for named plant leaders to approve."},
            {"short_sub": "OR-Tools & Predictive ML math", "body": "Deterministic mixed-model scheduling, milk-run VRP, and predictive maintenance compute exact plans with full engineering traceability."},
        ],
        "plug_outcome_headline": "Zero Unplanned Stops",
        "plug_outcome_sub": "+10–15% OEE · Lower Expedite Freight",
        "plug_layer3_leads": "Material Control · Plant Ops · Logistics Leads",
    },
    "pharma_lifesciences": {
        "industry_category": "Pharmaceuticals & Life Sciences",
        "overview_accent": "Pharma Supply Chain",
        "overview_subtitle_tpl": "Keep {erp_short} as your validated system of record. Plug in Gemini Agents to prevent 2–8°C cold-chain excursions, accelerate Good Manufacturing Practice (GMP) batch release, and protect patient fill rates.",
        "capital_kicker": "PHARMACEUTICALS & LIFE SCIENCES REALITY",
        "capital_headline_accent": "Life Sciences Supply Chains",
        "capital_headline_tail": "have zero tolerance for cold-chain or shortage gaps.",
        "capital_subtitle": "Strict regulatory compliance, multi-month Active Pharmaceutical Ingredient (API) lead times, and sensitive biologics lanes turn manual delays straight into batch loss and patient shortages.",
        "capital_chips": [
            ["2–8°C", "Validated Cold-Chain Risk"],
            ["30%–50%", "QA Batch Release Cycle Lag"],
            ["4%–8%", "Short-Dated Expiry Exposure"],
        ],
        "capital_photo_badge": "PHARMA & BIOTECH BENCHMARK",
        "capital_photo_pill": "Cold-Chain · GMP · Fill Rate",
        "capital_cards": [
            {
                "num": "$35B / yr",
                "label": "Global Cold-Chain Excursion Loss",
                "source": "IQVIA Biopharma",
                "title": "Temperature Breaches Across Biologics & Vaccine Lanes",
                "body": "Customs holds, tarmac delays, and passive-shipper drift across 2–8°C Good Distribution Practice (GDP) lanes cause costly batch quarantine and destruction.",
            },
            {
                "num": "30%–50%",
                "label": "Cycle Time in Manual QA Review",
                "source": "GMP Ops Benchmark",
                "title": "Electronic Batch Record (eBR) Release Bottlenecks",
                "body": "Manual reconciliation of batch deviations, lab tests, and supplier certificates of analysis traps finished medicine in quarantine vaults for weeks.",
            },
            {
                "num": "4%–8%",
                "label": "Short-Dated & Expiry Write-Offs",
                "source": "Pharma Inventory",
                "title": "Preventable Expiration Across Regional Depots",
                "body": "Siloed lot-level visibility across central vaults, wholesalers, and hospital tenders leaves short-dated inventory stranded instead of reallocated via FEFO.",
            },
            {
                "num": "10%–15%",
                "label": "Critical Tender & Hospital OTIF Risk",
                "source": "Healthcare Supply",
                "title": "API Shortages & Rigid Campaign Schedules",
                "body": "Single-source Active Pharmaceutical Ingredient (API) disruptions and rigid sterile-suite changeovers drive hospital backorders and government tender penalties.",
            },
        ],
        "barriers_kicker": "PHARMA DEFENSE-IN-DEPTH BARRIER MODEL",
        "barriers_headline_lead": "A drug shortage or cold-chain loss is",
        "barriers_headline_accent": "never a single failure.",
        "barriers_subtitle_bad": "Aligned gaps across tender demand, API sourcing, GMP batch release & 2–8°C lanes — click any slice to expand.",
        "barriers_subtitle_good": "Gemini Enterprise agents fortify quality, compliance, and cold-chain continuity with full audit trails — click any slice to expand.",
        "barriers_slices": [
            {
                "plate_tag": "01 · DEMAND & TENDER",
                "layer": "01 · EPIDEMIOLOGY & TENDER PLAN",
                "bad_num": "20%–35%",
                "bad_label": "Seasonal & Tender Demand Swings",
                "bad_body": "Disconnected regional prescription trends and hospital tender awards leave sterile/oral solid dosage (OSD) campaigns misaligned with patient demand.",
                "good_num": "Live Sensing",
                "good_label": "Market & Tender Allocation Sync",
                "good_body": "Demand & Allocation agents track regional prescription shifts and tender calendars early to protect critical hospital fill rates.",
            },
            {
                "plate_tag": "02 · API & EXCIPIENT",
                "layer": "02 · API & STERILE PACKAGING",
                "bad_num": "Single-Source",
                "bad_label": "API, Vial & Excipient Bottlenecks",
                "bad_body": "Late detection of upstream Drug Master File (DMF) supplier audits or sterile vial shortages stalls formulation plants for months.",
                "good_num": "Tier-N Watch",
                "good_label": "Validated Alternate Sourcing",
                "good_body": "Supplier Risk agents monitor sub-tier API compliance and stage orders across pre-qualified alternate sites before safety buffers erode.",
            },
            {
                "plate_tag": "03 · GMP & BATCH",
                "layer": "03 · STERILE CAMPAIGNS & QA",
                "bad_num": "30%–50% Lag",
                "bad_label": "Manual eBR & Deviation Review",
                "bad_body": "Paper/PDF batch dossier checks and complex cleaning-validation changeovers lock up finished goods and plant capacity.",
                "good_num": "Audit-Ready",
                "good_label": "Copilot eBR & Campaign Scheduling",
                "good_body": "Batch Record & Campaign agents pre-audit Electronic Batch Records (eBRs) and sequence cleanroom runs to cut release lag safely.",
            },
            {
                "plate_tag": "04 · COLD CHAIN",
                "layer": "04 · 2–8°C LANES & FEFO VAULTS",
                "bad_num": "4%–8% Expiry",
                "bad_label": "Excursions & Short-Dated Write-Offs",
                "bad_body": "Delayed customs intervention and static depot allocations expose temperature-sensitive lots to excursion and expiration losses.",
                "good_num": "Zero-Excursion",
                "good_label": "Live Cold-Chain & FEFO Rerouting",
                "good_body": "Cold-Chain Sentinel predicts thermal-pack depletion in transit and triggers proactive customs/lane intervention plus FEFO lot reallocation.",
            },
        ],
        "squeeze_kicker": "THE LIFE SCIENCES EXECUTION SQUEEZE",
        "squeeze_headline_accent": "Biologics & regulatory complexity",
        "squeeze_headline_tail": "outpaces manual QA and planning teams.",
        "squeeze_subtitle": "Specialized cold-chain therapies, regional serialization mandates, and multi-tier API risks overwhelm spreadsheet coordination.",
        "squeeze_chart_label": "Biologics / Compliance / Lane Velocity",
        "squeeze_cards": [
            {
                "num": "40%–60% / wk",
                "label": "Manual QA, Lot & Allocation Toil",
                "body": "Supply and quality teams spend half their week reconciling batch spreadsheets, distributor shelf-life reports, and lane telemetry across siloed systems.",
            },
            {
                "num": "62% Faster",
                "label": "Disruption & Shortage Response (WEF)",
                "body": "Automated lot traceability and multi-site allocation cut shortage and excursion response cycles from days to hours with full audit lineage.",
            },
            {
                "num": "100% Auditable",
                "label": "GxP Human-in-the-Loop Governance",
                "body": "Every recommendation carries immutable Cloud Audit Logs, source citations, and mandatory Qualified Person (QP) sign-off before execution.",
            },
        ],
        "plug_headline_tail": "fortify {co}'s GMP & cold-chain flow — without ripping out {erp_short}.",
        "plug_criteria": [
            {"short_sub": "Cold-chain, eBR & FEFO seams", "body": "Focuses on regulated pharma bottlenecks: 2–8°C excursion prevention, pre-release batch dossier checks, API risk monitoring, and short-dated lot FEFO."},
            {"short_sub": "24/7 IoT thermal & lot triggers", "body": "Watches live cold-chain logger streams, customs milestones, and vault expiry dates continuously to prevent losses before thresholds breach."},
            {"short_sub": "Validated ERP + QMS + LIMS", "body": "Bridges ERP, Quality Management Systems (QMS), and cold-chain telemetry read-only while preserving validated system-of-record boundaries."},
            {"short_sub": "Mandatory QP / QA Sign-Off", "body": "Enforces strict human-in-the-loop authority — no batch disposition, recall, or lot release executes without named regulatory sign-off."},
            {"short_sub": "Deterministic Campaign & FEFO", "body": "Mathematical campaign optimization and shelf-life network solvers guarantee compliant, reproducible supply decisions."},
        ],
        "plug_outcome_headline": "Protected Patient Supply",
        "plug_outcome_sub": "Fewer Excursions · Faster Compliant Release",
        "plug_layer3_leads": "Supply Chain · Quality (QP/QA) · Cold-Chain Leads",
    },
    "heavy_materials_metals": {
        "industry_category": "Heavy Materials, Cement & Metals",
        "overview_accent": "Industrial Supply Chain",
        "overview_subtitle_tpl": "Keep {erp_short} as your system of record. Plug in Gemini Agents to cut primary/secondary lead-distance freight, optimize fuel/kiln economics, and eliminate rail demurrage.",
        "capital_kicker": "HEAVY MATERIALS, CEMENT & METALS REALITY",
        "capital_headline_accent": "Heavy Industrial networks",
        "capital_headline_tail": "make or lose EBITDA on freight, energy & kiln uptime.",
        "capital_subtitle": "Freight and energy dominate delivered cost — suboptimal plant-to-market allocation, fuel calorific drift, or rail rake demurrage hits margin immediately.",
        "capital_chips": [
            ["25%–35%", "Logistics Share of Cost"],
            ["30%–45%", "Energy & Fuel COGS Share"],
            ["60%–70%", "Kiln / Mill OEE Baseline"],
        ],
        "capital_photo_badge": "HEAVY INDUSTRIAL BENCHMARK",
        "capital_photo_pill": "Freight · Energy · Plant OEE",
        "capital_cards": [
            {
                "num": "25%–35%",
                "label": "Freight & Lead-Distance Cost Share",
                "source": "Bulk Logistics Audit",
                "title": "Primary Rail/Road Mix & Empty Backhauls",
                "body": "Sub-optimal plant-to-dealer sourcing, unnecessary road haulage over rail rakes, and empty bulker returns represent the single largest controllable EBITDA lever.",
            },
            {
                "num": "30%–45%",
                "label": "Fuel, Petcoke & Power COGS",
                "source": "Industrial Energy",
                "title": "Calorific Mix & Peak-Tariff Grinding/Smelting",
                "body": "Coal/petcoke price swings, sub-optimal Alternative Fuel & Raw Material (AFR) blending, and peak-hour power tariffs directly compress realized margin per ton.",
            },
            {
                "num": "60%–70%",
                "label": "Kiln, Smelter & Mill OEE",
                "source": "Process Reliability",
                "title": "Unplanned Stoppages & Grade Changeover Loss",
                "body": "Refractory hot-spots, mill trips, and suboptimal campaign runs create steep fixed-cost absorption losses across integrated plants and grinding/rolling units.",
            },
            {
                "num": "3%–7%",
                "label": "Demurrage & Freight Bill Leakage",
                "source": "Transport Audit",
                "title": "Rail Wharfage, Detention & Unaudited Claims",
                "body": "Railway siding bottlenecks, packer bay queues, and manual transporter invoice verification quietly leak 3%–7% of annual bulk logistics spend.",
            },
        ],
        "barriers_kicker": "INDUSTRIAL DEFENSE-IN-DEPTH BARRIER MODEL",
        "barriers_headline_lead": "Margin erosion per ton is",
        "barriers_headline_accent": "never a single bottleneck.",
        "barriers_subtitle_bad": "Aligned gaps across plant-market S&OP, fuel/ore sourcing, kiln/mill OEE & rail-road dispatch — click any slice to expand.",
        "barriers_subtitle_good": "Gemini Enterprise agents co-optimize landed cost per ton from mine/fuel intake to dealer/site delivery — click any slice to expand.",
        "barriers_slices": [
            {
                "plate_tag": "01 · BLEND & S&OP",
                "layer": "01 · PLANT-TO-MARKET S&OP",
                "bad_num": "Margin Drag",
                "bad_label": "Sub-Optimal Sourcing & Lead Distance",
                "bad_body": "Static monthly allocation assigns markets to distant mother plants instead of dynamically balancing kiln/smelter cost, power tariffs, and freight.",
                "good_num": "Optimal Mix",
                "good_label": "Live Landed-Cost S&OP Math",
                "good_body": "Network S&OP agents continuously re-solve plant, grinding/rolling unit, and market assignments to maximize contribution per ton.",
            },
            {
                "plate_tag": "02 · FUEL & ORE",
                "layer": "02 · FUEL, ORE & RAW MATERIALS",
                "bad_num": "30%–45% COGS",
                "bad_label": "Calorific & Commodity Volatility",
                "bad_body": "Disconnected procurement misses import coal/petcoke landed-kcal arbitrages, thermal fly-ash linkages, and port congestion penalties.",
                "good_num": "Kcal Guard",
                "good_label": "Fuel Mix & Contract Optimization",
                "good_body": "Commodity & Fuel agents track landed energy cost and port queues daily to stage lowest-cost fuel blends and contract switches.",
            },
            {
                "plate_tag": "03 · KILN & MILL",
                "layer": "03 · KILNS, SMELTERS & QUALITY",
                "bad_num": "60%–70% OEE",
                "bad_label": "Unplanned Trips & Energy Waste",
                "bad_body": "Reactive maintenance and manual campaign scheduling trigger unplanned kiln/mill downtime and off-peak energy tariff misses.",
                "good_num": "+8–12% OEE",
                "good_label": "Predictive Reliability & Off-Peak Math",
                "good_body": "Predictive OEE & Campaign agents align grinding/rolling runs with off-peak power windows and flag equipment drift before failure.",
            },
            {
                "plate_tag": "04 · RAIL & BULK",
                "layer": "04 · RAIL RAKES, FLEET & DEALERS",
                "bad_num": "3%–7% Leak",
                "bad_label": "Demurrage, Detention & Bill Errors",
                "bad_body": "Uncoordinated rake loading, truck yard turnaround delays, and manual transporter billing audits bleed cash across hundreds of depots.",
                "good_num": "-12% Freight",
                "good_label": "Rake/Fleet Routing & Auto-Audit",
                "good_body": "OR-Tools Bulk Dispatch & Freight Audit agents cut turnaround times, eliminate rail demurrage, and verify every ton-km invoice automatically.",
            },
        ],
        "squeeze_kicker": "THE INDUSTRIAL EXECUTION SQUEEZE",
        "squeeze_headline_accent": "Energy, rail & market volatility",
        "squeeze_headline_tail": "moves faster than monthly S&OP spreadsheets.",
        "squeeze_subtitle": "Dynamic power tariffs, railway rake availability, and regional infra/dealer demand spikes punish static plant-to-market plans.",
        "squeeze_chart_label": "Energy / Rake / Demand Volatility",
        "squeeze_cards": [
            {
                "num": "40%–60% / wk",
                "label": "Manual Dispatch & S&OP Re-Planning",
                "body": "Zonal logistics and plant planners spend half their week juggling rake indents, transporter rate cards, and depot stock spreadsheets.",
            },
            {
                "num": "62% Faster",
                "label": "Plant & Rail Shock Recovery (WEF)",
                "body": "Solver-backed re-allocation instantly shifts dealer orders across plants, grinding units, and rail/road lanes when outages or monsoons hit.",
            },
            {
                "num": "2%–5% EBITDA",
                "label": "Delivered Margin Protection",
                "body": "Co-optimizing landed fuel cost, off-peak mill utilization, and shorter primary lead distances compounds directly into EBITDA per ton.",
            },
        ],
        "plug_headline_tail": "cut {co}'s landed cost per ton — without ripping out {erp_short}.",
        "plug_criteria": [
            {"short_sub": "Lead distance, fuel & OEE seams", "body": "Targets the highest-leverage heavy industrial drivers: plant-to-market allocation, rail-road rake mix, off-peak energy scheduling, and freight bill audits."},
            {"short_sub": "24/7 plant & siding triggers", "body": "Monitors kiln/mill telemetry, silo levels, rail siding queues, and port fuel vessels continuously to prevent demurrage and stockouts."},
            {"short_sub": "Unified ERP + Historian + GPS", "body": "Combines SAP ledgers, plant PLC/historian signals, and GPS fleet/rail trackers into one governed operational view."},
            {"short_sub": "1-click Unit & Zonal Sign-Off", "body": "Stages allocation shifts, rake indents, and freight audit holds with exact per-ton margin math for unit heads to approve."},
            {"short_sub": "OR-Tools Network & Rake Math", "body": "Deterministic linear/mixed-integer optimization solves multi-plant allocation, lead distance, and truck scheduling with mathematical precision."},
        ],
        "plug_outcome_headline": "Lower Landed Cost / Ton",
        "plug_outcome_sub": "Shorter Lead Distance · Higher Kiln/Mill OEE",
        "plug_layer3_leads": "Unit Heads · Zonal Logistics · Procurement Leads",
    },
    "chemicals_paints": {
        "industry_category": "Chemicals, Paints & Coatings",
        "overview_accent": "Coatings & Chemical Supply Chain",
        "overview_subtitle_tpl": "Keep {erp_short} as your system of record. Plug in Gemini Agents to lift dealer shade On-Shelf Availability (OSA), slash batch washout waste, and protect feedstock margins.",
        "capital_kicker": "CHEMICALS, PAINTS & COATINGS REALITY",
        "capital_headline_accent": "Coatings & Chemical networks",
        "capital_headline_tail": "juggle extreme SKU counts, batch waste & volatile inputs.",
        "capital_subtitle": "Thousands of shades, tint bases, and seasonal dealer demand spikes turn forecasting lag and poor batch sequencing straight into lost dealer fill rates and solvent waste.",
        "capital_chips": [
            ["8%–12%", "Dealer Shade OSA Risk"],
            ["15%–25%", "Batch Changeover & Washout"],
            ["40%–55%", "Crude-Linked Input COGS"],
        ],
        "capital_photo_badge": "COATINGS & CHEMICALS BENCHMARK",
        "capital_photo_pill": "Shade OSA · Batch Yield · Margin",
        "capital_cards": [
            {
                "num": "8%–12%",
                "label": "Dealer Shade & Tint-Base OSA Risk",
                "source": "Coatings Benchmark",
                "title": "Seasonal & Hyperlocal Dealer Stockouts",
                "body": "Thousands of pack-size and tint-base combinations across regional depots leave high-turn decorative shades stocked out during festive and post-monsoon surges.",
            },
            {
                "num": "15%–25%",
                "label": "Batch Changeover & Washout Loss",
                "source": "Process Mfg Audit",
                "title": "Sub-Optimal Reactor & Mixer Sequencing",
                "body": "Poor light-to-dark pigment and resin scheduling multiplies tank cleaning cycles, solvent washout waste, and lost plant reactor availability.",
            },
            {
                "num": "40%–55%",
                "label": "Feedstock & Resin COGS Volatility",
                "source": "Chemical Sourcing",
                "title": "Crude, Monomer & Titanium Dioxide Swings",
                "body": "Sharp moves in petrochemical monomers, solvents, and pigments squeeze gross margins unless procurement aligns contract timing with live production plans.",
            },
            {
                "num": "20%–30%",
                "label": "Depot Carrying & Freight Leakage",
                "source": "Distribution Audit",
                "title": "Fragmented Dealer Replenishment & Hazmat Cost",
                "body": "Frequent small-drop dealer deliveries, static depot buffers, and manual transporter audits inflate carrying and secondary freight costs.",
            },
        ],
        "barriers_kicker": "COATINGS & CHEMICAL DEFENSE-IN-DEPTH MODEL",
        "barriers_headline_lead": "A dealer stockout or batch yield loss is",
        "barriers_headline_accent": "never a single miss.",
        "barriers_subtitle_bad": "Aligned gaps across dealer demand, feedstock sourcing, reactor sequencing & depot replenishment — click any slice to expand.",
        "barriers_subtitle_good": "Gemini Enterprise agents synchronize tint-base forecasting, reactor sequencing, and dealer delivery — click any slice to expand.",
        "barriers_slices": [
            {
                "plate_tag": "01 · SHADE & DEALER",
                "layer": "01 · DEALER & SHADE SENSING",
                "bad_num": "8%–12% OSA",
                "bad_label": "Festive & Tint-Base Stockouts",
                "bad_body": "Slow aggregation of dealer tinting-machine consumption misses regional weather and festive shifts, driving both hero stockouts and slow-mover buildup.",
                "good_num": "98%+ Fill",
                "good_label": "Hyper-SKU Dealer Demand Sensing",
                "good_body": "TimesFM Sensing reads daily dealer orders, weather, and regional paint seasons to position exact base/pack stock before demand peaks.",
            },
            {
                "plate_tag": "02 · FEEDSTOCK",
                "layer": "02 · RESIN, PIGMENT & SOLVENT",
                "bad_num": "Volatile COGS",
                "bad_label": "Monomer & Import Lead-Time Shocks",
                "bad_body": "Crude-linked price spikes and port delays on titanium dioxide (TiO2) and additives catch formulation plants unprepared.",
                "good_num": "Index Guard",
                "good_label": "Commodity Index & Alternate Sourcing",
                "good_body": "Commodity & Tier-N agents monitor port arrivals and feedstock indices daily to stage optimal Purchase Order timing and approved alternates.",
            },
            {
                "plate_tag": "03 · REACTOR SEQ",
                "layer": "03 · MIXING, BATCHING & QC",
                "bad_num": "15%–25% Loss",
                "bad_label": "Changeover Washout & Shade Drift",
                "bad_body": "Manual batch scheduling causes excess reactor washouts, solvent loss, and off-spec viscosity or color adjustments.",
                "good_num": "-30% Washout",
                "good_label": "Light-to-Dark Optimal Sequencing",
                "good_body": "Finite Batch Scheduler sequences compatible chemistry families mathematically while inline quality models prevent off-spec rework.",
            },
            {
                "plate_tag": "04 · DEPOT & FLEET",
                "layer": "04 · REGIONAL DEPOTS & DEALER FLEET",
                "bad_num": "3%–7% Leak",
                "bad_label": "Small-Drop Freight & Bill Leakage",
                "bad_body": "Under-utilized multi-drop dealer trucks, hazmat compliance delays, and unverified freight bills erode net distribution margin.",
                "good_num": "-15% Freight",
                "good_label": "3D Load Consolidation & Auto-Audit",
                "good_body": "OR-Tools Routing & Freight Audit agents consolidate multi-dealer runs, balance axle weights, and catch invoice variances pre-payment.",
            },
        ],
        "squeeze_kicker": "THE CHEMICAL & COATINGS EXECUTION SQUEEZE",
        "squeeze_headline_accent": "SKU & formulation complexity",
        "squeeze_headline_tail": "outpaces manual batch and depot planning.",
        "squeeze_subtitle": "Expanding decorative/industrial catalogs, same-day dealer expectations, and volatile petrochemical inputs stretch static planning tools.",
        "squeeze_chart_label": "Shade / Batch / Feedstock Velocity",
        "squeeze_cards": [
            {
                "num": "40%–60% / wk",
                "label": "Manual Depot & Batch Re-Planning",
                "body": "Plant schedulers and depot controllers burn half their week adjusting batch sequences, chasing raw-material imports, and reconciling dealer backorders.",
            },
            {
                "num": "62% Faster",
                "label": "Feedstock & Surge Recovery (WEF)",
                "body": "Agentic coordination across plants, regional depots, and suppliers resolves shortages and demand spikes in hours rather than days.",
            },
            {
                "num": "-25% Washout",
                "label": "Higher Plant Yield & Lower Waste",
                "body": "Deterministic light-to-dark batch sequencing cuts solvent waste, lowers effluent load, and frees hidden reactor capacity.",
            },
        ],
        "plug_headline_tail": "seal {co}'s shade, batch & depot gaps — without ripping out {erp_short}.",
        "plug_criteria": [
            {"short_sub": "Dealer OSA & batch yield seams", "body": "Targets coatings/chemical value pools directly: hyper-SKU tint-base sensing, light-to-dark reactor sequencing, depot MEIO, and multi-drop dealer fleet routing."},
            {"short_sub": "24/7 dealer & tank triggers", "body": "Continuously monitors dealer order velocity, depot safety buffers, and monomer ship arrivals to trigger early corrective staging."},
            {"short_sub": "Unified ERP + Plant + Dealer", "body": "Connects ERP ledgers, batch execution data, and dealer order portals without disturbing core systems of record."},
            {"short_sub": "1-click Plant & Depot Sign-Off", "body": "Stages optimized batch schedules, depot transfers, and vendor orders with transparent cost and service impact for instant sign-off."},
            {"short_sub": "OR-Tools & TimesFM math", "body": "Deterministic batch scheduling, multi-echelon stock math, and 3D truck packing compute exact operational plans every cycle."},
        ],
        "plug_outcome_headline": "98%+ Dealer Fill & Yield",
        "plug_outcome_sub": "Lower Washout Waste · Faster Replenishment",
        "plug_layer3_leads": "Demand · Plant Batch · Regional Depot Leads",
    },
    "enterprise_tech_bfsi": {
        "industry_category": "Enterprise Technology & Operations Supply Chain",
        "overview_accent": "Enterprise Operations Supply Chain",
        "overview_subtitle_tpl": "Keep {erp_short} as your system of record. Plug in Gemini Agents to eliminate indirect spend leakage, cut hardware rollout lead times, and automate vendor governance.",
        "capital_kicker": "ENTERPRISE TECH & INFRASTRUCTURE OPS REALITY",
        "capital_headline_accent": "Enterprise Operations teams",
        "capital_headline_tail": "lose velocity to maverick spend & hardware lag.",
        "capital_subtitle": "Complex global vendor ecosystems, long server/endpoint lead times, and strict 4-hour SLA field spares turn manual procurement into silent OPEX drain.",
        "capital_chips": [
            ["5%–12%", "Indirect Spend Leakage"],
            ["8–24 Wks", "Hardware Lead-Time Risk"],
            ["20%–30%", "Stranded Spares Inventory"],
        ],
        "capital_photo_badge": "ENTERPRISE OPS BENCHMARK",
        "capital_photo_pill": "Spend Guard · SLA · Asset Loop",
        "capital_cards": [
            {
                "num": "5%–12%",
                "label": "Indirect & Vendor Spend Leakage",
                "source": "Procurement Audit",
                "title": "Off-Contract Buying & Missed Volume Rebates",
                "body": "Fragmented IT, facility, and infrastructure purchasing across regions causes duplicate contracts, missed rate-card discounts, and unverified vendor invoices.",
            },
            {
                "num": "8–24 Wks",
                "label": "Hardware & Infra Lead-Time Exposure",
                "source": "Tech Supply Audit",
                "title": "Server, Network & Branch Hardware Delays",
                "body": "Unmonitored Original Design Manufacturer (ODM) and semiconductor lead-time shifts delay client deployments, data-center racks, and branch rollouts.",
            },
            {
                "num": "20%–30%",
                "label": "Over-Buffered Field Spares (FSL)",
                "source": "Field Service Ops",
                "title": "Capital Trapped in Regional Forward Stocking",
                "body": "Static buffers across Forward Stocking Locations (FSLs) lock up capital in idle hardware while critical replacements still miss 4-hour service SLAs.",
            },
            {
                "num": "40%–60%",
                "label": "Ops Time in Manual PO & Audit Toil",
                "source": "APQC Benchmark",
                "title": "3-Way Match, Renewals & Compliance Chasing",
                "body": "Procurement and operations specialists spend half their week reconciling Purchase Orders, vendor security reviews, and manual Return Merchandise Authorizations (RMAs).",
            },
        ],
        "barriers_kicker": "ENTERPRISE OPS DEFENSE-IN-DEPTH BARRIER MODEL",
        "barriers_headline_lead": "A rollout delay or spend overrun is",
        "barriers_headline_accent": "never a single failure.",
        "barriers_subtitle_bad": "Aligned gaps across rollout planning, vendor governance, field spares & RMA lifecycle — click any slice to expand.",
        "barriers_subtitle_good": "Gemini Enterprise agents automate procurement compliance, hardware sensing, and spares placement — click any slice to expand.",
        "barriers_slices": [
            {
                "plate_tag": "01 · ROLLOUT PLAN",
                "layer": "01 · DEPLOYMENT & CAPACITY PLAN",
                "bad_num": "8–24 Wk Lag",
                "bad_label": "Project & Hardware Demand Surprises",
                "bad_body": "Disconnected project pipelines and branch/client refresh calendars leave procurement scrambling for long-lead hardware at spot prices.",
                "good_num": "Ahead of Need",
                "good_label": "Predictive Rollout & Spares Sensing",
                "good_body": "Demand Sensing agents unify project pipelines and lifecycle refresh schedules to lock in hardware supply early at contracted rates.",
            },
            {
                "plate_tag": "02 · VENDOR & S2P",
                "layer": "02 · SOURCING & CONTRACT GUARDRAILS",
                "bad_num": "5%–12% Leak",
                "bad_label": "Maverick Spend & SLA Slippage",
                "bad_body": "Manual Purchase Order reviews miss rate-card variances, auto-renewing legacy contracts, and Tier-2 hardware component risks.",
                "good_num": "100% Checked",
                "good_label": "Autonomous 3-Way Match & Risk Watch",
                "good_body": "Contract & PO Compliance agents audit invoices against rate cards automatically and surface renewal savings ahead of notice windows.",
            },
            {
                "plate_tag": "03 · FSL SPARES",
                "layer": "03 · FIELD SPARES & ASSET VISIBILITY",
                "bad_num": "20%–30% Drag",
                "bad_label": "Idle Hardware & 4-Hr SLA Misses",
                "bad_body": "Siloed inventory spreadsheets leave duplicate hardware sitting idle in one hub while engineers expedite replacements to another.",
                "good_num": "99% SLA Fit",
                "good_label": "Multi-Echelon Spares Placement",
                "good_body": "MEIO Spares agents optimize Forward Stocking Location (FSL) inventories mathematically to hit 4-hour SLAs with leaner capital.",
            },
            {
                "plate_tag": "04 · RMA & ITAD",
                "layer": "04 · RETURNS, WARRANTY & ITAD LOOP",
                "bad_num": "Slow Triage",
                "bad_label": "Lost Warranty Credits & ITAD Lag",
                "bad_body": "Unclaimed vendor warranty replacements, stalled Return Merchandise Authorizations (RMAs), and uncertified asset disposition leak cash and risk compliance.",
                "good_num": "Closed Loop",
                "good_label": "Automated RMA & Asset Recovery",
                "good_body": "Reverse RMA & Asset Circularity agents automate warranty recovery, refurbishment routing, and audit-ready IT Asset Disposition (ITAD).",
            },
        ],
        "squeeze_kicker": "THE ENTERPRISE OPS EXECUTION SQUEEZE",
        "squeeze_headline_accent": "Vendor & infrastructure scale",
        "squeeze_headline_tail": "outpaces manual procurement and ops teams.",
        "squeeze_subtitle": "Thousands of global suppliers, hybrid cloud/branch footprints, and strict compliance audits overwhelm manual ticketing and spreadsheets.",
        "squeeze_chart_label": "Vendor / Asset / SLA Velocity",
        "squeeze_cards": [
            {
                "num": "40%–60% / wk",
                "label": "Manual Procurement & Ops Toil (APQC)",
                "body": "Buyers and operations leads spend half their week chasing Purchase Order approvals, invoice variances, and vendor compliance status across emails.",
            },
            {
                "num": "62% Faster",
                "label": "Supply & Rollout Exception Recovery",
                "body": "Autonomous sensing and pre-staged vendor/inventory swaps cut hardware bottleneck resolution from weeks down to hours.",
            },
            {
                "num": "5%–10% Savings",
                "label": "Contract Compliance & Spares Efficiency",
                "body": "Automated pre-payment contract audits, renewal alerts, and lean Forward Stocking Location (FSL) math recover measurable OPEX immediately.",
            },
        ],
        "plug_headline_tail": "automate {co}'s sourcing & infra ops — without ripping out {erp_short}.",
        "plug_criteria": [
            {"short_sub": "Spend, SLA & asset seams", "body": "Targets concrete enterprise operations leakage: 3-way PO/invoice compliance, long-lead hardware sensing, 4-hour SLA spares math, and warranty RMA recovery."},
            {"short_sub": "24/7 contract & SLA triggers", "body": "Monitors renewal windows, vendor SLA breaches, and regional spare balances continuously without waiting for quarterly reviews."},
            {"short_sub": "Unified ERP + ITSM + Contracts", "body": "Connects ERP/procurement tools, IT Service Management (ITSM) tickets, and vendor contracts into one governed reasoning layer."},
            {"short_sub": "1-click Finance & Ops Sign-Off", "body": "Stages Purchase Order exceptions, alternate vendor splits, and spares transfers with full audit citations for human approval."},
            {"short_sub": "Deterministic SLA & Spend Math", "body": "Probabilistic spares optimization and rule-verified contract math ensure zero hallucinated pricing or compliance drift."},
        ],
        "plug_outcome_headline": "Leaner OPEX & 99% SLA",
        "plug_outcome_sub": "Zero Maverick Leakage · Faster Hardware Rollouts",
        "plug_layer3_leads": "Procurement · Infra Ops · Field Service Leads",
    },
    "enterprise_general": {
        "industry_category": "Enterprise Supply Chain & Operations",
        "overview_accent": "Supply Chain",
        "overview_subtitle_tpl": "Keep {erp_short} as your system of record. Plug in Gemini Agents to close execution blind spots and turn multi-day spreadsheet firefighting into 1-click sign-off.",
        "capital_kicker": "ENTERPRISE SUPPLY CHAIN REALITY",
        "capital_headline_accent": "Modern Supply Chains",
        "capital_headline_tail": "have zero margin for disconnected blind spots.",
        "capital_subtitle": "High working capital, volatile demand, and multi-tier vendor networks turn manual spreadsheet lag straight into lost EBITDA and service penalties.",
        "capital_chips": [
            ["45% EBITDA", "10-Year Disruption Risk"],
            ["20%–30%", "Annual Carrying Cost"],
            ["40%–60%", "Week in Spreadsheets"],
        ],
        "capital_photo_badge": "CROSS-INDUSTRY BENCHMARK",
        "capital_photo_pill": "-62% Shock Recovery",
        "capital_cards": [
            {
                "num": "45% EBITDA",
                "label": "10-Year Disruption Shock Risk",
                "source": "McKinsey",
                "title": "Single-Decade Disruption Exposure",
                "body": "Major supply chain disruptions lasting a month or longer now strike every 3.7 years on average — erasing nearly half a year of EBITDA over a decade when response lags.",
            },
            {
                "num": "20%–30%",
                "label": "Annual Carrying Cost Rate",
                "source": "Working Capital",
                "title": "Capital Tied Up in Static Safety Buffers",
                "body": "Static inventory norms across plants and regional hubs quietly burn 20%–30% of inventory value annually in financing, storage, handling, and obsolescence.",
            },
            {
                "num": "6.2%–6.5%",
                "label": "Sales Lost to Inventory Distortion",
                "source": "IHL Group",
                "title": "Simultaneous Stockouts & Overstocks",
                "body": "Disconnected demand and fulfillment signals create 6.2%–6.5% global sales distortion — split between preventable out-of-stocks and excess overstock markdowns.",
            },
            {
                "num": "40%–60%",
                "label": "Planner Week in Spreadsheets",
                "source": "APQC Benchmark",
                "title": "Manual Reconciliation & Freight Leakage",
                "body": "Skilled planners spend half their week exporting ERP CSVs and chasing exceptions while 5%–15% of freight invoices carry avoidable billing errors.",
            },
        ],
        "barriers_kicker": "DEFENSE-IN-DEPTH BARRIER MODEL",
        "barriers_headline_lead": "A supply chain failure is",
        "barriers_headline_accent": "never a single miss.",
        "barriers_subtitle_bad": "Aligned gaps across disconnected planning, sourcing, fulfillment & delivery silos — click any slice to expand.",
        "barriers_subtitle_good": "Gemini Enterprise agents seal every operational handoff before shocks compound — click any slice to expand.",
        "barriers_slices": [
            {
                "plate_tag": "01 · PLAN",
                "layer": "01 · PLAN & FORECAST",
                "bad_num": "40%–60%",
                "bad_label": "Manual Spreadsheet Toil",
                "bad_body": "40%–60% of planner capacity goes into manual reconciliation, driving 20%–50% higher forecast error when market demand shifts.",
                "good_num": "-20% to -50%",
                "good_label": "Forecast Error Reduction",
                "good_body": "Demand Sensing agents continuously fuse live order velocity, operational telemetry, and weather ensembles to slash forecast error.",
            },
            {
                "plate_tag": "02 · SOURCE",
                "layer": "02 · SOURCE & TIER-N RISK",
                "bad_num": "Tier-1 Only",
                "bad_label": "Blind Sub-Tier Shocks",
                "bad_body": "Traditional ERP visibility stops at Tier-1 vendors — leaving Tier-2 outages and port delays undetected until operations starve.",
                "good_num": "Tier-N Live",
                "good_label": "Early Risk & Alternate POs",
                "good_body": "Tier-N Risk Sentinel traces sub-tier feeds early and stages alternate Purchase Order splits inside approved contract slabs.",
            },
            {
                "plate_tag": "03 · FULFILL",
                "layer": "03 · OPERATIONS & FULFILLMENT",
                "bad_num": "55%–60%",
                "bad_label": "Overall Equipment Effectiveness (OEE)",
                "bad_body": "Siloed scheduling and static buffers trap operational throughput and fuel 6.2%–6.5% inventory distortion across hubs.",
                "good_num": "+65% Lift",
                "good_label": "Service Level & Buffer Cut",
                "good_body": "Scheduling and Multi-Echelon Inventory agents optimize utilization and rebalance network safety stock automatically.",
            },
            {
                "plate_tag": "04 · DELIVER",
                "layer": "04 · DELIVER & RETURN",
                "bad_num": "20%–35%",
                "bad_label": "Empty Miles & 3–7% Freight Leak",
                "bad_body": "Empty truck miles and 5%–15% freight invoice errors quietly leak 3%–7% of annual logistics spend across carriers.",
                "good_num": "-15% Cost",
                "good_label": "Routing & Pre-Pay Audit",
                "good_body": "OR-Tools Routing & Freight Claims agents consolidate multi-stop loads and recover billing errors before settlement.",
            },
        ],
        "squeeze_kicker": "THE EXECUTION SQUEEZE",
        "squeeze_headline_accent": "Complexity compounds",
        "squeeze_headline_tail": "faster than teams can reconcile.",
        "squeeze_subtitle": "Network velocity and On-Time In-Full (OTIF) penalties keep climbing — manual spreadsheet capacity cannot keep up.",
        "squeeze_chart_label": "SKU / Network / Risk Velocity",
        "squeeze_cards": [
            {
                "num": "40%–60% / wk",
                "label": "Manual Spreadsheets (APQC)",
                "body": "Planners and coordinators burn half their week exporting CSVs, chasing shipment delays, and rebuilding S&OP decks instead of resolving exceptions.",
            },
            {
                "num": "62% Faster",
                "label": "Disruption Recovery (WEF)",
                "body": "Agentic coordination collapses 4–11 day crisis fire-drills down to hours with cited trade-off scenarios.",
            },
            {
                "num": "60% by 2031",
                "label": "Routine Shocks Automated (Gartner)",
                "body": "Leading enterprises are embedding deterministic AI agents across routine supply chain exceptions while reserving human judgment for strategic trade-offs.",
            },
        ],
        "plug_headline_tail": "seal {co}'s gaps — without ripping out {erp_short}.",
        "plug_criteria": [
            {"short_sub": "Exact value seams", "body": "Targets high-frequency pain points across demand sensing, Tier-N risk, inventory positioning, routing, and claims audit."},
            {"short_sub": "24/7 event triggers", "body": "Continuously watches live orders, supplier feeds, and hub telemetry to stage corrective actions before SLAs slip."},
            {"short_sub": "Unified ERP + Telemetry", "body": "Connects systems of record with live external weather, maritime, and traffic context into one governed reasoning layer."},
            {"short_sub": "1-click Human Sign-Off", "body": "Every Purchase Order, stock transfer, or routing change is staged with citations for a named manager to approve in one click."},
            {"short_sub": "OR-Tools & TimesFM math", "body": "Deterministic solvers compute exact inventory norms, schedules, and routes — never LLM guesses."},
        ],
        "plug_outcome_headline": "-62% Shock Recovery",
        "plug_outcome_sub": "Protected Service & Working Capital",
        "plug_layer3_leads": "Planning · Operations · Logistics Leads",
    },
}


def _build_default_pillar_prompts(spec: TwinOverlaySpec, industry_key: str) -> Dict[str, str]:
    """Generates a concrete, company-authentic live agent query for each custom pillar on Slide 00."""
    co = spec.canonical_name or spec.company_name
    out: Dict[str, str] = {}
    for cp in (spec.custom_pillars or []):
        pid = cp.pillar_id
        joined = f"{cp.name} {cp.tagline} {' '.join(cp.sub_pillar_ids)}".lower()
        if any(k in joined for k in ("dark", "pod", "hyperlocal", "instamart")):
            q = f"Which {co} dark stores face evening On-Shelf Availability (OSA) stockout risk in the next 6 hours, and which mother hubs can rebalance stock before peak?"
        elif any(k in joined for k in ("demand", "forecast", "promo", "sop", "ibp", "tm&d", "trade", "dealer", "shade")):
            q = f"Which {co} regional hubs and hero SKUs face stockout or On-Time In-Full (OTIF) risk over the next 14 days after accounting for promos, weather, and live order velocity?"
        elif any(k in joined for k in ("sourc", "procure", "vendor", "supplier", "agri", "leaf", "fuel", "ore", "api", "feedstock", "material")):
            q = f"Flag {co} Tier-1 and Tier-2 suppliers with >5-day lead-time or fill-rate exposure and stage alternate Purchase Order splits inside approved contract slabs."
        elif any(k in joined for k in ("plant", "factory", "kiln", "mill", "manufactur", "icml", "pmd", "smd", "sterile", "gmp", "batch", "production", "oee")):
            q = f"Re-sequence {co}'s next 72-hour production schedule to recover Overall Equipment Effectiveness (OEE) changeover losses while protecting priority customer fill rates."
        elif any(k in joined for k in ("warehouse", "godown", "cfa", "silo", "inventor", "fulfill", "slotting", "cold", "fsl", "spares")):
            q = f"Identify imbalanced or near-expiry inventory across {co}'s hubs and stage 1-click First-Expired-First-Out (FEFO) stock transfers to high-turn locations."
        elif any(k in joined for k in ("fleet", "logistics", "linehaul", "rail", "rake", "delivery", "last_mile", "dispatch", "route", "carrier")):
            q = f"Optimize today's {co} multi-stop dispatch corridors using fewer trucks, enforcing cab-to-door Last-In First-Out (LIFO) loading and full SLA compliance."
        elif any(k in joined for k in ("return", "claim", "circular", "rto", "rma", "expiry", "afr", "excise")):
            q = f"Audit {co}'s pending freight, damage, and return claims to recover billing leakage and accelerate returnable asset turnaround before monthly close."
        else:
            q = f"Analyze today's highest-impact operational exceptions across {co}'s {cp.name} network and stage 1-click governed corrective actions."
        out[pid] = clean_ui_text(q, 210)
    return out


def _clean_briefing_text(val: Optional[str], max_len: int = 240, allow_industry_currency: bool = False) -> str:
    txt = str(val or "").strip()
    if not txt:
        return ""
    if not allow_industry_currency:
        txt = strip_unverified_currency_claims(txt)
    return clean_ui_text(txt, max_len)


def build_industry_executive_briefing(
    spec: TwinOverlaySpec,
    ai_briefing_raw: Optional[Dict[str, Any]] = None,
) -> ExecutiveBriefingSpec:
    """Builds or normalizes a company- & industry-correlated ExecutiveBriefingSpec for Slides 00–04.

    Merges any live Gemini Stage 1B company-specific briefing fields with the verified
    industry pack so every Twin has crisp, zero-overflow, non-fabricated briefing slides.
    """
    co = spec.canonical_name or spec.company_name or "Enterprise"
    disp = spec.display_label or co
    sector = (spec.brand.industry_sector or "").strip()
    thesis = (spec.brand.executive_thesis or "").strip()
    erp = (spec.brand.erp_systems or "SAP S/4HANA · Enterprise WMS & TMS").strip()
    erp_short = _short_erp_summary(erp, max_items=3)
    sites = (spec.brand.flagship_sites or "").strip()
    pillar_names = [cp.name for cp in (spec.custom_pillars or []) if cp.name]

    ind_key = detect_briefing_industry(co, spec.division_name, sector, thesis, pillar_names)
    pack = INDUSTRY_PACKS.get(ind_key, INDUSTRY_PACKS["enterprise_general"])
    ai = ai_briefing_raw if isinstance(ai_briefing_raw, dict) else {}

    # Build concise chain string from actual Twin custom pillars (e.g. "Demand → Sourcing → Dark Stores → 10-Min Fleet")
    short_p_chain = " → ".join(
        [re.sub(r"\([^)]*\)", "", n).split("—")[0].split(",")[0].strip()[:22] for n in pillar_names[:5]]
    ) or "Plan → Source → Fulfill → Deliver"

    # Default pillar prompts + merge any Gemini-supplied prompts
    default_prompts = _build_default_pillar_prompts(spec, ind_key)
    ai_prompts = ai.get("pillar_prompts") if isinstance(ai.get("pillar_prompts"), dict) else {}
    merged_prompts: Dict[str, str] = dict(default_prompts)
    for k, v in ai_prompts.items():
        if k in merged_prompts and str(v or "").strip():
            merged_prompts[k] = _clean_briefing_text(v, 220)

    # Industry category & Slide 00
    ind_cat = _clean_briefing_text(ai.get("industry_category"), 68) or pack["industry_category"]
    ov_kicker = _clean_briefing_text(ai.get("overview_kicker"), 92) or f"{co.upper()} · {ind_cat.upper()} BRIEFING // GEMINI ENTERPRISE"
    ov_accent = _clean_briefing_text(ai.get("overview_headline_accent"), 42) or pack["overview_accent"]
    ov_sub = _clean_briefing_text(ai.get("overview_subtitle"), 215) or pack["overview_subtitle_tpl"].format(co=co, erp_short=erp_short)
    ov_chain = _clean_briefing_text(ai.get("overview_hero_chain"), 96) or short_p_chain
    ov_badge = _clean_briefing_text(ai.get("overview_hero_badge"), 42) or f"{spec.active_pillars_count} Pillars · {spec.active_agents_count} Tailored Agents"

    # Slide 01: Capital / Industry Reality
    cap_kicker = _clean_briefing_text(ai.get("capital_kicker"), 72) or pack["capital_kicker"]
    cap_accent = _clean_briefing_text(ai.get("capital_headline_accent"), 48) or pack["capital_headline_accent"]
    cap_tail = _clean_briefing_text(ai.get("capital_headline_tail"), 95) or pack["capital_headline_tail"]
    cap_sub = _clean_briefing_text(ai.get("capital_subtitle"), 190) or pack["capital_subtitle"]
    cap_photo_badge = _clean_briefing_text(ai.get("capital_photo_badge"), 48) or pack["capital_photo_badge"]
    cap_photo_caption = _clean_briefing_text(ai.get("capital_photo_caption"), 82) or (
        _join_clean_segments(sites, max_len=74, max_items=3) if sites else f"{disp} · {spec.brand.geography or 'Global'} Network"
    )
    cap_photo_pill = _clean_briefing_text(ai.get("capital_photo_pill"), 34) or pack["capital_photo_pill"]

    # Chips (3 [val, lbl] pairs)
    raw_chips = ai.get("capital_chips")
    cap_chips: List[List[str]] = []
    if isinstance(raw_chips, list):
        for ch in raw_chips[:3]:
            if isinstance(ch, (list, tuple)) and len(ch) >= 2 and str(ch[0]).strip() and str(ch[1]).strip():
                cap_chips.append([clean_ui_text(str(ch[0]), 24), clean_ui_text(str(ch[1]), 40)])
    if len(cap_chips) < 3:
        cap_chips = [list(c) for c in pack["capital_chips"]]

    # 4 Flip Cards (allow industry-wide benchmarks like "$35B / yr" in num/title if from pack, strip fabricated company dollar claims from AI body)
    raw_cards = ai.get("capital_cards")
    cap_cards: List[BriefingFlipCardSpec] = []
    if isinstance(raw_cards, list) and len(raw_cards) >= 4:
        for i, rc in enumerate(raw_cards[:4]):
            fb = pack["capital_cards"][i]
            if isinstance(rc, dict) and str(rc.get("num") or "").strip() and str(rc.get("label") or "").strip():
                cap_cards.append(
                    BriefingFlipCardSpec(
                        num=clean_ui_text(str(rc["num"]), 18),
                        label=clean_ui_text(str(rc["label"]), 44),
                        source=clean_ui_text(str(rc.get("source") or fb["source"]), 28),
                        title=clean_ui_text(str(rc.get("title") or rc["label"]), 64),
                        body=_clean_briefing_text(rc.get("body") or fb["body"], 220, allow_industry_currency=True),
                    )
                )
    if len(cap_cards) < 4:
        cap_cards = [BriefingFlipCardSpec(**c) for c in pack["capital_cards"]]

    # Slide 02: Swiss Cheese 4 Barriers
    bar_kicker = _clean_briefing_text(ai.get("barriers_kicker"), 64) or pack["barriers_kicker"]
    bar_lead = _clean_briefing_text(ai.get("barriers_headline_lead"), 56) or pack["barriers_headline_lead"]
    bar_accent = _clean_briefing_text(ai.get("barriers_headline_accent"), 42) or pack["barriers_headline_accent"]
    bar_sub_bad = _clean_briefing_text(ai.get("barriers_subtitle_bad"), 155) or pack["barriers_subtitle_bad"]
    bar_sub_good = _clean_briefing_text(ai.get("barriers_subtitle_good"), 155) or pack["barriers_subtitle_good"]

    raw_slices = ai.get("barriers_slices")
    bar_slices: List[BriefingBarrierSliceSpec] = []
    if isinstance(raw_slices, list) and len(raw_slices) >= 4:
        for i, rs in enumerate(raw_slices[:4]):
            fb = pack["barriers_slices"][i]
            if isinstance(rs, dict) and str(rs.get("bad_num") or "").strip() and str(rs.get("good_num") or "").strip():
                bar_slices.append(
                    BriefingBarrierSliceSpec(
                        plate_tag=clean_ui_text(str(rs.get("plate_tag") or fb["plate_tag"]), 24).upper(),
                        layer=clean_ui_text(str(rs.get("layer") or fb["layer"]), 36).upper(),
                        bad_num=clean_ui_text(str(rs["bad_num"]), 22),
                        bad_label=clean_ui_text(str(rs.get("bad_label") or fb["bad_label"]), 48),
                        bad_body=_clean_briefing_text(rs.get("bad_body") or fb["bad_body"], 210),
                        good_num=clean_ui_text(str(rs["good_num"]), 22),
                        good_label=clean_ui_text(str(rs.get("good_label") or fb["good_label"]), 48),
                        good_body=_clean_briefing_text(rs.get("good_body") or fb["good_body"], 210),
                    )
                )
    if len(bar_slices) < 4:
        bar_slices = [BriefingBarrierSliceSpec(**s) for s in pack["barriers_slices"]]

    # Slide 03: Execution Squeeze
    sq_kicker = _clean_briefing_text(ai.get("squeeze_kicker"), 64) or pack["squeeze_kicker"]
    sq_accent = _clean_briefing_text(ai.get("squeeze_headline_accent"), 46) or pack["squeeze_headline_accent"]
    sq_tail = _clean_briefing_text(ai.get("squeeze_headline_tail"), 74) or pack["squeeze_headline_tail"]
    sq_sub = _clean_briefing_text(ai.get("squeeze_subtitle"), 175) or pack["squeeze_subtitle"]
    sq_chart = _clean_briefing_text(ai.get("squeeze_chart_label"), 42) or pack["squeeze_chart_label"]

    raw_sq = ai.get("squeeze_cards")
    sq_cards: List[BriefingSqueezeCardSpec] = []
    if isinstance(raw_sq, list) and len(raw_sq) >= 3:
        for i, rq in enumerate(raw_sq[:3]):
            fb = pack["squeeze_cards"][i]
            if isinstance(rq, dict) and str(rq.get("num") or "").strip() and str(rq.get("label") or "").strip():
                sq_cards.append(
                    BriefingSqueezeCardSpec(
                        num=clean_ui_text(str(rq["num"]), 22),
                        label=clean_ui_text(str(rq["label"]), 48),
                        body=_clean_briefing_text(rq.get("body") or fb["body"], 210),
                    )
                )
    if len(sq_cards) < 3:
        sq_cards = [BriefingSqueezeCardSpec(**q) for q in pack["squeeze_cards"]]

    # Slide 04: The Plug (5 Requisites + Coexistence)
    plug_tail = _clean_briefing_text(ai.get("plug_headline_tail"), 105) or pack["plug_headline_tail"].format(co=co, erp_short=erp_short)
    raw_crit = ai.get("plug_criteria")
    plug_criteria: List[BriefingPlugCriterionSpec] = []
    if isinstance(raw_crit, list) and len(raw_crit) >= 5:
        for i, rc in enumerate(raw_crit[:5]):
            fb = pack["plug_criteria"][i]
            if isinstance(rc, dict) and str(rc.get("short_sub") or "").strip():
                plug_criteria.append(
                    BriefingPlugCriterionSpec(
                        short_sub=clean_ui_text(str(rc["short_sub"]), 34),
                        body=_clean_briefing_text(rc.get("body") or fb["body"], 200),
                    )
                )
    if len(plug_criteria) < 5:
        plug_criteria = [BriefingPlugCriterionSpec(**c) for c in pack["plug_criteria"]]

    plug_sys_title = _clean_briefing_text(ai.get("plug_systems_title"), 48) or erp_short
    plug_sys_sub = _clean_briefing_text(ai.get("plug_systems_sub"), 54) or f"{co} Ledgers, Orders & Truth"
    plug_out_head = _clean_briefing_text(ai.get("plug_outcome_headline"), 36) or pack["plug_outcome_headline"]
    plug_out_sub = _clean_briefing_text(ai.get("plug_outcome_sub"), 56) or pack["plug_outcome_sub"]
    plug_l3 = _clean_briefing_text(ai.get("plug_layer3_leads"), 64) or pack["plug_layer3_leads"]
    plug_l1 = _clean_briefing_text(ai.get("plug_layer1_systems"), 80) or _join_clean_segments(erp, max_len=78, max_items=4)

    return ExecutiveBriefingSpec(
        industry_category=ind_cat,
        overview_kicker=ov_kicker,
        overview_headline_accent=ov_accent,
        overview_subtitle=ov_sub,
        overview_hero_chain=ov_chain,
        overview_hero_badge=ov_badge,
        pillar_prompts=merged_prompts,
        capital_kicker=cap_kicker,
        capital_headline_accent=cap_accent,
        capital_headline_tail=cap_tail,
        capital_subtitle=cap_sub,
        capital_chips=cap_chips,
        capital_photo_badge=cap_photo_badge,
        capital_photo_caption=cap_photo_caption,
        capital_photo_pill=cap_photo_pill,
        capital_cards=cap_cards,
        barriers_kicker=bar_kicker,
        barriers_headline_lead=bar_lead,
        barriers_headline_accent=bar_accent,
        barriers_subtitle_bad=bar_sub_bad,
        barriers_subtitle_good=bar_sub_good,
        barriers_slices=bar_slices,
        squeeze_kicker=sq_kicker,
        squeeze_headline_accent=sq_accent,
        squeeze_headline_tail=sq_tail,
        squeeze_subtitle=sq_sub,
        squeeze_chart_label=sq_chart,
        squeeze_cards=sq_cards,
        plug_headline_tail=plug_tail,
        plug_criteria=plug_criteria,
        plug_systems_title=plug_sys_title,
        plug_systems_sub=plug_sys_sub,
        plug_outcome_headline=plug_out_head,
        plug_outcome_sub=plug_out_sub,
        plug_layer3_leads=plug_l3,
        plug_layer1_systems=plug_l1,
    )


def ensure_executive_briefing_dict(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Ensures any loaded Twin JSON dict (including older GCS/local files) has a valid `executive_briefing`."""
    if not isinstance(payload, dict):
        return payload
    eb = payload.get("executive_briefing")
    if isinstance(eb, dict) and eb.get("capital_cards") and len(eb.get("barriers_slices") or []) >= 4:
        return payload
    try:
        spec = TwinOverlaySpec.model_validate(payload)
        built = build_industry_executive_briefing(spec)
        payload["executive_briefing"] = built.model_dump()
    except Exception:
        pass
    return payload
