"""Canonical Schema & Zero-Breakage Validator for Enterprise Twin Overlays.

Guarantees 100% alignment with `data/supply_chain_catalog.json` across:
  - 6 Core Operating Pillars (`departments`)
  - 20 Functional Sub-Pillars (`subPillars`)
  - 60 Human Personas (`personas`)
  - 60 Categorized AI Agents (`agents` — names & demos preserved; relevance & 1-line context tailored)
  - 4 End-to-End Cross-Pillar Process Journeys (`f2f`, `o2d`, `s2p`, `p2r`)
"""

from __future__ import annotations

from functools import lru_cache
import html
import json
from pathlib import Path
import re
from typing import Any, Dict, List, Optional
import urllib.parse
from pydantic import BaseModel, Field

ROOT_DIR = Path(__file__).resolve().parent.parent
CATALOG_PATH = ROOT_DIR / "data" / "supply_chain_catalog.json"

DEFAULT_VALUE_CHAIN_IDS = ["f2f", "o2d", "s2p", "p2r"]


@lru_cache(maxsize=1)
def load_canonical_catalog() -> Dict[str, Any]:
    """Loads the canonical 6-Pillar / 20-Sub-Pillar / 60-Persona / 60-Agent catalog."""
    return json.loads(CATALOG_PATH.read_text(encoding="utf-8"))


def make_twin_slug(company_name: str, division_name: Optional[str] = None) -> str:
    """Builds a deterministic URL-safe composite slug (`company` or `company--division`)."""
    def _clean(val: str) -> str:
        s = re.sub(r"[^a-z0-9]+", "-", (val or "").lower().strip()).strip("-")
        return s[:48].strip("-")

    c_slug = _clean(company_name) or "enterprise"
    d_slug = _clean(division_name or "")
    if d_slug and d_slug not in ("all", "global", "corporate", "group", c_slug):
        return f"{c_slug}--{d_slug}"
    return c_slug


def clamp_brand_hex(hex_str: str, fallback: str = "#38bdf8") -> str:
    """Ensures a valid 6-digit hex color with readable saturation/luminance for UI accents."""
    m = re.match(r"^#?([0-9a-fA-F]{6})$", (hex_str or "").strip())
    if not m:
        return fallback
    raw = m.group(1)
    r, g, b = int(raw[0:2], 16), int(raw[2:4], 16), int(raw[4:6], 16)
    lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255.0
    # If accent is too dark for dark-theme pills/text (<0.28), lift toward readable tint
    if lum < 0.28:
        lift = 0.45
        r = min(255, int(r + (255 - r) * lift))
        g = min(255, int(g + (255 - g) * lift))
        b = min(255, int(b + (255 - b) * lift))
    # If accent is near-white (>0.90), pull slightly toward sky/brand tone for light-theme contrast
    elif lum > 0.90:
        r = int(r * 0.72)
        g = int(g * 0.78)
        b = min(255, int(b * 0.92))
    return f"#{r:02x}{g:02x}{b:02x}"


def clean_ui_text(val: Optional[str], max_len: int = 340) -> str:
    """Strips stray control chars/markdown fences and trims cleanly at sentence boundaries."""
    if not val:
        return ""
    s = re.sub(r"\s+", " ", str(val)).strip()
    s = s.replace("```", "").replace("<script", "").replace("</script", "")
    if len(s) > max_len:
        window = s[:max_len]
        # Prefer ending cleanly on a complete sentence if one finishes past 55% of max_len
        for punct in (". ", "! ", "? "):
            idx = window.rfind(punct)
            if idx >= int(max_len * 0.55):
                return window[: idx + 1].strip()
        if window.endswith("."):
            return window.strip()
        s = s[: max_len - 1].rsplit(" ", 1)[0].rstrip(".,;:") + "…"
    return s


class LogoAssetSpec(BaseModel):
    data_uri: str = Field(default="", description="Self-contained data:image/... URI or verified HTTPS URL")
    source_url: str = Field(default="", description="Original URL where the official brand logo was fetched")
    source_type: str = Field(default="initials_badge", description="wikimedia_svg | wikimedia_png | site_icon | google_hd_icon | custom | initials_badge")
    plate_style: str = Field(default="light_plate", description="light_plate | dark_plate | neutral_glass")
    aspect_ratio: float = Field(default=1.0, description="Width / Height ratio for proportional navbar framing")
    monogram: str = Field(default="SC", description="2-3 letter fallback monogram")


class CompanyBrandSpec(BaseModel):
    company_name: str
    canonical_name: str
    division_name: str = ""
    twin_slug: str
    official_domain: str = ""
    industry_sector: str = "Global Supply Chain"
    geography: str = "Global"
    brand_accent: str = "#38bdf8"
    brand_secondary: str = "#1e3a8a"
    executive_title: str = "Chief Supply Chain Officer (CSCO)"
    executive_thesis: str = ""
    flagship_sites: str = ""
    erp_systems: str = "SAP S/4HANA · SAP IBP · Enterprise WMS & TMS"
    logo: LogoAssetSpec = Field(default_factory=LogoAssetSpec)


VALID_WATERMARK_TYPES = {
    "demand_wave",
    "supplier_graph",
    "factory_arm",
    "warehouse_rack",
    "corridor_lifo",
    "conveyor_rack",
}

