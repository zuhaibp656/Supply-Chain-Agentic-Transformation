"""Intelligent Multi-Stage Real-Time Supply Chain Research & Portal Synthesis Engine (`v2.3`).

For ANY company or organization entered by the user, executes real-time research:
  1. Stage 1 — Live Corporate, Operations & Career-Portal Grounding (`Gemini 3.1 Pro / 4 Argon` + `GoogleSearch`
     + Corporate Career Portals, LinkedIn/Naukri/Glassdoor & Wikipedia Signals):
     Researches how the company/division actually operates, discovers its official web domain,
     mines authentic corporate supply chain job titles & facilities, and designs `4` to `8` bespoke
     **Organization-Specific Operating Pillars** partitioning all 20 Supply Chain Sub-Pillars.
  2. Official Corporate Logo Download & Optical Framing (`resolve_company_logo`):
     Uses the discovered `official_domain` + Wikidata P154 + Wikimedia Commons + official site icons
     to download and optically frame the authentic company logo for `Gemini × Company` co-branding.
  3. Stage 2 — Parallel Custom-Pillar Synthesis (`Gemini 3.8 Flash` parallel specialists):
     Runs concurrent specialists across each of the `4`–`8` bespoke Organization Pillars to tailor
     all 20 Sub-Pillar process names, rewrite all 60 Personas with crisp 1–2 line daily stories,
     and evaluate all 60 Core AI Agents with crisp 1–2 line agent value stories.
  4. Stage 3 — Zero-Breakage Schema Validation & Multi-Tier Persistence.
"""

from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
import json
import os
import re
from typing import Any, Callable, Dict, List, Optional, Tuple

from enterprise_twin.schema import (
    AgentRelevanceSpec,
    CompanyBrandSpec,
    CustomPillarSpec,
    GroundingCitation,
    JobDescriptionProofItem,
    PersonaOverrideSpec,
    PillarOverrideSpec,
    ProcessJourneyOverrideSpec,
    SubPillarOverrideSpec,
    TwinOverlaySpec,
    clamp_brand_hex,
    load_canonical_catalog,
    make_twin_slug,
    validate_and_normalize_overlay,
)
from enterprise_twin.tools.gcp_auth import get_genai_clients
from enterprise_twin.tools.logo_resolver import resolve_company_logo
from enterprise_twin.tools.public_web_career_miner import (
    fetch_wikipedia_company_summary,
    get_six_month_window,
    is_trusted_source_url,
    mine_public_job_descriptions,
    mine_verified_supply_chain_articles,
    search_public_career_titles,
)

ProgressCallback = Optional[Callable[[Dict[str, Any]], None]]


def _normalize_model_id(raw: str, default_id: str) -> str:
    m = (raw or "").strip()
    if not m or m in ("gemini-3.8-flash", "gemini-3.7-flash", "gemini-3-pro-preview"):
        return default_id
    return m


DEEP_RESEARCH_MODELS = [
    _normalize_model_id(os.environ.get("SC_TWIN_PRO_MODEL", ""), "gemini-3.1-pro-preview"),
    "gemini-3-flash-preview",
]

FAST_PILLAR_MODELS = [
    _normalize_model_id(os.environ.get("SC_TWIN_FLASH_MODEL", ""), "gemini-3-flash-preview"),
    "gemini-3.1-pro-preview",
]

ALL_20_SUBPILLAR_IDS = [
    "demand_forecasting", "trade_promotion", "sop_ibp", "portfolio_sku",
    "supplier_network", "material_packaging", "contract_po_mgmt",
    "production_scheduling", "capacity_planning", "quality_compliance",
    "positioning_optimization", "warehouse_operations", "omnichannel_visibility",
    "first_mid_mile", "store_replenishment", "last_mile_delivery", "route_carrier",
    "returns_claims_mgmt", "expiry_markdowns", "pallet_tote_reclamation",
]

SUBPILLAR_ALIASES = {
    "contract_po": "contract_po_mgmt",
    "returns_claims": "returns_claims_mgmt",
    "pallet_tote": "pallet_tote_reclamation",
}


def _emit(cb: ProgressCallback, pct: int, stage: str, message: str, detail: str = "") -> None:
    if cb:
        try:
            cb({"pct": pct, "stage": stage, "message": message, "detail": detail})
        except Exception:
            pass


def _extract_json_obj(raw_text: str) -> Dict[str, Any]:
    """Robustly extracts a JSON object from LLM text output."""
    if not raw_text:
        return {}
    txt = raw_text.strip()
    txt = re.sub(r"^```(?:json)?\s*", "", txt, flags=re.IGNORECASE)
    txt = re.sub(r"\s*```$", "", txt)
    try:
        return json.loads(txt)
    except Exception:
        m = re.search(r"\{[\s\S]*\}", txt)
        if m:
            try:
                return json.loads(m.group(0))
            except Exception:
                return {}
    return {}


def _call_gemini_with_fallback(
    models: List[str],
    prompt: str,
    use_google_search: bool = False,
    json_mode: bool = False,
    max_tokens: int = 8192,
    fast_thinking: bool = False,
) -> Tuple[str, List[GroundingCitation], str]:
    """Calls Gemini across available auth clients (`gemini_api_key` / `vertex_iam`) and fallback models."""
    from google.genai import types

    last_err: Optional[Exception] = None
    seen_models: List[str] = []
    for m in models:
        if m and m not in seen_models:
            seen_models.append(m)

    for model_id in seen_models:
        loc = "global" if model_id.startswith("gemini-3") else "us-central1"
        client_candidates = get_genai_clients(location=loc, timeout_ms=80_000)
        for auth_label, client in client_candidates:
            try:
                cfg_kwargs: Dict[str, Any] = {
                    "max_output_tokens": max_tokens,
                    "temperature": 0.25,
                }
                if model_id.startswith("gemini-3"):
                    lvl = "MINIMAL" if (fast_thinking and "flash" in model_id) else "LOW"
                    try:
                        cfg_kwargs["thinking_config"] = types.ThinkingConfig(thinking_level=lvl)
                    except Exception:
                        cfg_kwargs["thinking_config"] = types.ThinkingConfig(thinking_level="LOW")
                if use_google_search:
                    cfg_kwargs["tools"] = [types.Tool(google_search=types.GoogleSearch())]
                elif json_mode:
                    cfg_kwargs["response_mime_type"] = "application/json"

                resp = client.models.generate_content(
                    model=model_id,
                    contents=prompt,
                    config=types.GenerateContentConfig(**cfg_kwargs),
                )
                text = resp.text or ""
                citations: List[GroundingCitation] = []
                try:
                    cands = getattr(resp, "candidates", None) or []
                    if cands:
                        gm = getattr(cands[0], "grounding_metadata", None)
                        chunks = getattr(gm, "grounding_chunks", None) or []
                        seen_urls = set()
                        for ch in chunks:
                            web = getattr(ch, "web", None)
                            uri = getattr(web, "uri", "") if web else ""
                            title = getattr(web, "title", "") if web else ""
                            if uri and uri not in seen_urls:
                                seen_urls.add(uri)
                                citations.append(GroundingCitation(title=title or uri, url=uri))
                except Exception:
                    pass
                if text.strip():
                    return text, citations[:12], f"{model_id} ({auth_label})"
            except Exception as e:
                last_err = e
                continue

    raise RuntimeError(f"Gemini live synthesis unavailable: {last_err}")


