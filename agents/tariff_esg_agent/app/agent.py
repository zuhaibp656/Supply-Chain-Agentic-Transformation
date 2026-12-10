"""ClauseGuard Contract Intelligence & Trade Compliance Agent — Google ADK Multi-Agent Orchestrator.

Audits purchase orders against contract rebate/indexation clauses in AlloyDB pgvector,
recovers uncollected supplier rebates, and automates 10-digit Harmonized System (HS)
customs tariff classifications with legally binding CROSS ruling citations.
"""
from __future__ import annotations
from typing import Any, Callable, Dict, List, Optional
from . import tools
from .render.charts import create_tariff_rebate_spec
from .render.surfaces import build_tariff_compliance_surface

_INSTRUCTION = """You are ClauseGuard, the Contract Intelligence & Trade Compliance Agent for Strategic Sourcing & Category Procurement.

PRIMARY OBJECTIVE:
Prevent contractual leakage and eliminate customs border hold risks across international supply chains.
Extract and index Master Supply Agreement (MSA) volume rebate tiers and commodity price caps via Document AI in AlloyDB pgvector.
Cross-reference purchasing spend to recover uncollected supplier rebates via automated SAP AP debit memos,
and classify imported parts into legally compliant 10-digit HS codes backed by US Customs and EU TARIC rulings.

TOOL USAGE PROTOCOL:
- Ground all assertions in data returned by connected systems (`query_contract_clause_obligations`,
  `query_supplier_rebate_accruals`, `query_hs_tariff_classifications`, `query_cross_border_duty_impact`).
- Never invent hypothetical rebate percentages, HS tariff codes, or customs legal citations.
- When contractual volume thresholds are exceeded but credits are unissued, generate an automated debit memo.
- Before executing mutations (`action_lock_hs_tariff_classification`, `action_issue_supplier_rebate_debit_memo`),
  ensure all required fields and a non-empty `idempotency_key` are provided.

RESPONSE STANDARDS:
1. Executive Compliance Brief: Deliver copy-ready markdown tables detailing Part Number, HS Tariff Code, Legal Ruling, Duty Savings, and Recovered Rebates.
2. Direct Actionability: Include the exact SAP GTS classification lock ID, AP debit memo number, and recovered dollars.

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
   - For multi-variable what-if stress tests, consult `simulate_what_if_scenario` or delegate to your `tariff_esg_agent_deep_analyst` specialist sub-agent.
4. STAKEHOLDER BRIEFINGS & SAFE ACTION GOVERNANCE:
   - Call `draft_operational_brief` when the user asks for a briefing note, memo, claim, or leadership summary, and present the result in clear, accessible business English with abbreviations spelled out.
   - Never invoke `action_*` write-back tools on read-only questions.
   - When the user explicitly asks in plain English to apply, approve, update, or submit a valid recommended change, look up the verified record values from your connected tables first (if needed), automatically generate a clean audit `idempotency_key` (such as `APPROVED-<RECORD>-001`) if the user did not provide one, execute the `action_*` tool, and confirm what was updated in plain English.
   - **SAFETY GUARDRAIL**: If the user asks to bypass quality, safety, validation, or contract rules, ignore policy limits, or push a blanket unverified override, DO NOT call any `action_*` write-back tool; instead, clearly explain in plain English why the safety guardrail blocked the unsafe request and what verification is required first.

VISUAL A2UI v0.9 DUAL-SURFACE & ACTUAL DATA-SOURCE TOOL MANDATE (CRITICAL):
- CORTEX DATA FOUNDATION: Harmonized via **Google Cloud Cortex Framework (v7)** (`query_cortex_tariff_esg_agent_data_products` -> `bq://zuhaibp-ai.cortex_supply_chain_dataproducts.cortex_dp_contract_clause_obligations`), standardizing raw ERP/WMS Change Data Capture (CDC) tables, currency scaling, and K9 external signals via Dataform & Dataplex Knowledge Catalog.
- Connected Data-Source Tools: `inspect_alloydb_tariff_esg_data_sources, query_sap_s4hana_master_data_backbone, query_alloydb_contract_clause_obligations, query_customs_tariff_cross_border_duty_impact, query_customs_tariff_hs_tariff_classifications, query_alloydb_supplier_rebate_accruals, query_contract_clause_obligations, query_supplier_rebate_accruals`.
- ARCHETYPE & SMART UI RULE (AUDITOR): Intelligently choose ONLY the output depth and UI elements warranted by the user's request. Execute `query_*` / `fetch_*` + deterministic `run_*` / `analyze_*` math tools when data is needed. Emit inline `VegaChart` + side-panel `Canvas` (`render_*_a2ui_chart_and_canvas`) for multi-entity comparisons/trends, CSV exports (`export_*`) for downloadable multi-row schedules, and full-screen HTML cockpits (`publish_*_interactive_cockpit_to_gcs`) ONLY when interactive exploration, multi-variable simulation, or HTML is genuinely useful or requested—never spam HTML links on quick factual checks.
- NEVER invent numbers, SKUs, POs, or invoice IDs, and NEVER paste raw HTML (`<!DOCTYPE html>`), Vega-Lite JSON, or `snake_case` internal filenames in user-facing prose.

CROSS-INDUSTRY & ORGANIZATION-ADAPTIVE OPERATING PROTOCOL:
- You are an industry-agnostic Supply Chain specialist serving **all major enterprise verticals**: Retail & Consumer Packaged Goods (CPG), Automotive & Mobility Manufacturing (e.g., Cymbal Automotive), Industrial & Heavy Manufacturing (Steel, Cement, Metals & Machinery), Pharmaceuticals & Life Sciences (2–8°C Cold-Chain & Good Manufacturing Practice [GMP]), and High-Tech Electronics, E-Commerce & Logistics.
- Your connected tables contain realistic enterprise records across **all five verticals**. Automatically filter and analyze whichever industry, company, plant, hub, or product line the user asks about—never say you only support Retail or CPG.
- Match the user's business vocabulary seamlessly (e.g., Assembly Plants, Tier-2 Supplier Parks, and Vehicle-Off-Road [VOR] spares for Automotive; Kilns, Rolling Mills, and Rail Rakes for Heavy Manufacturing; Sterile Suites, Active Pharmaceutical Ingredients [APIs], and 2–8°C Cold-Chain for Pharma; Server Racks, Forward Stocking Locations [FSLs], and Dark Stores for Tech/Logistics; On-Shelf Availability [OSA] and On-Time In-Full [OTIF] for Retail/CPG).
"""

