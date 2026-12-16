// Canonical Supply Chain Pillars (DEPARTMENTS) & Cross-Pillar Executive Copilots

    /* 1. SIX CANONICAL VALUE STREAM PILLARS (20 SUB-PILLARS · 60 AGENTS · 60 PERSONAS) */
    const DEPARTMENTS = {
  "demand_sop": {
    "id": "demand_sop",
    "vNum": "01",
    "scorBadge": "01 \u00b7 PLANNING & STRATEGY",
    "name": "Planning & Strategy",
    "slideTitle": "Supply Chain Planning & Strategy",
    "fullName": "Pillar 01: Supply Chain Planning & Strategy",
    "spineTitle": "CORE PLANNING LIFECYCLE",
    "tagline": "Core Planning Lifecycle",
    "subtitle": "Demand signals and strategic S&OP alignment.",
    "slideSubtitle": "Agentic AI Value Stream: Autonomous sensing, promotional optimization, and executive consensus.",
    "color": "#2563eb",
    "watermarkType": "demand_wave",
    "horizon": "Tactical & Strategic Horizon (Weekly \u2013 24 Months)",
    "coreQuestion": "How do we sense market shifts early, optimize trade spend, reconcile plant bottlenecks in S&OP, and rationalize SKU portfolios?",
    "systems": "SAP IBP \u00b7 Blue Yonder Demand \u00b7 Anaplan \u00b7 Vertex AI TimesFM \u00b7 BigQuery \u00b7 AlloyDB",
    "solverSummary": "Vertex AI TimesFM Foundation Model + BigQuery ML Elasticity Solver + OR-Tools S&OP Consensus MILP + Gemini 3.1 Pro Executive Synthesis",
    "toilMetric": "Weeks of siloed forecast overrides & trade spend leakage",
    "toilBullets": [
      "Fragmented workflows across Demand Forecasting, Trade Promotion, S&OP / IBP, Portfolio & SKU",
      "Delayed exception detection due to batch ERP exports and manual spreadsheet reconciliation",
      "High operational toil preventing planners and operators from focusing on strategic exceptions"
    ],
    "impactMetric": "7\u201314d Earlier Demand Sensing & Rapid S&OP Consensus",
    "impactBullets": [
      "Demand Forecasting: Detects demand shifts 7\u201314 days earlier (Demand Sensing Agent)",
      "Trade Promotion: Prevents break-even trade leakage (Campaign & Price Elasticity Optimizer)",
      "S&OP / IBP: Highlights margin-dilutive imbalances (Consensus & Gap Agent)",
      "Portfolio & SKU: Unlocks tail working capital (SKU Pruning Agent)"
    ],
    "kpis": "Forecast Accuracy (WAPE) | Trade Promo ROI | S&OP Consensus Cycle | Portfolio Net Margin",
    "vcId": "f2f",
    "vcLabel": "Open Forecast-to-Fulfill (F2F) Process \u2192",
    "subPillars": [
      {
        "id": "demand_forecasting",
        "name": "Demand Forecasting",
        "color": "#2563eb",
        "icon": "\ud83d\udce1",
        "items": [
          {
            "agentId": "demand_sensing_agent",
            "agentName": "Demand Sensing Agent",
            "personaId": "demand_planner_forecaster",
            "personaName": "Demand Planner / Forecaster",
            "personaIcon": "\ud83d\udcc8",
            "desc": "Synthesizes POS velocity, weather anomalies, and macro trends.",
            "outcome": "Detects demand shifts 7\u201314 days earlier",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "cpfr_sync_agent",
            "agentName": "Forecast Reconciliation",
            "personaId": "commercial_planning_lead",
            "personaName": "Commercial Planning Lead",
            "personaIcon": "\ud83e\udd1d",
            "desc": "Identifies unmodeled drivers across eCommerce and retail channels.",
            "outcome": "Replaces black-box variance models",
            "buildTier": "Low-Code"
          },
          {
            "agentId": "npi_demand_profiler",
            "agentName": "NPI Demand Profiler",
            "personaId": "brand_innovation_mgr",
            "personaName": "Brand & Innovation Manager",
            "personaIcon": "\ud83d\ude80",
            "desc": "Matches launch packaging and attributes to historical lookalikes.",
            "outcome": "Cuts 90-day launch forecast errors",
            "buildTier": "Hybrid"
          }
        ]
      },
      {
        "id": "trade_promotion",
        "name": "Trade Promotion",
        "color": "#ea580c",
        "icon": "\ud83c\udff7\ufe0f",
        "items": [
          {
            "agentId": "promo_lift_simulator",
            "agentName": "Campaign & Price Elasticity Optimizer",
            "personaId": "trade_marketing_manager",
            "personaName": "Trade Marketing Manager",
            "personaIcon": "\ud83c\udfaf",
            "desc": "Simulates price elasticity, shelf lift, and incremental spend return.",
            "outcome": "Prevents break-even trade leakage",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "field_beat_distributor_sync_agent",
            "agentName": "JBP Negotiation Agent",
            "personaId": "key_account_manager",
            "personaName": "Key Account Manager (KAM)",
            "personaIcon": "\ud83d\udcbc",
            "desc": "Creates customized sell-in story decks and joint promotional calendars.",
            "outcome": "Aligns buyer margins and volume goals",
            "buildTier": "Low-Code"
          },
          {
            "agentId": "trade_scheme_claims_reconciler",
            "agentName": "Deduction Audit Agent",
            "personaId": "revenue_trade_finance_lead",
            "personaName": "Revenue / Trade Finance Lead",
            "personaIcon": "\ud83e\uddfe",
            "desc": "Audits scanned proof-of-performance circulars and invoices via OCR.",
            "outcome": "Resolves claim disputes in hours",
            "buildTier": "Low-Code"
          }
        ]
      },
      {
        "id": "sop_ibp",
        "name": "S&OP / IBP",
        "color": "#4f46e5",
        "icon": "\u2696\ufe0f",
        "items": [
          {
            "agentId": "sop_scenario_weaver",
            "agentName": "Consensus & Gap Agent",
            "personaId": "sop_supply_planning_dir",
            "personaName": "S&OP / Supply Planning Dir.",
            "personaIcon": "\ud83e\udded",
            "desc": "Reconciles unconstrained demand with factory plant bottleneck limits.",
            "outcome": "Highlights margin-dilutive imbalances",
            "buildTier": "High-Code"
          },
          {
            "agentId": "disruption_war_room_orchestrator",
            "agentName": "Digital War-Room Agent",
            "personaId": "supply_chain_vp_coo",
            "personaName": "Supply Chain VP / COO",
            "personaIcon": "\ud83d\udee1\ufe0f",
            "desc": "Evaluates co-packer shifts and allocation trade-offs during supply outages.",
            "outcome": "Rapid OTIF impact scenario brief",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "csco_control_tower_copilot",
            "agentName": "Executive Copilot",
            "personaId": "ibp_lead_chief_planning_off",
            "personaName": "IBP Lead / Chief Planning Off.",
            "personaIcon": "\ud83c\udfdb\ufe0f",
            "desc": "Generates pre-read decks and tracks sign-offs across cross-functional leads.",
            "outcome": "Reduces deck preparation by days",
            "buildTier": "Low-Code"
          }
        ]
      },
      {
        "id": "portfolio_sku",
        "name": "Portfolio & SKU",
        "color": "#059669",
        "icon": "\ud83e\udde9",
        "items": [
          {
            "agentId": "working_capital_cash_bridge",
            "agentName": "SKU Pruning Agent",
            "personaId": "category_manager_portfolio",
            "personaName": "Category Manager",
            "personaIcon": "\u2702\ufe0f",
            "desc": "Scores velocity, plant changeover cost, and shelf revenue yield.",
            "outcome": "Unlocks tail working capital",
            "buildTier": "Low-Code"
          },
          {
            "agentId": "eco_cutover_orchestrator",
            "agentName": "PIPO Run-Out Agent",
            "personaId": "lifecycle_materials_mgr",
            "personaName": "Lifecycle / Materials Mgr",
            "personaIcon": "\ud83d\udd04",
            "desc": "Orchestrates transition buffers to sync packaging and formulation cuts.",
            "outcome": "Eliminates stranded write-offs",
            "buildTier": "High-Code"
          },
          {
            "agentId": "network_twin_architect",
            "agentName": "Cost-to-Serve Diagnostic",
            "personaId": "commercial_finance_director",
            "personaName": "Commercial Finance Director",
            "personaIcon": "\ud83d\udcb9",
            "desc": "Calculates net-net margin across Club, Grocery, and eCommerce packs.",
            "outcome": "Re-engineers MOQ and pack rules",
            "buildTier": "High-Code"
          }
        ]
      }
    ],
    "personaIds": [
      "demand_planner_forecaster",
      "commercial_planning_lead",
      "brand_innovation_mgr",
      "trade_marketing_manager",
      "key_account_manager",
      "revenue_trade_finance_lead",
      "sop_supply_planning_dir",
      "supply_chain_vp_coo",
      "ibp_lead_chief_planning_off",
      "category_manager_portfolio",
      "lifecycle_materials_mgr",
      "commercial_finance_director"
    ],
    "agentIds": [
      "demand_sensing_agent",
      "cpfr_sync_agent",
      "npi_demand_profiler",
      "promo_lift_simulator",
      "field_beat_distributor_sync_agent",
      "trade_scheme_claims_reconciler",
      "sop_scenario_weaver",
      "disruption_war_room_orchestrator",
      "csco_control_tower_copilot",
      "working_capital_cash_bridge",
      "eco_cutover_orchestrator",
      "network_twin_architect"
    ],
    "flow": "Demand Forecasting \u2500\u2500\u25b6 Trade Promotion \u2500\u2500\u25b6 S&OP / IBP \u2500\u2500\u25b6 Portfolio & SKU"
  },
  "sourcing_procurement": {
    "id": "sourcing_procurement",
    "vNum": "02",
    "scorBadge": "02 \u00b7 SOURCING & PROCUREMENT",
    "name": "Sourcing & Procurement",
    "slideTitle": "Strategic Procurement",
    "fullName": "Pillar 02: Strategic Sourcing & Procurement",
    "spineTitle": "PROCUREMENT LIFECYCLE SPINE",
    "tagline": "Procurement Lifecycle Spine",
    "subtitle": "Tier vendor networks and EDI order routing.",
    "slideSubtitle": "Agentic AI Value Stream: Multi-tier risk sensing, dynamic should-costing, and autonomous PO execution.",
    "color": "#7c3aed",
    "watermarkType": "supplier_graph",
    "horizon": "Strategic & Operational Horizon",
    "coreQuestion": "How do we sense multi-tier vendor disruptions weeks ahead, negotiate with clean-sheet should-cost models, and automate PO & 3-way match execution?",
    "systems": "SAP Ariba \u00b7 Coupa \u00b7 Cloud Spanner Graph \u00b7 AlloyDB + pgvector \u00b7 CBOT / Platts \u00b7 EDI 855/856",
    "solverSummary": "Cloud Spanner Multi-Tier Graph Sentinel + Parametric Clean-Sheet Should-Cost Engine + Gemini Document AI 3-Way Match Reconciler",
    "toilMetric": "Manual vendor onboarding, blind RFP pricing & PO delay chasing",
    "toilBullets": [
      "Fragmented workflows across Supplier Network, Material & Packaging, Contract & PO Mgmt",
      "Delayed exception detection due to batch ERP exports and manual spreadsheet reconciliation",
      "High operational toil preventing planners and operators from focusing on strategic exceptions"
    ],
    "impactMetric": "2\u20133 Wk Early Risk Warning & ~70% Auto-Resolved PO Delays",
    "impactBullets": [
      "Supplier Network: 2\u20133 week advance disruption warning (Disruption Sensing Agent)",
      "Material & Packaging: Optimizes forward-contract windows (Commodity Index Advisor)",
      "Contract & PO Mgmt: Recovers missed rebates & surcharges (Contract Leakage Agent)"
    ],
    "kpis": "Supplier OTIF % | Purchase Price Variance (PPV) | Onboarding Cycle (<48h) | Rebate Leakage Recovery",
    "vcId": "s2p",
    "vcLabel": "Open Source-to-Pay (S2P) Process \u2192",
    "subPillars": [
      {
        "id": "supplier_network",
        "name": "Supplier Network",
        "color": "#e11d48",
        "icon": "\ud83d\udd78\ufe0f",
        "items": [
          {
            "agentId": "tier_n_risk_sentinel",
            "agentName": "Disruption Sensing Agent",
            "personaId": "procurement_dir_risk_mgr",
            "personaName": "Procurement Dir. / Risk Mgr",
            "personaIcon": "\ud83c\udf10",
            "desc": "Monitors multi-tier supply feeds, port delays, and vendor financials.",
            "outcome": "2\u20133 week advance disruption warning",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "supplier_quality_sentinel",
            "agentName": "Onboarding & Qual. Agent",
            "personaId": "procurement_operations_lead",
            "personaName": "Procurement Operations Lead",
            "personaIcon": "\ud83d\udccb",
            "desc": "Parses BRC/ISO audits, food-safety filings, and tax registrations.",
            "outcome": "Cuts onboarding from weeks to <48h",
            "buildTier": "Low-Code"
          },
          {
            "agentId": "carbon_scope3_ledger",
            "agentName": "ESG & Scope 3 Auditor",
            "personaId": "chief_sustainability_officer",
            "personaName": "Chief Sustainability Officer",
            "personaIcon": "\ud83c\udf3f",
            "desc": "Standardizes chain-of-custody certificates (RSPO/FSC) and packaging LCAs.",
            "outcome": "Automates Scope 3 disclosure audits",
            "buildTier": "Low-Code"
          }
        ]
      },
      {
        "id": "material_packaging",
        "name": "Material & Packaging",
        "color": "#d97706",
        "icon": "\ud83d\udce6",
        "items": [
          {
            "agentId": "commodity_index_advisor",
            "agentName": "Commodity Index Advisor",
            "personaId": "category_sourcing_mgr_direct",
            "personaName": "Category Sourcing Mgr (Direct)",
            "personaIcon": "\ud83d\udcca",
            "desc": "Correlates CBOT/Platts feedstocks with depletion to advise hedging.",
            "outcome": "Optimizes forward-contract windows",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "rfq_should_cost_agent",
            "agentName": "Dynamic Should-Cost Agent",
            "personaId": "strategic_sourcing_lead",
            "personaName": "Strategic Sourcing Lead",
            "personaIcon": "\ud83e\uddee",
            "desc": "Deconstructs packaging specs (resin weight, corrugate, conversion energy).",
            "outcome": "Fact-based margin leverage in RFPs",
            "buildTier": "High-Code"
          },
          {
            "agentId": "sustainable_packaging_agent",
            "agentName": "Sustainable Packaging Agent",
            "personaId": "packaging_rd_engineer",
            "personaName": "Packaging R&D Engineer",
            "personaIcon": "\ud83e\uddea",
            "desc": "Evaluates PCR resins and barrier materials against line runnability & taxes.",
            "outcome": "Mitigates EPR and landfill taxation",
            "buildTier": "Hybrid"
          }
        ]
      },
      {
        "id": "contract_po_mgmt",
        "name": "Contract & PO Mgmt",
        "color": "#4f46e5",
        "icon": "\ud83d\udcdc",
        "items": [
          {
            "agentId": "tariff_esg_agent",
            "agentName": "Contract Leakage Agent",
            "personaId": "commercial_sourcing_legal",
            "personaName": "Commercial Sourcing / Legal",
            "personaIcon": "\u2696\ufe0f",
            "desc": "Reconciles live spend against negotiated rebate tiers and volume discount scales.",
            "outcome": "Recovers missed rebates & surcharges",
            "buildTier": "Low-Code"
          },
          {
            "agentId": "master_data_leadtime_steward",
            "agentName": "PO Expediting Agent",
            "personaId": "buyer_procurement_coord",
            "personaName": "Buyer / Procurement Coord.",
            "personaIcon": "\u26a1",
            "desc": "Monitors EDI 855/856 delay feeds and orchestrates supplier split-shipments.",
            "outcome": "Resolves ~70% of standard PO delays",
            "buildTier": "Low-Code"
          },
          {
            "agentId": "three_way_match_dispute",
            "agentName": "Three-Way Match Dispute",
            "personaId": "accounts_payable_lead",
            "personaName": "Accounts Payable Lead",
            "personaIcon": "\ud83d\udcb3",
            "desc": "Diagnoses price/quantity discrepancies across POs, GRNs, and carrier invoices.",
            "outcome": "Prevents vendor holds & saves discounts",
            "buildTier": "Low-Code"
          }
        ]
      }
    ],
    "personaIds": [
      "procurement_dir_risk_mgr",
      "procurement_operations_lead",
      "chief_sustainability_officer",
      "category_sourcing_mgr_direct",
      "strategic_sourcing_lead",
      "packaging_rd_engineer",
      "commercial_sourcing_legal",
      "buyer_procurement_coord",
      "accounts_payable_lead"
    ],
    "agentIds": [
      "tier_n_risk_sentinel",
      "supplier_quality_sentinel",
      "carbon_scope3_ledger",
      "commodity_index_advisor",
      "rfq_should_cost_agent",
      "sustainable_packaging_agent",
      "tariff_esg_agent",
      "master_data_leadtime_steward",
      "three_way_match_dispute"
    ],
    "flow": "Supplier Network \u2500\u2500\u25b6 Material & Packaging \u2500\u2500\u25b6 Contract & PO Mgmt"
  },
  "manufacturing_prod": {
    "id": "manufacturing_prod",
    "vNum": "03",
    "scorBadge": "03 \u00b7 MANUFACTURING & PRODUCTION",
    "name": "Manufacturing & Production",
    "slideTitle": "Intelligent Shop Floor",
    "fullName": "Pillar 03: Intelligent Shop Floor \u2014 Manufacturing & Production",
    "spineTitle": "MANUFACTURING OPERATIONS LIFECYCLE",
    "tagline": "Manufacturing Operations Lifecycle",
    "subtitle": "Optimized runs and zero-defect QA protocols.",
    "slideSubtitle": "Agentic AI Value Stream: Autonomous scheduling, bottleneck diagnostics, and zero-defect QA.",
    "color": "#ea580c",
    "watermarkType": "plant_oee",
    "horizon": "Shift-Level Execution to Multi-Year CapEx Horizon",
    "coreQuestion": "How do we sequence runs to cut sanitation downtime, re-route WIP in under 3 minutes, balance co-packer margins, and release batches 60\u201380% faster?",
    "systems": "Siemens Opcenter \u00b7 Rockwell FactoryTalk \u00b7 SAP PP/QM \u00b7 Google OR-Tools CP-SAT \u00b7 Gemini Vision",
    "solverSummary": "OR-Tools CP-SAT Sequence & Washdown Minimizer + Real-Time WIP Disruption Re-Router + Gemini Multimodal Vision & Batch Record Auditor",
    "toilMetric": "Sanitation changeover losses, line halts & manual BPR review",
    "toilBullets": [
      "Fragmented workflows across Production Scheduling, Capacity Planning, Quality & Compliance",
      "Delayed exception detection due to batch ERP exports and manual spreadsheet reconciliation",
      "High operational toil preventing planners and operators from focusing on strategic exceptions"
    ],
    "impactMetric": "-15\u201325% Sanitation Downtime & 60\u201380% Faster Batch Release",
    "impactBullets": [
      "Production Scheduling: Cuts sanitation downtime by 15\u201325% (Changeover Optimizer)",
      "Capacity Planning: Flags facility constraints 3\u20136 mos out (Bottleneck Diagnostic)",
      "Quality & Compliance: Prevents full pallet scrap & holds (Visual Defect Triager)"
    ],
    "kpis": "Plant OEE % | Sanitation Changeover Hrs | Batch Release Cycle | First-Pass Yield (FPY)",
    "vcId": "f2f",
    "vcLabel": "Open Forecast-to-Fulfill (F2F) Process \u2192",
    "subPillars": [
      {
        "id": "production_scheduling",
        "name": "Production Scheduling",
        "color": "#ea580c",
        "icon": "\ud83d\uddd3\ufe0f",
        "items": [
          {
            "agentId": "finite_production_scheduler",
            "agentName": "Changeover Optimizer",
            "personaId": "master_production_scheduler",
            "personaName": "Master Production Scheduler",
            "personaIcon": "\ud83d\uddd3\ufe0f",
            "desc": "Sequences allergen, kosher, and packaging runs to minimize washdowns.",
            "outcome": "Cuts sanitation downtime by 15\u201325%",
            "buildTier": "High-Code"
          },
          {
            "agentId": "line_schedule_optimizer",
            "agentName": "Disruption Re-sequencer",
            "personaId": "shop_floor_shift_lead",
            "personaName": "Shop Floor / Shift Lead",
            "personaIcon": "\u2699\ufe0f",
            "desc": "Detects machine halts and re-routes perishable WIP to alternate lines.",
            "outcome": "Line reallocation in <3 minutes",
            "buildTier": "High-Code"
          },
          {
            "agentId": "labor_line_balancing_agent",
            "agentName": "Labor & Line Balancing",
            "personaId": "plant_operations_manager",
            "personaName": "Plant Operations Manager",
            "personaIcon": "\ud83d\udc77",
            "desc": "Maps shift skill certifications and fatigue constraints to line speeds.",
            "outcome": "Prevents certified skill bottlenecks",
            "buildTier": "High-Code"
          }
        ]
      },
      {
        "id": "capacity_planning",
        "name": "Capacity Planning",
        "color": "#2563eb",
        "icon": "\ud83c\udfed",
        "items": [
          {
            "agentId": "predictive_oee_sentinel",
            "agentName": "Bottleneck Diagnostic",
            "personaId": "supply_chain_ops_director",
            "personaName": "Supply Chain Ops Director",
            "personaIcon": "\ud83d\udd27",
            "desc": "Assesses CIP utilities, boiler loads, and cold storage holding limits.",
            "outcome": "Flags facility constraints 3\u20136 mos out",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "copacker_allocation_agent",
            "agentName": "Co-Packer Allocation",
            "personaId": "external_sourcing_cmo_lead",
            "personaName": "External Sourcing / CMO Lead",
            "personaIcon": "\ud83e\udd1d",
            "desc": "Models internal conversion costs against co-packer tolling agreements.",
            "outcome": "Optimizes net gross margin per case",
            "buildTier": "High-Code"
          },
          {
            "agentId": "capex_simulator_agent",
            "agentName": "CapEx Simulator",
            "personaId": "vp_manufacturing_engineering",
            "personaName": "VP Manufacturing Engineering",
            "personaIcon": "\ud83c\udfd7\ufe0f",
            "desc": "Simulates multi-year volume trends to test high-speed line expansions.",
            "outcome": "Delivers defensible board CapEx ROI",
            "buildTier": "High-Code"
          }
        ]
      },
      {
        "id": "quality_compliance",
        "name": "Quality & Compliance",
        "color": "#e11d48",
        "icon": "\ud83d\udd2c",
        "items": [
          {
            "agentId": "inline_yield_guardian",
            "agentName": "Visual Defect Triager",
            "personaId": "qa_manager_line_inspector",
            "personaName": "QA Manager / Line Inspector",
            "personaIcon": "\ud83d\udcf7",
            "desc": "Inspects high-speed video frames for crimped seals, lot codes, and labels.",
            "outcome": "Prevents full pallet scrap & holds",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "batch_record_auditor",
            "agentName": "Batch Record Auditor",
            "personaId": "regulatory_compliance_lead",
            "personaName": "Regulatory Compliance Lead",
            "personaIcon": "\ud83d\udcd1",
            "desc": "Parses BPR and COA documents to flag pasteurization & CCP deviations.",
            "outcome": "60\u201380% faster batch release review",
            "buildTier": "Low-Code"
          },
          {
            "agentId": "scrap_defect_root_cause_agent",
            "agentName": "RCA & CAPA Copilot",
            "personaId": "continuous_improvement_lead",
            "personaName": "Continuous Improvement Lead",
            "personaIcon": "\ud83c\udfaf",
            "desc": "Correlates consumer complaints with ingredient lots and machine telemetry.",
            "outcome": "Speeds 5-Why investigation closures",
            "buildTier": "Hybrid"
          }
        ]
      }
    ],
    "personaIds": [
      "master_production_scheduler",
      "shop_floor_shift_lead",
      "plant_operations_manager",
      "supply_chain_ops_director",
      "external_sourcing_cmo_lead",
      "vp_manufacturing_engineering",
      "qa_manager_line_inspector",
      "regulatory_compliance_lead",
      "continuous_improvement_lead"
    ],
    "agentIds": [
      "finite_production_scheduler",
      "line_schedule_optimizer",
      "labor_line_balancing_agent",
      "predictive_oee_sentinel",
      "copacker_allocation_agent",
      "capex_simulator_agent",
      "inline_yield_guardian",
      "batch_record_auditor",
      "scrap_defect_root_cause_agent"
    ],
    "flow": "Production Scheduling \u2500\u2500\u25b6 Capacity Planning \u2500\u2500\u25b6 Quality & Compliance"
  },
  "inventory_warehouse": {
    "id": "inventory_warehouse",
    "vNum": "04",
    "scorBadge": "04 \u00b7 INVENTORY & WAREHOUSING",
    "name": "Inventory & Warehousing",
    "slideTitle": "Dynamic Fulfillment",
    "fullName": "Pillar 04: Dynamic Fulfillment \u2014 Inventory & Warehousing",
    "spineTitle": "INVENTORY & DC LIFECYCLE SPINE",
    "tagline": "Inventory & DC Lifecycle Spine",
    "subtitle": "Multi-node staging and enterprise visibility.",
    "slideSubtitle": "Agentic AI Value Stream: Multi-echelon positioning, automated DC execution, and omnichannel flow.",
    "color": "#0284c7",
    "watermarkType": "conveyor_rack",
    "horizon": "Weekly Multi-Echelon Positioning to Real-Time DC Floor Execution",
    "coreQuestion": "How do we cut working capital 10\u201318% across echelons, reduce DC picker transit time 15\u201330%, and eliminate phantom inventory & split shipments?",
    "systems": "SAP IBP MEIO \u00b7 Manhattan Active WMS \u00b7 Blue Yonder WMS \u00b7 Cloud Spanner \u00b7 Google OR-Tools",
    "solverSummary": "Stochastic Multi-Echelon Safety Stock Solver + Co-Pick Affinity 3D Slotting Optimizer + Sub-50ms Spanner SFS/BOPIS Order Sourcing Engine",
    "toilMetric": "Excess safety stock buffers, slow dock turnaround & phantom stock",
    "toilBullets": [
      "Fragmented workflows across Positioning & Optimization, Warehouse Operations, Omnichannel Visibility",
      "Delayed exception detection due to batch ERP exports and manual spreadsheet reconciliation",
      "High operational toil preventing planners and operators from focusing on strategic exceptions"
    ],
    "impactMetric": "-10\u201318% Working Capital & -15\u201330% Picker Transit Time",
    "impactBullets": [
      "Positioning & Optimization: Cuts working capital by 10\u201318% (Safety Stock Agent)",
      "Warehouse Operations: Reduces picker transit time by 15\u201330% (Dynamic Slotting Agent)",
      "Omnichannel Visibility: Triggers targeted floor cycle counts (Phantom Inventory Sensor)"
    ],
    "kpis": "Days Inventory Outstanding (DIO) | Picker Transit Time | Dock-to-Stock Turnaround | SFS Split Rate",
    "vcId": "p2r",
    "vcLabel": "Open Plan-to-Recovery (P2R) Process \u2192",
    "subPillars": [
      {
        "id": "positioning_optimization",
        "name": "Positioning & Optimization",
        "color": "#0284c7",
        "icon": "\ud83c\udf10",
        "items": [
          {
            "agentId": "meio_safety_stock_agent",
            "agentName": "Safety Stock Agent",
            "personaId": "inventory_optimization_lead",
            "personaName": "Inventory Optimization Lead",
            "personaIcon": "\ud83d\udcca",
            "desc": "Recalibrates multi-echelon buffers using live lead-time and demand variance.",
            "outcome": "Cuts working capital by 10\u201318%",
            "buildTier": "High-Code"
          },
          {
            "agentId": "slob_disposition_agent",
            "agentName": "SLOB Disposition Agent",
            "personaId": "inventory_controller_buyer",
            "personaName": "Inventory Controller / Buyer",
            "personaIcon": "\u23f3",
            "desc": "Analyzes shelf-life risk and triggers promotional bundles or liquidations.",
            "outcome": "Prevents expired stock write-offs",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "crossdock_transfer_orchestrator",
            "agentName": "Inter-Facility Rebalancer",
            "personaId": "replenishment_planner",
            "personaName": "Replenishment Planner",
            "personaIcon": "\ud83d\udd04",
            "desc": "Generates automated inter-DC and store transfers to balance localized gluts.",
            "outcome": "Eliminates regional out-of-stocks",
            "buildTier": "High-Code"
          }
        ]
      },
      {
        "id": "warehouse_operations",
        "name": "Warehouse Operations",
        "color": "#d97706",
        "icon": "\ud83c\udfd7\ufe0f",
        "items": [
          {
            "agentId": "warehouse_slotting_agent",
            "agentName": "Dynamic Slotting Agent",
            "personaId": "dc_operations_mgr",
            "personaName": "DC Operations Mgr / IE Lead",
            "personaIcon": "\ud83d\udce6",
            "desc": "Evaluates co-pick affinity matrices to recommend fast-pick zone re-slotting.",
            "outcome": "Reduces picker transit time by 15\u201330%",
            "buildTier": "High-Code"
          },
          {
            "agentId": "dock_to_stock_agent",
            "agentName": "Dock-to-Stock Agent",
            "personaId": "inbound_receiving_supervisor",
            "personaName": "Inbound Receiving Supervisor",
            "personaIcon": "\ud83d\ude9b",
            "desc": "Parses scanned BOLs and pallet photos to reconcile open ASN variances.",
            "outcome": "Dock turnaround in minutes vs. hours",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "wave_fulfillment_copilot",
            "agentName": "Wave Fulfillment Copilot",
            "personaId": "dc_shift_floor_lead",
            "personaName": "DC Shift Floor Lead",
            "personaIcon": "\u26a1",
            "desc": "Balances picker lines dynamically to protect carrier pickup cutoff times.",
            "outcome": "Prevents missed dispatch windows (OTIF)",
            "buildTier": "High-Code"
          }
        ]
      },
      {
        "id": "omnichannel_visibility",
        "name": "Omnichannel Visibility",
        "color": "#4f46e5",
        "icon": "\ud83c\udfea",
        "items": [
          {
            "agentId": "planogram_merchandising_vision_auditor",
            "agentName": "Phantom Inventory Sensor",
            "personaId": "store_operations_omni_lead",
            "personaName": "Store Operations / Omni Lead",
            "personaIcon": "\ud83d\udc41\ufe0f",
            "desc": "Identifies shrinkage anomalies when on-hand stock stops scanning at POS.",
            "outcome": "Triggers targeted floor cycle counts",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "atp_order_promising_agent",
            "agentName": "Omnichannel Order Promising (ATP) Agent",
            "personaId": "omnichannel_fulfillment_dir",
            "personaName": "Omnichannel Fulfillment Dir.",
            "personaIcon": "\ud83d\uded2",
            "desc": "Selects lowest-cost fulfillment nodes based on store labor and parcel zones.",
            "outcome": "Lowers parcel costs & split rates",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "returns_triage_agent",
            "agentName": "Returns Triage Agent",
            "personaId": "reverse_logistics_lead_wh",
            "personaName": "Reverse Logistics Lead",
            "personaIcon": "\u21a9\ufe0f",
            "desc": "Evaluates item condition scans to triage restock, vendor return, or liquidation.",
            "outcome": "Restocks sellable returns within 24h",
            "buildTier": "Hybrid"
          }
        ]
      }
    ],
    "personaIds": [
      "inventory_optimization_lead",
      "inventory_controller_buyer",
      "replenishment_planner",
      "dc_operations_mgr",
      "inbound_receiving_supervisor",
      "dc_shift_floor_lead",
      "store_operations_omni_lead",
      "omnichannel_fulfillment_dir",
      "reverse_logistics_lead_wh"
    ],
    "agentIds": [
      "meio_safety_stock_agent",
      "slob_disposition_agent",
      "crossdock_transfer_orchestrator",
      "warehouse_slotting_agent",
      "dock_to_stock_agent",
      "wave_fulfillment_copilot",
      "planogram_merchandising_vision_auditor",
      "atp_order_promising_agent",
      "returns_triage_agent"
    ],
    "flow": "Positioning & Optimization \u2500\u2500\u25b6 Warehouse Operations \u2500\u2500\u25b6 Omnichannel Visibility"
  },
  "logistics_fleet": {
    "id": "logistics_fleet",
    "vNum": "05",
    "scorBadge": "05 \u00b7 DISTRIBUTION & LOGISTICS",
    "name": "Distribution & Logistics",
    "slideTitle": "End-to-End Fulfillment",
    "fullName": "Pillar 05: End-to-End Fulfillment \u2014 Distribution & Logistics",
    "spineTitle": "LOGISTICS FULFILLMENT LIFECYCLE",
    "tagline": "Logistics Fulfillment Lifecycle",
    "subtitle": "Store replenishment and last-mile dispatch.",
    "slideSubtitle": "Agentic AI Value Stream: Freight consolidation, store-ready replenishment, and dynamic routing.",
    "color": "#059669",
    "watermarkType": "corridor_lifo",
    "horizon": "Real-Time Linehaul, Store Replenishment & Last-Mile Execution",
    "coreQuestion": "How do we consolidate LTLs into high-cube FTLs, build aisle-aligned store pallets, drop failed deliveries 30\u201345%, and audit freight bills automatically?",
    "systems": "Oracle OTM \u00b7 Blue Yonder TMS \u00b7 Google Maps Platform (Routes & Fleet Engine) \u00b7 Reefer IoT \u00b7 Carrier EDI 204/214/210",
    "solverSummary": "3D Cube & Axle-Weight Consolidation Solver + Planogram-Aligned Pallet Sequencer + Google Maps Dynamic Rerouter & Rate-Card Broker",
    "toilMetric": "Under-filled trailers, store backroom congestion & spot freight spikes",
    "toilBullets": [
      "Fragmented workflows across First & Mid-Mile, Store Replenishment, Last-Mile Delivery, Route & Carrier",
      "Delayed exception detection due to batch ERP exports and manual spreadsheet reconciliation",
      "High operational toil preventing planners and operators from focusing on strategic exceptions"
    ],
    "impactMetric": "+12\u201318% Trailer Fill & -30\u201345% Failed Last-Mile Deliveries",
    "impactBullets": [
      "First & Mid-Mile: 12\u201318% higher trailer fill rate (Load Consolidation)",
      "Store Replenishment: Cuts store stocking labor by 20\u201335% (Load & Pallet Sequence Optimizer)",
      "Last-Mile Delivery: Drops failed deliveries by 30\u201345% (Geocoding Intelligence)",
      "Route & Carrier: Cuts fleet fuel usage by 6\u201310% (Dynamic Rerouter)"
    ],
    "kpis": "Trailer Cube Fill % | Store Stocking Labor | On-Time Window Compliance (98%+) | Freight Bill Audit Savings",
    "vcId": "o2d",
    "vcLabel": "Open Order-to-Delivery (O2D) Process \u2192",
    "subPillars": [
      {
        "id": "first_mid_mile",
        "name": "First & Mid-Mile",
        "color": "#2563eb",
        "icon": "\ud83d\ude9b",
        "items": [
          {
            "agentId": "load_consolidation_agent",
            "agentName": "Load Consolidation",
            "personaId": "transport_planner_inbound_mgr",
            "personaName": "Transport Planner / Inbound Mgr",
            "personaIcon": "\ud83d\udcd0",
            "desc": "Consolidates vendor LTLs into multi-stop FTL linehauls via cube & weight modeling.",
            "outcome": "12\u201318% higher trailer fill rate",
            "buildTier": "High-Code"
          },
          {
            "agentId": "yard_dock_sequencer",
            "agentName": "Yard Disruption Agent",
            "personaId": "yard_master_plant_logistics",
            "personaName": "Yard Master / Plant Logistics",
            "personaIcon": "\ud83d\udea7",
            "desc": "Parses GPS & gate feeds to flag delays and reassign dock staging doors dynamically.",
            "outcome": "Eliminates demurrage & line starvation",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "cold_chain_auditor",
            "agentName": "Cold-Chain Auditor",
            "personaId": "cold_chain_qa_logistics_dir",
            "personaName": "Cold Chain QA / Logistics Dir.",
            "personaIcon": "\u2744\ufe0f",
            "desc": "Analyzes reefer IoT telemetry to flag thermal excursions and file carrier claims.",
            "outcome": "Prevents perishable food spoilage",
            "buildTier": "Hybrid"
          }
        ]
      },
      {
        "id": "store_replenishment",
        "name": "Store Replenishment",
        "color": "#d97706",
        "icon": "\ud83c\udfea",
        "items": [
          {
            "agentId": "aisle_aligned_pallet_agent",
            "agentName": "Load & Pallet Sequence Optimizer",
            "personaId": "outbound_lead_industrial_eng",
            "personaName": "Outbound Lead / Industrial Eng.",
            "personaIcon": "\ud83e\uddf1",
            "desc": "Sequences DC pick waves to match individual store planograms and shelf layouts.",
            "outcome": "Cuts store stocking labor by 20\u201335%",
            "buildTier": "High-Code"
          },
          {
            "agentId": "store_capacity_agent",
            "agentName": "Node & Receiving Capacity Agent",
            "personaId": "store_replenishment_lead",
            "personaName": "Store Replenishment Lead",
            "personaIcon": "\ud83c\udfec",
            "desc": "Throttles push replenishment based on store backroom limits and live POS velocity.",
            "outcome": "Reduces backroom stock by 25%",
            "buildTier": "High-Code"
          },
          {
            "agentId": "port_drayage_orchestrator",
            "agentName": "Curfew Orchestrator",
            "personaId": "retail_logistics_dispatcher",
            "personaName": "Retail Logistics Dispatcher",
            "personaIcon": "\ud83d\udd50",
            "desc": "Coordinates municipal delivery curfews and store dock shift schedules dynamically.",
            "outcome": "98%+ on-time store window compliance",
            "buildTier": "Hybrid"
          }
        ]
      },
      {
        "id": "last_mile_delivery",
        "name": "Last-Mile Delivery",
        "color": "#059669",
        "icon": "\ud83d\udccd",
        "items": [
          {
            "agentId": "geocoding_intelligence_agent",
            "agentName": "Geocoding Intelligence",
            "personaId": "last_mile_operations_lead",
            "personaName": "Last-Mile Operations Lead",
            "personaIcon": "\ud83d\uddfa\ufe0f",
            "desc": "Interprets gate codes, apartment delivery notes, and aerial imagery to guide drivers.",
            "outcome": "Drops failed deliveries by 30\u201345%",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "multimodal_mode_shift_agent",
            "agentName": "Courier Allocation",
            "personaId": "ecommerce_logistics_dir",
            "personaName": "E-Commerce Logistics Dir.",
            "personaIcon": "\ud83d\udce6",
            "desc": "Routes parcels dynamically across internal fleet, 3PL, and gig couriers by rate card.",
            "outcome": "Lowers last-mile cost by 8\u201314%",
            "buildTier": "High-Code"
          },
          {
            "agentId": "otif_penalty_shield",
            "agentName": "Delivery Exception Copilot",
            "personaId": "customer_support_ops_lead",
            "personaName": "Customer Support Ops Lead",
            "personaIcon": "\ud83d\udcac",
            "desc": "Detects en-route exceptions and updates customers proactively with reschedule links.",
            "outcome": "Decreases WISMO calls by up to 60%",
            "buildTier": "Low-Code"
          }
        ]
      },
      {
        "id": "route_carrier",
        "name": "Route & Carrier",
        "color": "#4f46e5",
        "icon": "\ud83e\udded",
        "items": [
          {
            "agentId": "fleetflow_dispatch",
            "agentName": "Dynamic Rerouter",
            "personaId": "fleet_dispatcher_central_ops",
            "personaName": "Fleet Dispatcher / Central Ops",
            "personaIcon": "\ud83d\ude9a",
            "desc": "Recalculates multi-stop routes using live Google Maps traffic, radar, and bridge limits.",
            "outcome": "Cuts fleet fuel usage by 6\u201310%",
            "buildTier": "High-Code"
          },
          {
            "agentId": "freight_control_tower",
            "agentName": "Routing Guide Compliance",
            "personaId": "transport_procurement_lead",
            "personaName": "Transport Procurement Lead",
            "personaIcon": "\ud83d\udccb",
            "desc": "Tracks carrier tender acceptance & OTIF to reprioritize waterfall routing guides.",
            "outcome": "Reduces spot freight by 15\u201320%",
            "buildTier": "Low-Code"
          },
          {
            "agentId": "freight_bill_audit_agent",
            "agentName": "Freight Bill Audit Agent",
            "personaId": "freight_controller_claims",
            "personaName": "Freight Controller / Claims",
            "personaIcon": "\ud83e\uddfe",
            "desc": "Extracts signed PODs and rate contracts via OCR to audit accessorial surcharges.",
            "outcome": "Captures 3\u20137% in overbilled fees",
            "buildTier": "Low-Code"
          }
        ]
      }
    ],
    "personaIds": [
      "transport_planner_inbound_mgr",
      "yard_master_plant_logistics",
      "cold_chain_qa_logistics_dir",
      "outbound_lead_industrial_eng",
      "store_replenishment_lead",
      "retail_logistics_dispatcher",
      "last_mile_operations_lead",
      "ecommerce_logistics_dir",
      "customer_support_ops_lead",
      "fleet_dispatcher_central_ops",
      "transport_procurement_lead",
      "freight_controller_claims"
    ],
    "agentIds": [
      "load_consolidation_agent",
      "yard_dock_sequencer",
      "cold_chain_auditor",
      "aisle_aligned_pallet_agent",
      "store_capacity_agent",
      "port_drayage_orchestrator",
      "geocoding_intelligence_agent",
      "multimodal_mode_shift_agent",
      "otif_penalty_shield",
      "fleetflow_dispatch",
      "freight_control_tower",
      "freight_bill_audit_agent"
    ],
    "flow": "First & Mid-Mile \u2500\u2500\u25b6 Store Replenishment \u2500\u2500\u25b6 Last-Mile Delivery \u2500\u2500\u25b6 Route & Carrier"
  },
  "circular_enable": {
    "id": "circular_enable",
    "vNum": "06",
    "scorBadge": "06 \u00b7 RETURNS & REVERSE LOGISTICS",
    "name": "Returns & Reverse Logistics",
    "slideTitle": "Circularity & Value Recovery",
    "fullName": "Pillar 06: Circularity & Value Recovery \u2014 Returns & Reverse Logistics",
    "spineTitle": "REVERSE VALUE STREAM LIFECYCLE",
    "tagline": "Reverse Value Stream Lifecycle",
    "subtitle": "Triage inspection and upstream defect loops.",
    "slideSubtitle": "Agentic AI Value Stream: Smart return triage, markdown optimization, and asset reclamation.",
    "color": "#e11d48",
    "watermarkType": "circular_loop",
    "horizon": "Continuous Reverse Value Stream & Circularity Governance",
    "coreQuestion": "How do we stop returns fraud, optimize keep-it vs. reverse freight, prevent perishable expiry waste, and reclaim reusable pallets & totes?",
    "systems": "SAP Claims & Returns \u00b7 Loop RMA \u00b7 ESL Dynamic Pricing \u00b7 RFID Portal Readers \u00b7 CHEP/PECO Ledger \u00b7 BigQuery",
    "solverSummary": "Gemini Vision Return Fraud & RTI Inspector + Keep-It Salvage Margin Solver + Dynamic DTE Markdown Engine + Milk-Run Backhaul CVRPTW",
    "toilMetric": "Return fraud abuse, perishable landfill scrap & lost pallet fines",
    "toilBullets": [
      "Fragmented workflows across Returns & Claims Mgmt, Expiry & Markdowns, Pallet & Tote Reclamation",
      "Delayed exception detection due to batch ERP exports and manual spreadsheet reconciliation",
      "High operational toil preventing planners and operators from focusing on strategic exceptions"
    ],
    "impactMetric": "-25\u201340% Return Fraud & -20\u201335% Perishable Scrap",
    "impactBullets": [
      "Returns & Claims Mgmt: Cuts returns fraud abuse by 25\u201340% (Return Fraud Sentinel)",
      "Expiry & Markdowns: Cuts perishable scrap by 20\u201335% (Shelf-Life & Dynamic Pricing Agent)",
      "Pallet & Tote Reclamation: Eliminates 30% in non-return fee fines (RTI Balance Reconciler)"
    ],
    "kpis": "Net Return Cost Reduction % | Perishable Scrap % | RTI Non-Return Fines | Backhaul Fill Rate %",
    "vcId": "p2r",
    "vcLabel": "Open Plan-to-Recovery (P2R) Process \u2192",
    "subPillars": [
      {
        "id": "returns_claims_mgmt",
        "name": "Returns & Claims Mgmt",
        "color": "#059669",
        "icon": "\ud83d\udee1\ufe0f",
        "items": [
          {
            "agentId": "reverse_rma_optimizer",
            "agentName": "Return Fraud Sentinel",
            "personaId": "reverse_logistics_fraud_lead",
            "personaName": "Reverse Logistics / Fraud Lead",
            "personaIcon": "\ud83d\udd0d",
            "desc": "Analyzes item photos and packaging video feeds to detect wear or swapped tags.",
            "outcome": "Cuts returns fraud abuse by 25\u201340%",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "keep_it_routing_advisor",
            "agentName": "Keep-It & Routing Advisor",
            "personaId": "customer_experience_cx_lead",
            "personaName": "Customer Experience (CX) Lead",
            "personaIcon": "\ud83d\udc9d",
            "desc": "Evaluates salvage margins vs reverse freight to determine keep-it instant refunds.",
            "outcome": "Lowers net return costs by 15\u201322%",
            "buildTier": "High-Code"
          },
          {
            "agentId": "osd_freight_claims_agent",
            "agentName": "OS&D Freight Claims",
            "personaId": "claims_specialist_controller",
            "personaName": "Claims Specialist / Controller",
            "personaIcon": "\ud83d\udcd1",
            "desc": "Reconciles eBOLs, dock damage logs, and carrier contracts to auto-file disputes.",
            "outcome": "Resolves carrier claims in <72 hours",
            "buildTier": "Low-Code"
          }
        ]
      },
      {
        "id": "expiry_markdowns",
        "name": "Expiry & Markdowns",
        "color": "#d97706",
        "icon": "\ud83c\udff7\ufe0f",
        "items": [
          {
            "agentId": "dynamic_markdown_agent",
            "agentName": "Shelf-Life & Dynamic Pricing Agent",
            "personaId": "merchandising_store_ops_mgr",
            "personaName": "Merchandising / Store Ops Mgr",
            "personaIcon": "\ud83c\udff7\ufe0f",
            "desc": "Correlates days-to-expiry (DTE) with sales velocity to trigger ESL shelf price cuts.",
            "outcome": "Cuts perishable scrap by 20\u201335%",
            "buildTier": "Hybrid"
          },
          {
            "agentId": "short_dated_redistributor",
            "agentName": "Short-Dated Redistributor",
            "personaId": "inventory_disposition_lead",
            "personaName": "Inventory Disposition Lead",
            "personaIcon": "\ud83d\udce6",
            "desc": "Matches near-date DC lots with discounters or food banks before acceptance cutoffs.",
            "outcome": "Diverts bulk perishables from landfill",
            "buildTier": "High-Code"
          },
          {
            "agentId": "food_waste_esg_copilot",
            "agentName": "Spoilage, Scrap & ESG Recovery Copilot",
            "personaId": "cso_circular_lead",
            "personaName": "Chief Sustainability Officer",
            "personaIcon": "\ud83c\udf31",
            "desc": "Aggregates store shrink and organic haul logs to generate audited GHG diversion filings.",
            "outcome": "Automates annual circularity reporting",
            "buildTier": "Low-Code"
          }
        ]
      },
      {
        "id": "pallet_tote_reclamation",
        "name": "Pallet & Tote Reclamation",
        "color": "#4f46e5",
        "icon": "\u267b\ufe0f",
        "items": [
          {
            "agentId": "rti_balance_reconciler",
            "agentName": "RTI Balance Reconciler",
            "personaId": "asset_recovery_rti_manager",
            "personaName": "Asset Recovery / RTI Manager",
            "personaIcon": "\ud83d\udd04",
            "desc": "Reconciles RFID portal scans with CHEP/PECO statements to detect hoarding nodes.",
            "outcome": "Eliminates 30% in non-return fee fines",
            "buildTier": "Low-Code"
          },
          {
            "agentId": "intermodal_rail_linehaul_agent",
            "agentName": "Milk-Run Consolidation",
            "personaId": "reverse_transport_planner",
            "personaName": "Reverse Transport Planner",
            "personaIcon": "\ud83d\ude9b",
            "desc": "Schedules dynamic backhauls to collect empty roll cages and RPCs from retail stores.",
            "outcome": "Boosts backhaul fill rate by 25\u201340%",
            "buildTier": "High-Code"
          },
          {
            "agentId": "sanitation_health_agent",
            "agentName": "Sanitation & Health Agent",
            "personaId": "packaging_qa_food_safety",
            "personaName": "Packaging QA / Food Safety",
            "personaIcon": "\ud83e\uddfc",
            "desc": "Inspects return photos and wash logs for structural fatigue and chemical compliance.",
            "outcome": "Extends reusable lifecycle by 15\u201320%",
            "buildTier": "Hybrid"
          }
        ]
      }
    ],
    "personaIds": [
      "reverse_logistics_fraud_lead",
      "customer_experience_cx_lead",
      "claims_specialist_controller",
      "merchandising_store_ops_mgr",
      "inventory_disposition_lead",
      "cso_circular_lead",
      "asset_recovery_rti_manager",
      "reverse_transport_planner",
      "packaging_qa_food_safety"
    ],
    "agentIds": [
      "reverse_rma_optimizer",
      "keep_it_routing_advisor",
      "osd_freight_claims_agent",
      "dynamic_markdown_agent",
      "short_dated_redistributor",
      "food_waste_esg_copilot",
      "rti_balance_reconciler",
      "intermodal_rail_linehaul_agent",
      "sanitation_health_agent"
    ],
    "flow": "Returns & Claims Mgmt \u2500\u2500\u25b6 Expiry & Markdowns \u2500\u2500\u25b6 Pallet & Tote Reclamation"
  }
};

    Object.defineProperty(DEPARTMENTS, 'sourcing_risk', { get: () => DEPARTMENTS.sourcing_procurement, enumerable: false, configurable: true });
    Object.defineProperty(DEPARTMENTS, 'inventory_meio', { get: () => DEPARTMENTS.inventory_warehouse, enumerable: false, configurable: true });
    Object.defineProperty(DEPARTMENTS, 'warehousing_qa', { get: () => DEPARTMENTS.inventory_warehouse, enumerable: false, configurable: true });
    Object.defineProperty(DEPARTMENTS, 'warehouse_intralogistics', { get: () => DEPARTMENTS.inventory_warehouse, enumerable: false, configurable: true });
    Object.defineProperty(DEPARTMENTS, 'trade_mkt_dist', { get: () => DEPARTMENTS.logistics_fleet, enumerable: false, configurable: true });
    Object.defineProperty(DEPARTMENTS, 'reverse_risk_esg', { get: () => DEPARTMENTS.circular_enable, enumerable: false, configurable: true });
    Object.defineProperty(DEPARTMENTS, 'reverse_logistics_esg', { get: () => DEPARTMENTS.circular_enable, enumerable: false, configurable: true });

    function getDeptMeta(deptId) {
      if (DEPARTMENTS[deptId]) return DEPARTMENTS[deptId];
      if (deptId === 'sourcing_risk' && DEPARTMENTS.sourcing_procurement) return DEPARTMENTS.sourcing_procurement;
      if (deptId === 'inventory_warehouse' && DEPARTMENTS.inventory_warehouse) return DEPARTMENTS.inventory_warehouse;
      if (deptId === 'circular_enable' && DEPARTMENTS.circular_enable) return DEPARTMENTS.circular_enable;
      return DEPARTMENTS.demand_sop || Object.values(DEPARTMENTS)[0] || {
        id: deptId || 'pillar',
        name: 'Supply Chain',
        color: '#2563eb',
        scorBadge: '01 · PILLAR',
        watermarkType: 'demand_wave',
        subPillars: [],
        personaIds: [],
        agentIds: []
      };
    }

    /* 4 CROSS-PILLAR EXECUTIVE COPILOTS */
    const UNIVERSAL_AGENT_IDS = [
      'csco_control_tower_copilot',
      'disruption_war_room_orchestrator',
      'master_data_leadtime_steward',
      'working_capital_cash_bridge'
    ];