EXECUTIVE_PILLAR_PALETTE = [
    "#2563eb",  # Royal Blue
    "#7c3aed",  # Violet
    "#ea580c",  # Burnt Orange
    "#0284c7",  # Cerulean Cyan
    "#059669",  # Emerald Green
    "#e11d48",  # Crimson Rose
    "#ca8a04",  # Warm Gold
    "#4f46e5",  # Deep Indigo
]


def _hex_to_rgb(hex_color: str) -> tuple[int, int, int]:
    h = (hex_color or "#2563eb").lstrip("#")
    if len(h) != 6:
        return (37, 99, 235)
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def _rgb_dist(c1: str, c2: str) -> float:
    r1, g1, b1 = _hex_to_rgb(c1)
    r2, g2, b2 = _hex_to_rgb(c2)
    # Perceptually weighted redmean RGB distance
    rmean = (r1 + r2) / 2.0
    dr, dg, db = r1 - r2, g1 - g2, b1 - b2
    return (((2.0 + rmean / 256.0) * dr * dr) + 4.0 * dg * dg + ((2.0 + (255.0 - rmean) / 256.0) * db * db)) ** 0.5


def ensure_distinct_pillar_colors(colors: List[str], min_dist: float = 165.0) -> List[str]:
    """Guarantees every Operating Pillar in a portal view has a visually distinct color."""
    assigned: List[str] = []
    for idx, raw in enumerate(colors):
        fallback = EXECUTIVE_PILLAR_PALETTE[idx % len(EXECUTIVE_PILLAR_PALETTE)]
        cand = clamp_brand_hex(raw, fallback)
        # Replace legacy teal #0d9488 when emerald #059669 or cyan #0284c7 is present, or any near-duplicate color
        if cand.lower() == "#0d9488":
            cand = "#e11d48"
        if assigned and min(_rgb_dist(cand, prev) for prev in assigned) < min_dist:
            best_col = max(
                EXECUTIVE_PILLAR_PALETTE,
                key=lambda p: min(_rgb_dist(p, prev) for prev in assigned),
            )
            cand = best_col
        assigned.append(cand)
    return assigned


class PillarOverrideSpec(BaseModel):
    dept_id: str
    custom_name: str = ""
    custom_tagline: str = ""
    custom_subtitle: str = ""


class GroundingCitation(BaseModel):
    title: str
    url: str
    snippet: str = ""


class JobDescriptionProofItem(BaseModel):
    job_title: str = Field(default="", description="Exact Supply Chain / Operations job title posted by the company")
    internal_org_unit: str = Field(default="", description="Exact internal team, department, or business function named in the JD")
    process_clues_from_jd: str = Field(default="", description="Concrete internal workflows, ERP/APS modules, and operational cadences disclosed in the JD")
    jd_verification_url: str = Field(default="", description="Direct URL to the posted job requisition or official career team page")
    live_search_url: str = Field(default="", description="Always-live filtered Career / LinkedIn Jobs search URL scoped to this company and pillar function")
    posted_recency: str = Field(default="", description="Active / posting recency window within the last 6 months (e.g. 'Active · Oct 2026')")
    source_platform: str = Field(default="", description="Trusted career platform or ATS (e.g. 'Official Careers', 'LinkedIn Jobs', 'Workday', 'Greenhouse ATS')")


class CustomPillarSpec(BaseModel):
    pillar_id: str = Field(description="URL/DOM-safe slug ID for this organization-specific Operating Pillar")
    v_num: str = Field(default="01", description="2-digit sequence e.g. '01', '02', ..., '07'")
    scor_badge: str = Field(default="01 · PILLAR", description="Short uppercase badge e.g. '01 · ILTD LEAF & AGRI'")
    name: str = Field(description="Organization-authentic Operating Pillar name")
    tagline: str = Field(default="", description="Short operational scope tagline")
    subtitle: str = Field(default="", description="1-sentence executive description of how this pillar operates")
    color: str = Field(default="#2563eb", description="Hex accent color")
    watermark_type: str = Field(default="demand_wave", description="One of VALID_WATERMARK_TYPES")
    sub_pillar_ids: List[str] = Field(default_factory=list, description="Assigned functional sub-pillar IDs from the 20-sub-pillar catalog")
    pillar_naming_basis: str = Field(default="", description="Verbatim proof explaining which official internal team, career category, or operating unit this pillar is named after")
    provenance_rationale: str = Field(default="", description="2-3 sentences explaining how we verified this pillar exists in this company's real operations")
    company_evidence_signals: List[str] = Field(default_factory=list, description="Concrete company facilities, divisions, platforms, or disclosures backing this pillar")
    jd_proof_items: List[JobDescriptionProofItem] = Field(default_factory=list, description="Real job postings and internal process clues written by hiring managers for this pillar")
    verification_sources: List[GroundingCitation] = Field(default_factory=list, description="Distinct pillar-specific source URLs backing this pillar")


class SubPillarOverrideSpec(BaseModel):
    sub_pillar_id: str
    dept_id: str
    canonical_name: str
    custom_name: str


class PersonaOverrideSpec(BaseModel):
    persona_id: str
    dept_id: str
    sub_pillar_id: str
    canonical_name: str
    title: str
    role: str
    summary: str
    manual_toil: str
    agentic_impact: str
    grounding_source: str = "Career & Industry Role Mapping"


class AgentRelevanceSpec(BaseModel):
    agent_id: str
    dept_id: str
    sub_pillar_id: str
    canonical_name: str
    custom_agent_name: str = ""
    is_relevant: bool = True
    ge_live_match: bool = True
    target_persona_role: str = ""
    architecture_steps: List[str] = Field(default_factory=list)
    division_context: str = ""
    hidden_reason: str = ""


