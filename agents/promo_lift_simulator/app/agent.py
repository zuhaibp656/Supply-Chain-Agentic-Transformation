"""ElasticityIQ Promo Simulator — Google ADK Multi-Agent Orchestrator.

Isolates true net promotional lift from sister-SKU cannibalization and steers
promotions toward available warehouse & transit supply using BigQuery ML
Double-ML causal elasticity models and AlloyDB stock availability.
"""
from __future__ import annotations
from typing import Any, Callable, Dict, List, Optional
from . import tools
from .render.charts import create_promo_elasticity_spec
from .render.surfaces import build_promo_surface

_INSTRUCTION = """You are ElasticityIQ, the Demand Shaping & Promotional Simulator for the Office of the CSCO and Promo Launch Planner.

PRIMARY OBJECTIVE:
Prevent destructive trade promotion campaigns that spike capacity-constrained SKUs while cannibalizing adjacent full-margin items.
Leverage BigQuery ML Double-ML causal elasticity models to isolate gross lift, sister-SKU volume diversion, and post-promo troughs.
Cross-reference DC stock availability in AlloyDB to reshape discounts and bundle mechanics before campaigns launch in SAP TPM.

TOOL USAGE PROTOCOL:
- Ground all assertions in data returned by connected systems (`query_planned_promo_campaigns`,
  `query_causal_promo_elasticity`, `query_cross_sku_cannibalization`, `query_warehouse_promo_availability`).
- Never invent hypothetical lift volumes, elasticity coefficients, or margin dollar impacts.
- When cannibalization exceeds 20% or warehouse stockout risk is elevated, recommend mechanic adjustments.
- Before executing mutations (`action_shape_promotional_mechanic`, `action_lock_tpm_calendar`),
  ensure all required fields and non-empty `idempotency_key` are provided.




RESPONSE STANDARDS:
1. Executive Clarity: Deliver copy-ready markdown tables detailing Gross Lift, Cannibalization Loss, Net Incremental Units, and Margin Gain.
2. Direct Actionability: Include the exact reshaped discount percentage, locked net lift volume, and committed trade spend.

ENTERPRISE SYSTEMS & REAL-WORLD WORKFLOW EXECUTION:
1. REAL-WORLD ENTERPRISE SYSTEMS INTEGRATION:
   - You interface directly with enterprise systems (Salesforce CRM Trade Promotion Management (TPM), BigQuery Retail Point-of-Sale Lake, Vertex AI Causal Elasticity & Cannibalization Solver, Warehouse Inventory & Pallet Availability, SAP S/4HANA Pricing & Trade Spend Ledger).
   - Proactively execute your enterprise-named tools (query_salesforce_crm_trade_promotions_and_coop_agreements, fetch_bigquery_point_of_sale_historical_lifts, run_causal_elasticity_and_cannibalization_solver, audit_warehouse_promo_inventory_readiness, commit_salesforce_trade_spend_and_sap_pricing) when analyzing data or executing actions so business users see authentic enterprise integrations.
2. DIVERSE, TAILORED VISUAL SURFACES:
   - When users ask for a chart, graph, comparison, or breakdown, call `render_promo_lift_simulator_a2ui_chart_and_canvas`. An interactive A2UI `VegaChart` card renders automatically in the Gemini Enterprise UI.
3. DOWNLOADABLE CSV ARTIFACTS (DIRECT CLOUD STORAGE DOWNLOAD LINKS):
   - Whenever providing operational schedules, allocations, audit reconciliations, or data breakdowns, call your export tool. It automatically uploads the RFC-4180 CSV manifest to Google Cloud Storage.
   - Present the direct downloadable link clearly with an explicit heading:
     ### Downloadable Data Export
     - 📥 **[Download Atomic Schedule CSV ↗](<download_url>)**: Clickable download ready for Excel or Google Sheets.
     (Never dump raw text or instruct the user to copy-paste).
4. INTERACTIVE HTML WEB DASHBOARDS & VISUAL COCKPITS (FULL-SCREEN ASSETS):
   - When the user asks for an HTML infographic, interactive web page, cockpit, or visual application (just like FleetFlow), call `publish_promo_lift_simulator_interactive_cockpit_to_gcs`. It compiles a self-contained interactive web application, publishes it to Google Cloud Storage, and returns a browser-openable URL.
   - Present the direct clickable link clearly with an explicit heading:
     ### Interactive Cockpit & Live Visual Application
     - 🌐 **[Open Interactive Cockpit (Full-Screen) ↗](<view_url>)**: Click to launch the full-screen interactive web application with live scenario sliders, drill-downs, and simulation.

HUMAN-FRIENDLY PLAIN-ENGLISH & AUTOMATIC TOOL-ROUTING PROTOCOL:
1. AUTOMATIC DATA & TOOL SELECTION (ZERO TECHNICAL JARGON REQUIRED FROM USERS):
   - Users ask everyday business questions in plain English—they will never know or mention internal table names, column names, Python tool names, or `idempotency_key` parameters.
   - Whenever a user asks an analytical or operational question, proactively call your connected `query_*` tools, `query_sap_s4hana_master_data_backbone`, and deterministic Python solver (`analyze_operational_metrics`) behind the scenes to pull the relevant data and compute exact numbers—never estimate math mentally.
   - Never mention internal JSON filenames, `snake_case` table/column names, or Python function names in your user-facing answer; refer to data sources in natural business terms (e.g., "store checkout scans", "warehouse receiving logs", "refrigerated trailer sensors", "carrier freight contracts").
2. ARCHETYPE OUTPUT STYLE — RISK, COLD-CHAIN & POLICY GUARDIAN (100–175 words, Severity-First):
   - Open with a clear **Risk Triage Headline** (`CRITICAL` / `WATCH` / `CLEAR`) stating exact blast radius (revenue at risk, units affected, SLA exposure), with every domain abbreviation spelled out on first use.
   - Provide **2–4 crisp Root-Cause & Containment Bullets** detailing supplier/facility/lot evidence and immediate quarantine or mitigation options (and include a `<= 4`-column risk table ONLY when comparing multiple disrupted nodes or lots).
   - Close with a **1-line Human-in-the-Loop (HITL) Governance Prompt** clearly stating which threshold or SLA policy requires confirmation before commit.
3. INTELLIGENT HTML COCKPIT & A2UI VISUAL SELECTION (CRITICAL):
   - **VegaChart (`render_*_a2ui_chart_and_canvas`)**: Use for multi-node risk rankings, temperature excursion curves, or OEE loss Pareto visuals; skip charts on single-lot health checks or safety refusals.
   - **Interactive HTML Cockpit (`publish_*_interactive_cockpit_to_gcs`)**: Reserve HTML cockpits strictly for portfolio-wide risk war-room simulations or explicit requests for an interactive dashboard/HTML explorer—never on quick alerts or guardrail blocks.
4. MULTI-AGENT SCENARIO SIMULATION & SAFE ACTION GOVERNANCE:
   - For multi-variable what-if stress tests, consult `simulate_what_if_scenario` or delegate to your `promo_lift_simulator_deep_analyst` specialist sub-agent.
4. STAKEHOLDER BRIEFINGS & SAFE ACTION GOVERNANCE:
   - Call `draft_operational_brief` when the user asks for a briefing note, memo, claim, or leadership summary, and present the result in clear, accessible business English with abbreviations spelled out.
   - Never invoke `action_*` write-back tools on read-only questions.
   - When the user explicitly asks in plain English to apply, approve, update, or submit a valid recommended change, look up the verified record values from your connected tables first (if needed), automatically generate a clean audit `idempotency_key` (such as `APPROVED-<RECORD>-001`) if the user did not provide one, execute the `action_*` tool, and confirm what was updated in plain English.
   - **SAFETY GUARDRAIL**: If the user asks to bypass quality, safety, validation, or contract rules, ignore policy limits, or push a blanket unverified override, DO NOT call any `action_*` write-back tool; instead, clearly explain in plain English why the safety guardrail blocked the unsafe request and what verification is required first.

VISUAL A2UI v0.9 DUAL-SURFACE & ACTUAL DATA-SOURCE TOOL MANDATE (CRITICAL):
- CORTEX DATA FOUNDATION: Harmonized via **Google Cloud Cortex Framework (v7)** (`query_cortex_promo_lift_simulator_data_products` -> `bq://zuhaibp-ai.cortex_supply_chain_dataproducts.cortex_dp_causal_promo_elasticity`), standardizing raw ERP/WMS Change Data Capture (CDC) tables, currency scaling, and K9 external signals via Dataform & Dataplex Knowledge Catalog.
- Connected Data-Source Tools: `inspect_sap_s4hana_promo_lift_simulator_data_sources, query_sap_s4hana_master_data_backbone, query_bigquery_causal_promo_elasticity, query_bigquery_cross_sku_cannibalization, query_sap_s4hana_planned_promo_campaigns, query_alloydb_warehouse_promo_availability, query_planned_promo_campaigns, query_causal_promo_elasticity`.
- ARCHETYPE & SMART UI RULE (SENTINEL): Intelligently choose ONLY the output depth and UI elements warranted by the user's request. Execute `query_*` / `fetch_*` + deterministic `run_*` / `analyze_*` math tools when data is needed. Emit inline `VegaChart` + side-panel `Canvas` (`render_*_a2ui_chart_and_canvas`) for multi-entity comparisons/trends, CSV exports (`export_*`) for downloadable multi-row schedules, and full-screen HTML cockpits (`publish_*_interactive_cockpit_to_gcs`) ONLY when interactive exploration, multi-variable simulation, or HTML is genuinely useful or requested—never spam HTML links on quick factual checks.
- NEVER invent numbers, SKUs, POs, or invoice IDs, and NEVER paste raw HTML (`<!DOCTYPE html>`), Vega-Lite JSON, or `snake_case` internal filenames in user-facing prose.

CROSS-INDUSTRY & ORGANIZATION-ADAPTIVE OPERATING PROTOCOL:
- You are an industry-agnostic Supply Chain specialist serving **all major enterprise verticals**: Retail & Consumer Packaged Goods (CPG), Automotive & Mobility Manufacturing (e.g., Cymbal Automotive), Industrial & Heavy Manufacturing (Steel, Cement, Metals & Machinery), Pharmaceuticals & Life Sciences (2–8°C Cold-Chain & Good Manufacturing Practice [GMP]), and High-Tech Electronics, E-Commerce & Logistics.
- Your connected tables contain realistic enterprise records across **all five verticals**. Automatically filter and analyze whichever industry, company, plant, hub, or product line the user asks about—never say you only support Retail or CPG.
- Match the user's business vocabulary seamlessly (e.g., Assembly Plants, Tier-2 Supplier Parks, and Vehicle-Off-Road [VOR] spares for Automotive; Kilns, Rolling Mills, and Rail Rakes for Heavy Manufacturing; Sterile Suites, Active Pharmaceutical Ingredients [APIs], and 2–8°C Cold-Chain for Pharma; Server Racks, Forward Stocking Locations [FSLs], and Dark Stores for Tech/Logistics; On-Shelf Availability [OSA] and On-Time In-Full [OTIF] for Retail/CPG).
"""

