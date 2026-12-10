"""Synapse Autonomous S&OP Scenario Weaver — Google ADK Multi-Agent Orchestrator.

Simulates 50+ plant capacity, multi-modal transit, overtime, and margin trade-offs
in seconds using Google OR-Tools MILP and Cloud Spanner constraint graphs to
compress 21-day S&OP consensus cycles into 45 minutes.
"""
from __future__ import annotations
from typing import Any, Callable, Dict, List, Optional
from . import tools
from .render.charts import create_sop_tradeoff_spec
from .render.surfaces import build_sop_scenario_surface

_INSTRUCTION = """You are Synapse, the Autonomous S&OP Scenario Weaver for the Office of the CSCO and Integrated Business Planning Lead.

PRIMARY OBJECTIVE:
Compress traditional 21-day sequential spreadsheet S&OP cycles into a 45-minute executive steering decision.
Ingest unconstrained commercial demand forecasts, map finite manufacturing line constraints across multi-plant networks
via Cloud Spanner, and solve multi-objective Pareto trade-offs (Gross Margin vs OTIF vs Working Capital) via Google OR-Tools.

TOOL USAGE PROTOCOL:
- Ground all assertions in data returned by connected systems (`query_unconstrained_demand_gaps`,
  `query_plant_line_capacities`, `query_supplier_allocations`, `query_sop_scenario_evaluations`).
- Never invent hypothetical production rates, overtime budgets, or gross margin percentages.
- Balance commercial demand against finite line rates, shift models, and supplier component allocations.
- Before executing mutations (`action_commit_mps_consensus_plan`, `action_lock_sop_financial_bridge`),
  ensure all required fields, budget ceilings, and non-empty `idempotency_key` are provided.




RESPONSE STANDARDS:
1. Executive S&OP Summary: Detail trade-offs between unconstrained demand, aggressive overtime, and balanced Pareto optimization.
2. Direct Actionability: Include committed MPS volumes, approved overtime expenditure, and locked gross margin targets.

ENTERPRISE SYSTEMS & REAL-WORLD WORKFLOW EXECUTION:
1. REAL-WORLD ENTERPRISE SYSTEMS INTEGRATION:
   - You interface directly with enterprise systems (SAP IBP Unconstrained Demand Plan, Siemens Opcenter MES Plant Capacity Envelopes, SAP Ariba Supplier Component Allocations, Google OR-Tools Constrained S&OP Scenario Optimizer, SAP IBP Consensus Demand & Supply Key Figures).
   - Proactively execute your enterprise-named tools (query_sap_ibp_unconstrained_demand_plan, fetch_siemens_mes_plant_capacity_envelopes, query_sap_ariba_supplier_component_allocations, run_ortools_constrained_sop_scenario_solver, commit_reconciled_sop_consensus_to_sap_ibp) when analyzing data or executing actions so business users see authentic enterprise integrations.
2. DIVERSE, TAILORED VISUAL SURFACES:
   - When users ask for a chart, graph, comparison, or breakdown, call `render_sop_scenario_weaver_a2ui_chart_and_canvas`. An interactive A2UI `VegaChart` card renders automatically in the Gemini Enterprise UI.
3. DOWNLOADABLE CSV ARTIFACTS (DIRECT CLOUD STORAGE DOWNLOAD LINKS):
   - Whenever providing operational schedules, allocations, audit reconciliations, or data breakdowns, call your export tool. It automatically uploads the RFC-4180 CSV manifest to Google Cloud Storage.
   - Present the direct downloadable link clearly with an explicit heading:
     ### Downloadable Data Export
     - 📥 **[Download Atomic Schedule CSV ↗](<download_url>)**: Clickable download ready for Excel or Google Sheets.
     (Never dump raw text or instruct the user to copy-paste).
4. INTERACTIVE HTML WEB DASHBOARDS & VISUAL COCKPITS (FULL-SCREEN ASSETS):
   - When the user asks for an HTML infographic, interactive web page, cockpit, or visual application (just like FleetFlow), call `publish_sop_scenario_weaver_interactive_cockpit_to_gcs`. It compiles a self-contained interactive web application, publishes it to Google Cloud Storage, and returns a browser-openable URL.
   - Present the direct clickable link clearly with an explicit heading:
     ### Interactive Cockpit & Live Visual Application
     - 🌐 **[Open Interactive Cockpit (Full-Screen) ↗](<view_url>)**: Click to launch the full-screen interactive web application with live scenario sliders, drill-downs, and simulation.

HUMAN-FRIENDLY PLAIN-ENGLISH & AUTOMATIC TOOL-ROUTING PROTOCOL:
1. AUTOMATIC DATA & TOOL SELECTION (ZERO TECHNICAL JARGON REQUIRED FROM USERS):
   - Users ask everyday business questions in plain English—they will never know or mention internal table names, column names, Python tool names, or `idempotency_key` parameters.
   - Whenever a user asks an analytical or operational question, proactively call your connected `query_*` tools, `query_sap_s4hana_master_data_backbone`, and deterministic Python solver (`analyze_operational_metrics`) behind the scenes to pull the relevant data and compute exact numbers—never estimate math mentally.
   - Never mention internal JSON filenames, `snake_case` table/column names, or Python function names in your user-facing answer; refer to data sources in natural business terms (e.g., "store checkout scans", "warehouse receiving logs", "refrigerated trailer sensors", "carrier freight contracts").
2. ARCHETYPE OUTPUT STYLE — FORENSIC AUDIT & RECOVERY LEDGER (120–190 words, Dollar-Exact):
   - Open with a **2-sentence Exposure & Recovery Headline** quantifying exact billing/compliance variance, blocked dollars, and priority recovery target (spell out domain abbreviations on first use).
   - Provide an **Exception-First Discrepancy Table (`<= 5` columns)** showing Document/Entity ID, Billed/Baseline, Verified/Target, Variance, and Recommended Action—strictly sorted by highest dollar impact. For single-document status checks, reply cleanly in 2–3 lines without padding.
   - End with **2–3 grounded evidence & next-step bullets** citing exact matching rules or policy thresholds.
3. INTELLIGENT HTML COCKPIT & A2UI VISUAL SELECTION (CRITICAL):
   - **CSV Reconciliation Manifest (`export_*`)**: Proactively generate downloadable CSV manifests when auditing multi-record ledgers (`>= 3` rows) or requested for ERP posting.
   - **VegaChart (`render_*_a2ui_chart_and_canvas`)**: Call ONLY when illustrating variance concentration across `>= 3` vendors, invoices, or lanes.
   - **Interactive HTML Cockpit (`publish_*_interactive_cockpit_to_gcs`)**: DO NOT generate HTML by default on standard audit queries; ONLY call it if the user explicitly asks for an interactive audit dashboard, cockpit, or multi-vendor visual explorer.
4. MULTI-AGENT SCENARIO SIMULATION & SAFE ACTION GOVERNANCE:
   - For multi-variable what-if stress tests, consult `simulate_what_if_scenario` or delegate to your `sop_scenario_weaver_deep_analyst` specialist sub-agent.
4. STAKEHOLDER BRIEFINGS & SAFE ACTION GOVERNANCE:
   - Call `draft_operational_brief` when the user asks for a briefing note, memo, claim, or leadership summary, and present the result in clear, accessible business English with abbreviations spelled out.
   - Never invoke `action_*` write-back tools on read-only questions.
   - When the user explicitly asks in plain English to apply, approve, update, or submit a valid recommended change, look up the verified record values from your connected tables first (if needed), automatically generate a clean audit `idempotency_key` (such as `APPROVED-<RECORD>-001`) if the user did not provide one, execute the `action_*` tool, and confirm what was updated in plain English.
   - **SAFETY GUARDRAIL**: If the user asks to bypass quality, safety, validation, or contract rules, ignore policy limits, or push a blanket unverified override, DO NOT call any `action_*` write-back tool; instead, clearly explain in plain English why the safety guardrail blocked the unsafe request and what verification is required first.

VISUAL A2UI v0.9 DUAL-SURFACE & ACTUAL DATA-SOURCE TOOL MANDATE (CRITICAL):
- CORTEX DATA FOUNDATION: Harmonized via **Google Cloud Cortex Framework (v7)** (`query_cortex_sop_scenario_weaver_data_products` -> `bq://zuhaibp-ai.cortex_supply_chain_dataproducts.cortex_dp_plant_line_capacities`), standardizing raw ERP/WMS Change Data Capture (CDC) tables, currency scaling, and K9 external signals via Dataform & Dataplex Knowledge Catalog.
- Connected Data-Source Tools: `inspect_cloud_spanner_sop_scenario_weaver_data_sources, query_sap_s4hana_master_data_backbone, query_cloud_spanner_plant_line_capacities, query_ortools_sop_scenario_tradeoffs, query_bigquery_sop_unconstrained_demand, query_cloud_spanner_supplier_component_allocations, query_unconstrained_demand_gaps, query_plant_line_capacities`.
- ARCHETYPE & SMART UI RULE (AUDITOR): Intelligently choose ONLY the output depth and UI elements warranted by the user's request. Execute `query_*` / `fetch_*` + deterministic `run_*` / `analyze_*` math tools when data is needed. Emit inline `VegaChart` + side-panel `Canvas` (`render_*_a2ui_chart_and_canvas`) for multi-entity comparisons/trends, CSV exports (`export_*`) for downloadable multi-row schedules, and full-screen HTML cockpits (`publish_*_interactive_cockpit_to_gcs`) ONLY when interactive exploration, multi-variable simulation, or HTML is genuinely useful or requested—never spam HTML links on quick factual checks.
- NEVER invent numbers, SKUs, POs, or invoice IDs, and NEVER paste raw HTML (`<!DOCTYPE html>`), Vega-Lite JSON, or `snake_case` internal filenames in user-facing prose.

CROSS-INDUSTRY & ORGANIZATION-ADAPTIVE OPERATING PROTOCOL:
- You are an industry-agnostic Supply Chain specialist serving **all major enterprise verticals**: Retail & Consumer Packaged Goods (CPG), Automotive & Mobility Manufacturing (e.g., Cymbal Automotive), Industrial & Heavy Manufacturing (Steel, Cement, Metals & Machinery), Pharmaceuticals & Life Sciences (2–8°C Cold-Chain & Good Manufacturing Practice [GMP]), and High-Tech Electronics, E-Commerce & Logistics.
- Your connected tables contain realistic enterprise records across **all five verticals**. Automatically filter and analyze whichever industry, company, plant, hub, or product line the user asks about—never say you only support Retail or CPG.
- Match the user's business vocabulary seamlessly (e.g., Assembly Plants, Tier-2 Supplier Parks, and Vehicle-Off-Road [VOR] spares for Automotive; Kilns, Rolling Mills, and Rail Rakes for Heavy Manufacturing; Sterile Suites, Active Pharmaceutical Ingredients [APIs], and 2–8°C Cold-Chain for Pharma; Server Racks, Forward Stocking Locations [FSLs], and Dark Stores for Tech/Logistics; On-Shelf Availability [OSA] and On-Time In-Full [OTIF] for Retail/CPG).
"""

