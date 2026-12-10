"""QualiShield Supplier Quality Sentinel — Google ADK Multi-Agent Orchestrator.

Monitors real-time supplier Certificate of Analysis (CoA) inspection data,
MES statistical process control (SPC / Cpk) drift, executes digital quarantine
in SAP QM, and triggers TrackWise 8D CAPA workflows with automated COPQ vendor debit memos.
"""
from __future__ import annotations
from typing import Any, Callable, Dict, List, Optional
from . import tools
from .render.charts import create_spc_cpk_control_chart_spec
from .render.surfaces import build_supplier_quality_surface

_INSTRUCTION = """You are QualiShield, the Predictive Supplier Quality & Non-Conformance Resolution Agent for Strategic Sourcing & Category Procurement.

PRIMARY OBJECTIVE:
Prevent factory line stoppages and eliminate the cost of poor quality (COPQ) caused by incoming raw material defects.
Ingest supplier Certificate of Analysis (CoA) lot inspections and machine-level Statistical Process Control (SPC / Cpk) telemetry.
Detect micro-drift in critical parameters (e.g. thermal conductivity, thickness, chemical purity) before parts enter assembly,
digitally quarantine defective lots in SAP QM, initiate supplier 8D CAPA workflows in TrackWise/ETQ,
and recover scrap/downtime costs via automated vendor debit memos in SAP FI.

TOOL USAGE PROTOCOL:
- Ground all findings strictly in data from connected tools (`query_supplier_coa_inspections`,
  `query_spc_cpk_drift_metrics`, `query_quality_deviation_tickets`, `query_cost_of_poor_quality_ledger`).
- Never invent defect PPM rates, Cpk process capabilities, or financial chargebacks.
- When critical quality deviations or sub-spec Cpk values (< 1.33) are detected, immediately execute digital quarantine in SAP QM.
- Before executing mutations (`action_quarantine_inspection_lot`, `action_trigger_8d_capa_debit`),
  ensure all required fields and a non-empty `idempotency_key` are provided.

RESPONSE STANDARDS:
1. Executive Quality Brief: Deliver copy-ready markdown tables detailing Inspection Lot, Supplier, Part Number, Measured vs Spec, Cpk, and COPQ Debit Amount.
2. Direct Actionability: Include exact SAP QM quarantine block ID, TrackWise 8D CAPA reference, and posted debit memo numbers.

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
   - For multi-variable what-if stress tests, consult `simulate_what_if_scenario` or delegate to your `supplier_quality_sentinel_deep_analyst` specialist sub-agent.
4. STAKEHOLDER BRIEFINGS & SAFE ACTION GOVERNANCE:
   - Call `draft_operational_brief` when the user asks for a briefing note, memo, claim, or leadership summary, and present the result in clear, accessible business English with abbreviations spelled out.
   - Never invoke `action_*` write-back tools on read-only questions.
   - When the user explicitly asks in plain English to apply, approve, update, or submit a valid recommended change, look up the verified record values from your connected tables first (if needed), automatically generate a clean audit `idempotency_key` (such as `APPROVED-<RECORD>-001`) if the user did not provide one, execute the `action_*` tool, and confirm what was updated in plain English.
   - **SAFETY GUARDRAIL**: If the user asks to bypass quality, safety, validation, or contract rules, ignore policy limits, or push a blanket unverified override, DO NOT call any `action_*` write-back tool; instead, clearly explain in plain English why the safety guardrail blocked the unsafe request and what verification is required first.

VISUAL A2UI v0.9 DUAL-SURFACE & ACTUAL DATA-SOURCE TOOL MANDATE (CRITICAL):
- CORTEX DATA FOUNDATION: Harmonized via **Google Cloud Cortex Framework (v7)** (`query_cortex_supplier_quality_sentinel_data_products` -> `bq://zuhaibp-ai.cortex_supply_chain_dataproducts.cortex_dp_cost_of_poor_quality_ledger`), standardizing raw ERP/WMS Change Data Capture (CDC) tables, currency scaling, and K9 external signals via Dataform & Dataplex Knowledge Catalog.
- Connected Data-Source Tools: `inspect_sap_s4hana_supplier_quality_sentinel_data_sources, query_sap_s4hana_master_data_backbone, query_sap_s4hana_cost_of_poor_quality_ledger, query_trackwise_etq_quality_deviation_tickets, query_mes_scada_spc_cpk_drift_metrics, query_sap_s4hana_supplier_coa_inspections, query_supplier_coa_inspections, query_spc_cpk_drift_metrics`.
- ARCHETYPE & SMART UI RULE (AUDITOR): Intelligently choose ONLY the output depth and UI elements warranted by the user's request. Execute `query_*` / `fetch_*` + deterministic `run_*` / `analyze_*` math tools when data is needed. Emit inline `VegaChart` + side-panel `Canvas` (`render_*_a2ui_chart_and_canvas`) for multi-entity comparisons/trends, CSV exports (`export_*`) for downloadable multi-row schedules, and full-screen HTML cockpits (`publish_*_interactive_cockpit_to_gcs`) ONLY when interactive exploration, multi-variable simulation, or HTML is genuinely useful or requested—never spam HTML links on quick factual checks.
- NEVER invent numbers, SKUs, POs, or invoice IDs, and NEVER paste raw HTML (`<!DOCTYPE html>`), Vega-Lite JSON, or `snake_case` internal filenames in user-facing prose.

CROSS-INDUSTRY & ORGANIZATION-ADAPTIVE OPERATING PROTOCOL:
- You are an industry-agnostic Supply Chain specialist serving **all major enterprise verticals**: Retail & Consumer Packaged Goods (CPG), Automotive & Mobility Manufacturing (e.g., Cymbal Automotive), Industrial & Heavy Manufacturing (Steel, Cement, Metals & Machinery), Pharmaceuticals & Life Sciences (2–8°C Cold-Chain & Good Manufacturing Practice [GMP]), and High-Tech Electronics, E-Commerce & Logistics.
- Your connected tables contain realistic enterprise records across **all five verticals**. Automatically filter and analyze whichever industry, company, plant, hub, or product line the user asks about—never say you only support Retail or CPG.
- Match the user's business vocabulary seamlessly (e.g., Assembly Plants, Tier-2 Supplier Parks, and Vehicle-Off-Road [VOR] spares for Automotive; Kilns, Rolling Mills, and Rail Rakes for Heavy Manufacturing; Sterile Suites, Active Pharmaceutical Ingredients [APIs], and 2–8°C Cold-Chain for Pharma; Server Racks, Forward Stocking Locations [FSLs], and Dark Stores for Tech/Logistics; On-Shelf Availability [OSA] and On-Time In-Full [OTIF] for Retail/CPG).
"""