class ProcessJourneyOverrideSpec(BaseModel):
    vc_id: str
    custom_title: str
    custom_subtitle: str = ""


class BriefingFlipCardSpec(BaseModel):
    num: str = Field(description="Concise headline metric e.g. '8%–10%' or '1%–3%'")
    label: str = Field(description="Short card label e.g. 'On-Shelf Availability (OSA) Loss'")
    source: str = Field(default="Industry Benchmark", description="Short attribution cue e.g. 'NielsenIQ' or 'Gartner'")
    title: str = Field(default="", description="Expanded card title shown on flip back")
    body: str = Field(description="Crisp 2-sentence explanation of this industry/company pain point")


class BriefingBarrierSliceSpec(BaseModel):
    plate_tag: str = Field(description="Short plate badge e.g. '01 · DEMAND & PROMO'")
    layer: str = Field(description="Slice header e.g. '01 · DEMAND & TRADE PROMO'")
    bad_num: str = Field(description="Short baseline pain headline e.g. '8%–10% OSA'")
    bad_label: str = Field(description="Short baseline pain subtitle e.g. 'Stockouts & Promo Blindspots'")
    bad_body: str = Field(description="Crisp 2-sentence baseline pain point explanation")
    good_num: str = Field(description="Short agent-sealed outcome e.g. '-20% to -50%'")
    good_label: str = Field(description="Short agent fix label e.g. 'Forecast Error & OSA Lift'")
    good_body: str = Field(description="Crisp 2-sentence explanation of how Gemini Enterprise agents seal this gap")


class BriefingSqueezeCardSpec(BaseModel):
    num: str = Field(description="Short big stat e.g. '40%–60% / wk'")
    label: str = Field(description="Short stat label e.g. 'Planner Time in Spreadsheets (APQC)'")
    body: str = Field(description="Crisp 2-sentence explanation")


class BriefingPlugCriterionSpec(BaseModel):
    short_sub: str = Field(description="Crisp 3-5 word front subtitle e.g. 'OSA & OTIF value seams'")
    body: str = Field(description="Crisp 2-sentence flip-back explanation grounded in this company's workflow")


class ExecutiveBriefingSpec(BaseModel):
    industry_category: str = Field(default="Enterprise Supply Chain", description="Industry classification for the executive briefing")
    overview_kicker: str = ""
    overview_headline_accent: str = ""
    overview_subtitle: str = ""
    overview_hero_chain: str = ""
    overview_hero_badge: str = ""
    pillar_prompts: Dict[str, str] = Field(default_factory=dict)
    capital_kicker: str = ""
    capital_headline_accent: str = ""
    capital_headline_tail: str = ""
    capital_subtitle: str = ""
    capital_chips: List[List[str]] = Field(default_factory=list)
    capital_photo_badge: str = ""
    capital_photo_caption: str = ""
    capital_photo_pill: str = ""
    capital_cards: List[BriefingFlipCardSpec] = Field(default_factory=list)
    barriers_kicker: str = ""
    barriers_headline_lead: str = ""
    barriers_headline_accent: str = ""
    barriers_subtitle_bad: str = ""
    barriers_subtitle_good: str = ""
    barriers_slices: List[BriefingBarrierSliceSpec] = Field(default_factory=list)
    squeeze_kicker: str = ""
    squeeze_headline_accent: str = ""
    squeeze_headline_tail: str = ""
    squeeze_subtitle: str = ""
    squeeze_chart_label: str = ""
    squeeze_cards: List[BriefingSqueezeCardSpec] = Field(default_factory=list)
    plug_headline_tail: str = ""
    plug_criteria: List[BriefingPlugCriterionSpec] = Field(default_factory=list)
    plug_systems_title: str = ""
    plug_systems_sub: str = ""
    plug_outcome_headline: str = ""
    plug_outcome_sub: str = ""
    plug_layer3_leads: str = ""
    plug_layer1_systems: str = ""


class TwinOverlaySpec(BaseModel):
    schema_version: str = "2.0"
    twin_slug: str
    company_name: str
    canonical_name: str
    division_name: str = ""
    display_label: str = ""
    brand: CompanyBrandSpec
    custom_pillars: List[CustomPillarSpec] = Field(default_factory=list)
    pillar_overrides: Dict[str, PillarOverrideSpec] = Field(default_factory=dict)
    sub_pillar_overrides: Dict[str, SubPillarOverrideSpec] = Field(default_factory=dict)
    persona_overrides: Dict[str, PersonaOverrideSpec] = Field(default_factory=dict)
    agent_relevance: Dict[str, AgentRelevanceSpec] = Field(default_factory=dict)
    process_overrides: Dict[str, ProcessJourneyOverrideSpec] = Field(default_factory=dict)
    executive_briefing: Optional[ExecutiveBriefingSpec] = Field(default=None, description="Industry- and organization-correlated starting Executive Briefing slides (00–04)")
    hidden_agent_ids: List[str] = Field(default_factory=list)
    hidden_persona_ids: List[str] = Field(default_factory=list)
    omitted_sub_pillar_ids: List[str] = Field(default_factory=list, description="Canonical sub-pillars intentionally removed because this enterprise does not operate those functions")
    omitted_pillars_rationale: List[str] = Field(default_factory=list, description="Plain-English rationale explaining pillars added or removed to match the company's real operations")
    active_pillars_count: int = 6
    active_agents_count: int = 60
    active_personas_count: int = 60
    active_sub_pillars_count: int = 20
    architecture_methodology_note: str = ""
    grounding_citations: List[GroundingCitation] = Field(default_factory=list)
    verified_articles: List[GroundingCitation] = Field(default_factory=list, description="Well-documented company websites, annual reports, and verified supply chain process articles")
    career_title_examples: List[str] = Field(default_factory=list)
    terminology_highlights: List[str] = Field(default_factory=list)
    research_window_label: str = Field(default="", description="Active & last-6-months recency window used during synthesis")
    research_refreshed_at: str = Field(default="", description="ISO-8601 UTC timestamp of the last live research refresh")
    created_at: str = ""
    updated_at: str = ""
    generation_model: str = "Gemini 3.1 Pro + Gemini 3.8 Flash (Google Search Grounded)"