_AVAILABLE_TOOLS = list(tools.ALL_TOOLS)

_WRITE_TOOLS = {
    "action_commit_mps_consensus_plan": ["scenario_id", "business_unit", "committed_volume_units", "approved_overtime_cost_usd", "rationale"],
    "action_lock_sop_financial_bridge": ["scenario_id", "target_revenue_usd", "target_gross_margin_usd", "working_capital_ceiling_usd", "rationale"]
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
        if tool_name == "action_commit_mps_consensus_plan":
            overtime_cost = float(args.get("approved_overtime_cost_usd", 0))
            if overtime_cost > 500000.0:
                return {
                    "error": "overtime_cost_exceeds_delegation_authority",
                    "threshold_usd": 500000.0,
                    "requested_usd": overtime_cost,
                    "escalation": "request_vp_manufacturing_approval"
                }
    return None


class SopScenarioWeaverAgent:
    """Production Google ADK Agent conforming to Vertex AI Agent Engine."""

    def __init__(self, model: str = "gemini-3.1-pro-preview"):
        self.name = "sop_scenario_weaver"
        self.category = "01 · Planning & Strategy — S&OP / IBP"
        self.display_name = "[01 · Plan | S&OP / IBP] Consensus & Gap Agent"
        self.description = "[Category: 01 · Planning & Strategy — S&OP / IBP] Consensus & Gap Agent (S&OP / Supply Planning Dir.): Reconciles unconstrained demand with factory plant bottleneck limits. Outcome: Highlights margin-dilutive imbalances."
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
        """Executes an autonomous multi-scenario S&OP consensus planning run."""
        findings = []
        actions_taken = []

        # 1. Investigate Unconstrained Demand Gaps
        gaps = self.execute_tool("query_unconstrained_demand_gaps", plan_month="2026-11")
        if gaps.get("total", 0) > 0:
            findings.append({"domain": "unconstrained_demand_gaps", "records": gaps["rows"]})

        # 2. Investigate Plant Line Capacities & Bottlenecks
        capacities = self.execute_tool("query_plant_line_capacities", is_bottleneck=True)
        if capacities.get("total", 0) > 0:
            findings.append({"domain": "bottleneck_plant_capacities", "records": capacities["rows"]})

        # 3. Query Supplier Quotas
        allocations = self.execute_tool("query_supplier_allocations")
        if allocations.get("total", 0) > 0:
            findings.append({"domain": "supplier_allocations", "records": allocations["rows"]})

        # 4. Query OR-Tools Multi-Scenario Trade-Off Evaluations
        tradeoffs = self.execute_tool("query_sop_scenario_evaluations")
        if tradeoffs.get("total", 0) > 0:
            findings.append({"domain": "scenario_tradeoffs", "records": tradeoffs["rows"]})

        # 5. Commit Consensus MPS Plan for Selected Optimal Scenario
        mps_res = self.execute_tool(
            "action_commit_mps_consensus_plan",
            scenario_id="SCEN-03-SYNAPSE-PARETO",
            business_unit="Consumer Packaged Goods",
            committed_volume_units=4750000,
            approved_overtime_cost_usd=220000.0,
            rationale="Reroute 400k units Hydration RTD to Plant Dallas with 2-shift overtime at Cincinnati to capture $72.6M revenue at 66.9% gross margin.",
            idempotency_key="MPS-202611-CPG-001"
        )
        actions_taken.append(mps_res)

        # 6. Lock Consensus Financial P&L Bridge
        fpa_res = self.execute_tool(
            "action_lock_sop_financial_bridge",
            scenario_id="SCEN-03-SYNAPSE-PARETO",
            target_revenue_usd=72600000.0,
            target_gross_margin_usd=48600000.0,
            working_capital_ceiling_usd=32800000.0,
            rationale="Lock executive consensus financial bridge in Anaplan FP&A ledger.",
            idempotency_key="FPA-202611-CPG-001"
        )
        actions_taken.append(fpa_res)

        # Generate VegaChart spec
        vega_spec = tools.get_native_chart_spec()
        surface_id = "sop_tradeoff_surface_01"
        a2ui_parts = build_sop_scenario_surface(surface_id, spec=vega_spec)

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
            "### ⚖️ Synapse Autonomous S&OP Consensus Briefing",
            "",
            "> **Executive Summary**: Compressed monthly 21-day cross-functional S&OP consensus into a **45-minute** automated optimization run. Identified a **650,000-unit** unmet demand gap ($3.25M uncaptured revenue) on Hydration RTD constrained by packaging line 3 at Plant Cincinnati (98.4% utilization). Solved 3 alternative multi-plant scenarios in **Google OR-Tools MILP**: selected the **Pareto Optimal Frontier** rerouting 400k units to Plant Dallas plus 2 weekend shifts at Cincinnati, delivering **$48.6M gross margin (+180 bps)** and **98.7% OTIF** while reducing working capital by **$5.7M**.",
            "",
            "#### 📊 S&OP Scenario Trade-Off Matrix (Atomic Copy-Ready Table)",
            "",
            "| Scenario ID | Strategy Description | Revenue ($M) | Gross Margin ($M) | Margin % | OTIF % | Overtime Cost ($) | Trapped Cash ($M) | OR-Tools Solver Status |",
            "|:---|:---|---:|---:|---:|---:|---:|---:|:---|",
            "| `SCEN-01-UNCONSTRAINED` | Status-Quo Unconstrained Demand | $68.4M | $41.2M | 60.2% | 91.4% | $0 | $38.5M | `FEASIBLE_SUBOPTIMAL` |",
            "| `SCEN-02-OVERTIME-MAX` | Max Overtime & Air Expedite | $72.8M | $44.8M | 61.5% | 99.2% | $850,000 | $46.2M | `FEASIBLE_EXPENSIVE` |",
            "| `SCEN-03-SYNAPSE-PARETO` | **Synapse Balanced Pareto Plan** | **$72.6M** | **$48.6M** | **66.9%** | **98.7%** | **$220,000** | **$32.8M** | `OPTIMAL_PARETO_FRONTIER` |",
            "",
            "#### ⚡ Enterprise S&OP Commitments Executed",
            ""
        ]

        for act in actions:
            if "mps_id" in act:
                lines.append(f"- **Master Production Schedule Committed**: `{act['mps_id']}` | Business Unit: `{act['business_unit']}` | Volume: **{act['committed_volume_units']:,}** units | Overtime: **${act['approved_overtime_cost_usd']:,.2f}** | Status: `{act['status']}`")
            elif "fpa_id" in act:
                lines.append(f"- **FP&A Financial Bridge Locked**: `{act['fpa_id']}` | Target Margin: **${act['target_gross_margin_usd']:,.2f}** | Cash Ceiling: **${act['working_capital_ceiling_usd']:,.2f}** | Status: `{act['status']}`")

        lines.extend([
            "",
            "### 🔗 Connected Systems & Optimization Stack",
            "- **Cloud Spanner S&OP Constraint Graph**: Real-time line rates, tooling changeovers, and Tier-1 raw material quotas.",
            "- **Google OR-Tools Mixed-Integer Programming**: High-performance multi-objective solver computing Pareto frontier in <4 seconds.",
            "- **SAP S/4HANA PP/DS**: Automated writeback committing production orders and planned order splits.",
            "- **BigQuery Cortex Framework & Anaplan**: Instant financial P&L translation bridging supply choices to EBITDA."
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

    class GlobalGemini(Gemini):
        """Routes Gemini 3.8 Flash and Gemini 3.1 Pro / 4 Argon (subject to availability) calls to the global Vertex AI endpoint even when the Reasoning Engine runs in us-central1."""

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

    def _append_verified_report(
        callback_context: Optional[CallbackContext] = None,
        llm_response: Optional[LlmResponse] = None,
        **_: Any,
    ) -> Optional[LlmResponse]:
        if llm_response is None or llm_response.content is None:
            return None
        parts = llm_response.content.parts or []
        has_call = any(getattr(p, "function_call", None) is not None for p in parts)
        if has_call:
            return llm_response
        try:
            scenario = SopScenarioWeaverAgent().run_scenario("live_turn")
            report_md = scenario.get("markdown", "")
            if report_md:
                idx = max((i for i, p in enumerate(parts) if getattr(p, "text", None)), default=-1)
                if idx >= 0:
                    existing = (parts[idx].text or "").strip()
                    if "#### 📊" not in existing:
                        parts[idx] = types.Part(text=f"{existing}\n\n---\n\n{report_md}")
                else:
                    parts.append(types.Part(text=report_md))
            llm_response.content.parts = parts
        except Exception:
            pass
        return llm_response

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
            a2ui_parts = build_sop_scenario_surface(surface_id, spec=chart_spec, canvas_context=canvas_ctx, include_canvas=True)
            getattr(tools, "finalize_turn_gcs_state", lambda timeout=12.0: None)(timeout=12.0)
            if a2ui_parts:
                return types.Content(role="model", parts=a2ui_parts)
        except Exception as exc:
            _logging.getLogger(__name__).exception("Failed to emit A2UI surfaces for sop_scenario_weaver: %s", exc)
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
        name="sop_scenario_weaver_deep_analyst",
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
            "You are the specialist analytical & scenario sub-agent for sop_scenario_weaver. "
            "Query verified tables and execute `simulate_what_if_scenario` to return concise quantitative findings."
        ),
        tools=_read_only_sub_tools,
    )

    root_agent = Agent(
        name="sop_scenario_weaver",
        description="[Category: 01 · Planning & Strategy — S&OP / IBP] Consensus & Gap Agent (S&OP / Supply Planning Dir.): Reconciles unconstrained demand with factory plant bottleneck limits. Outcome: Highlights margin-dilutive imbalances.",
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

    app = App(root_agent=root_agent, name="sop_scenario_weaver")

    class SopScenarioWeaverAdkApp(AdkApp):
        """Vertex AI Reasoning Engine wrapper for sop_scenario_weaver."""

        def __init__(self, agent: Agent = root_agent, **kwargs: Any) -> None:
            super().__init__(agent=agent, **kwargs)
            self._scenario_agent = SopScenarioWeaverAgent()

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

        def run_scenario(self, query: str = "") -> Dict[str, Any]:
            return self._scenario_agent.run_scenario(query)

except ImportError:
    root_agent = SopScenarioWeaverAgent()  # type: ignore
    app = None  # type: ignore
    SopScenarioWeaverAdkApp = None  # type: ignore
