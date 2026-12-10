"""End-to-End Automated Test Suite for Enterprise Twin Portal Generator (`v2.0`).

Verifies:
  1. Pydantic v2 Schema Validation, WCAG Color Clamping & 6-Pillar Guardrails.
  2. Official Corporate Logo Resolution & Optical Plate Framing (never AI-generated).
  3. Division Differentiation & Smart Irrelevant Agent Hiding (ITC Tobacco vs. ITC Foods, UltraTech Cement).
  4. Canonical 60 Demo Agent Engine Immutability (`data/supply_chain_catalog.json` intact).
  5. FastAPI + SSE Server Routes (`/`, `/welcome`, `/base`, `/t/{slug}`, `/api/v1/twins`, SSE stream, PATCH).
"""

from __future__ import annotations

import json
from pathlib import Path
import sys
import time

ROOT_DIR = Path(__file__).resolve().parent.parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from fastapi.testclient import TestClient

from enterprise_twin.agent import run_enterprise_twin_agent
from enterprise_twin.schema import clamp_brand_hex, load_canonical_catalog, make_twin_slug
from enterprise_twin.server import app
from enterprise_twin.tools.logo_resolver import resolve_company_logo
from enterprise_twin.tools.persistence import load_twin_spec


def test_slug_and_wcag_color_clamping():
    slug_tobacco = make_twin_slug("ITC Limited", "Cigarettes & Leaf Tobacco (ILTD & TM&D)")
    slug_foods = make_twin_slug("ITC Limited", "Foods Division (ICML & Agri)")
    assert slug_tobacco != slug_foods
    assert slug_tobacco.startswith("itc-limited--")

    # Near-white or near-black hexes get clamped to readable chromatic saturation
    clamped_white = clamp_brand_hex("#ffffff")
    clamped_black = clamp_brand_hex("#010101")
    assert clamped_white.startswith("#") and len(clamped_white) == 7
    assert clamped_black.startswith("#") and len(clamped_black) == 7
    assert clamped_white != "#ffffff"
    assert clamped_black != "#010101"


def test_official_logo_resolver_never_ai_generated():
    logo = resolve_company_logo("ITC Limited", "itcportal.com")
    assert logo.source_type in ("wikimedia_svg", "wikimedia_png", "site_icon", "google_hd_icon", "custom", "initials_badge")
    assert logo.plate_style in ("light_plate", "dark_plate", "self_plated", "neutral_glass")
    if logo.source_type != "initials_badge":
        assert logo.data_uri.startswith("data:image/")