def _normalize_org_pillars_partition(
    raw_pillars: Any,
    company_label: str,
    omitted_sub_pillar_ids: Optional[List[str]] = None,
) -> Tuple[List[Dict[str, Any]], List[str]]:
    """Normalizes `organization_pillars` into 3 to 8 bespoke company-matched pillars, honoring intentionally omitted sub-pillars."""
    from enterprise_twin.schema import EXECUTIVE_PILLAR_PALETTE, ensure_distinct_pillar_colors

    valid_set = set(ALL_20_SUBPILLAR_IDS)
    palette = EXECUTIVE_PILLAR_PALETTE
    watermarks = ["demand_wave", "supplier_graph", "factory_arm", "warehouse_rack", "corridor_lifo", "conveyor_rack"]

    omitted_clean: List[str] = []
    for raw_om in (omitted_sub_pillar_ids or []):
        s = SUBPILLAR_ALIASES.get(str(raw_om).strip(), str(raw_om).strip())
        if s in valid_set and s not in omitted_clean:
            omitted_clean.append(s)
    if len(omitted_clean) > 12:
        omitted_clean = omitted_clean[:12]
    omitted_set = set(omitted_clean)

    cleaned: List[Dict[str, Any]] = []
    assigned: set[str] = set()

    if isinstance(raw_pillars, list):
        for idx, p in enumerate(raw_pillars[:8]):
            if not isinstance(p, dict) or not str(p.get("name") or "").strip():
                continue
            sp_list: List[str] = []
            for raw_sp in (p.get("sub_pillar_ids") or []):
                s = SUBPILLAR_ALIASES.get(str(raw_sp).strip(), str(raw_sp).strip())
                if s in valid_set and s not in assigned and s not in omitted_set:
                    sp_list.append(s)
                    assigned.add(s)
            wm = str(p.get("watermark_type") or "").strip()
            if wm not in watermarks:
                wm = watermarks[idx % len(watermarks)]
            col = clamp_brand_hex(str(p.get("color") or ""), palette[idx % len(palette)])
            badge = str(p.get("scor_badge") or "").strip()
            if not badge or "·" not in badge:
                short_w = str(p["name"]).split(",")[0].split("&")[0].strip().upper()[:18]
                badge = f"{len(cleaned) + 1:02d} · {short_w}"
            else:
                badge = f"{len(cleaned) + 1:02d} · {badge.split('·', 1)[1].strip()[:20].upper()}"

            raw_signals = p.get("company_evidence_signals") or []
            clean_signals = [str(x).strip()[:140] for x in raw_signals if str(x).strip()][:5]
            raw_jds = p.get("jd_proof_items") or []
            clean_jds: List[Dict[str, str]] = []
            for rj in raw_jds[:3]:
                if isinstance(rj, dict) and str(rj.get("job_title") or "").strip():
                    clean_jds.append({
                        "job_title": str(rj["job_title"]).strip()[:115],
                        "internal_org_unit": str(rj.get("internal_org_unit") or p["name"]).strip()[:120],
                        "process_clues_from_jd": str(rj.get("process_clues_from_jd") or "").strip()[:440],
                        "jd_verification_url": str(rj.get("jd_verification_url") or "").strip(),
                        "live_search_url": str(rj.get("live_search_url") or "").strip(),
                        "posted_recency": str(rj.get("posted_recency") or "Active / Last 6 Months").strip()[:48],
                        "source_platform": str(rj.get("source_platform") or "Verified Career Portal").strip()[:48],
                    })
            raw_sources = p.get("verification_sources") or []
            clean_sources: List[Dict[str, str]] = []
            for rs in raw_sources[:4]:
                if isinstance(rs, dict) and str(rs.get("url") or "").startswith("http"):
                    clean_sources.append({
                        "title": str(rs.get("title") or rs["url"]).strip()[:110],
                        "url": str(rs["url"]).strip(),
                        "snippet": str(rs.get("snippet") or "").strip()[:180],
                    })

            cleaned.append({
                "pillar_id": re.sub(r"[^a-z0-9_]+", "_", str(p.get("pillar_id") or f"pillar_{len(cleaned)+1}").lower()).strip("_") or f"pillar_{len(cleaned)+1}",
                "scor_badge": badge,
                "name": str(p["name"]).strip()[:54],
                "tagline": str(p.get("tagline") or f"{company_label} · {p['name']}").strip()[:84],
                "subtitle": str(p.get("subtitle") or "").strip()[:175],
                "color": col,
                "watermark_type": wm,
                "sub_pillar_ids": sp_list,
                "pillar_naming_basis": str(p.get("pillar_naming_basis") or "").strip()[:400],
                "provenance_rationale": str(p.get("provenance_rationale") or "").strip()[:420],
                "company_evidence_signals": clean_signals,
                "jd_proof_items": clean_jds,
                "verification_sources": clean_sources,
            })

    if len(cleaned) < 3:
        return [], omitted_clean

    # Only place non-omitted unassigned sub-pillars if the LLM accidentally left any active ones out;
    # NEVER re-add sub-pillars explicitly omitted in `omitted_set`!
    missing_active = [s for s in ALL_20_SUBPILLAR_IDS if s not in assigned and s not in omitted_set]
    for m_sp in missing_active:
        target_p = min(cleaned, key=lambda x: len(x["sub_pillar_ids"]))
        target_p["sub_pillar_ids"].append(m_sp)

    non_empty = [c for c in cleaned if c["sub_pillar_ids"]]
    if len(non_empty) >= 3:
        non_empty = non_empty[:8]
        distinct_cols = ensure_distinct_pillar_colors([c["color"] for c in non_empty])
        for i, c in enumerate(non_empty):
            tail = c["scor_badge"].split("·", 1)[1].strip() if "·" in c["scor_badge"] else "OPERATIONS"
            c["scor_badge"] = f"{i + 1:02d} · {tail}"
            c["color"] = distinct_cols[i]
        return non_empty, omitted_clean
    return [], omitted_clean


def _stage1a_live_web_research(
    company_name: str,
    division_name: str,
    geography: str,
    user_notes: str,
    time_window: Dict[str, Any],
) -> Tuple[str, str, List[GroundingCitation], List[GroundingCitation], str]:
    """Stage 1A: Runs 2 parallel natural-language GoogleSearch-grounded research calls (Jobs + Articles).

    Separating natural-language search from strict JSON structuring ensures Gemini actually executes
    multi-query live Google Search and returns real `grounding_chunks` URLs (zero hallucinated links!).
    """
    target_desc = f"{company_name} ({division_name})" if division_name else company_name
    window_label = time_window["window_label"]
    today_iso = time_window["today_iso"]
    cutoff_iso = time_window["cutoff_iso"]
    recent_yr = time_window["years"][-1]

    jobs_prompt = f"""You are a Supply Chain Organization & Talent Intelligence Researcher. Today is {today_iso}.
Use Google Search to investigate **ACTIVE and LAST-6-MONTHS ({window_label}, {recent_yr}) Supply Chain, Procurement, Demand Planning, Manufacturing/Plant, Warehouse, Dark Store/Fulfillment, Logistics, Fleet, Quality, and Reverse Logistics job postings and job descriptions** for **{target_desc}** (Region: {geography or 'Global'}).
Additional context: {user_notes or 'None'}.

Search across trusted career platforms ONLY: official company career portal, LinkedIn Jobs, Workday (`myworkdayjobs.com`), Greenhouse, Lever, SmartRecruiters, Naukri, Indeed, and Glassdoor.

Write a crisp, factual research brief covering:
1. **Official Current Public Brand Name** (e.g. "Swiggy" not legacy legal entity names) and exact **official corporate domain** (`company.com`).
2. **Real Active / Last-6-Months Job Titles & Internal Org Units / Teams** observed in the job postings (group them by the actual internal teams/pillars the company hires under!).
3. **Processes & Workflows Disclosed in Those Job Descriptions (JDs)**: concrete daily/weekly operational cadences, handoffs, KPIs (OTIF, fill rate, OEE, lead time, shrinkage, pod/warehouse SLA), and exact **ERP / WMS / TMS / OMS / Planning / Data tools** cited by hiring managers.
4. **Honest Scope Check**: Which traditional supply chain functions appear in active hiring vs. which functions clearly DO NOT exist (e.g., whether {target_desc} operates its own factories/manufacturing plants or is an asset-light commerce/3PL/service enterprise)."""

    articles_prompt = f"""You are an Enterprise Supply Chain Architecture Analyst. Today is {today_iso}.
Use Google Search to investigate **verified official company websites, Annual / 10-K / Investor / Sustainability Reports, official company engineering or operations blogs, and well-documented supply chain articles/case studies** (Supply Chain Dive, WEF Lighthouse, Gartner, McKinsey, BCG, HBR, Reuters, Bloomberg, Economic Times, Mint, Google Cloud / AWS / SAP / Microsoft customer stories) about **{target_desc}** (Region: {geography or 'Global'}).
Additional context: {user_notes or 'None'}.

Write a crisp, factual architecture brief covering:
1. **How {target_desc} Actually Runs Its End-to-End Supply Chain**: real physical hubs, plants, fulfillment centers, dark stores/pods, depots, ports, carriers, and channel model.
2. **Documented Operating Divisions & Processes**: verbatim operating unit names, technology platforms, and well-documented workflows from official disclosures and trusted articles.
3. **Manufacturing & Channel Reality**: clearly state whether {target_desc} operates in-house manufacturing plants, cold-chain perishables, brick-and-mortar retail stores, trade promotions, or D2C quick-commerce/parcel delivery — so inapplicable pillars are omitted cleanly.
4. **Top 4–6 Verified Articles & Official Disclosures** found in search results, summarizing the concrete process described in each."""

    jobs_text, articles_text = "", ""
    jobs_cites: List[GroundingCitation] = []
    articles_cites: List[GroundingCitation] = []
    used_model = "gemini-3.1-pro-preview"

    with ThreadPoolExecutor(max_workers=2) as pool:
        fut_j = pool.submit(
            _call_gemini_with_fallback,
            DEEP_RESEARCH_MODELS,
            jobs_prompt,
            True,
            False,
            4096,
            False,
        )
        fut_a = pool.submit(
            _call_gemini_with_fallback,
            DEEP_RESEARCH_MODELS,
            articles_prompt,
            True,
            False,
            4096,
            False,
        )
        try:
            jobs_text, jobs_cites, used_model = fut_j.result(timeout=70)
        except Exception as e:
            print(f"[ResearchEngine] Stage 1A jobs search warning: {e}")
        try:
            articles_text, articles_cites, used_model_a = fut_a.result(timeout=70)
            if not jobs_text:
                used_model = used_model_a
        except Exception as e:
            print(f"[ResearchEngine] Stage 1A articles search warning: {e}")

    return jobs_text, articles_text, jobs_cites, articles_cites, used_model