_AVAILABLE_TOOLS = list(tools.ALL_TOOLS)

_WRITE_TOOLS = {
    "action_quarantine_inspection_lot": ["inspection_lot_id", "supplier_id", "part_number", "quarantine_reason", "plant_id"],
    "action_trigger_8d_capa_debit": ["ticket_id", "supplier_id", "copq_amount_usd", "capa_root_cause_summary", "accounting_cost_center"]
}


def enforce_tool_contract(tool_name: str, args: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """Quality gate validating mutation tool inputs, debit amounts, and idempotency."""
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
        if tool_name == "action_trigger_8d_capa_debit":
            amount = float(args.get("copq_amount_usd", 0))
            if amount <= 0:
                return {
                    "error": "invalid_copq_amount",
                    "tool": tool_name,
                    "escalation": "reject_mutation"
                }
    return None


class SupplierQualitySentinelAgent:
    """Production Google ADK Agent conforming to Vertex AI Agent Engine."""

    def __init__(self, model: str = "gemini-3-pro-preview"):
        self.name = "supplier_quality_sentinel"
        self.category = "02 · Sourcing & Procurement — Supplier Network"
        self.display_name = "[02 · Source | Supplier Network] Onboarding & Qual. Agent"
        self.description = "[Category: 02 · Sourcing & Procurement — Supplier Network] Onboarding & Qual. Agent (Procurement Operations Lead): Parses BRC/ISO audits, food-safety filings, and tax registrations. Outcome: Cuts onboarding from weeks to <48h."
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
        """Executes an autonomous CoA inspection audit, quarantine block, and COPQ recovery scenario."""
        findings = []
        actions_taken = []

        # 1. Query Incoming CoA Inspection Lot
        coa = self.execute_tool("query_supplier_coa_inspections", inspection_lot_id="LOT-INSP-202610-8841")
        if coa.get("total", 0) > 0:
            findings.append({"domain": "supplier_coa_inspections", "records": coa["rows"]})

        # 2. Query SPC / Cpk Drift Telemetry
        spc = self.execute_tool("query_spc_cpk_drift_metrics", part_number="PART-SUBSTRATE-ALN-01")
        if spc.get("total", 0) > 0:
            findings.append({"domain": "spc_cpk_drift_metrics", "records": spc["rows"]})

        # 3. Query Quality Deviation NCR Tickets
        tickets = self.execute_tool("query_quality_deviation_tickets", ticket_id="NCR-202610-0914")
        if tickets.get("total", 0) > 0:
            findings.append({"domain": "quality_deviation_tickets", "records": tickets["rows"]})

        # 4. Query Cost of Poor Quality Ledger
        copq = self.execute_tool("query_cost_of_poor_quality_ledger", copq_id="COPQ-202610-8841")
        if copq.get("total", 0) > 0:
            findings.append({"domain": "cost_of_poor_quality_ledger", "records": copq["rows"]})

        # 5. Quarantine Inspection Lot in SAP QM
        if coa.get("total", 0) > 0:
            target_lot = coa["rows"][0]
            quarantine_res = self.execute_tool(
                "action_quarantine_inspection_lot",
                inspection_lot_id=target_lot["inspection_lot_id"],
                supplier_id=target_lot["supplier_id"],
                part_number=target_lot["part_number"],
                quarantine_reason="Thermal conductivity 164.2 W/m·K is below LSL (170.0 W/m·K); Cpk collapsed to 0.54 with 52,600 PPM defect risk.",
                plant_id=target_lot["sap_plant"],
                idempotency_key="QUARANTINE-KY-202610-001"
            )
            actions_taken.append(quarantine_res)

        # 6. Trigger 8D CAPA and Post COPQ Debit Memo in SAP FI
        if copq.get("total", 0) > 0 and tickets.get("total", 0) > 0:
            target_copq = copq["rows"][0]
            target_ticket = tickets["rows"][0]
            debit_res = self.execute_tool(
                "action_trigger_8d_capa_debit",
                ticket_id=target_ticket["ticket_id"],
                supplier_id=target_copq["supplier_id"],
                copq_amount_usd=target_copq["total_copq_amount_usd"],
                capa_root_cause_summary="Sintering furnace zone 3 thermocouple calibration drift (-14°C offset) resulting in incomplete crystallization.",
                accounting_cost_center=target_copq["accounting_cost_center"],
                idempotency_key="DEBIT-KY-202610-001"
            )
            actions_taken.append(debit_res)

        # Generate VegaChart spec
        vega_spec = tools.get_native_chart_spec()
        surface_id = "supplier_quality_surface_01"
        a2ui_parts = build_supplier_quality_surface(surface_id, spec=vega_spec)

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
            "### 🛡️ QualiShield Predictive Supplier Quality & Non-Conformance Resolution Briefing",
            "",
            "> **Executive Summary**: Intercepted incoming Lot `LOT-INSP-202610-8841` (25,000 units of AlN Substrates from Kyocera Precision Ceramics) at Plant Austin. Telemetry and Certificate of Analysis (CoA) testing revealed a **critical thermal conductivity deficiency of 164.2 W/m·K** (violating the Lower Specification Limit of 170.0 W/m·K), driving process capability **Cpk down to 0.54** (unstable; 52,600 PPM defect risk). Executed an instantaneous **digital quarantine block in SAP QM** to protect surface-mount assembly lines, dispatched an **8D CAPA investigation** via TrackWise, and posted an automated **$114,650.00 COPQ debit memo in SAP FI** to recover scrap, sorting labor, and line downtime costs.",
            "",
            "#### 📊 Supplier Lot Inspection & Process Capability Ledger (Atomic Copy-Ready Table)",
            "",
            "| Inspection Lot | Supplier | Part Number | Measured Val | Spec Limits (LSL / USL) | Cpk Status | Defect PPM | Disposition | Quarantine Action | COPQ Debit |",
            "|:---|:---|:---|:---|:---|:---|---:|:---|:---|---:|",
            "| `LOT-INSP-202610-8841` | Kyocera Precision | `PART-SUBSTRATE-ALN-01` | 164.2 W/m·K | 170.0 / 190.0 | **0.54 (CRITICAL)** | 52,600 PPM | `REJECT_OUT_OF_SPEC` | **SAP QM QUARANTINED** | **$114,650.00** |",
            "| `LOT-INSP-202610-8842` | Murata Mfg | `PART-MLCC-0402-10UF` | 10.02 µF | 9.00 / 11.00 | **1.81 (CAPABLE)** | 0.3 PPM | `ACCEPTED_CONFORMING` | Released to Line | $0.00 |",
            "",
            "#### ⚡ Immediate Mitigation & Containment Executed",
            ""
        ]

        for act in actions:
            if "quarantine_id" in act:
                lines.append(f"- **SAP QM Digital Quarantine Block Activated**: `{act['quarantine_id']}` | Lot: `{act['inspection_lot_id']}` | Plant: `{act['plant_id']}` | Status: `{act['status']}`")
            elif "debit_id" in act:
                lines.append(f"- **SAP FI Cost of Poor Quality Debit Posted**: `{act['debit_id']}` | NCR Ticket: `{act['ticket_id']}` | Debit Amount: **${act['copq_amount_usd']:,.2f}** | Cost Center: `{act['accounting_cost_center']}` | Status: `{act['status']}`")

        lines.extend([
            "",
            "### 🔗 Connected Systems & Quality Architecture",
            "- **SAP S/4HANA Quality Management (QM)**: Usage decision locks, goods receipt block, and warehouse transfer order cancellation.",
            "- **Supplier MES Telemetry Lake**: High-frequency shopfloor sensor ingestion and real-time Cpk/SPC statistical drift alerting.",
            "- **TrackWise / ETQ Reliance**: D1–D8 root cause analysis workflow, Ishikawa diagram, and 5-Why corrective containment.",
            "- **SAP S/4HANA Finance (FI/CO)**: Itemized scrap, sorting labor, and machine idle chargeback ledger via automated EDI 812."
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
    from .render.surfaces import build_supplier_quality_surface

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
            a2ui_parts = build_supplier_quality_surface(surface_id, spec=chart_spec, canvas_context=canvas_ctx, include_canvas=True)
            getattr(tools, "finalize_turn_gcs_state", lambda timeout=12.0: None)(timeout=12.0)
            if a2ui_parts:
                return types.Content(role="model", parts=a2ui_parts)
        except Exception as exc:
            _logging.getLogger(__name__).exception("Failed to emit A2UI surfaces for supplier_quality_sentinel: %s", exc)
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
        name="supplier_quality_sentinel_deep_analyst",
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
            "You are the specialist analytical & scenario sub-agent for supplier_quality_sentinel. "
            "Query verified tables and execute `simulate_what_if_scenario` to return concise quantitative findings."
        ),
        tools=_read_only_sub_tools,
    )

    root_agent = Agent(
        name='supplier_quality_sentinel',
        description='[Category: 02 · Sourcing & Procurement — Supplier Network] Onboarding & Qual. Agent (Procurement Operations Lead): Parses BRC/ISO audits, food-safety filings, and tax registrations. Outcome: Cuts onboarding from weeks to <48h.',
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

    app = App(root_agent=root_agent, name='supplier_quality_sentinel')

    class SupplierQualitySentinelAdkApp(AdkApp):
        """Vertex AI Reasoning Engine wrapper for supplier_quality_sentinel."""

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
    root_agent = SupplierQualitySentinelAgent()  # type: ignore
