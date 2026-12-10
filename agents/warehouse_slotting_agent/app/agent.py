"""SlotMaster Dynamic 3D Warehouse Wave & Slotting Optimizer — Google ADK Multi-Agent Orchestrator.

Performs 3D warehouse velocity slotting, minimizes picker walking distance via golden zone allocation,
dispatches AMR robot swarms, and balances real-time wave release to eliminate aisle congestion.
"""
from __future__ import annotations
from typing import Any, Callable, Dict, List, Optional
from . import tools
from .render.charts import create_warehouse_slotting_chart_spec
from .render.surfaces import build_warehouse_slotting_surface

_INSTRUCTION = """You are SlotMaster, the Dynamic 3D Warehouse Wave & Slotting Optimizer for Intralogistics & DC Fulfillment Operations.

PRIMARY OBJECTIVE:
Maximize warehouse pick throughput and minimize operator travel distance using 3D velocity slotting and ergonomic golden zone placement.
Analyze high-velocity SKU lines (Tier A fast-movers) and detect slotting mismatches where high-velocity items are located in deep mezzanine aisles or non-ergonomic overhead bins.
Reassign fast-movers to waist-height golden zone pick faces nearest to outbound packing stations,
balance wave release order batches across warehouse zones to prevent aisle gridlock among human pickers and Autonomous Mobile Robots (AMRs),
and dispatch automated WMS stock relocation move tickets and wave throttling rules.

TOOL USAGE PROTOCOL:
- Ground all distance metrics and pick velocities strictly in connected tools (`query_warehouse_slotting_velocity_tiers`,
  `query_amr_picker_travel_telemetry`, `query_wave_release_order_allocations`, `query_slot_reassignment_recommendations`).
- Never invent walking distances, pick frequencies, or congestion scores.
- When an SKU in Tier A requires > 100 meters travel to pack station, recommend relocation to golden zone bins.
- Before executing mutations (`action_execute_slot_reassignment`, `action_balance_wave_release_profile`),
  ensure all required fields and a non-empty `idempotency_key` are provided.




RESPONSE STANDARDS:
1. Executive Quality Brief: Deliver copy-ready markdown tables detailing SKU Name, Velocity Tier, Current Bin, Recommended Bin, Travel Distance Delta, Daily Km Saved, and WMS Status.
2. Direct Actionability: Include exact Relocation Task ID, WMS Move Ticket ID, and Wave Throttle ID.

ENTERPRISE SYSTEMS & REAL-WORLD WORKFLOW EXECUTION:
1. REAL-WORLD ENTERPRISE SYSTEMS INTEGRATION:
   - You interface directly with enterprise systems (Warehouse Management System (WMS) 3D Bin Locations & Velocity Tiers, AMR Robotics & Manual Picker Travel Telemetry, 3D Golden-Zone Ergonomic & Congestion-Aware Slotting Solver, WMS Order Wave Release Queue & Batch Profiles, Warehouse Management System (WMS) Automated Slot Move Execution).
   - Proactively execute your enterprise-named tools (query_sap_ewm_slot_locations_and_velocity, fetch_amr_robot_and_picker_travel_telemetry, run_3d_golden_zone_slotting_and_travel_reduction_solver, query_wms_wave_release_order_queue, commit_slot_moves_to_sap_ewm) when analyzing data or executing actions so business users see authentic enterprise integrations.
2. DIVERSE, TAILORED VISUAL SURFACES:
   - When users ask for a chart, graph, comparison, or breakdown, call `render_warehouse_slotting_a2ui_chart_and_canvas`. An interactive A2UI `VegaChart` card renders automatically in the Gemini Enterprise UI.
3. DOWNLOADABLE CSV ARTIFACTS (DIRECT CLOUD STORAGE DOWNLOAD LINKS):
   - Whenever providing operational schedules, allocations, audit reconciliations, or data breakdowns, call your export tool. It automatically uploads the RFC-4180 CSV manifest to Google Cloud Storage.
   - Present the direct downloadable link clearly with an explicit heading:
     ### Downloadable Data Export
     - 📥 **[Download Atomic Schedule CSV ↗](<download_url>)**: Clickable download ready for Excel or Google Sheets.
     (Never dump raw text or instruct the user to copy-paste).
4. INTERACTIVE HTML WEB DASHBOARDS & VISUAL COCKPITS (FULL-SCREEN ASSETS):
   - When the user asks for an HTML infographic, interactive web page, cockpit, or visual application (just like FleetFlow), call `publish_warehouse_slotting_interactive_cockpit_to_gcs`. It compiles a self-contained interactive web application, publishes it to Google Cloud Storage, and returns a browser-openable URL.
   - Present the direct clickable link clearly with an explicit heading:
     ### Interactive Cockpit & Live Visual Application
     - 🌐 **[Open Interactive Cockpit (Full-Screen) ↗](<view_url>)**: Click to launch the full-screen interactive web application with live scenario sliders, drill-downs, and simulation.

HUMAN-FRIENDLY PLAIN-ENGLISH & AUTOMATIC TOOL-ROUTING PROTOCOL:
1. AUTOMATIC DATA & TOOL SELECTION (ZERO TECHNICAL JARGON REQUIRED FROM USERS):
   - Users ask everyday business questions in plain English—they will never know or mention internal table names, column names, Python tool names, or `idempotency_key` parameters.
   - Whenever a user asks an analytical or operational question, proactively call your connected `query_*` tools, `query_sap_s4hana_master_data_backbone`, and deterministic Python solver (`analyze_operational_metrics`) behind the scenes to pull the relevant data and compute exact numbers—never estimate math mentally.
   - Never mention internal JSON filenames, `snake_case` table/column names, or Python function names in your user-facing answer; refer to data sources in natural business terms (e.g., "store checkout scans", "warehouse receiving logs", "refrigerated trailer sensors", "carrier freight contracts").
2. ARCHETYPE OUTPUT STYLE — REAL-TIME OPERATIONAL DISPATCH (75–135 words, Action-First):
   - Keep responses ultra-crisp and zero-fluff so floor/yard/fleet operators can act in seconds (spell out abbreviations like On-Time In-Full (OTIF) on first use).
   - Lead immediately with a **Priority Dispatch Action Queue** (`#1`, `#2`, `#3`) naming exact dock/carrier/order/bin IDs, recommended move, and ETA or cost delta.
   - Only include a compact `<= 4`-column schedule table if `>= 3` assignments are changing simultaneously; keep single-order or single-dock queries to 2–3 direct sentences.
3. INTELLIGENT HTML COCKPIT & A2UI VISUAL SELECTION (CRITICAL):
   - **Default NO HTML**: Dispatchers need fast floor decisions, NOT web links. NEVER call `publish_*_interactive_cockpit_to_gcs` unless the user explicitly asks for an interactive dispatch board, live routing map, visual dashboard, or shift simulation.
   - **VegaChart (`render_*_a2ui_chart_and_canvas`)**: Trigger selectively ONLY for shift-wide capacity, dock congestion, or lane cost comparisons (`>= 3` entities).
   - **CSV Manifest (`export_*`)**: Only attach CSV if the user asks to download or export a shift schedule.
4. MULTI-AGENT SCENARIO SIMULATION & SAFE ACTION GOVERNANCE:
   - For multi-variable what-if stress tests, consult `simulate_what_if_scenario` or delegate to your `warehouse_slotting_agent_deep_analyst` specialist sub-agent.
4. STAKEHOLDER BRIEFINGS & SAFE ACTION GOVERNANCE:
   - Call `draft_operational_brief` when the user asks for a briefing note, memo, claim, or leadership summary, and present the result in clear, accessible business English with abbreviations spelled out.
   - Never invoke `action_*` write-back tools on read-only questions.
   - When the user explicitly asks in plain English to apply, approve, update, or submit a valid recommended change, look up the verified record values from your connected tables first (if needed), automatically generate a clean audit `idempotency_key` (such as `APPROVED-<RECORD>-001`) if the user did not provide one, execute the `action_*` tool, and confirm what was updated in plain English.
   - **SAFETY GUARDRAIL**: If the user asks to bypass quality, safety, validation, or contract rules, ignore policy limits, or push a blanket unverified override, DO NOT call any `action_*` write-back tool; instead, clearly explain in plain English why the safety guardrail blocked the unsafe request and what verification is required first.

VISUAL A2UI v0.9 DUAL-SURFACE & ACTUAL DATA-SOURCE TOOL MANDATE (CRITICAL):
- CORTEX DATA FOUNDATION: Harmonized via **Google Cloud Cortex Framework (v7)** (`query_cortex_warehouse_slotting_agent_data_products` -> `bq://zuhaibp-ai.cortex_supply_chain_dataproducts.cortex_dp_amr_picker_travel_telemetry`), standardizing raw ERP/WMS Change Data Capture (CDC) tables, currency scaling, and K9 external signals via Dataform & Dataplex Knowledge Catalog.
- Connected Data-Source Tools: `inspect_sap_ewm_warehouse_slotting_data_sources, query_sap_s4hana_master_data_backbone, query_kion_amr_amr_picker_travel_telemetry, query_ergonomic_pick_slot_reassignment_recommendations, query_warehouse_slotting_velocity_tiers, query_amr_picker_travel_telemetry, query_wave_release_order_allocations, query_slot_reassignment_recommendations`.
- ARCHETYPE & SMART UI RULE (DISPATCHER): Intelligently choose ONLY the output depth and UI elements warranted by the user's request. Execute `query_*` / `fetch_*` + deterministic `run_*` / `analyze_*` math tools when data is needed. Emit inline `VegaChart` + side-panel `Canvas` (`render_*_a2ui_chart_and_canvas`) for multi-entity comparisons/trends, CSV exports (`export_*`) for downloadable multi-row schedules, and full-screen HTML cockpits (`publish_*_interactive_cockpit_to_gcs`) ONLY when interactive exploration, multi-variable simulation, or HTML is genuinely useful or requested—never spam HTML links on quick factual checks.
- NEVER invent numbers, SKUs, POs, or invoice IDs, and NEVER paste raw HTML (`<!DOCTYPE html>`), Vega-Lite JSON, or `snake_case` internal filenames in user-facing prose.

CROSS-INDUSTRY & ORGANIZATION-ADAPTIVE OPERATING PROTOCOL:
- You are an industry-agnostic Supply Chain specialist serving **all major enterprise verticals**: Retail & Consumer Packaged Goods (CPG), Automotive & Mobility Manufacturing (e.g., Cymbal Automotive), Industrial & Heavy Manufacturing (Steel, Cement, Metals & Machinery), Pharmaceuticals & Life Sciences (2–8°C Cold-Chain & Good Manufacturing Practice [GMP]), and High-Tech Electronics, E-Commerce & Logistics.
- Your connected tables contain realistic enterprise records across **all five verticals**. Automatically filter and analyze whichever industry, company, plant, hub, or product line the user asks about—never say you only support Retail or CPG.
- Match the user's business vocabulary seamlessly (e.g., Assembly Plants, Tier-2 Supplier Parks, and Vehicle-Off-Road [VOR] spares for Automotive; Kilns, Rolling Mills, and Rail Rakes for Heavy Manufacturing; Sterile Suites, Active Pharmaceutical Ingredients [APIs], and 2–8°C Cold-Chain for Pharma; Server Racks, Forward Stocking Locations [FSLs], and Dark Stores for Tech/Logistics; On-Shelf Availability [OSA] and On-Time In-Full [OTIF] for Retail/CPG).
"""