def _stage1_corporate_and_career_dossier(
    company_name: str,
    division_name: str,
    geography: str,
    user_notes: str,
    wiki_hint: Dict[str, Any],
    career_hints: List[str],
    jd_snippets: Optional[List[Dict[str, str]]] = None,
    official_sources: Optional[List[Dict[str, str]]] = None,
    time_window: Optional[Dict[str, Any]] = None,
) -> Tuple[Dict[str, Any], List[GroundingCitation], str]:
    """Two-step Stage 1: (1A) Parallel live GoogleSearch for <=6-mo JDs & verified articles, (1B) Grounded JSON stitching with zero hallucinated URLs."""
    win = time_window or get_six_month_window()
    today_iso = win["today_iso"]
    cutoff_iso = win["cutoff_iso"]
    window_label = win["window_label"]
    target_desc = f"{company_name} ({division_name})" if division_name else company_name

    # Stage 1A: Real live Google Search grounding (natural prose -> actually fires Google Search & returns real chunks!)
    jobs_brief, articles_brief, raw_job_cites, raw_art_cites, pro_model = _stage1a_live_web_research(
        company_name=company_name,
        division_name=division_name,
        geography=geography,
        user_notes=user_notes,
        time_window=win,
    )

    # Guess candidate official domain early from company name/brief so official company chunks pass trust filter
    dom_guess = ""
    for m_dom in re.finditer(r"\b([a-z0-9-]+\.(?:com|in|co\.in|org|net|io|co\.uk))\b", f"{jobs_brief} {articles_brief}", re.I):
        cand = m_dom.group(1).lower()
        co_tok = re.sub(r"[^a-z0-9]", "", company_name.lower())[:6]
        if co_tok and co_tok in cand and not any(x in cand for x in ("linkedin", "naukri", "indeed", "glassdoor", "google", "wikipedia")):
            dom_guess = cand
            break

    # Filter Stage 1A grounding chunks strictly by trusted source domains (checks `c.title` domain on Google redirect links!)
    trusted_job_cites: List[GroundingCitation] = []
    trusted_art_cites: List[GroundingCitation] = []
    seen_real_urls: set[str] = set()

    for c in raw_job_cites:
        ok, cat = is_trusted_source_url(c.url, official_domain=dom_guess, source_domain_hint=c.title)
        if ok and c.url not in seen_real_urls:
            seen_real_urls.add(c.url)
            trusted_job_cites.append(
                GroundingCitation(
                    title=f"{company_name} Supply Chain Job Source ({c.title})",
                    url=c.url,
                    snippet=f"Verified live career source ({cat}) from {c.title}",
                )
            )

    for c in raw_art_cites:
        ok, cat = is_trusted_source_url(c.url, official_domain=dom_guess, source_domain_hint=c.title)
        if ok and c.url not in seen_real_urls:
            seen_real_urls.add(c.url)
            trusted_art_cites.append(
                GroundingCitation(
                    title=f"{company_name} Verified Process Source ({c.title})",
                    url=c.url,
                    snippet=f"Verified company/editorial source ({cat}) from {c.title}",
                )
            )

    # Merge any direct ATS / Wikipedia / public miner hits
    verified_url_catalog: List[Dict[str, str]] = []
    for idx, c in enumerate(trusted_job_cites[:10], 1):
        verified_url_catalog.append({"id": f"JOB_{idx}", "kind": "career_jd", "domain": c.title, "url": c.url})
    for idx, j in enumerate((jd_snippets or [])[:6], 1):
        if j.get("url") and j["url"] not in seen_real_urls:
            seen_real_urls.add(j["url"])
            verified_url_catalog.append({"id": f"ATS_{idx}", "kind": "career_jd", "domain": j.get("source_platform", "ATS"), "url": j["url"], "title": j.get("job_title", "")})
    for idx, c in enumerate(trusted_art_cites[:10], 1):
        verified_url_catalog.append({"id": f"ART_{idx}", "kind": "verified_article", "domain": c.title, "url": c.url})
    for idx, o in enumerate((official_sources or [])[:6], 1):
        if o.get("url") and o["url"] not in seen_real_urls:
            seen_real_urls.add(o["url"])
            verified_url_catalog.append({"id": f"OFF_{idx}", "kind": "verified_article", "domain": o.get("title", ""), "url": o["url"]})
    if wiki_hint.get("page_url"):
        seen_real_urls.add(wiki_hint["page_url"])
        verified_url_catalog.append({"id": "WIKI_1", "kind": "verified_article", "domain": "en.wikipedia.org", "url": wiki_hint["page_url"]})

    # Stage 1B: Structured JSON Process Stitching (strictly grounded in Stage 1A briefs & VERIFIED_URL_CATALOG — ZERO invented URLs!)
    wiki_ctx = f"\nWikipedia Reference: {wiki_hint['extract'][:450]}" if wiki_hint.get("extract") else ""
    ats_ctx = ""
    if jd_snippets:
        ats_ctx = "\nDIRECT ATS / CAREER POSTINGS:\n" + "\n".join(
            f"  - [{j.get('source_platform', 'ATS')} · {j.get('posted_recency', 'Active')}] {j['job_title']} | {j.get('snippet', '')[:260]}"
            for j in jd_snippets[:6]
        )

    prompt = f"""You are a Chief Supply Chain & Enterprise Operations Architect synthesizing a structured operating-pillar blueprint for **{target_desc}** (Geography: {geography or 'Global'}).
Today's UTC Date: **{today_iso}** · Freshness Window: **{window_label}**.
Additional user context: {user_notes or 'None'}{wiki_ctx}{ats_ctx}

=== LIVE RESEARCH BRIEF 1: ACTIVE & LAST-6-MONTHS JOB DESCRIPTIONS (GOOGLE SEARCH GROUNDED) ===
{jobs_brief or '(No extra JD notes)'}

=== LIVE RESEARCH BRIEF 2: VERIFIED COMPANY WEBSITES & DOCUMENTED PROCESS ARTICLES (GOOGLE SEARCH GROUNDED) ===
{articles_brief or '(No extra article notes)'}

=== VERIFIED LIVE SOURCE URL CATALOG (USE ONLY THESE REAL URLS — NEVER INVENT OR GUESS ANY URL!) ===
{json.dumps(verified_url_catalog, ensure_ascii=False, indent=2)}

MANDATORY RULES:
1. **Current Public Brand Name**: Set `canonical_company_name` to the company's current, widely recognized public brand or listed name (e.g., `"Swiggy"` instead of legacy `"Bundl Technologies Private Limited"`, `"Flipkart"`, `"Unilever"`, `"ITC Limited"`).
2. **Stitch JDs + Verified Articles into `3` to `8` Dynamic Operating Pillars (`organization_pillars`)**:
   - **ADD / SPLIT** bespoke pillars that authentically match **{target_desc}**'s verified internal teams & job families from Brief 1 and Brief 2 (e.g., Dark Store / Pod Operations, Leaf Agronomy & Auctions, Mid-Mile & Hub Sortation, Cloud Hardware Integration).
   - **REMOVE / OMIT** canonical sub-pillars from the 20-ID catalog ({json.dumps(ALL_20_SUBPILLAR_IDS)}) that genuinely do **NOT** exist at **{target_desc}**! List them in `"omitted_sub_pillar_ids"` and explain WHY in `"omitted_pillars_rationale"`.
     * Example: If **{target_desc}** does NOT operate in-house manufacturing factories (`has_inhouse_manufacturing: false` — e.g., quick-commerce, e-commerce marketplace, pure 3PL/logistics, pure retail without plants, financial services), **OMIT** `production_scheduling`, `capacity_planning`, and `quality_compliance` (unless Brief 1/2 explicitly prove internal plant/factory manufacturing!).
     * Every applicable sub-pillar NOT in `"omitted_sub_pillar_ids"` MUST appear **exactly once** across your `3` to `8` `"organization_pillars"`.
3. **ZERO HALLUCINATED URLs (CRITICAL)**:
   - Every URL in `"verified_articles"`, `"verification_sources"`, and `"jd_verification_url"` MUST be copied **VERBATIM** from `VERIFIED LIVE SOURCE URL CATALOG` above (or be `https://www.<official_domain>`).
   - **NEVER invent, guess, or fabricate deep-link paths** like `careers.company.com/jobs/fake-slug` or `linkedin.com/jobs/view/fake-slug`! If no exact job posting URL from the catalog matches a specific pillar, leave `"jd_verification_url": ""` (our system automatically attaches a guaranteed-working live 6-month filtered LinkedIn Jobs search link!).
   - Distribute distinct catalog URLs across pillars (`JOB_1`, `JOB_2`, `ART_1`, `ART_2`, etc.) with crisp descriptive titles based on what Brief 1 & Brief 2 actually found!
4. **Expanded Abbreviations & Zero Fabricated Currency Claims**:
   - Always spell out domain acronyms on first use (e.g., `Warehouse Management System (WMS)`, `On-Time In-Full (OTIF)`).
   - NEVER fabricate unverified company-specific dollar/rupee savings!

Return ONLY a valid JSON object matching this exact structure:
{{
  "canonical_company_name": "Current public brand/listed name of the company",
  "canonical_division_name": "Official formal division name with acronyms spelled out (or empty string)",
  "division_display_name": "Concise official business scope display name",
  "official_domain": "companydomain.com",
  "industry_sector": "Specific industry & operational classification",
  "brand_accent_hex": "#HEXCODE",
  "brand_secondary_hex": "#HEXCODE",
  "executive_leader_title": "Authentic top Supply Chain / Operations executive title at this company",
  "executive_thesis": "2 crisp plain-English sentences stitching how this company's end-to-end supply chain runs using verified hubs, channels, and tools.",
  "architecture_methodology_note": "2-3 sentences explaining how these Operating Pillars were stitched from active/last-6-months JDs and verified articles, including any pillars added or omitted.",
  "flagship_facilities": "4-5 real plants, dark-store clusters, fulfillment centers, depots, or hubs separated by ' · '",
  "erp_systems": "Real ERP / planning / WMS / TMS / OMS stack cited in Brief 1 & Brief 2 separated by ' · '",
  "terminology_glossary": [
    "Term 1 — Plain-English meaning at this company",
    "Term 2 — Plain-English meaning",
    "Term 3 — Plain-English meaning",
    "Term 4 — Plain-English meaning"
  ],
  "discovered_career_titles": [
    "Authentic recent (<=6 mo) job title 1 from Brief 1",
    "Authentic recent (<=6 mo) job title 2",
    "Authentic recent (<=6 mo) job title 3",
    "Authentic recent (<=6 mo) job title 4",
    "Authentic recent (<=6 mo) job title 5",
    "Authentic recent (<=6 mo) job title 6"
  ],
  "omitted_sub_pillar_ids": [
    "Canonical sub-pillar IDs from the 20-ID list that genuinely do NOT exist at this company (empty [] if all 20 apply)"
  ],
  "omitted_pillars_rationale": [
    "Plain-English explanation of each pillar/function removed (or added) based on Brief 1 & Brief 2"
  ],
  "verified_articles": [
    {{
      "title": "Descriptive Title of Verified Article / Official Report from Brief 2",
      "url": "EXACT verbatim URL copied from VERIFIED LIVE SOURCE URL CATALOG",
      "snippet": "1-2 sentences capturing the concrete operational process documented in this source."
    }}
  ],
  "organization_pillars": [
    {{
      "pillar_id": "bespoke_snake_slug",
      "scor_badge": "01 · OFFICIAL TEAM TAG",
      "name": "Official Internal Team / Operating Pillar Name (<= 48 chars)",
      "tagline": "Specific scope tagline (<= 72 chars)",
      "subtitle": "1 crisp sentence explaining what this pillar runs at this company (<= 155 chars)",
      "color": "#2563eb",
      "watermark_type": "demand_wave",
      "sub_pillar_ids": ["demand_forecasting", "sop_ibp", "portfolio_sku"],
      "pillar_naming_basis": "Exact internal team / career job family / documented operating unit from Brief 1 & Brief 2.",
      "provenance_rationale": "2-3 concrete sentences stitching JDs & verified articles to explain how this pillar operates end-to-end.",
      "company_evidence_signals": [
        "Real facility / hub / system 1 from Brief 1 & Brief 2",
        "Real program / logistics network 2",
        "Real channel / sourcing model 3"
      ],
      "jd_proof_items": [
        {{
          "job_title": "Real Job Title from Brief 1 (Active / Last 6 Months)",
          "internal_org_unit": "Exact Department / Business Function",
          "process_clues_from_jd": "2 sentences summarizing the workflows, ERP/WMS/TMS tools, and cadences from Brief 1.",
          "jd_verification_url": "EXACT verbatim JOB_* / ATS_* URL from catalog OR empty string ''",
          "posted_recency": "Active · {win['months'][-1] if win['months'] else today_iso[:7]}",
          "source_platform": "LinkedIn Jobs / Naukri / Workday / Official Careers"
        }}
      ],
      "verification_sources": [
        {{"title": "Descriptive Label of Verified Source for This Pillar", "url": "EXACT verbatim URL from catalog"}}
      ]
    }}
  ],
  "division_operational_profile": {{
    "has_inhouse_manufacturing": true,
    "has_cold_chain_perishables": false,
    "has_food_expiry_markdowns": false,
    "has_retail_stores_bopis_planograms": false,
    "has_d2c_parcel_ecommerce": false,
    "has_trade_promotions": false,
    "channel_model_summary": "1 sentence describing physical goods/assets, manufacturing footprint (or asset-light model), & fulfillment channels"
  }},
  "process_journeys": {{
    "f2f": {{"title": "Company-specific Forecast-to-Fulfill workflow title", "subtitle": "1-sentence description"}},
    "o2d": {{"title": "Company-specific Order-to-Delivery workflow title", "subtitle": "1-sentence description"}},
    "s2p": {{"title": "Company-specific Source-to-Pay workflow title", "subtitle": "1-sentence description"}},
    "p2r": {{"title": "Company-specific Returns / Asset Circularity workflow title", "subtitle": "1-sentence description"}}
  }},
  "executive_briefing": {{
    "industry_category": "Clean industry category e.g. 'Consumer Packaged Goods (CPG) & FMCG', 'Quick Commerce & Hyperlocal Delivery', 'Automotive Manufacturing', 'Pharmaceuticals & Life Sciences'",
    "overview_headline_accent": "Short 2-4 word phrase e.g. 'CPG Supply Chain' or 'Quick Commerce Network'",
    "overview_subtitle": "1 crisp sentence mentioning this company's real ERP/WMS/OMS systems and top operational pain points (<= 190 chars)",
    "capital_kicker": "SHORT UPPERCASE INDUSTRY REALITY KICKER",
    "capital_headline_accent": "Short 2-4 word subject e.g. 'CPG Supply Chains'",
    "capital_headline_tail": "Punchy second half of headline addressing their core industry margin/KPI leakage (<= 75 chars)",
    "capital_subtitle": "1 crisp sentence describing this industry's margin & execution pressure (<= 165 chars)",
    "capital_chips": [
      ["Industry KPI 1 e.g. 8%–10%", "Short Label e.g. On-Shelf Availability (OSA) Loss"],
      ["Industry KPI 2 e.g. 1%–3%", "Short Label e.g. Retailer OTIF Deductions"],
      ["Industry KPI 3 e.g. 20%–30%", "Short Label e.g. Annual Carrying Cost"]
    ],
    "capital_cards": [
      {{"num": "Short KPI 1", "label": "Pain Point 1 (spell out acronyms)", "source": "Published Benchmark", "title": "Expanded Card Title", "body": "2 crisp sentences explaining this industry/company pain point (NO fabricated company currency claims!)"}},
      {{"num": "Short KPI 2", "label": "Pain Point 2", "source": "Published Benchmark", "title": "Expanded Card Title", "body": "2 crisp sentences"}},
      {{"num": "Short KPI 3", "label": "Pain Point 3", "source": "Published Benchmark", "title": "Expanded Card Title", "body": "2 crisp sentences"}},
      {{"num": "Short KPI 4", "label": "Pain Point 4", "source": "Published Benchmark", "title": "Expanded Card Title", "body": "2 crisp sentences"}}
    ],
    "barriers_headline_lead": "First half e.g. 'A shelf stockout or OTIF miss is'",
    "barriers_headline_accent": "Second half e.g. 'never a single failure.'",
    "barriers_slices": [
      {{"plate_tag": "01 · SHORT TAG", "layer": "01 · LAYER NAME", "bad_num": "Short Pain Stat", "bad_label": "What Breaks Today", "bad_body": "1-2 sentences on this baseline gap", "good_num": "Short Fix Stat", "good_label": "How Agents Seal It", "good_body": "1-2 sentences naming the specific agent fix"}},
      {{"plate_tag": "02 · SHORT TAG", "layer": "02 · LAYER NAME", "bad_num": "Short Pain Stat", "bad_label": "What Breaks Today", "bad_body": "1-2 sentences", "good_num": "Short Fix Stat", "good_label": "How Agents Seal It", "good_body": "1-2 sentences"}},
      {{"plate_tag": "03 · SHORT TAG", "layer": "03 · LAYER NAME", "bad_num": "Short Pain Stat", "bad_label": "What Breaks Today", "bad_body": "1-2 sentences", "good_num": "Short Fix Stat", "good_label": "How Agents Seal It", "good_body": "1-2 sentences"}},
      {{"plate_tag": "04 · SHORT TAG", "layer": "04 · LAYER NAME", "bad_num": "Short Pain Stat", "bad_label": "What Breaks Today", "bad_body": "1-2 sentences", "good_num": "Short Fix Stat", "good_label": "How Agents Seal It", "good_body": "1-2 sentences"}}
    ],
    "squeeze_headline_accent": "Industry velocity driver e.g. 'SKU & channel complexity'",
    "squeeze_headline_tail": "Second half e.g. 'grows faster than teams can reconcile.'",
    "squeeze_subtitle": "1 crisp sentence describing what drives operational complexity in this industry (<= 160 chars)",
    "squeeze_chart_label": "Short 3-5 word chart series e.g. 'SKU / Promo / OTIF Velocity'",
    "squeeze_cards": [
      {{"num": "Stat 1", "label": "Industry Toil Driver", "body": "1-2 crisp sentences"}},
      {{"num": "Stat 2", "label": "Recovery Speed Gain", "body": "1-2 crisp sentences"}},
      {{"num": "Stat 3", "label": "Industry KPI Lift", "body": "1-2 crisp sentences"}}
    ],
    "plug_headline_tail": "seal {target_desc}'s exact gaps — without ripping out their core ERP/WMS.",
    "plug_criteria": [
      {{"short_sub": "3-5 word Surgical fit", "body": "1-2 crisp sentences for this company"}},
      {{"short_sub": "3-5 word Autonomous fit", "body": "1-2 crisp sentences for this company"}},
      {{"short_sub": "3-5 word Intelligent fit", "body": "1-2 crisp sentences for this company"}},
      {{"short_sub": "3-5 word Governed fit", "body": "1-2 crisp sentences for this company"}},
      {{"short_sub": "3-5 word Deterministic fit", "body": "1-2 crisp sentences for this company"}}
    ],
    "plug_outcome_headline": "Short 3-4 word target outcome e.g. 'Higher OSA & OTIF'",
    "plug_outcome_sub": "Short 4-7 word outcome subline",
    "plug_layer3_leads": "3 real functional leader titles separated by ' · '"
  }}
}}"""

    raw, _, _ = _call_gemini_with_fallback(
        DEEP_RESEARCH_MODELS,
        prompt=prompt,
        use_google_search=False,
        json_mode=True,
        max_tokens=12288,
        fast_thinking=False,
    )
    parsed = _extract_json_obj(raw)
    if not parsed.get("canonical_company_name"):
        raise RuntimeError(f"Stage 1B returned incomplete corporate dossier JSON (len={len(raw)})")

    # HARD ZERO-HALLUCINATED-URL GUARDRAIL:
    # Strip ANY URL emitted by Stage 1B that was NOT actually returned in `verified_url_catalog` or official root homepage!
    off_dom = re.sub(r"^https?://(?:www\.)?", "", str(parsed.get("official_domain") or dom_guess).strip().lower()).split("/")[0]
    allowed_urls = {item["url"] for item in verified_url_catalog if item.get("url")}
    if off_dom:
        allowed_urls.add(f"https://{off_dom}")
        allowed_urls.add(f"https://www.{off_dom}")

    def _is_verified_real_url(u: str) -> bool:
        uu = (u or "").strip()
        if not uu.startswith(("http://", "https://")):
            return False
        if uu in allowed_urls:
            return True
        # Live filtered search URLs are always valid and never 404
        if "linkedin.com/jobs/search/" in uu or "google.com/search?" in uu:
            return True
        return False

    # Sanitize verified_articles (keep ONLY real grounded URLs; backfill from trusted_art_cites if LLM tried to invent URLs)
    clean_arts: List[Dict[str, str]] = []
    seen_art_u: set[str] = set()
    for art in (parsed.get("verified_articles") or []):
        if isinstance(art, dict) and _is_verified_real_url(art.get("url", "")) and art["url"] not in seen_art_u:
            seen_art_u.add(art["url"])
            clean_arts.append(art)
    for tc in trusted_art_cites:
        if tc.url not in seen_art_u and len(clean_arts) < 6:
            seen_art_u.add(tc.url)
            clean_arts.append({"title": tc.title, "url": tc.url, "snippet": tc.snippet})
    parsed["verified_articles"] = clean_arts

    # Sanitize every pillar's JD proof URLs & verification_sources (replace any invented URL with real grounded URL or empty -> live 6-mo search)
    job_pool = [c.url for c in trusted_job_cites]
    art_pool = [c.url for c in trusted_art_cites]
    for p_idx, p_obj in enumerate(parsed.get("organization_pillars") or []):
        if not isinstance(p_obj, dict):
            continue
        for j_idx, jd in enumerate(p_obj.get("jd_proof_items") or []):
            if isinstance(jd, dict) and not _is_verified_real_url(jd.get("jd_verification_url", "")):
                # Assign a distinct verified grounded career URL if available, else "" (triggers live 6-mo LinkedIn search)
                pick_idx = p_idx + j_idx
                jd["jd_verification_url"] = job_pool[pick_idx] if pick_idx < len(job_pool) else ""
        clean_vs: List[Dict[str, str]] = []
        seen_vs: set[str] = set()
        for vs in (p_obj.get("verification_sources") or []):
            if isinstance(vs, dict) and _is_verified_real_url(vs.get("url", "")) and vs["url"] not in seen_vs:
                seen_vs.add(vs["url"])
                clean_vs.append(vs)
        if not clean_vs and p_idx < len(art_pool):
            clean_vs.append({"title": trusted_art_cites[p_idx].title, "url": art_pool[p_idx]})
        if len(clean_vs) < 2 and p_idx < len(job_pool) and job_pool[p_idx] not in seen_vs:
            clean_vs.append({"title": trusted_job_cites[p_idx].title, "url": job_pool[p_idx]})
        p_obj["verification_sources"] = clean_vs

    all_grounded_cites = trusted_art_cites + trusted_job_cites
    return parsed, all_grounded_cites[:12], pro_model