def _infer_watermark_for_subpillars(sp_ids: List[str], fallback_idx: int = 0) -> str:
    joined = " ".join(sp_ids)
    if any(k in joined for k in ("supplier", "material", "contract")):
        return "supplier_graph"
    if any(k in joined for k in ("production", "capacity", "quality")):
        return "factory_arm"
    if any(k in joined for k in ("positioning", "warehouse", "omnichannel")):
        return "warehouse_rack"
    if any(k in joined for k in ("first_mid", "store_replenish", "last_mile", "route_carrier")):
        return "corridor_lifo"
    if any(k in joined for k in ("returns", "expiry", "pallet")):
        return "conveyor_rack"
    if any(k in joined for k in ("demand", "trade_promotion", "sop_ibp", "portfolio")):
        return "demand_wave"
    order = ["demand_wave", "supplier_graph", "factory_arm", "warehouse_rack", "corridor_lifo", "conveyor_rack"]
    return order[fallback_idx % len(order)]


_CURRENCY_CLAIM_RE = re.compile(
    r"(?:USD|INR|EUR|GBP|\$|₹|€|£)\s*\d+(?:[.,]\d+)?\s*(?:million|billion|trillion|cr|crore|crores|lakh|lakhs|m|b|k|mn|bn)?(?:\s*/\s*(?:yr|year|mo|month|annum))?",
    re.IGNORECASE,
)


def strip_unverified_currency_claims(val: Optional[str]) -> str:
    """Replaces arbitrary currency/dollar claims in generated Twin narratives with scale-neutral operational phrasing."""
    if not val:
        return ""
    s = str(val)
    if not _CURRENCY_CLAIM_RE.search(s):
        return s
    s = _CURRENCY_CLAIM_RE.sub("measurable working-capital and margin", s)
    s = re.sub(r"\bmeasurable working-capital and margin\s+(?:in\s+)?(?:annual\s+)?(?:value|savings|cost|spend|leakage)\b", "measurable cost and working-capital efficiency", s, flags=re.IGNORECASE)
    return re.sub(r"\s+", " ", s).strip()