def test_division_differentiation_and_smart_agent_hiding():
    catalog = load_canonical_catalog()
    assert len(catalog["personas"]) == 60
    assert len(catalog["agents"]) == 60
    sub_pillars_total = sum(len(d.get("subPillars", [])) for d in catalog["departments"].values())
    assert sub_pillars_total == 20

    tobacco = load_twin_spec("itc-limited--cigarettes-leaf-tobacco-iltd-tm-d")
    foods = load_twin_spec("itc-limited--foods-division-icml-agri")
    cement = load_twin_spec("aditya-birla-group--ultratech-cement-division")
    hindalco = load_twin_spec("aditya-birla-group--hindalco-aluminium-copper")
    maruti = load_twin_spec("maruti-suzuki")
    wipro = load_twin_spec("wipro")

    assert tobacco is not None
    assert foods is not None
    assert cement is not None
    assert hindalco is not None
    assert maruti is not None
    assert wipro is not None

    # Dynamic Organization-Specific Operating Pillars (5, 6, or 7 Pillars!)
    assert tobacco["active_pillars_count"] == 7 and len(tobacco["custom_pillars"]) == 7
    assert foods["active_pillars_count"] == 7 and len(foods["custom_pillars"]) == 7
    assert cement["active_pillars_count"] == 7 and len(cement["custom_pillars"]) == 7
    assert 3 <= maruti["active_pillars_count"] <= 8 and len(maruti["custom_pillars"]) == maruti["active_pillars_count"]
    assert hindalco["active_pillars_count"] == 5 and len(hindalco["custom_pillars"]) == 5
    assert 4 <= wipro["active_pillars_count"] <= 8 and len(wipro["custom_pillars"]) == wipro["active_pillars_count"]
    assert "Google Search Grounded" in wipro["generation_model"]
    assert wipro["persona_overrides"]["demand_planner_forecaster"]["title"] != "Demand Planner / Forecaster"

    # Verify custom_pillars partition 100% of active (non-omitted) sub-pillars with zero orphans or duplicates
    for spec in (tobacco, foods, cement, hindalco, maruti, wipro):
        seen_sps = []
        for cp in spec["custom_pillars"]:
            assert len(cp["sub_pillar_ids"]) >= 1
            seen_sps.extend(cp["sub_pillar_ids"])
        omitted = set(spec.get("omitted_sub_pillar_ids") or [])
        assert len(seen_sps) == len(set(seen_sps)), f"Duplicate sub-pillars in {spec['twin_slug']}"
        assert len(seen_sps) == 20 - len(omitted), f"Expected all {20 - len(omitted)} active sub-pillars partitioned in {spec['twin_slug']}"

    # Division executive titles and adapted roles must differ between ITC Tobacco and ITC Foods
    assert tobacco["brand"]["executive_title"] != foods["brand"]["executive_title"]
    assert len(tobacco["persona_overrides"]) == 60
    assert len(tobacco["sub_pillar_overrides"]) == 20
    assert len(tobacco["agent_relevance"]) == 60

    # ITC Tobacco & UltraTech Cement must cleanly hide genuinely inapplicable cold-chain / grocery / retail BOPIS agents
    assert 45 <= tobacco["active_agents_count"] < 60
    assert len(tobacco["hidden_agent_ids"]) == 60 - tobacco["active_agents_count"]
    assert 45 <= cement["active_agents_count"] < 60
    assert len(cement["hidden_agent_ids"]) == 60 - cement["active_agents_count"]

    # Company/division-tailored agent names (`custom_agent_name`) populated where helpful, never on hidden agents
    tobacco_custom_names = [
        spec["custom_agent_name"]
        for spec in tobacco["agent_relevance"].values()
        if spec.get("custom_agent_name")
    ]
    assert len(tobacco_custom_names) >= 10
    assert any("TM&D" in n or "Trade" in n or "Leaf" in n for n in tobacco_custom_names)
    for hid in tobacco["hidden_agent_ids"]:
        assert tobacco["agent_relevance"][hid].get("custom_agent_name", "") == ""

    # ITC Foods spans agri + ambient + chilled/dairy + modern trade, so all 60 agents remain relevant
    assert foods["active_agents_count"] == 60
    assert len(foods["hidden_agent_ids"]) == 0

    # Every single pillar must retain >= 3 relevant agents so no Org Chart column ever collapses
    hidden_cement = set(cement["hidden_agent_ids"])
    for d_id, d_obj in catalog["departments"].items():
        active_in_pillar = 0
        for sp in d_obj.get("subPillars", []):
            for item in sp.get("items", []):
                if item["agentId"] not in hidden_cement:
                    active_in_pillar += 1
        assert active_in_pillar >= 3, f"Pillar {d_id} dropped below 3 relevant agents!"