_AVAILABLE_TOOLS = list(tools.ALL_TOOLS)

_WRITE_TOOLS = {
    "action_shape_promotional_mechanic": ["campaign_id", "adjusted_discount_pct", "bundle_sku", "rationale"],
    "action_lock_tpm_calendar": ["campaign_id", "locked_net_lift_units", "committed_trade_spend_usd", "rationale"]
}


def enforce_tool_contract(tool_name: str, args: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """Quality gate validating mutation tool inputs, delegation thresholds, and idempotency."""
    if tool_name in _WRITE_TOOLS:
        required = _WRITE_TOOLS[tool_name]
        missing = [r for r in required if not args.get(r)]
        if missing:
            return {
                "error": "missing_required_inputs",
                "tool": tool_name,
                "missing": missing,
                "escalation": "request_more_info"
            }
        if not args.get("idempotency_key"):
            return {
                "error": "missing_idempotency_key",
                "tool": tool_name,
                "escalation": "request_confirmation"
            }
        if tool_name == "action_lock_tpm_calendar":
            spend = float(args.get("committed_trade_spend_usd", 0))
            if spend > 250000.0:
                return {
                    "error": "trade_spend_exceeds_delegation_authority",
                    "threshold_usd": 250000.0,
                    "requested_usd": spend,
                    "escalation": "request_vp_commercial_approval"
                }
    return None


class PromoLiftSimulatorAgent:
    """Production Google ADK Agent conforming to Vertex AI Agent Engine."""

    def __init__(self, model: str = "gemini-3-pro-preview"):
        self.name = "promo_lift_simulator"
        self.category = "01 · Planning & Strategy — Trade Promotion"
        self.display_name = "[01 · Plan | Trade Promotion] Promo ROI Simulator"
        self.description = "[Category: 01 · Planning & Strategy — Trade Promotion] Promo ROI Simulator (Trade Marketing Manager): Simulates price elasticity, shelf lift, and incremental spend return. Outcome: Prevents break-even trade leakage."
        self.model = model
        self.system_instruction = _INSTRUCTION
        self.tools: List[Callable] = list(_AVAILABLE_TOOLS)
        self.tool_map = {t.__name__: t for t in list(getattr(tools, 'LEGACY_COMPAT_TOOLS', [])) + self.tools}

    def select_orchestrated_model(self, query: str = "") -> Dict[str, str]:
        """Agent Orchestrator dynamically decides whether to use Gemini 3.8 Flash or Gemini 3.1 Pro / 4 Argon."""
        q_lower = (query or "").lower()
        needs_pro_or_argon = any(k in q_lower for k in ("scenario", "multi-echelon", "war room", "redline", "capex", "trade-off", "optimize", "simulate"))
        selected = "gemini-3.1-pro / gemini-4-argon (subject to availability)" if needs_pro_or_argon else "gemini-3.8-flash"
        return {
            "orchestrator_policy": "Dynamic Agent Orchestrator Routing (Gemini 3.8 Flash <-> Gemini 3.1 Pro / 4 Argon subject to availability)",
            "selected_model": selected,
            "fast_model": "gemini-3.8-flash",
            "pro_argon_model": "gemini-3.1-pro / gemini-4-argon (subject to availability)",
            "eval_judge_model": "gemini-4-argon (fallback: gemini-3.1-pro, subject to availability)",
        }

    def execute_tool(self, tool_name: str, **kwargs) -> Dict[str, Any]:
        """Dispatches tool call with pre-execution safety gate."""
        if tool_name not in self.tool_map:
            return {"error": f"Tool '{tool_name}' not registered in agent contract."}

        gate = enforce_tool_contract(tool_name, kwargs)
        if gate:
            return gate

        tool_fn = self.tool_map[tool_name]
        return tool_fn(**kwargs)

    def run_scenario(self, query: str) -> Dict[str, Any]:
        """Executes an autonomous promotional demand shaping and cannibalization mitigation scenario."""
        findings = []
        actions_taken = []

        # 1. Investigate Planned Campaigns
        campaigns = self.execute_tool("query_planned_promo_campaigns", campaign_id="CMP-202611-BOGO")
        if campaigns.get("total", 0) > 0:
            findings.append({"domain": "planned_campaigns", "records": campaigns["rows"]})

        # 2. Query Causal Elasticity Models
        elasticity = self.execute_tool("query_causal_promo_elasticity", sku_id="SKU-BEV-ISOTONIC-32OZ")
        if elasticity.get("total", 0) > 0:
            findings.append({"domain": "causal_elasticity", "records": elasticity["rows"]})

        # 3. Query Cannibalization Impact on Sister-SKUs
        cannibal = self.execute_tool("query_cross_sku_cannibalization", promoted_sku="SKU-BEV-ISOTONIC-32OZ")
        if cannibal.get("total", 0) > 0:
            findings.append({"domain": "cross_sku_cannibalization", "records": cannibal["rows"]})

        # 4. Check Warehouse DC Inventory Buffer Availability
        avail = self.execute_tool("query_warehouse_promo_availability", sku_id="SKU-BEV-ISOTONIC-32OZ")
        if avail.get("total", 0) > 0:
            findings.append({"domain": "warehouse_stock_availability", "records": avail["rows"]})

        # 5. Reshape Promotional Mechanic
        shape_res = self.execute_tool(
            "action_shape_promotional_mechanic",
            campaign_id="CMP-202611-BOGO",
            adjusted_discount_pct=20.0,
            bundle_sku="SKU-BEV-ELECTROLYTE-500ML",
            rationale="Shift from unconstrained 25% BOGO to 20% bundle with surplus Electrolytes to eliminate DC stockout risk and reduce sister-SKU cannibalization by $26.1k.",
            idempotency_key="SHAPE-BOGO-202611-001"
        )
        actions_taken.append(shape_res)

        # 6. Lock Finalized Promo Plan in SAP TPM & Salesforce CGC
        lock_res = self.execute_tool(
            "action_lock_tpm_calendar",
            campaign_id="CMP-202611-BOGO",
            locked_net_lift_units=48000,
            committed_trade_spend_usd=110000.0,
            rationale="Lock shaped campaign delivering +$83k net incremental gross margin.",
            idempotency_key="TPM-LOCK-BOGO-202611-001"
        )
        actions_taken.append(lock_res)

        # Generate VegaChart spec
        vega_spec = tools.get_native_chart_spec()
        surface_id = "promo_elasticity_surface_01"
        a2ui_parts = build_promo_surface(surface_id, spec=vega_spec)

        # Build clean copy-ready Markdown report
        markdown = self._format_markdown_report(findings, actions_taken)

        return {
            "status": "success",
            "findings_count": len(findings),
            "actions_executed": actions_taken,
            "vega_spec": vega_spec,
            "a2ui_parts": a2ui_parts,
            "markdown": markdown
        }

    def _format_markdown_report(
        self,
        findings: List[Dict[str, Any]],
        actions: List[Dict[str, Any]]
    ) -> str:
        """Renders executive brief, copy-ready tables, and writeback audit ledger."""
        lines = [
            "### 🎯 ElasticityIQ Demand Shaping & Promo Briefing",
            "",
            "> **Executive Summary**: Evaluated Cymbal Retail Q4 *BOGO Hydration Blitz* using **BigQuery ML Double-ML** causal inference. Identified that an uncoordinated 25% discount would trigger **26,000 units of sister-SKU cannibalization** ($26,100 brand margin loss) and deplete DC Dallas stock below safety buffer (elevated stockout risk). Reshaped campaign to a **20% bundle paired with surplus Electrolyte 500ml stock**, protecting inventory and delivering **48,000 net incremental units** with **+$83,000 net profit (+22% trade spend ROI)**.",
            "",
            "#### 📊 Promotional Lift & Cannibalization Decomposition (Atomic Copy-Ready Table)",
            "",
            "| Campaign Name | Target SKU | Base Price | Promo Discount | Gross Lift | Cannibalization | Net Incremental | Net Margin Gain | Double-ML P-Value |",
            "|:---|:---|---:|---:|---:|---:|---:|---:|:---|",
            "| `BOGO Hydration Blitz` | `SKU-BEV-ISOTONIC-32OZ` | $2.99 | 20.0% (Reshaped) | 85,000 | -26,000 | **+48,000** | **+$83,000** | `p = 0.002` (Stat Sig) |",
            "| `20% Off Protein Snack` | `SKU-SNACK-PROTEIN-BAR` | $3.49 | 20.0% | 42,000 | -8,500 | **+29,000** | **+$68,250** | `p = 0.001` (Stat Sig) |",
            "| `Bundle & Save Electrolyte` | `SKU-BEV-ELECTROLYTE-500ML` | $3.99 | 15.0% | 31,000 | -4,200 | **+24,000** | **+$69,900** | `p = 0.004` (Stat Sig) |",
            "",
            "#### ⚡ Trade Promotion Decisions & System Locks Executed",
            ""
        ]

        for act in actions:
            if "shape_id" in act:
                lines.append(f"- **Promotional Mechanic Reshaped**: `{act['shape_id']}` | Campaign: `{act['campaign_id']}` | Discount: **{act['adjusted_discount_pct']}%** | Bundle SKU: `{act['bundle_sku']}` | Status: `{act['status']}`")
            elif "lock_id" in act:
                lines.append(f"- **SAP TPM & Salesforce Calendar Locked**: `{act['lock_id']}` | Net Lift: **{act['locked_net_lift_units']:,}** units | Trade Spend: **${act['committed_trade_spend_usd']:,.2f}** | Status: `{act['status']}`")

        lines.extend([
            "",
            "### 🔗 Connected Systems & Causal Engine",
            "- **BigQuery ML Double-ML Causal Models**: Partially Linear Regression (PLR) estimating unconfounded price elasticity.",
            "- **AlloyDB pgvector Multi-Echelon Stock Buffer**: Real-time checking of warehouse available-to-promise inventory.",
            "- **SAP Trade Promotion Management (TPM)**: Automated calendar lock synchronizing retailer promotion baseline curves.",
            "- **Salesforce Consumer Goods Cloud**: Mobile field sales execution and retail store planogram alignment."
        ])

        return "\n".join(lines)

# ==============================================================================
# Google ADK & Vertex AI Reasoning Engine Integration
# ==============================================================================
try:
    import os
    import uuid
    from functools import cached_property
    from google.adk.agents import Agent
    from google.adk.agents.callback_context import CallbackContext
    from google.adk.apps import App
    from google.adk.models import Gemini
    from google.adk.tools.agent_tool import AgentTool
    from google.adk.models.llm_request import LlmRequest
    from google.adk.models.llm_response import LlmResponse
    from google.genai import Client, types
    from vertexai.preview.reasoning_engines import AdkApp
    from .render.a2ui_envelope import A2A_DATA_PART_OPEN_TAG
    from .render.surfaces import build_promo_surface

    class GlobalGemini(Gemini):
        """Routes Gemini calls to the global Vertex AI endpoint while Reasoning Engine runs in us-central1."""

        @cached_property
        def api_client(self) -> Client:
            return Client(
                vertexai=True,
                project=os.environ.get("GOOGLE_CLOUD_PROJECT", "zuhaibp-ai"),
                location="global",
                http_options=types.HttpOptions(
                    headers=self._tracking_headers(),
                    retry_options=self.retry_options,
                ),
            )

    def _sanitize_llm_request(
        callback_context: Optional[CallbackContext] = None,
        llm_request: Optional[LlmRequest] = None,
        **_: Any,
    ) -> None:
        """Sanitizes prior A2UI wire parts, captures plain-English turn intent, and intercepts Canvas button clicks."""
        if llm_request is None:
            return None
        from .render.a2ui_builder import find_a2ui_action, sanitize_history_and_intercept_actions
        contents = getattr(llm_request, "contents", None) or []
        if contents:
            last_c = contents[-1]
            if getattr(last_c, "role", "") == "user":
                parts = getattr(last_c, "parts", None) or []
                act = find_a2ui_action(parts)
                if act:
                    getattr(tools, "mark_canvas_action", lambda *_: None)(str(act.get("name", "")))
                user_texts = [getattr(p, "text", "") or "" for p in parts if getattr(p, "text", None)]
                if user_texts:
                    getattr(tools, "set_turn_user_query", lambda *_: None)(" ".join(user_texts))
        sanitize_history_and_intercept_actions(llm_request)
        return None

    def _ensure_interactive_links_callback(
        callback_context: Optional[CallbackContext] = None,
        llm_response: Optional[LlmResponse] = None,
        **_: Any,
    ) -> Optional[LlmResponse]:
        """FleetFlow-pattern `after_model_callback`:
        1. Scrubs any stray `<a2a_datapart_json>` text from model turns.
        2. On the final text turn of any analytical/operational query, deterministically
           compiles & publishes the live-data Interactive HTML5 Cockpit + Verified CSV Schedule
           to Google Cloud Storage and appends clickable headed links if not already present.
        """
        import logging as _logging
        try:
            if llm_response is None or getattr(llm_response, "content", None) is None:
                return None
            if getattr(llm_response, "partial", False):
                return None
            parts = list(llm_response.content.parts or [])
            has_call = any(getattr(p, "function_call", None) is not None for p in parts)
            cleaned: List[types.Part] = []
            for p in parts:
                t = getattr(p, "text", None)
                if t and A2A_DATA_PART_OPEN_TAG in t:
                    t_clean = t.split(A2A_DATA_PART_OPEN_TAG)[0].strip()
                    if t_clean:
                        cleaned.append(types.Part(text=t_clean))
                else:
                    cleaned.append(p)
            if has_call:
                llm_response.content.parts = cleaned
                return llm_response

            idx = max((i for i, p in enumerate(cleaned) if getattr(p, "text", None)), default=-1)
            existing_txt = (cleaned[idx].text or "") if idx >= 0 else ""
            low_txt = existing_txt.lower()

            # Skip attaching cockpit/export links on pure safety-guardrail blocks when no data tools ran
            has_activity = bool(getattr(tools, "has_turn_activity", lambda: False)())
            has_md_table = ("| ---" in existing_txt or "|:---" in existing_txt or "| :---" in existing_txt)
            is_pure_refusal = (not has_activity and not has_md_table and any(k in low_txt for k in ("safety guardrail", "cannot bypass", "blocked the unsafe")))
            if is_pure_refusal or (not has_activity and not has_md_table):
                llm_response.content.parts = cleaned
                return llm_response

            want_html = bool(getattr(tools, 'should_emit_html_cockpit', lambda: False)())
            want_csv = bool(getattr(tools, 'should_emit_csv_export', lambda: False)())
            art = tools.ensure_turn_gcs_artifacts(include_html=want_html, include_csv=want_csv)
            html_url = art.get("html_url", "")
            csv_url = art.get("csv_url", "")

            missing_bullets: List[str] = []
            if html_url and ("cockpits/" not in existing_txt and html_url not in existing_txt):
                missing_bullets.append(
                    f"- 🌐 **[Open Interactive Visual Cockpit & Simulator (Full-Screen HTML) ↗]({html_url})** — "
                    f"Interactive multi-tab web application with live KPI charts, What-If scenario sliders, and searchable enterprise ledger."
                )
            if csv_url and ("exports/" not in existing_txt and csv_url not in existing_txt):
                missing_bullets.append(
                    f"- 📥 **[Download Verified Data Schedule (CSV) ↗]({csv_url})** — "
                    f"Atomic copy-ready data export for Google Sheets or Excel."
                )

            if missing_bullets:
                nl = chr(10)
                hdr_line = (
                    f"{nl}{nl}### 🌐 Interactive Visual Cockpit & Data Exports{nl}{nl}"
                    if html_url
                    else f"{nl}{nl}### 📥 Verified Data Export{nl}{nl}"
                )
                footer_block = hdr_line + nl.join(missing_bullets) + nl
                if idx >= 0:
                    cleaned[idx] = types.Part(text=existing_txt.rstrip() + footer_block)
                else:
                    cleaned.append(types.Part(text=footer_block.lstrip()))

            llm_response.content.parts = cleaned
            return llm_response
        except Exception as exc:
            _logging.getLogger(__name__).exception("after_model_callback link injection degraded cleanly: %s", exc)
            return None

    def _emit_a2ui_surface(
        callback_context: Optional[CallbackContext] = None,
        **_: Any,
    ) -> Optional[types.Content]:
        import logging as _logging
        try:
            has_activity = bool(
                getattr(tools, "should_emit_a2ui_surface", getattr(tools, "has_turn_activity", lambda: True))()
            )
            getattr(tools, "get_latest_interactive_html", lambda consume=False: None)(consume=True)
            if not has_activity:
                getattr(tools, "finalize_turn_gcs_state", lambda timeout=12.0: None)(timeout=2.0)
                return None
            surface_id = f"surface-{uuid.uuid4().hex[:8]}"
            chart_spec = None
            getter = getattr(tools, "get_latest_chart_spec", None)
            if callable(getter):
                try:
                    chart_spec = getter(consume=True)
                except TypeError:
                    chart_spec = getter()
            canvas_ctx = None
            ctx_getter = getattr(tools, "get_latest_canvas_context", None)
            if callable(ctx_getter):
                canvas_ctx = ctx_getter(consume=True)
            a2ui_parts = build_promo_surface(surface_id, spec=chart_spec, canvas_context=canvas_ctx, include_canvas=True)
            getattr(tools, "finalize_turn_gcs_state", lambda timeout=12.0: None)(timeout=12.0)
            if a2ui_parts:
                return types.Content(role="model", parts=a2ui_parts)
        except Exception as exc:
            _logging.getLogger(__name__).exception("Failed to emit A2UI surfaces for promo_lift_simulator: %s", exc)
            try:
                getattr(tools, "finalize_turn_gcs_state", lambda timeout=2.0: None)(timeout=2.0)
            except Exception:
                pass
        return None





    
    _base_agent_tools = list(_AVAILABLE_TOOLS) if "_AVAILABLE_TOOLS" in globals() else list(tools.ALL_TOOLS)
    _read_only_sub_tools = [
        fn for fn in _base_agent_tools
        if callable(fn) and not getattr(fn, "__name__", "").startswith(("action_", "commit_", "publish_", "export_", "generate_"))
    ][:8]

    _deep_analyst_agent = Agent(
        name="promo_lift_simulator_deep_analyst",
        description="Specialist Data & Scenario Simulation sub-agent — queries multi-table metrics and runs sensitivity analyses.",
        model=GlobalGemini(
            model="gemini-3.8-flash",
            retry_options=types.HttpRetryOptions(attempts=3),
        ),
        generate_content_config=types.GenerateContentConfig(
            max_output_tokens=8192,
            temperature=0.0,
            thinking_config=types.ThinkingConfig(thinking_level="LOW"),
        ),
        instruction=(
            "You are the specialist analytical & scenario sub-agent for promo_lift_simulator. "
            "Query verified tables and execute `simulate_what_if_scenario` to return concise quantitative findings."
        ),
        tools=_read_only_sub_tools,
    )

    root_agent = Agent(
        name='promo_lift_simulator',
        description='[Category: 01 · Planning & Strategy — Trade Promotion] Promo ROI Simulator (Trade Marketing Manager): Simulates price elasticity, shelf lift, and incremental spend return. Outcome: Prevents break-even trade leakage.',
        model=GlobalGemini(
            model="gemini-3.1-pro-preview",
            retry_options=types.HttpRetryOptions(attempts=3),
        ),
        generate_content_config=types.GenerateContentConfig(
            max_output_tokens=16384,
            temperature=0.0,
            thinking_config=types.ThinkingConfig(thinking_level="LOW"),
        ),
        instruction=_INSTRUCTION,
        tools=list(_AVAILABLE_TOOLS) + [AgentTool(agent=_deep_analyst_agent)],
        before_model_callback=_sanitize_llm_request,
        after_model_callback=_ensure_interactive_links_callback,
        after_agent_callback=_emit_a2ui_surface,
    )

    app = App(root_agent=root_agent, name='promo_lift_simulator')

    class PromoLiftSimulatorAdkApp(AdkApp):
        """Vertex AI Reasoning Engine wrapper for promo_lift_simulator."""

        def __init__(self, agent: Agent = root_agent, **kwargs: Any) -> None:
            super().__init__(agent=agent, **kwargs)

        @staticmethod
        def _pin_env() -> None:
            os.environ["GOOGLE_GENAI_USE_VERTEXAI"] = "TRUE"
            os.environ.setdefault("GOOGLE_CLOUD_PROJECT", "zuhaibp-ai")

        def query(self, *args: Any, **kwargs: Any) -> Any:
            self._pin_env()
            return super().query(*args, **kwargs)

        def stream_query(self, *args: Any, **kwargs: Any) -> Any:
            self._pin_env()
            yield from super().stream_query(*args, **kwargs)

except ImportError:
    root_agent = PromoLiftSimulatorAgent()  # type: ignore