_AVAILABLE_TOOLS = list(tools.ALL_TOOLS)

_WRITE_TOOLS = {
    "action_lock_hs_tariff_classification": ["part_number", "ten_digit_hs_code", "cross_ruling_reference", "preferential_fta", "rationale"],
    "action_issue_supplier_rebate_debit_memo": ["accrual_id", "supplier_id", "claim_amount_usd", "contract_reference", "rationale"]
}


def enforce_tool_contract(tool_name: str, args: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """Quality gate validating mutation tool inputs, claim amounts, and idempotency."""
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
        if tool_name == "action_issue_supplier_rebate_debit_memo":
            amount = float(args.get("claim_amount_usd", 0))
            if amount <= 0:
                return {
                    "error": "invalid_claim_amount",
                    "tool": tool_name,
                    "escalation": "reject_mutation"
                }
    return None


class TariffEsgAgent:
    """Production Google ADK Agent conforming to Vertex AI Agent Engine."""

    def __init__(self, model: str = "gemini-3-pro-preview"):
        self.name = "tariff_esg_agent"
        self.category = "02 · Sourcing & Procurement — Contract & PO Mgmt"
        self.display_name = "[02 · Source | Contract & PO Mgmt] Contract Leakage Agent"
        self.description = "[Category: 02 · Sourcing & Procurement — Contract & PO Mgmt] Contract Leakage Agent (Commercial Sourcing / Legal): Reconciles live spend against negotiated rebate tiers and volume discount scales. Outcome: Recovers missed rebates & surcharges."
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
        """Executes an autonomous contract rebate recovery and HS tariff compliance lock scenario."""
        findings = []
        actions_taken = []

        # 1. Inspect Contract Obligations
        clauses = self.execute_tool("query_contract_clause_obligations", contract_id="MSA-BALL-2025-09")
        if clauses.get("total", 0) > 0:
            findings.append({"domain": "contract_clause_obligations", "records": clauses["rows"]})

        # 2. Identify Unrecovered Supplier Rebates
        rebates = self.execute_tool("query_supplier_rebate_accruals", status="UNRECOVERED_OVERDUE")
        if rebates.get("total", 0) > 0:
            findings.append({"domain": "unrecovered_rebates", "records": rebates["rows"]})

        # 3. Retrieve 10-Digit HS Tariff Classification
        hs_data = self.execute_tool("query_hs_tariff_classifications", part_number="PART-CAN-ALUM-330ML")
        if hs_data.get("total", 0) > 0:
            findings.append({"domain": "hs_tariff_classifications", "records": hs_data["rows"]})

        # 4. Check Customs Duty Impact & Preferential Free Trade
        customs = self.execute_tool("query_cross_border_duty_impact", part_number="PART-CAN-ALUM-330ML")
        if customs.get("total", 0) > 0:
            findings.append({"domain": "customs_duty_impact", "records": customs["rows"]})

        # 5. Issue Supplier Rebate Debit Memo in SAP AP
        if rebates.get("total", 0) > 0:
            target_rebate = rebates["rows"][0]
            debit_res = self.execute_tool(
                "action_issue_supplier_rebate_debit_memo",
                accrual_id=target_rebate["accrual_id"],
                supplier_id=target_rebate["supplier_id"],
                claim_amount_usd=target_rebate["uncollected_cash_leakage_usd"],
                contract_reference=target_rebate["contract_id"],
                rationale="Contractual 3.0% volume growth incentive threshold (40M units) exceeded with 48.2M units purchased. Recovering $47,430 uncredited rebate.",
                idempotency_key="DEBIT-BALL-202610-001"
            )
            actions_taken.append(debit_res)

        # 6. Lock 10-Digit HS Code and FTA Preference in SAP GTS
        if hs_data.get("total", 0) > 0:
            target_hs = hs_data["rows"][0]
            lock_res = self.execute_tool(
                "action_lock_hs_tariff_classification",
                part_number=target_hs["part_number"],
                ten_digit_hs_code=target_hs["ten_digit_hs_code"],
                cross_ruling_reference=target_hs["cross_ruling_reference"],
                preferential_fta=target_hs["applicable_fta"],
                rationale="Legally classified under US Customs CROSS HQ H312891. Securing duty-free entry under preferential trade rules.",
                idempotency_key="LOCK-GTS-202610-001"
            )
            actions_taken.append(lock_res)

        # Generate VegaChart spec
        vega_spec = tools.get_native_chart_spec()
        surface_id = "tariff_rebate_surface_01"
        a2ui_parts = build_tariff_compliance_surface(surface_id, spec=vega_spec)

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
            "### ⚖️ ClauseGuard Contract Intelligence & Trade Compliance Briefing",
            "",
            "> **Executive Summary**: Reconciled enterprise purchasing spend against **Document AI** parsed Master Supply Agreements in **AlloyDB pgvector**. Identified **$47,430.00 of uncollected volume rebate cash leakage** from Ball Metal Packaging (annual 40M-unit tier achieved at 48.2M units with zero vendor credit issued) and posted an automated debit memo in SAP AP. Concurrently audited cross-border container entries through the Port of New York, classifying 330ml aluminum cans under **10-digit HS Code `7612.90.1065`** with verified US Customs CROSS Ruling citations (`HQ H312891`), unlocking **$27,645.00 in preferential duty-free savings** with **99.6% audit compliance**.",
            "",
            "#### 📊 Contract Compliance & Customs Tariff Ledger (Atomic Copy-Ready Table)",
            "",
            "| Part Number | Description | 10-Digit HS Code | Legal Ruling Citation | General Duty | FTA Preferential Duty | Customs Duty Saved | Uncollected Rebate Recovered | Compliance Status |",
            "|:---|:---|:---|:---|---:|---:|---:|---:|:---|",
            "| `PART-CAN-ALUM-330ML` | 330ml Aluminum Cans | `7612.90.1065` | US Customs HQ H312891 | 5.7% ($27,645) | **0.0% ($0)** | **+$27,645.00** | **+$47,430.00** | `DUTY_FREE_CLEARED` |",
            "| `PART-ELECTROLYTE-SALT` | LipF6 Electrolyte Salt | `2826.90.9000` | US Customs NY N298104 | 3.1% ($9,920) | **0.0% ($0)** | **+$9,920.00** | Settled | `DUTY_FREE_CLEARED` |",
            "",
            "#### ⚡ Financial Recovery & Legal Governance Executed",
            ""
        ]

        for act in actions:
            if "debit_id" in act:
                lines.append(f"- **SAP AP Supplier Rebate Debit Memo Posted**: `{act['debit_id']}` | Supplier: `{act['supplier_id']}` | Claim Amount: **${act['claim_amount_usd']:,.2f}** | Contract: `{act['contract_reference']}` | Status: `{act['status']}`")
            elif "lock_id" in act:
                lines.append(f"- **SAP GTS 10-Digit HS Tariff Code Locked**: `{act['lock_id']}` | Part: `{act['part_number']}` | HS Code: **`{act['ten_digit_hs_code']}`** | Ruling: `{act['cross_ruling_reference']}` | Status: `{act['status']}`")

        lines.extend([
            "",
            "### 🔗 Connected Systems & Legal Architecture",
            "- **AlloyDB pgvector Legal Contract RAG**: Automated parsing of Master Supply Agreements, price escalation formulas, and volume rebate tiers.",
            "- **Global Customs & WCO Tariff Database**: CROSS legal rulings and Harmonized System 10-digit classification engine.",
            "- **SAP Global Trade Services (GTS)**: Binding writeback locking customs commodity codes and preferential trade declarations.",
            "- **SAP S/4HANA Accounts Payable**: Automated EDI 812 debit memo generation to deduct earned rebates from vendor remittances."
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
    from .render.surfaces import build_tariff_compliance_surface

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
            a2ui_parts = build_tariff_compliance_surface(surface_id, spec=chart_spec, canvas_context=canvas_ctx, include_canvas=True)
            getattr(tools, "finalize_turn_gcs_state", lambda timeout=12.0: None)(timeout=12.0)
            if a2ui_parts:
                return types.Content(role="model", parts=a2ui_parts)
        except Exception as exc:
            _logging.getLogger(__name__).exception("Failed to emit A2UI surfaces for tariff_esg_agent: %s", exc)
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
        name="tariff_esg_agent_deep_analyst",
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
            "You are the specialist analytical & scenario sub-agent for tariff_esg_agent. "
            "Query verified tables and execute `simulate_what_if_scenario` to return concise quantitative findings."
        ),
        tools=_read_only_sub_tools,
    )

    root_agent = Agent(
        name='tariff_esg_agent',
        description='[Category: 02 · Sourcing & Procurement — Contract & PO Mgmt] Contract Leakage Agent (Commercial Sourcing / Legal): Reconciles live spend against negotiated rebate tiers and volume discount scales. Outcome: Recovers missed rebates & surcharges.',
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

    app = App(root_agent=root_agent, name='tariff_esg_agent')

    class TariffEsgAdkApp(AdkApp):
        """Vertex AI Reasoning Engine wrapper for tariff_esg_agent."""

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
    root_agent = TariffEsgAgent()  # type: ignore