def test_fastapi_welcome_hydration_and_sse_stream():
    client = TestClient(app)

    # 1. Welcome Studio Front-Door (Minimal Scroll & Fly-Up Journey + Saved Portals Tab)
    r_welcome = client.get("/")
    assert r_welcome.status_code == 200
    assert "Welcome to" in r_welcome.text
    assert "Supply Chain" in r_welcome.text
    assert "fly-up" in r_welcome.text
    assert "Saved Portals" in r_welcome.text
    assert "Quick-Fill" not in r_welcome.text

    # 2. Health Check & Strict Model Naming
    r_health = client.get("/api/v1/health")
    assert r_health.status_code == 200
    h_json = r_health.json()
    assert h_json["status"] == "healthy"
    assert "gemini-3.8-flash" in h_json["models"]["parallel_pillar_synthesis"]

    # 3. Saved Portals Listing
    r_list = client.get("/api/v1/twins")
    assert r_list.status_code == 200
    assert r_list.json()["count"] >= 5

    # 4. <200ms Hydrated Division Portal Route (/t/{slug})
    t0 = time.perf_counter()
    r_portal = client.get("/t/itc-limited--cigarettes-leaf-tobacco-iltd-tm-d")
    elapsed_ms = (time.perf_counter() - t0) * 1000.0
    assert r_portal.status_code == 200
    assert 'window.__INITIAL_TWIN__ =' in r_portal.text
    assert '<base href="/" />' in r_portal.text
    assert "ITC Limited" in r_portal.text
    assert elapsed_ms < 1500  # Cold template read + JSON injection; warm hits are <50ms

    # Warm hit check (<200ms)
    t1 = time.perf_counter()
    r_portal_warm = client.get("/t/aditya-birla-group--ultratech-cement-division")
    warm_ms = (time.perf_counter() - t1) * 1000.0
    assert r_portal_warm.status_code == 200
    assert warm_ms < 250

    # 5. Live SSE Synthesis Stream Endpoint
    with client.stream(
        "POST",
        "/api/v1/twins/generate-stream",
        json={
            "company_name": "ITC Limited",
            "division_name": "Cigarettes & Leaf Tobacco (ILTD & TM&D)",
            "geography": "India",
            "force_refresh": False,
        },
    ) as sse_resp:
        assert sse_resp.status_code == 200
        events = []
        for line in sse_resp.iter_lines():
            if line.startswith("data:"):
                events.append(json.loads(line[5:].strip()))
        assert any(e.get("stage") == "done" for e in events)
        done_ev = [e for e in events if e.get("stage") == "done"][0]
        assert done_ev["redirect_url"] == "/t/itc-limited--cigarettes-leaf-tobacco-iltd-tm-d"

    # 6. Inline PATCH Fine-Tune Round-Trip
    orig = load_twin_spec("unilever--home-personal-care")
    orig_title = orig["brand"]["executive_title"]
    r_patch = client.patch(
        "/api/v1/twins/unilever--home-personal-care",
        json={"executive_title": f"{orig_title} (Verified)"},
    )
    assert r_patch.status_code == 200
    assert r_patch.json()["twin"]["brand"]["executive_title"].endswith("(Verified)")

    # Restore original title cleanly
    client.patch(
        "/api/v1/twins/unilever--home-personal-care",
        json={"executive_title": orig_title},
    )