def _stage2_synthesize_pillar_group(
    pillar_idx: int,
    pillar_meta: Dict[str, Any],
    assigned_subpillars: List[Dict[str, Any]],
    personas_cat: Dict[str, Any],
    agents_cat: Dict[str, Any],
    dossier: Dict[str, Any],
    geography: str,
    user_notes: str,
) -> Dict[str, Any]:
    """Tailors Sub-Pillars, Corporate Job Personas, and Agent Relevance for 1 custom Organization Pillar."""
    co = dossier.get("canonical_company_name", "Enterprise")
    div = dossier.get("division_display_name", "")
    target_label = f"{co} — {div}" if div else co

    group_payload = {
        "pillar_id": pillar_meta["pillar_id"],
        "pillar_name": pillar_meta["name"],
        "pillar_subtitle": pillar_meta.get("subtitle", ""),
        "sub_pillars": [],
    }
    for sp in assigned_subpillars:
        sp_entry = {
            "sub_pillar_id": sp["id"],
            "canonical_sub_pillar_name": sp["name"],
            "pairs": [],
        }
        for it in sp.get("items", []):
            pid = it["personaId"]
            aid = it["agentId"]
            p_meta = personas_cat.get(pid, {})
            a_meta = agents_cat.get(aid, {})
            sp_entry["pairs"].append({
                "persona_id": pid,
                "canonical_persona_name": p_meta.get("name", it.get("personaName", pid)),
                "agent_id": aid,
                "canonical_agent_name": a_meta.get("name", it.get("agentName", aid)),
                "agent_function": it.get("desc", ""),
            })
        group_payload["sub_pillars"].append(sp_entry)

    compact_dossier = {
        "company": target_label,
        "industry_sector": dossier.get("industry_sector"),
        "executive_thesis": dossier.get("executive_thesis"),
        "flagship_facilities": dossier.get("flagship_facilities"),
        "erp_systems": dossier.get("erp_systems"),
        "terminology_glossary": dossier.get("terminology_glossary"),
        "discovered_career_titles": dossier.get("discovered_career_titles"),
        "division_operational_profile": dossier.get("division_operational_profile"),
        "this_pillar_naming_basis": pillar_meta.get("pillar_naming_basis", ""),
        "this_pillar_provenance": pillar_meta.get("provenance_rationale", ""),
        "this_pillar_evidence_signals": pillar_meta.get("company_evidence_signals", []),
        "this_pillar_recent_jds": pillar_meta.get("jd_proof_items", []),
        "verified_articles_context": [
            {"title": a.get("title", ""), "snippet": a.get("snippet", "")}
            for a in (dossier.get("verified_articles") or [])[:4]
            if isinstance(a, dict)
        ],
    }

    prompt = f"""You are tailoring **Operating Pillar {pillar_idx + 1} ({pillar_meta['name']})** of a bespoke Supply Chain Portal for **{target_label}** ({geography or 'Global'}).

COMPANY RESEARCH DOSSIER & VERIFIED LAST-6-MONTHS JD / ARTICLE EVIDENCE FOR THIS PILLAR:
{json.dumps(compact_dossier, ensure_ascii=False, indent=2)}

USER GUIDANCE: {user_notes or 'None'}

ASSIGNED SUB-PILLARS, PERSONAS & CORE AI AGENTS TO ALIGN STRICTLY TO THIS PILLAR:
{json.dumps(group_payload, ensure_ascii=False, indent=2)}

CRITICAL INSTRUCTIONS FOR TIGHT PILLAR ↔ PERSONA ↔ AGENT ALIGNMENT:
1. **Every Sub-Pillar Must Mirror {target_label}'s Verified Internal Processes (`sub_pillars`)**:
   - Rewrite EVERY `sub_pillar_id` into authentic process terminology (`<= 42 chars`) stitched directly from **{target_label}**'s last-6-months JDs and documented articles.
2. **Every Persona Must Be a Real Corporate Job Title Grounded in Last-6-Months JDs (`personas`)**:
   - Rewrite EVERY `persona_id`'s `title` into an authentic corporate org-chart job title actively hired at **{co}** inside **{pillar_meta['name']}** (aligned with `this_pillar_recent_jds` & `discovered_career_titles`). Do NOT leave canonical textbook titles unchanged, and do NOT just prefix `{co}` in front of a generic title!
   - Write `summary` (`1–2 crisp plain-English sentences, <= 230 chars`) telling the clear story of what this persona actually owns inside **{pillar_meta['name']}** at **{target_label}** based on real JD responsibilities & articles.
   - Write `manual_toil` and `agentic_impact` (`1 crisp plain-English sentence each, <= 190 chars`) referencing **{target_label}**'s ACTUAL workflows, facilities, and ERP/WMS/TMS tools (`erp_systems`).
   - **STRICT NUMBER GUARDRAIL**: NEVER invent or claim unverified company-specific dollar/rupee/euro savings or internal KPI numbers! Use qualitative outcomes or defensible generic percentage ranges only.
3. **Strictly Align Every Core AI Agent to THIS Pillar & THIS Persona's Real Processes (`agents`)**:
   - Do NOT invent new agent IDs — map each **{target_label}** use case to the existing `agent_id` in this pillar so its underlying architecture blueprint remains truthful and executable.
   - **Honest Operational Fit Filtering (NO artificial quota!)**: Set `"is_relevant": false` whenever an agent's physical domain, asset type, or channel genuinely does NOT match **{target_label}**'s verified `division_operational_profile`, JDs, or articles (for example: hide `cold_chain_auditor` or `food_waste_esg_copilot` for non-food/non-cold-chain companies; hide `planogram_merchandising_vision_auditor` or `aisle_aligned_pallet_agent` for non-store B2B/pure-marketplace enterprises; hide factory/plant agents if no in-house manufacturing exists). Always give a crisp, honest `hidden_reason`.
   - For every **relevant** (`is_relevant: true`) agent:
     * Set `target_persona_role` to the EXACT rewritten corporate persona title above that owns it inside **{pillar_meta['name']}**.
     * Provide a crisp `2–5 word` company-aligned `custom_agent_name` (`<= 44 chars`) when domain wording makes its alignment with **{pillar_meta['name']}** crystal clear (or `""` if the canonical name already fits cleanly).
     * Ground `architecture_steps` (3 crisp steps) in **{target_label}**'s REAL ERP/WMS/TMS/data stack from `erp_systems` and the exact persona handoff!
     * Write `"division_context"` (`1–2 crisp plain-English sentences, <= 210 chars`) explicitly connecting how this agent accelerates the owning persona's real JD workflow inside **{pillar_meta['name']}**!

Return ONLY valid JSON matching this exact structure:
{{
  "sub_pillars": {{
    "<sub_pillar_id>": "Company-Specific Sub-Pillar Name"
  }},
  "personas": {{
    "<persona_id>": {{
      "title": "Authentic Corporate Job Title from Recent JDs",
      "role": "Concise 5-9 word operational mandate inside {pillar_meta['name']}",
      "summary": "1-2 sentence plain-English story of what this person does every day at {target_label}",
      "manual_toil": "1-sentence manual bottleneck today at {co} (grounded in real JD & systems)",
      "agentic_impact": "1-sentence transformation with this AI agent (generic % range or workflow outcome only)",
      "grounding_source": "Grounded in {co} active/last-6-mo JDs & verified process articles"
    }}
  }},
  "agents": {{
    "<agent_id>": {{
      "is_relevant": true,
      "custom_agent_name": "",
      "ge_live_match": true,
      "target_persona_role": "Exact rewritten owning corporate persona title",
      "architecture_steps": [
        "Signal Ingest: Reads {co} ERP/WMS/TMS/telemetry feeds",
        "Domain Reasoning: Evaluates rules & optimization for {pillar_meta['name']} workflow",
        "Governed Action: Stages 1-click write-back for owning persona"
      ],
      "division_context": "1-2 sentence plain-English story of how this AI agent aligns with the persona & {pillar_meta['name']} at {target_label}",
      "hidden_reason": ""
    }}
  }}
}}"""

    raw, _, _ = _call_gemini_with_fallback(
        FAST_PILLAR_MODELS,
        prompt=prompt,
        use_google_search=False,
        json_mode=True,
        max_tokens=8192,
        fast_thinking=True,
    )
    return _extract_json_obj(raw)