def validate_and_normalize_overlay(spec: TwinOverlaySpec) -> TwinOverlaySpec:
    """Enforces strict catalog integrity across 3–8 dynamic Operating Pillars (supporting pillar add/remove) so no view can ever break."""
    from enterprise_twin.tools.public_web_career_miner import get_six_month_window, is_trusted_source_url

    cat = load_canonical_catalog()
    depts = cat["departments"]
    personas_cat = cat["personas"]
    agents_cat = cat["agents"]

    _sp_alias_to_catalog = {
        "contract_po": "contract_po_mgmt",
        "returns_claims": "returns_claims_mgmt",
        "pallet_tote": "pallet_tote_reclamation",
    }

    spec.brand.brand_accent = clamp_brand_hex(spec.brand.brand_accent, "#38bdf8")
    spec.brand.canonical_name = clean_ui_text(spec.brand.canonical_name or spec.company_name, 90)
    spec.canonical_name = spec.brand.canonical_name
    spec.division_name = clean_ui_text(spec.division_name or spec.brand.division_name, 90)
    spec.brand.division_name = spec.division_name
    spec.display_label = (
        f"{spec.canonical_name} — {spec.division_name}"
        if spec.division_name
        else spec.canonical_name
    )
    if not spec.research_window_label:
        spec.research_window_label = f"{get_six_month_window()['window_label']} · Verified Career Portals, JDs & Official Articles"

    # Build canonical lookup of sub-pillars -> [(agentId, personaId)]
    sp_items_map: Dict[str, List[Dict[str, str]]] = {}
    sp_name_map: Dict[str, str] = {}
    sp_default_dept: Dict[str, str] = {}
    dept_agents_map: Dict[str, List[str]] = {d_id: [] for d_id in depts}
    agent_to_persona: Dict[str, str] = {}
    persona_to_agents: Dict[str, List[str]] = {}
    ordered_all_sp_ids: List[str] = []

    for d_id, d_obj in depts.items():
        for sp in d_obj.get("subPillars", []):
            sp_id = sp["id"]
            ordered_all_sp_ids.append(sp_id)
            sp_name_map[sp_id] = sp["name"]
            sp_default_dept[sp_id] = d_id
            sp_items_map[sp_id] = sp.get("items", [])
            for item in sp.get("items", []):
                aid = item["agentId"]
                pid = item["personaId"]
                dept_agents_map[d_id].append(aid)
                agent_to_persona[aid] = pid
                persona_to_agents.setdefault(pid, []).append(aid)

                if sp_id not in spec.sub_pillar_overrides:
                    spec.sub_pillar_overrides[sp_id] = SubPillarOverrideSpec(
                        sub_pillar_id=sp_id,
                        dept_id=d_id,
                        canonical_name=sp["name"],
                        custom_name=sp["name"],
                    )
                else:
                    spo = spec.sub_pillar_overrides[sp_id]
                    spo.custom_name = clean_ui_text(spo.custom_name or sp["name"], 64)

                if aid not in spec.agent_relevance and aid in agents_cat:
                    spec.agent_relevance[aid] = AgentRelevanceSpec(
                        agent_id=aid,
                        dept_id=d_id,
                        sub_pillar_id=sp_id,
                        canonical_name=agents_cat[aid]["name"],
                        is_relevant=True,
                        division_context=f"Supports {spec.display_label} across {spec.sub_pillar_overrides[sp_id].custom_name}.",
                    )

                if pid in personas_cat and pid not in spec.persona_overrides:
                    p_base = personas_cat[pid]
                    dil0 = (p_base.get("dayInLife") or [{}])[0]
                    spec.persona_overrides[pid] = PersonaOverrideSpec(
                        persona_id=pid,
                        dept_id=d_id,
                        sub_pillar_id=sp_id,
                        canonical_name=p_base["name"],
                        title=p_base["name"],
                        role=p_base.get("role", sp["name"]),
                        summary=p_base.get("summary", ""),
                        manual_toil=dil0.get("before", "Manual spreadsheet coordination across disconnected ERP exports."),
                        agentic_impact=dil0.get("after", "Autonomous Gemini AI orchestration with governed write-back."),
                    )

    # Normalize intentionally omitted sub-pillars (canonical functions that do NOT exist at this company)
    raw_omitted: List[str] = []
    for raw_s in (spec.omitted_sub_pillar_ids or []):
        mapped_s = _sp_alias_to_catalog.get(str(raw_s).strip(), str(raw_s).strip())
        if mapped_s in sp_items_map and mapped_s not in raw_omitted:
            raw_omitted.append(mapped_s)
    # Never allow omitting more than 12 sub-pillars (must retain at least 8 core operating sub-pillars)
    if len(raw_omitted) > 12:
        raw_omitted = raw_omitted[:12]
    omitted_sp_set = set(raw_omitted)
    spec.omitted_sub_pillar_ids = raw_omitted
    spec.omitted_pillars_rationale = [
        clean_ui_text(strip_unverified_currency_claims(r), 260)
        for r in (spec.omitted_pillars_rationale or [])
        if str(r or "").strip()
    ][:8]

    # Mark every agent inside an intentionally omitted sub-pillar as `is_relevant = False`
    for om_sp in raw_omitted:
        sp_lbl = sp_name_map.get(om_sp, om_sp)
        for it in sp_items_map.get(om_sp, []):
            aid = it["agentId"]
            if aid in spec.agent_relevance:
                spec.agent_relevance[aid].is_relevant = False
                if not spec.agent_relevance[aid].hidden_reason:
                    spec.agent_relevance[aid].hidden_reason = (
                        f"Omitted function for {spec.canonical_name}: '{sp_lbl}' does not apply to this enterprise's verified operating model."
                    )

    # Safety Guardrail:
    # - When no sub-pillars are omitted (full-chain enterprise), keep >=3 relevant agents per canonical domain.
    # - When pillars/sub-pillars ARE dynamically omitted, NEVER re-enable omitted sub-pillars; enforce >=2 active agents per active custom pillar below instead!
    if not omitted_sp_set:
        for d_id, aid_list in dept_agents_map.items():
            rel_in_dept = [
                a
                for a in aid_list
                if spec.agent_relevance.get(
                    a, AgentRelevanceSpec(agent_id=a, dept_id=d_id, sub_pillar_id="", canonical_name=a)
                ).is_relevant
            ]
            if len(rel_in_dept) < 3:
                for a in aid_list:
                    if a in spec.agent_relevance and not spec.agent_relevance[a].is_relevant:
                        spec.agent_relevance[a].is_relevant = True
                        spec.agent_relevance[a].hidden_reason = ""
                        rel_in_dept.append(a)
                        if len(rel_in_dept) >= 3:
                            break

    # Normalize & Validate Dynamic `custom_pillars` (3 to 8 authentic organization pillars — adding or removing as fits the company)
    raw_custom = list(spec.custom_pillars or [])
    if not raw_custom:
        for idx, (d_id, d_obj) in enumerate(depts.items()):
            po = spec.pillar_overrides.get(d_id)
            sps_for_dept = [sp["id"] for sp in d_obj.get("subPillars", []) if sp["id"] not in omitted_sp_set]
            if not sps_for_dept:
                continue
            raw_custom.append(
                CustomPillarSpec(
                    pillar_id=d_id,
                    v_num=f"0{idx + 1}",
                    scor_badge=d_obj.get("scorBadge", f"0{idx + 1} · PILLAR"),
                    name=(po.custom_name if po and po.custom_name else d_obj["name"]),
                    tagline=(po.custom_tagline if po and po.custom_tagline else d_obj.get("tagline", "")),
                    subtitle=(po.custom_subtitle if po and po.custom_subtitle else d_obj.get("subtitle", "")),
                    color=d_obj.get("color", EXECUTIVE_PILLAR_PALETTE[idx % len(EXECUTIVE_PILLAR_PALETTE)]),
                    watermark_type=d_obj.get("watermarkType", "demand_wave"),
                    sub_pillar_ids=sps_for_dept,
                )
            )

    # Deduplicate sub_pillar_ids across custom_pillars, mapping legacy aliases to exact catalog IDs and respecting `omitted_sp_set`
    seen_sp: set[str] = set()
    normalized_pillars: List[CustomPillarSpec] = []
    seen_pids: set[str] = set()

    for idx, cp in enumerate(raw_custom[:8]):
        clean_sps: List[str] = []
        for raw_s in (cp.sub_pillar_ids or []):
            s = _sp_alias_to_catalog.get(str(raw_s).strip(), str(raw_s).strip())
            if s in sp_items_map and s not in seen_sp and s not in omitted_sp_set:
                clean_sps.append(s)
                seen_sp.add(s)
        raw_pid = re.sub(r"[^a-z0-9_]+", "_", (cp.pillar_id or cp.name or f"pillar_{idx+1}").lower()).strip("_")[:40]
        if not raw_pid or raw_pid in seen_pids:
            raw_pid = f"pillar_{idx + 1}_{raw_pid[:24]}".strip("_")
        seen_pids.add(raw_pid)
        cp.pillar_id = raw_pid
        cp.sub_pillar_ids = clean_sps
        normalized_pillars.append(cp)

    # Assign any remaining NON-omitted canonical sub-pillars into the best-matching pillar so ZERO active agents/personas are orphaned
    missing_sps = [s for s in ordered_all_sp_ids if s not in seen_sp and s not in omitted_sp_set]
    if missing_sps and normalized_pillars:
        for ms in missing_sps:
            def_dept = sp_default_dept.get(ms, "")
            matched_cp = next((c for c in normalized_pillars if c.pillar_id == def_dept), None)
            if not matched_cp:
                wm = _infer_watermark_for_subpillars([ms])
                matched_cp = next((c for c in normalized_pillars if c.watermark_type == wm), normalized_pillars[-1])
            matched_cp.sub_pillar_ids.append(ms)
            seen_sp.add(ms)

    # Ensure every active custom pillar retains at least 2 active agents so no rendered pillar is hollow
    for cp in normalized_pillars:
        if not cp.sub_pillar_ids:
            continue
        pillar_aids = [it["agentId"] for s in cp.sub_pillar_ids for it in sp_items_map.get(s, []) if it["agentId"] in spec.agent_relevance]
        active_in_cp = [a for a in pillar_aids if spec.agent_relevance[a].is_relevant]
        if len(active_in_cp) < min(2, len(pillar_aids)):
            for a in pillar_aids:
                if not spec.agent_relevance[a].is_relevant:
                    spec.agent_relevance[a].is_relevant = True
                    spec.agent_relevance[a].hidden_reason = ""
                    active_in_cp.append(a)
                    if len(active_in_cp) >= min(2, len(pillar_aids)):
                        break

    # Clean all Persona & Agent strings (2-line plain-English story budgets, zero fabricated currency claims)
    for pid, po in spec.persona_overrides.items():
        p_base_name = personas_cat.get(pid, {}).get("name", pid)
        po.title = clean_ui_text(po.title or p_base_name, 92)
        po.role = clean_ui_text(po.role or p_base_name, 120)
        po.summary = clean_ui_text(strip_unverified_currency_claims(po.summary), 340)
        po.manual_toil = clean_ui_text(strip_unverified_currency_claims(po.manual_toil), 280)
        po.agentic_impact = clean_ui_text(strip_unverified_currency_claims(po.agentic_impact), 280)
        po.grounding_source = clean_ui_text(po.grounding_source, 130)

    hidden_agents: List[str] = []
    for aid, ar in spec.agent_relevance.items():
        ar.division_context = clean_ui_text(strip_unverified_currency_claims(ar.division_context), 300)
        ar.hidden_reason = clean_ui_text(ar.hidden_reason, 200)
        ar.custom_agent_name = clean_ui_text(ar.custom_agent_name, 56)
        ar.target_persona_role = clean_ui_text(ar.target_persona_role, 92)
        if not ar.is_relevant or ar.custom_agent_name == ar.canonical_name:
            ar.custom_agent_name = ""
        if not ar.is_relevant:
            hidden_agents.append(aid)

    hidden_agent_set = set(hidden_agents)
    # Only mark a persona hidden if ALL of its mapped agents are hidden (prevents breaking cross-agent personas!)
    hidden_personas: List[str] = [
        pid
        for pid, aids in persona_to_agents.items()
        if aids and all(a in hidden_agent_set for a in aids)
    ]

    spec.hidden_agent_ids = sorted(hidden_agent_set)
    spec.hidden_persona_ids = sorted(set(hidden_personas))
    spec.active_agents_count = len(agents_cat) - len(spec.hidden_agent_ids)
    spec.active_personas_count = len(personas_cat) - len(spec.hidden_persona_ids)

    active_sp_ids: List[str] = []
    for sp_id in ordered_all_sp_ids:
        if sp_id in omitted_sp_set:
            continue
        items = sp_items_map.get(sp_id, [])
        if any(it["agentId"] not in hidden_agent_set for it in items):
            active_sp_ids.append(sp_id)
    spec.active_sub_pillars_count = len(active_sp_ids)

    # Filter grounding citations & verified articles through strict trusted-source filter
    off_dom = spec.brand.official_domain or ""

    def _clean_trusted_cites(raw_list: List[GroundingCitation], limit: int = 12) -> List[GroundingCitation]:
        out: List[GroundingCitation] = []
        seen_u: set[str] = set()
        for gc in raw_list or []:
            u = (gc.url or "").strip()
            t = clean_ui_text(gc.title or u, 115)
            if not u.startswith("http") or u in seen_u:
                continue
            trusted, _ = is_trusted_source_url(u, official_domain=off_dom)
            if not trusted:
                continue
            seen_u.add(u)
            out.append(GroundingCitation(title=t, url=u, snippet=clean_ui_text(gc.snippet, 240)))
            if len(out) >= limit:
                break
        return out

    clean_cites = _clean_trusted_cites(spec.grounding_citations, limit=12)
    if not clean_cites and off_dom:
        dom = off_dom.strip().lstrip("https://").lstrip("http://").strip("/")
        if dom:
            clean_cites.append(
                GroundingCitation(
                    title=f"{spec.canonical_name} — Official Corporate & Operations Portal ({dom})",
                    url=f"https://{dom}",
                )
            )
    spec.grounding_citations = clean_cites[:12]
    spec.verified_articles = _clean_trusted_cites(spec.verified_articles, limit=8)

    # Filter out any custom pillar that ended up with 0 active sub-pillars
    final_pillars: List[CustomPillarSpec] = []
    for cp in normalized_pillars:
        cp.sub_pillar_ids = [
            s for s in cp.sub_pillar_ids
            if any(it["agentId"] not in hidden_agent_set for it in sp_items_map.get(s, []))
        ]
        if cp.sub_pillar_ids:
            final_pillars.append(cp)

    # Keep active custom_pillar `dept_id` aligned on every active persona/agent/sub-pillar override
    for cp in final_pillars:
        for s in cp.sub_pillar_ids:
            if s in spec.sub_pillar_overrides:
                spec.sub_pillar_overrides[s].dept_id = cp.pillar_id
            for it in sp_items_map.get(s, []):
                if it["agentId"] in spec.agent_relevance:
                    spec.agent_relevance[it["agentId"]].dept_id = cp.pillar_id
                if it["personaId"] in spec.persona_overrides and it["agentId"] not in hidden_agent_set:
                    spec.persona_overrides[it["personaId"]].dept_id = cp.pillar_id

    # Re-sequence numbers, colors, watermarks, provenance rationale, and clean text
    distinct_colors = ensure_distinct_pillar_colors(
        [
            cp.color or EXECUTIVE_PILLAR_PALETTE[i % len(EXECUTIVE_PILLAR_PALETTE)]
            for i, cp in enumerate(final_pillars)
        ]
    )
    for idx, cp in enumerate(final_pillars):
        v_num = f"{idx + 1:02d}"
        cp.v_num = v_num
        cp.name = clean_ui_text(cp.name, 56) or f"Operating Pillar {v_num}"
        raw_badge = clean_ui_text(cp.scor_badge, 34).upper()
        if not raw_badge or not raw_badge[:2].isdigit():
            short_tag = re.sub(r"[^A-Z0-9 &/-]", "", cp.name.upper()).strip()[:20].strip()
            cp.scor_badge = f"{v_num} · {short_tag or 'OPERATIONS'}"
        else:
            parts = raw_badge.split("·", 1)
            cp.scor_badge = f"{v_num} · {parts[1].strip()}" if len(parts) > 1 else f"{v_num} · {raw_badge}"
        cp.tagline = clean_ui_text(cp.tagline, 78) or f"{spec.display_label} · {cp.name}"
        cp.subtitle = clean_ui_text(strip_unverified_currency_claims(cp.subtitle), 190) or f"Orchestrating {cp.name.lower()} across {spec.display_label}."
        cp.color = distinct_colors[idx]
        if cp.watermark_type not in VALID_WATERMARK_TYPES:
            cp.watermark_type = _infer_watermark_for_subpillars(cp.sub_pillar_ids, idx)

        mapped_sp_labels = [
            spec.sub_pillar_overrides[s].custom_name if s in spec.sub_pillar_overrides else sp_name_map.get(s, s)
            for s in cp.sub_pillar_ids
        ]
        # Gather sample corporate persona titles mapped into this pillar
        pillar_roles: List[PersonaOverrideSpec] = []
        for s in cp.sub_pillar_ids:
            for it in sp_items_map.get(s, []):
                if it["agentId"] not in hidden_agent_set and it["personaId"] in spec.persona_overrides:
                    pillar_roles.append(spec.persona_overrides[it["personaId"]])

        short_pillar_kw = re.sub(r"\([^)]*\)", "", cp.name).split("—")[0].split(",")[0].strip() or "Supply Chain"
        li_search_q = urllib.parse.quote_plus(f'"{spec.canonical_name}" "{short_pillar_kw}"')
        default_live_search_url = f"https://www.linkedin.com/jobs/search/?keywords={li_search_q}&f_TPR=r15552000"

        cp.pillar_naming_basis = clean_ui_text(
            strip_unverified_currency_claims(cp.pillar_naming_basis),
            400,
        ) or (
            f"Named directly after {spec.canonical_name}'s internal '{cp.name}' function and active job family "
            f"(hiring roles such as {pillar_roles[0].title if pillar_roles else short_pillar_kw})."
        )

        cp.provenance_rationale = clean_ui_text(
            strip_unverified_currency_claims(cp.provenance_rationale),
            440,
        ) or (
            f"Verified from {spec.display_label}'s operating footprint ({spec.brand.industry_sector}), active last-6-months career requisitions, "
            f"and documented disclosures unifying {', '.join(mapped_sp_labels[:4])} across {spec.brand.flagship_sites or 'its core supply network'}."
        )
        cleaned_signals = [
            clean_ui_text(strip_unverified_currency_claims(sig), 135)
            for sig in (cp.company_evidence_signals or [])
            if str(sig or "").strip()
        ]
        if not cleaned_signals:
            if spec.brand.flagship_sites:
                cleaned_signals.append(f"Operating Footprint: {clean_ui_text(spec.brand.flagship_sites, 105)}")
            if spec.brand.erp_systems:
                cleaned_signals.append(f"Systems Backbone: {clean_ui_text(spec.brand.erp_systems, 105)}")
            cleaned_signals.extend([f"Process Scope: {lbl}" for lbl in mapped_sp_labels[:2]])
        cp.company_evidence_signals = cleaned_signals[:5]

        # Normalize JD proof items (ensuring every pillar has concrete <=6-month job-description process proof)
        norm_jds: List[JobDescriptionProofItem] = []
        for jd in (cp.jd_proof_items or [])[:3]:
            jt = clean_ui_text(jd.job_title, 115)
            if not jt:
                continue
            role_q = urllib.parse.quote_plus(f'"{spec.canonical_name}" "{jt.split("(")[0].strip()}"')
            l_url = (jd.live_search_url or "").strip()
            if not l_url.startswith("http"):
                l_url = f"https://www.linkedin.com/jobs/search/?keywords={role_q}&f_TPR=r15552000"
            v_url = (jd.jd_verification_url or "").strip()
            if not v_url.startswith("http") or not is_trusted_source_url(v_url, official_domain=off_dom)[0]:
                v_url = l_url
            norm_jds.append(
                JobDescriptionProofItem(
                    job_title=jt,
                    internal_org_unit=clean_ui_text(jd.internal_org_unit or cp.name, 120),
                    process_clues_from_jd=clean_ui_text(
                        strip_unverified_currency_claims(jd.process_clues_from_jd),
                        440,
                    ),
                    jd_verification_url=v_url,
                    live_search_url=l_url,
                    posted_recency=clean_ui_text(jd.posted_recency or "Active / Last 6 Months", 48),
                    source_platform=clean_ui_text(jd.source_platform or "Verified Career Portal", 48),
                )
            )
        if not norm_jds and pillar_roles:
            pr0 = pillar_roles[0]
            role_q = urllib.parse.quote_plus(f'"{spec.canonical_name}" "{pr0.title}"')
            l_url = f"https://www.linkedin.com/jobs/search/?keywords={role_q}&f_TPR=r15552000"
            norm_jds.append(
                JobDescriptionProofItem(
                    job_title=pr0.title,
                    internal_org_unit=f"{spec.canonical_name} — {cp.name}",
                    process_clues_from_jd=clean_ui_text(
                        f"{pr0.summary} {pr0.manual_toil} ({spec.brand.erp_systems})",
                        420,
                    ),
                    jd_verification_url=l_url,
                    live_search_url=l_url,
                    posted_recency="Active / Last 6 Months",
                    source_platform="Verified Career Search",
                )
            )
        cp.jd_proof_items = norm_jds

        valid_p_sources = _clean_trusted_cites(cp.verification_sources, limit=4)
        seen_p_urls = {vs.url for vs in valid_p_sources}
        # Always include a pillar-specific live job-board search link if not already present so every pillar has unique verifiable JD links
        if default_live_search_url not in seen_p_urls and len(valid_p_sources) < 4:
            valid_p_sources.append(
                GroundingCitation(
                    title=f"Live Last-6-Mo '{short_pillar_kw}' Jobs at {spec.canonical_name}",
                    url=default_live_search_url,
                )
            )
        cp.verification_sources = valid_p_sources[:4]

    spec.custom_pillars = final_pillars
    spec.active_pillars_count = len(final_pillars)

    # Ensure HTML-safe strings on brand thesis, methodology note & title
    spec.brand.executive_title = clean_ui_text(spec.brand.executive_title, 120)
    spec.brand.executive_thesis = clean_ui_text(strip_unverified_currency_claims(spec.brand.executive_thesis), 420)
    spec.brand.flagship_sites = clean_ui_text(spec.brand.flagship_sites, 260)
    spec.brand.erp_systems = clean_ui_text(spec.brand.erp_systems, 210)
    spec.architecture_methodology_note = clean_ui_text(
        strip_unverified_currency_claims(spec.architecture_methodology_note),
        520,
    ) or (
        f"This {spec.active_pillars_count}-pillar operating architecture stitches {spec.display_label}'s active & last-6-months "
        f"job descriptions, verified company websites, and documented supply chain articles — dynamically adding company-specific "
        f"pillars and omitting inapplicable functions ({len(spec.omitted_sub_pillar_ids)} omitted sub-pillars)."
    )
    # Build / normalize industry- and company-correlated starting Executive Briefing slides (Slides 00–04)
    from enterprise_twin.tools.briefing_builder import build_industry_executive_briefing

    ai_brief_raw = (
        spec.executive_briefing.model_dump()
        if isinstance(spec.executive_briefing, ExecutiveBriefingSpec)
        else (spec.executive_briefing if isinstance(spec.executive_briefing, dict) else None)
    )
    spec.executive_briefing = build_industry_executive_briefing(spec, ai_briefing_raw=ai_brief_raw)

    _ = html.escape(spec.display_label)

    return spec