def test_six_month_recency_trusted_sources_and_dynamic_pillar_removal():
    from datetime import datetime, timezone
    from enterprise_twin.schema import (
        CompanyBrandSpec,
        CustomPillarSpec,
        GroundingCitation,
        TwinOverlaySpec,
        validate_and_normalize_overlay,
    )
    from enterprise_twin.tools.public_web_career_miner import (
        _is_recent_listing,
        get_six_month_window,
        is_trusted_source_url,
    )
    from enterprise_twin.tools.research_engine import ALL_20_SUBPILLAR_IDS

    # 1. All 20 sub-pillar IDs in research_engine MUST match supply_chain_catalog.json verbatim
    catalog = load_canonical_catalog()
    cat_sps = [sp["id"] for d in catalog["departments"].values() for sp in d.get("subPillars", [])]
    assert set(ALL_20_SUBPILLAR_IDS) == set(cat_sps)

    # 2. Strict dynamic 6-month recency check
    ref_now = datetime(2026, 12, 9, tzinfo=timezone.utc)
    win = get_six_month_window(ref_now)
    assert win["today_iso"] == "2026-12-09"
    assert win["cutoff_iso"] == "2026-06-09"
    assert _is_recent_listing("Posted 3 weeks ago - Supply Chain Manager", max_age_months=6, now=ref_now)
    assert _is_recent_listing("Supply Chain Lead - October 2026", max_age_months=6, now=ref_now)
    assert not _is_recent_listing("Posted 8 months ago - Logistics Lead", max_age_months=6, now=ref_now)
    assert not _is_recent_listing("Procurement Manager - Jan 2026", max_age_months=6, now=ref_now)
    assert not _is_recent_listing("Warehouse Manager 2024", max_age_months=6, now=ref_now)

    # 3. Trusted vs untrusted source filtering
    assert is_trusted_source_url("https://careers.swiggy.com/jobs/123", official_domain="swiggy.com")[0]
    assert is_trusted_source_url("https://www.linkedin.com/jobs/view/123456")[0]
    assert is_trusted_source_url("https://www.supplychaindive.com/news/example/")[0]
    assert not is_trusted_source_url("https://www.quora.com/How-does-Swiggy-work")[0]
    assert not is_trusted_source_url("https://www.reddit.com/r/supplychain/comments/abc")[0]
    assert not is_trusted_source_url("https://www.ambitionbox.com/reviews/swiggy")[0]

    # 4. Dynamic Pillar Removal (e.g., 4-pillar quick-commerce company omitting in-house factory manufacturing)
    spec = TwinOverlaySpec(
        twin_slug="test-qcomm-no-factory",
        company_name="QuickPod Commerce",
        canonical_name="QuickPod Commerce",
        brand=CompanyBrandSpec(
            company_name="QuickPod Commerce",
            canonical_name="QuickPod Commerce",
            twin_slug="test-qcomm-no-factory",
            official_domain="quickpod.example.com",
            industry_sector="Quick-Commerce & Dark-Store Fulfillment",
        ),
        omitted_sub_pillar_ids=["production_scheduling", "capacity_planning", "quality_compliance"],
        omitted_pillars_rationale=["Removed Manufacturing & Production: QuickPod is an asset-light dark-store platform with no factories."],
        custom_pillars=[
            CustomPillarSpec(
                pillar_id="category_demand_planning",
                name="Category Demand & Assortment",
                sub_pillar_ids=["demand_forecasting", "trade_promotion", "sop_ibp", "portfolio_sku"],
            ),
            CustomPillarSpec(
                pillar_id="vendor_sourcing",
                name="Brand & Fresh Vendor Sourcing",
                sub_pillar_ids=["supplier_network", "material_packaging", "contract_po"],  # alias test -> contract_po_mgmt
            ),
            CustomPillarSpec(
                pillar_id="dark_store_pods",
                name="Dark Store Pods & Mother Hubs",
                sub_pillar_ids=["positioning_optimization", "warehouse_operations", "omnichannel_visibility", "expiry_markdowns"],
            ),
            CustomPillarSpec(
                pillar_id="rider_fleet_returns",
                name="10-Min Fleet, Mid-Mile & Returns",
                sub_pillar_ids=["first_mid_mile", "store_replenishment", "last_mile_delivery", "route_carrier", "returns_claims", "pallet_tote"],
            ),
        ],
        grounding_citations=[
            GroundingCitation(title="Official", url="https://quickpod.example.com/operations"),
            GroundingCitation(title="Spam", url="https://www.quora.com/fake-spam"),
        ],
    )
    norm = validate_and_normalize_overlay(spec)
    assert norm.active_pillars_count == 4
    assert norm.omitted_sub_pillar_ids == ["production_scheduling", "capacity_planning", "quality_compliance"]
    all_active_sps = [s for cp in norm.custom_pillars for s in cp.sub_pillar_ids]
    assert "production_scheduling" not in all_active_sps
    assert "capacity_planning" not in all_active_sps
    assert "quality_compliance" not in all_active_sps
    assert "contract_po_mgmt" in all_active_sps
    assert "returns_claims_mgmt" in all_active_sps
    assert "pallet_tote_reclamation" in all_active_sps
    assert len(all_active_sps) == 17
    # Manufacturing agents MUST stay hidden (not forced back on!)
    mfg_aids = [it["agentId"] for sp in catalog["departments"]["manufacturing_prod"]["subPillars"] for it in sp["items"]]
    for aid in mfg_aids:
        assert not norm.agent_relevance[aid].is_relevant
        assert aid in norm.hidden_agent_ids
    # Untrusted Quora citation must be stripped
    assert all("quora.com" not in c.url for c in norm.grounding_citations)
    # Executive Briefing auto-built for Quick Commerce
    assert norm.executive_briefing is not None
    assert "Quick Commerce" in norm.executive_briefing.industry_category
    assert len(norm.executive_briefing.capital_cards) == 4
    assert len(norm.executive_briefing.barriers_slices) == 4
    assert len(norm.executive_briefing.squeeze_cards) == 3
    assert len(norm.executive_briefing.plug_criteria) == 5