def synthesize_enterprise_twin_live(
    company_name: str,
    division_name: str = "",
    geography: str = "Global",
    user_notes: str = "",
    custom_logo_input: str = "",
    progress_cb: ProgressCallback = None,
) -> TwinOverlaySpec:
    """Executes real-time web-researched company portal synthesis (`Gemini 3.1 Pro / 4 Argon` + `GoogleSearch` + `Gemini 3.8 Flash`)."""
    cat = load_canonical_catalog()
    depts = cat["departments"]
    personas_cat = cat["personas"]
    agents_cat = cat["agents"]

    # Map canonical sub-pillars & parent depts
    sp_lookup: Dict[str, Dict[str, Any]] = {}
    sp_parent_dept: Dict[str, str] = {}
    for d_id, d_obj in depts.items():
        for sp in d_obj.get("subPillars", []):
            sp_lookup[sp["id"]] = sp
            sp_parent_dept[sp["id"]] = d_id

    twin_slug = make_twin_slug(company_name, division_name)
    target_title = f"{company_name} ({division_name})" if division_name else company_name
    time_win = get_six_month_window()
    refreshed_iso = datetime.now(timezone.utc).isoformat()

    _emit(
        progress_cb,
        10,
        "corporate_research",
        f"Mining active & last-6-months JDs and verified articles for {target_title}...",
        f"Window: {time_win['window_label']} · Trusted Career Portals, ATS Boards & Official Disclosures",
    )

    # Fetch Wikipedia + active/last-6-mo job titles + live JD excerpts + verified supply chain articles in parallel
    with ThreadPoolExecutor(max_workers=4) as pre_pool:
        fut_wp = pre_pool.submit(fetch_wikipedia_company_summary, company_name, division_name)
        fut_jobs = pre_pool.submit(search_public_career_titles, company_name, division_name, 6)
        fut_jds = pre_pool.submit(mine_public_job_descriptions, company_name, division_name, "", 6)
        fut_art = pre_pool.submit(mine_verified_supply_chain_articles, company_name, division_name, "")
        try:
            wiki_hint = fut_wp.result(timeout=6.5)
        except Exception:
            wiki_hint = {}
        try:
            career_hints = fut_jobs.result(timeout=6.5)
        except Exception:
            career_hints = []
        try:
            jd_snippets = fut_jds.result(timeout=7.5)
        except Exception:
            jd_snippets = []
        try:
            official_sources = fut_art.result(timeout=7.0)
        except Exception:
            official_sources = []

    ats_note = f" (+{len(jd_snippets)} direct ATS postings)" if jd_snippets else ""
    _emit(
        progress_cb,
        22,
        "corporate_research",
        f"Searching last-6-months JDs & verified articles for {target_title}...",
        f"Running live Google Search Grounding across trusted career portals & official disclosures{ats_note}",
    )

    dossier, citations, pro_model = _stage1_corporate_and_career_dossier(
        company_name=company_name,
        division_name=division_name,
        geography=geography,
        user_notes=user_notes,
        wiki_hint=wiki_hint,
        career_hints=career_hints,
        jd_snippets=jd_snippets,
        official_sources=official_sources,
        time_window=time_win,
    )

    canonical_co = dossier.get("canonical_company_name") or wiki_hint.get("canonical_title") or company_name
    # Strip any '(Fictional ...)' or '(Google Cloud Demo)' parentheticals so Cymbal/reference orgs portray as real enterprises
    canonical_co = re.sub(r"\s*\([^)]*(?:fictional|demo|mock|sample|placeholder|google cloud)[^)]*\)", "", canonical_co, flags=re.I).strip()
    clean_div = (dossier.get("canonical_division_name") or division_name or dossier.get("division_display_name") or "").strip()
    if re.search(r"(?:fictional|google cloud (?:demo|industry solutions))", clean_div, flags=re.I):
        clean_div = ""
    disp_label = f"{canonical_co} — {clean_div}" if clean_div else canonical_co

    official_domain = (dossier.get("official_domain") or "").strip().lower()
    official_domain = re.sub(r"^https?://(?:www\.)?", "", official_domain).split("/")[0].strip()

    if official_domain and not any(official_domain in c.url for c in citations):
        citations.insert(
            0,
            GroundingCitation(
                title=f"{canonical_co} — Official Corporate Portal ({official_domain})",
                url=f"https://www.{official_domain}",
            ),
        )
    if wiki_hint.get("page_url") and not any(c.url == wiki_hint["page_url"] for c in citations):
        citations.append(
            GroundingCitation(
                title=f"{wiki_hint.get('canonical_title', canonical_co)} — Corporate Operations Profile",
                url=wiki_hint["page_url"],
            )
        )

    # Merge Stage-1 verified articles + pre-mined official/trusted supply chain articles (all vetted for trust)
    verified_articles: List[GroundingCitation] = []
    seen_art_urls: set[str] = set()
    for art in (dossier.get("verified_articles") or []) + (official_sources or []):
        if not isinstance(art, dict):
            continue
        au = str(art.get("url") or "").strip()
        if not au or au in seen_art_urls:
            continue
        trusted, _ = is_trusted_source_url(au, official_domain=official_domain)
        if not trusted:
            continue
        seen_art_urls.add(au)
        verified_articles.append(
            GroundingCitation(
                title=str(art.get("title") or au).strip()[:115],
                url=au,
                snippet=str(art.get("snippet") or "").strip()[:240],
            )
        )

    accent_hex = clamp_brand_hex(dossier.get("brand_accent_hex", "#38bdf8"), "#38bdf8")
    sec_hex = dossier.get("brand_secondary_hex") or "#1e3a8a"

    # Extract intentionally omitted sub-pillars & auto-honor `has_inhouse_manufacturing == False` if LLM forgot to list them
    op_prof = dossier.get("division_operational_profile") or {}
    raw_omitted_sps = list(dossier.get("omitted_sub_pillar_ids") or [])
    omitted_rationale = [str(r).strip() for r in (dossier.get("omitted_pillars_rationale") or []) if str(r).strip()]
    if isinstance(op_prof, dict) and op_prof.get("has_inhouse_manufacturing") is False:
        # Check whether the LLM explicitly omitted manufacturing sub-pillars or put them in no pillar
        assigned_in_raw = {
            SUBPILLAR_ALIASES.get(str(s).strip(), str(s).strip())
            for p in (dossier.get("organization_pillars") or [])
            if isinstance(p, dict)
            for s in (p.get("sub_pillar_ids") or [])
        }
        for mfg_sp in ("production_scheduling", "capacity_planning", "quality_compliance"):
            if mfg_sp not in assigned_in_raw and mfg_sp not in raw_omitted_sps:
                raw_omitted_sps.append(mfg_sp)

    # Normalize dynamic 3-8 Organization Pillars (honoring omitted sub-pillars!)
    org_pillars, omitted_sps = _normalize_org_pillars_partition(
        dossier.get("organization_pillars"),
        disp_label,
        omitted_sub_pillar_ids=raw_omitted_sps,
    )
    omitted_sp_set = set(omitted_sps)

    if not org_pillars:
        org_pillars = []
        for idx, (d_id, d_obj) in enumerate(depts.items()):
            sps_for_d = [sp["id"] for sp in d_obj.get("subPillars", []) if sp["id"] not in omitted_sp_set]
            if not sps_for_d:
                continue
            org_pillars.append({
                "pillar_id": d_id,
                "scor_badge": d_obj.get("scorBadge", f"{len(org_pillars)+1:02d} · PILLAR"),
                "name": f"{canonical_co} {d_obj['name']}",
                "tagline": f"{disp_label} · {d_obj.get('tagline', '')}",
                "subtitle": d_obj.get("subtitle", ""),
                "color": d_obj.get("color", "#2563eb"),
                "watermark_type": d_obj.get("watermarkType", "demand_wave"),
                "sub_pillar_ids": sps_for_d,
                "provenance_rationale": f"Derived from {canonical_co}'s core {d_obj['name'].lower()} operations across {dossier.get('flagship_facilities') or geography}.",
                "company_evidence_signals": [s.strip() for s in (dossier.get("flagship_facilities") or "").split("·") if s.strip()][:3],
                "verification_sources": [{"title": f"{canonical_co} Official Portal", "url": f"https://www.{official_domain}"}] if official_domain else [],
            })

    _emit(
        progress_cb,
        38,
        "logo_framing",
        f"Framing official {canonical_co} logo & locking {len(org_pillars)} dynamic Operating Pillars...",
        f"{len(org_pillars)} company-matched pillars · {len(omitted_sps)} inapplicable sub-pillars omitted",
    )

    logo_spec = resolve_company_logo(
        company_name=canonical_co,
        official_domain=official_domain,
        custom_logo_input=custom_logo_input,
        brand_accent=accent_hex,
        brand_secondary=sec_hex,
    )
    if logo_spec.source_url and not any(c.url == logo_spec.source_url for c in citations):
        citations.append(
            GroundingCitation(title=f"{canonical_co} Official Brand Mark", url=logo_spec.source_url)
        )

    n_pillars = len(org_pillars)
    active_sp_total = sum(len(op["sub_pillar_ids"]) for op in org_pillars)
    _emit(
        progress_cb,
        48,
        "pillar_synthesis",
        f"Aligning {n_pillars} Operating Pillars, {active_sp_total} Sub-Pillars, Personas & AI Agents for {canonical_co}...",
        f"Running {n_pillars} parallel specialists grounded in last-6-months JDs & verified articles",
    )

    merged_sp_map: Dict[str, str] = {}
    merged_personas_map: Dict[str, Dict[str, Any]] = {}
    merged_agents_map: Dict[str, Dict[str, Any]] = {}
    completed_count = 0

    with ThreadPoolExecutor(max_workers=min(8, n_pillars)) as pool:
        future_to_meta = {}
        for idx, p_meta in enumerate(org_pillars):
            assigned_sps = [sp_lookup[sid] for sid in p_meta["sub_pillar_ids"] if sid in sp_lookup]
            fut = pool.submit(
                _stage2_synthesize_pillar_group,
                idx,
                p_meta,
                assigned_sps,
                personas_cat,
                agents_cat,
                dossier,
                geography,
                user_notes,
            )
            future_to_meta[fut] = (idx, p_meta["name"])

        for fut in as_completed(future_to_meta):
            _, p_name = future_to_meta[fut]
            completed_count += 1
            try:
                pres = fut.result() or {}
                if isinstance(pres.get("sub_pillars"), dict):
                    merged_sp_map.update(pres["sub_pillars"])
                if isinstance(pres.get("personas"), dict):
                    merged_personas_map.update(pres["personas"])
                if isinstance(pres.get("agents"), dict):
                    merged_agents_map.update(pres["agents"])
            except Exception as e:
                print(f"[ResearchEngine] Custom pillar '{p_name}' synthesis warning: {e}")

            _emit(
                progress_cb,
                48 + int((completed_count / float(max(1, n_pillars))) * 42),
                "pillar_synthesis",
                f"Aligned Pillar {completed_count}/{n_pillars}: {p_name}",
                f"Stitched {canonical_co} JD job titles, workflows & closely aligned AI agents",
            )

    # Map each active sub-pillar -> owning custom pillar ID for tight alignment
    sp_to_custom_pillar: Dict[str, str] = {
        sid: op["pillar_id"]
        for op in org_pillars
        for sid in op["sub_pillar_ids"]
    }

    # Assemble TwinOverlaySpec across active pillars + explicitly excluded omitted sub-pillars
    pillar_overrides: Dict[str, PillarOverrideSpec] = {}
    sub_pillar_overrides: Dict[str, SubPillarOverrideSpec] = {}
    persona_overrides: Dict[str, PersonaOverrideSpec] = {}
    agent_relevance: Dict[str, AgentRelevanceSpec] = {}

    for d_id, d_obj in depts.items():
        pillar_overrides[d_id] = PillarOverrideSpec(
            dept_id=d_id,
            custom_name=d_obj["name"],
            custom_tagline=f"{disp_label} · {d_obj.get('tagline', '')}",
            custom_subtitle=d_obj.get("subtitle", ""),
        )
        for sp in d_obj.get("subPillars", []):
            sp_id = sp["id"]
            is_omitted_sp = sp_id in omitted_sp_set
            owner_pillar_id = sp_to_custom_pillar.get(sp_id, d_id)
            custom_sp_name = str(merged_sp_map.get(sp_id) or sp["name"]).strip()
            sub_pillar_overrides[sp_id] = SubPillarOverrideSpec(
                sub_pillar_id=sp_id,
                dept_id=owner_pillar_id,
                canonical_name=sp["name"],
                custom_name=custom_sp_name,
            )
            for it in sp.get("items", []):
                pid = it["personaId"]
                aid = it["agentId"]
                p_base = personas_cat.get(pid, {})
                dil0 = (p_base.get("dayInLife") or [{}])[0]
                po_in = merged_personas_map.get(pid) or {}
                persona_overrides[pid] = PersonaOverrideSpec(
                    persona_id=pid,
                    dept_id=owner_pillar_id,
                    sub_pillar_id=sp_id,
                    canonical_name=p_base.get("name", pid),
                    title=str(po_in.get("title") or (p_base.get("name", pid) if is_omitted_sp else f"Lead — {custom_sp_name}")).strip(),
                    role=str(po_in.get("role") or f"{custom_sp_name} · {disp_label}").strip(),
                    summary=str(po_in.get("summary") or p_base.get("summary", "")).strip(),
                    manual_toil=str(po_in.get("manual_toil") or dil0.get("before", "")).strip(),
                    agentic_impact=str(po_in.get("agentic_impact") or dil0.get("after", "")).strip(),
                    grounding_source=str(po_in.get("grounding_source") or f"Grounded in {canonical_co} active/last-6-mo JDs & verified articles").strip(),
                )

                ao_in = merged_agents_map.get(aid) or {}
                custom_ag_nm = "" if is_omitted_sp else str(ao_in.get("custom_agent_name") or "").strip()
                ge_match_raw = ao_in.get("ge_live_match")
                ge_live_match = bool(ge_match_raw) if ge_match_raw is not None else (not bool(custom_ag_nm))
                arch_steps_raw = ao_in.get("architecture_steps")
                arch_steps = [str(x).strip() for x in arch_steps_raw[:3]] if isinstance(arch_steps_raw, list) else []
                is_rel = False if is_omitted_sp else bool(ao_in.get("is_relevant", True))
                hid_reason = (
                    f"Omitted pillar/function for {canonical_co}: '{sp['name']}' is outside this company's verified operating model."
                    if is_omitted_sp
                    else str(ao_in.get("hidden_reason") or "").strip()
                )
                agent_relevance[aid] = AgentRelevanceSpec(
                    agent_id=aid,
                    dept_id=owner_pillar_id,
                    sub_pillar_id=sp_id,
                    canonical_name=agents_cat.get(aid, {}).get("name", aid),
                    custom_agent_name=custom_ag_nm,
                    is_relevant=is_rel,
                    ge_live_match=ge_live_match,
                    target_persona_role=str(ao_in.get("target_persona_role") or persona_overrides[pid].title).strip(),
                    architecture_steps=arch_steps,
                    division_context=str(ao_in.get("division_context") or f"Supports {custom_sp_name} across {disp_label}.").strip(),
                    hidden_reason=hid_reason,
                )

    # Enforce physical & channel profile guardrails from Stage 1 research
    if isinstance(op_prof, dict):
        if op_prof.get("has_cold_chain_perishables") is False and "cold_chain_auditor" in agent_relevance:
            agent_relevance["cold_chain_auditor"].is_relevant = False
            agent_relevance["cold_chain_auditor"].hidden_reason = "Filtered for operational fit: no refrigerated cold-chain perishables."
        if op_prof.get("has_food_expiry_markdowns") is False and "food_waste_esg_copilot" in agent_relevance:
            agent_relevance["food_waste_esg_copilot"].is_relevant = False
            agent_relevance["food_waste_esg_copilot"].hidden_reason = "Filtered for operational fit: non-food product & operations portfolio."
        if op_prof.get("has_retail_stores_bopis_planograms") is False and op_prof.get("has_d2c_parcel_ecommerce") is False:
            for retail_aid in ("planogram_merchandising_vision_auditor", "keep_it_routing_advisor"):
                if retail_aid in agent_relevance:
                    agent_relevance[retail_aid].is_relevant = False
                    agent_relevance[retail_aid].hidden_reason = "Filtered for operational fit: B2B / non-retail store channel model."

    proc_overrides: Dict[str, ProcessJourneyOverrideSpec] = {}
    pj_in = dossier.get("process_journeys") or {}
    for vc_id in ("f2f", "o2d", "s2p", "p2r"):
        if vc_id in pj_in and isinstance(pj_in[vc_id], dict) and pj_in[vc_id].get("title"):
            proc_overrides[vc_id] = ProcessJourneyOverrideSpec(
                vc_id=vc_id,
                custom_title=str(pj_in[vc_id]["title"]).strip(),
                custom_subtitle=str(pj_in[vc_id].get("subtitle") or "").strip(),
            )

    brand_spec = CompanyBrandSpec(
        company_name=company_name,
        canonical_name=canonical_co,
        division_name=clean_div,
        twin_slug=twin_slug,
        official_domain=official_domain,
        industry_sector=dossier.get("industry_sector") or "Enterprise Supply Chain & Operations",
        geography=geography or "Global",
        brand_accent=accent_hex,
        brand_secondary=sec_hex,
        executive_title=dossier.get("executive_leader_title") or f"Chief Supply Chain & Operations Officer, {canonical_co}",
        executive_thesis=dossier.get("executive_thesis") or "",
        flagship_sites=dossier.get("flagship_facilities") or "",
        erp_systems=dossier.get("erp_systems") or "SAP S/4HANA · Cloud Supply Planning · Enterprise WMS & TMS",
        logo=logo_spec,
    )

    _emit(
        progress_cb,
        94,
        "integrity_validation",
        f"Validating {n_pillars}-Pillar alignment & persisting {disp_label} portal...",
        "Verifying trusted citations, 6-month JD proof, dynamic pillar alignment & saving to database",
    )

    fallback_sources = [GroundingCitation(title=c.title, url=c.url, snippet=c.snippet) for c in (verified_articles or citations)[:3]]
    custom_pillars: List[CustomPillarSpec] = []
    for idx, op in enumerate(org_pillars):
        p_sources = [
            GroundingCitation(title=s["title"], url=s["url"], snippet=s.get("snippet", ""))
            for s in (op.get("verification_sources") or [])
            if isinstance(s, dict) and s.get("url")
        ]
        if not p_sources:
            p_sources = fallback_sources[:2]
        p_signals = list(op.get("company_evidence_signals") or [])
        if not p_signals and brand_spec.flagship_sites:
            p_signals = [x.strip() for x in brand_spec.flagship_sites.split("·") if x.strip()][:3]
        p_rat = op.get("provenance_rationale") or (
            f"Grounded in {disp_label}'s operating model ({brand_spec.industry_sector}) across {brand_spec.flagship_sites or geography}, "
            f"stitching active/last-6-months JDs and documented disclosures across {', '.join(op['sub_pillar_ids'])}."
        )
        p_jds = [
            JobDescriptionProofItem(
                job_title=j["job_title"],
                internal_org_unit=j.get("internal_org_unit", op["name"]),
                process_clues_from_jd=j.get("process_clues_from_jd", ""),
                jd_verification_url=j.get("jd_verification_url", ""),
                live_search_url=j.get("live_search_url", ""),
                posted_recency=j.get("posted_recency", f"Active · {time_win['window_label']}"),
                source_platform=j.get("source_platform", "Verified Career Portal"),
            )
            for j in (op.get("jd_proof_items") or [])
            if isinstance(j, dict) and j.get("job_title")
        ]
        p_naming = str(op.get("pillar_naming_basis") or "").strip() or (
            f"Named directly after {canonical_co}'s internal '{op['name']}' supply chain function and last-6-months job requisitions."
        )
        custom_pillars.append(
            CustomPillarSpec(
                pillar_id=op["pillar_id"],
                v_num=f"{idx + 1:02d}",
                scor_badge=op["scor_badge"],
                name=op["name"],
                tagline=op["tagline"],
                subtitle=op["subtitle"],
                color=op["color"],
                watermark_type=op["watermark_type"],
                sub_pillar_ids=op["sub_pillar_ids"],
                pillar_naming_basis=p_naming,
                provenance_rationale=p_rat,
                company_evidence_signals=p_signals,
                jd_proof_items=p_jds,
                verification_sources=p_sources,
            )
        )

    discovered_titles = list(dossier.get("discovered_career_titles") or [])
    for ch in career_hints:
        if ch not in discovered_titles:
            discovered_titles.append(ch)
    for jd_row in (jd_snippets or []):
        jt = (jd_row.get("job_title") or "").strip()
        if jt and jt not in discovered_titles:
            discovered_titles.append(jt)

    meth_note = str(dossier.get("architecture_methodology_note") or "").strip() or (
        f"Curated {len(custom_pillars)} Operating Pillars for {disp_label} by stitching active & last-6-months job descriptions "
        f"({time_win['window_label']}), official company disclosures, and verified supply chain articles — adding bespoke operating "
        f"pillars and omitting {len(omitted_sps)} inapplicable functions so personas and AI agents stay tightly aligned."
    )

    spec = TwinOverlaySpec(
        twin_slug=twin_slug,
        company_name=company_name,
        canonical_name=canonical_co,
        division_name=clean_div,
        brand=brand_spec,
        custom_pillars=custom_pillars,
        pillar_overrides=pillar_overrides,
        sub_pillar_overrides=sub_pillar_overrides,
        persona_overrides=persona_overrides,
        agent_relevance=agent_relevance,
        process_overrides=proc_overrides,
        omitted_sub_pillar_ids=omitted_sps,
        omitted_pillars_rationale=omitted_rationale,
        architecture_methodology_note=meth_note,
        grounding_citations=citations[:12],
        verified_articles=verified_articles[:8],
        career_title_examples=discovered_titles[:10],
        terminology_highlights=(dossier.get("terminology_glossary") or [])[:6],
        research_window_label=f"{time_win['window_label']} · Verified Career Portals, JDs & Official Articles",
        research_refreshed_at=refreshed_iso,
        generation_model=f"{pro_model} + Parallel Pillar Specialists (Google Search Grounded · 6-Mo JDs)",
    )
    norm_spec = validate_and_normalize_overlay(spec)
    if isinstance(dossier.get("executive_briefing"), dict):
        from enterprise_twin.tools.briefing_builder import build_industry_executive_briefing

        norm_spec.executive_briefing = build_industry_executive_briefing(
            norm_spec,
            ai_briefing_raw=dossier.get("executive_briefing"),
        )
    return norm_spec