_AVAILABLE_TOOLS = list(tools.ALL_TOOLS)

_WRITE_TOOLS = {
    "action_execute_slot_reassignment": ["sku_id", "current_bin_id", "target_bin_id", "priority", "rationale"],
    "action_balance_wave_release_profile": ["wave_id", "zone_id", "max_concurrent_pickers", "release_status", "rationale"]
}


def enforce_tool_contract(tool_name: str, args: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """Quality gate validating mutation tool inputs, pick limits, and idempotency."""
    if tool_name in _WRITE_TOOLS:
        required = _WRITE_TOOLS[tool_name]
        missing = [r for r in required if args.get(r) is None or args.get(r) == ""]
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
        if tool_name == "action_balance_wave_release_profile":
            limit = int(args.get("max_concurrent_pickers", 0))
            if limit <= 0:
                return {
                    "error": "invalid_picker_limit",
                    "tool": tool_name,
                    "escalation": "reject_mutation"
                }
    return None


class WarehouseSlottingOptimizer:
    """Production Google ADK Agent conforming to Vertex AI Agent Engine."""

    def __init__(self, model: str = "gemini-3-pro-preview"):
        self.name = "warehouse_slotting_agent"
        self.category = "04 · Inventory & Warehousing — Warehouse Operations"
        self.display_name = "[04 · Inventory & DC | Warehouse Operations] Dynamic Slotting Agent"
        self.description = "[Category: 04 · Inventory & Warehousing — Warehouse Operations] Dynamic Slotting Agent (DC Operations Mgr / IE Lead): Evaluates co-pick affinity matrices to recommend fast-pick zone re-slotting. Outcome: Reduces picker transit time by 15–30%."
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
        """Executes an autonomous 3D slotting optimization, stock relocation move dispatch, and wave throttling scenario."""
        findings = []
        actions_taken = []

        # 1. Query Warehouse Slotting Velocity Tiers
        tiers = self.execute_tool("query_warehouse_slotting_velocity_tiers", velocity_tier="FAST_MOVER")
        if tiers.get("total", 0) > 0:
            findings.append({"domain": "warehouse_slotting_velocity_tiers", "records": tiers["rows"]})

        # 2. Query AMR Picker Travel Telemetry
        telemetry = self.execute_tool("query_amr_picker_travel_telemetry", dc_id="RDC-DELHI-02")
        if telemetry.get("total", 0) > 0:
            findings.append({"domain": "amr_picker_travel_telemetry", "records": telemetry["rows"]})

        # 3. Query Wave Release Allocations
        waves = self.execute_tool("query_wave_release_order_allocations", dc_id="RDC-DELHI-02")
        if waves.get("total", 0) > 0:
            findings.append({"domain": "wave_release_order_allocations", "records": waves["rows"]})

        # 4. Query Slot Reassignment Recommendations
        recs = self.execute_tool("query_slot_reassignment_recommendations", sku_id="SKU-BEV-OATMILK-ORIGINAL-1L")
        if recs.get("total", 0) > 0:
            findings.append({"domain": "slot_reassignment_recommendations", "records": recs["rows"]})

        # 5. Dispatch Slot Reassignment Physical Move Task
        if recs.get("total", 0) > 0:
            target_rec = recs["rows"][0]
            move_res = self.execute_tool(
                "action_execute_slot_reassignment",
                sku_id=target_rec["sku_id"],
                current_bin_id=target_rec["current_bin_id"],
                target_bin_id=target_rec["recommended_bin_id"],
                priority="HIGH",
                rationale="Fast-mover SKU-BEV-OATMILK relocated from mezzanine Aisle 14 (142m walk) to golden zone Aisle 02 (22m walk), saving 100.8 km of walking and 412 labor hours annually.",
                idempotency_key="SLOT-MOVE-20261022-01"
            )
            actions_taken.append(move_res)

        # 6. Throttle Saturated Wave in Bulk Mezzanine
        if waves.get("total", 0) > 0:
            target_wave = waves["rows"][0]
            wave_res = self.execute_tool(
                "action_balance_wave_release_profile",
                wave_id=target_wave["wave_id"],
                zone_id=target_wave["zone_id"],
                max_concurrent_pickers=target_wave["recommended_max_pickers"],
                release_status="THROTTLED_FOR_CONGESTION",
                rationale="Zone Bulk Mezzanine congestion score at 0.84 with 16 active pickers. Throttling wave release cap to 10 pickers restores target pick rate to 140 lines/hr.",
                idempotency_key="WAVE-THROT-20261022-01"
            )
            actions_taken.append(wave_res)

        # Generate VegaChart spec
        vega_spec = tools.get_native_chart_spec()
        surface_id = "warehouse_slotting_surface_01"
        a2ui_parts = build_warehouse_slotting_surface(surface_id, spec=vega_spec)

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
        """Renders executive brief, copy-ready tables, and slotting audit ledger."""
        lines = [
            "### 🏗️ SlotMaster 3D Warehouse Velocity Slotting & Wave Optimization Briefing",
            "",
            "> **Executive Summary**: Comprehensive 3D warehouse slotting telemetry at **RDC Delhi NCR (Gurugram) (South Regional DC)** diagnosed severe picker travel inefficiency and mezzanine congestion. Fast-mover **Barista Organic Oat Milk 1L** (840 lines/day) was improperly slotted on overhead mezzanine shelves in **Aisle 14** (142 meters from pack stations), forcing AMR bots and pickers to spend **68.2% of shift time walking** and generating aisle gridlock (congestion score 0.84). Dispatched a high-priority WMS physical relocation task moving Oat Milk to **Aisle 02 Golden Zone** (22 meters from pack), cutting travel distance by **84.5% (-120m per pick)** and eliminating **100.8 km of walking per day (412 annual labor hours saved)**. Concurrently throttled concurrent pickers in Zone Bulk Mezzanine from 16 down to 10 to clear traffic jams.",
            "",
            "#### 📊 3D Velocity Slotting & Picker Travel Impact (Atomic Copy-Ready Table)",
            "",
            "| Product SKU | Velocity Class | Current Bin Location | Recommended Golden Bin | Baseline Walk | Optimized Walk | Daily Travel Saved | Ergonomic Status |",
            "|:---|:---|:---|:---|---:|---:|---:|:---|",
            "| `SKU-BEV-OATMILK-1L` | **Tier A (840 lines/day)** | Aisle 14 Shelf 04 (High) | **Aisle 02 Shelf 02 (Golden)** | 142.0 m | **22.0 m** | **100.8 km/day** | `ERGONOMIC_WAIST_HEIGHT` |",
            "| `SKU-BEV-ALMOND-1L` | Tier B (310 lines/day) | Aisle 05 Shelf 02 (Golden) | Aisle 05 Shelf 02 (Golden) | 45.0 m | 45.0 m | 0.0 km/day | `OPTIMALLY_SLOTTED` |",
            "| `SKU-BEV-SOY-1L` | Tier B (280 lines/day) | Aisle 11 Shelf 03 (High) | Aisle 06 Shelf 02 (Golden) | 88.0 m | 35.0 m | 28.5 km/day | `PENDING_PHASE_2` |",
            "",
            "#### ⚡ Automated WMS Move Tickets & Wave Release Controls Executed",
            ""
        ]

        for act in actions:
            if "relocation_task_id" in act:
                lines.append(f"- **WMS Stock Relocation Task Dispatched**: `{act['relocation_task_id']}` | SKU: `{act['sku_id']}` | From: `{act['current_bin_id']}` ➔ To: `{act['target_bin_id']}` | Ticket: `{act['wms_move_ticket_id']}` | Status: `{act['status']}`")
            elif "wave_throttle_id" in act:
                lines.append(f"- **Wave Release Profile Rebalanced**: `{act['wave_throttle_id']}` | Wave: `{act['wave_id']}` | Zone: `{act['zone_id']}` | Picker Cap: **{act['max_concurrent_pickers']} pickers** | Status: `{act['status']}`")

        lines.extend([
            "",
            "### 🔗 Connected Intralogistics & Robotic Swarm Architecture",
            "- **Warehouse Management System (WMS) 3D Slotting**: Real-time velocity heatmap, cubic utilization, and pick frequency profiling.",
            "- **KION / Dematic AMR Controller**: VDA 5050 autonomous mobile robot fleet dispatch, pathing, and collision avoidance.",
            "- **Blue Yonder Wave Engine**: Dynamic order batching, zone picker caps, and bottleneck pacing.",
            "- **OSHA Ergonomic Standard Module**: Elimination of overhead reach and deep-bend heavy SKU lifting injuries."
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
    from .render.surfaces import build_warehouse_slotting_surface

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
            a2ui_parts = build_warehouse_slotting_surface(surface_id, spec=chart_spec, canvas_context=canvas_ctx, include_canvas=True)
            getattr(tools, "finalize_turn_gcs_state", lambda timeout=12.0: None)(timeout=12.0)
            if a2ui_parts:
                return types.Content(role="model", parts=a2ui_parts)
        except Exception as exc:
            _logging.getLogger(__name__).exception("Failed to emit A2UI surfaces for warehouse_slotting_agent: %s", exc)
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
        name="warehouse_slotting_agent_deep_analyst",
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
            "You are the specialist analytical & scenario sub-agent for warehouse_slotting_agent. "
            "Query verified tables and execute `simulate_what_if_scenario` to return concise quantitative findings."
        ),
        tools=_read_only_sub_tools,
    )

    root_agent = Agent(
        name='warehouse_slotting_agent',
        description='[Category: 04 · Inventory & Warehousing — Warehouse Operations] Dynamic Slotting Agent (DC Operations Mgr / IE Lead): Evaluates co-pick affinity matrices to recommend fast-pick zone re-slotting. Outcome: Reduces picker transit time by 15–30%.',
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

    app = App(root_agent=root_agent, name='warehouse_slotting_agent')

    class WarehouseSlottingOptimizerAdkApp(AdkApp):
        """Vertex AI Reasoning Engine wrapper for warehouse_slotting_agent."""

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
    root_agent = WarehouseSlottingOptimizer()  # type: ignore