def test_industry_correlated_executive_briefing_across_verticals():
    """Verifies distinct industry-correlated executive briefings across CPG, Quick Commerce, E-Com, Auto, Chemicals, and Pharma Twins."""
    itc_foods = load_twin_spec("itc-limited--foods-division-icml-agri")
    unilever = load_twin_spec("unilever--home-personal-care")
    swiggy = load_twin_spec("swiggy")
    flipkart = load_twin_spec("flipkart--ecommerce")
    maruti = load_twin_spec("maruti-suzuki")
    hyundai = load_twin_spec("hyundai")
    asian_paints = load_twin_spec("asian-paints")
    pfizer = load_twin_spec("pfizer")

    for spec in (itc_foods, unilever, swiggy, flipkart, maruti, hyundai, asian_paints, pfizer):
        assert spec is not None
        eb = spec.get("executive_briefing")
        assert isinstance(eb, dict), f"Missing executive_briefing on {spec['twin_slug']}"
        assert len(eb.get("capital_cards") or []) == 4
        assert len(eb.get("barriers_slices") or []) == 4
        assert len(eb.get("squeeze_cards") or []) == 3
        assert len(eb.get("plug_criteria") or []) == 5
        assert len(eb.get("pillar_prompts") or {}) >= 3

    # CPG (ITC Foods + Unilever) must classify strictly as CPG & address OSA + OTIF
    for cpg_spec in (itc_foods, unilever):
        assert "CPG" in cpg_spec["executive_briefing"]["industry_category"]
        blob = json.dumps(cpg_spec["executive_briefing"])
        assert "On-Shelf Availability (OSA)" in blob
        assert "On-Time In-Full (OTIF)" in blob

    # Quick Commerce (Swiggy) addresses Dark-Store OSA & Perishable Shrink
    assert "Quick Commerce" in swiggy["executive_briefing"]["industry_category"]
    sw_blob = json.dumps(swiggy["executive_briefing"])
    assert "Dark-Store" in sw_blob or "dark-store" in sw_blob
    assert "Shrink" in sw_blob or "shrink" in sw_blob

    # E-Commerce (Flipkart) classifies as E-Commerce & addresses Return-to-Origin (RTO)
    assert "E-Commerce" in flipkart["executive_briefing"]["industry_category"]
    assert "Return-to-Origin (RTO)" in json.dumps(flipkart["executive_briefing"])

    # Automotive (Maruti + Hyundai) classifies strictly as Automotive & addresses OEE + Tier-N
    for auto_spec in (maruti, hyundai):
        assert "Automotive" in auto_spec["executive_briefing"]["industry_category"]
        ab = json.dumps(auto_spec["executive_briefing"])
        assert "Overall Equipment Effectiveness (OEE)" in ab
        assert "Tier-N" in ab

    # Coatings (Asian Paints) classifies as Chemicals/Paints
    assert "Paints" in asian_paints["executive_briefing"]["industry_category"]

    # Pharma (Pfizer) addresses 2–8°C Cold-Chain & GMP
    assert "Pharma" in pfizer["executive_briefing"]["industry_category"]
    pf_blob = json.dumps(pfizer["executive_briefing"])
    assert "Cold-Chain" in pf_blob or "cold-chain" in pf_blob
    assert "GMP" in pf_blob

    # Cymbal Automotive (brand-safe clone of refreshed Maruti Suzuki) has zero Maruti/Suzuki leaks
    cymbal = load_twin_spec("cymbal-automotive")
    assert cymbal is not None
    assert cymbal["display_label"] == "Cymbal Automotive"
    cym_blob = json.dumps(cymbal).lower()
    for leak in ("maruti", "suzuki", "nexa", "arena", "kharkhoda", "manesar"):
        assert leak not in cym_blob, f"Unexpected brand leak {leak!r} in cymbal-automotive"
    assert "Automotive" in cymbal["executive_briefing"]["industry_category"]

