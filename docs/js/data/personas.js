// Supply Chain Personas Roster (PERSONAS)

    /* 2. SUPPLY CHAIN PERSONAS ROSTER (60 ROLES ACROSS 6 PILLARS & 20 SUB-PILLARS) */
    const PERSONAS = {
  "demand_planner_forecaster": {
    "id": "demand_planner_forecaster",
    "deptId": "demand_sop",
    "subPillarId": "demand_forecasting",
    "subPillarName": "Demand Forecasting",
    "subPillarColor": "#2563eb",
    "icon": "\ud83d\udcc8",
    "name": "Demand Planner / Forecaster",
    "role": "Demand Forecasting \u00b7 Planning & Strategy",
    "mandate": "Leads demand forecasting across Planning & Strategy: synthesizes pos velocity, weather anomalies, and macro trends.",
    "summary": "Responsible for developing the enterprise baseline consensus demand forecast across all commercial channels and product lines. Synthesizes retail point-of-sale velocity, promotional calendars, channel inventory, and macro demand drivers to provide manufacturing, procurement, and logistics with a single synchronized build plan.",
    "focusAreas": [
      "Demand Forecasting",
      "Demand Sensing Agent",
      "Detects demand shifts 7\u201314 days earlier",
      "Planning & Strategy"
    ],
    "headlineStat": "-28% Forecast Error",
    "headlineLabel": "Forecast Accuracy Impact",
    "timeSaved": "-28% Forecast Error",
    "toilHoursBefore": "38% SKU WAPE",
    "toilHoursAfter": "24% Sensed WAPE",
    "primaryAgentId": "demand_sensing_agent",
    "agentIds": [
      "demand_sensing_agent",
      "cpfr_sync_agent",
      "npi_demand_profiler"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Demand Forecasting: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "30d ERP lag",
        "afterTime": "Daily POS sync",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose demand forecasting variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Demand Sensing Agent automatically synthesizes POS velocity, weather anomalies, and macro trends \u2014 detects demand shifts 7\u201314 days earlier. The Demand Sensing Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "demand_sensing_agent",
        "toilDuration": "30d ERP lag",
        "afterDuration": "Daily POS sync"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Forecast Reconciliation Alignment",
        "isToil": true,
        "toilTime": "19% retailer gap",
        "afterTime": "<6% reconciled",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent demand forecasting teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Forecast Reconciliation identifies unmodeled drivers across eCommerce and retail channels \u2014 replaces black-box variance models. The Cpfr Sync Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "cpfr_sync_agent",
        "toilDuration": "19% retailer gap",
        "afterDuration": "<6% reconciled"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "52% launch WAPE",
        "afterTime": "34% lookalike fit",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "NPI Demand Profiler matches launch packaging and attributes to historical lookalikes \u2014 cuts 90-day launch forecast errors. The Npi Demand Profiler continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "npi_demand_profiler",
        "toilDuration": "52% launch WAPE",
        "afterDuration": "34% lookalike fit"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Demand Forecasting Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "Demand Forecasting"
      }
    ],
    "impactDimension": "Forecast Accuracy",
    "story": "Responsible for developing the enterprise baseline consensus demand forecast across all commercial channels and product lines. Synthesizes retail point-of-sale velocity, promotional calendars, channel inventory, and macro demand drivers to provide manufacturing, procurement, and logistics with a single synchronized build plan.",
    "roleOverview": "Responsible for developing the enterprise baseline consensus demand forecast across all commercial channels and product lines. Synthesizes retail point-of-sale velocity, promotional calendars, channel inventory, and macro demand drivers to provide manufacturing, procurement, and logistics with a single synchronized build plan."
  },
  "commercial_planning_lead": {
    "id": "commercial_planning_lead",
    "deptId": "demand_sop",
    "subPillarId": "demand_forecasting",
    "subPillarName": "Demand Forecasting",
    "subPillarColor": "#2563eb",
    "icon": "\ud83e\udd1d",
    "name": "Commercial Planning Lead",
    "role": "Demand Forecasting \u00b7 Planning & Strategy",
    "mandate": "Leads demand forecasting across Planning & Strategy: identifies unmodeled drivers across ecommerce and retail channels.",
    "summary": "Owns commercial sales channel harmonization across e-commerce, wholesale clubs, and national retail accounts. Reconciles field sales forecasts, marketing promotion lift assumptions, and retailer POS sell-through to eliminate consensus gaps between commercial goals and operational supply reality.",
    "focusAreas": [
      "Demand Forecasting",
      "Forecast Reconciliation",
      "Replaces black-box variance models",
      "Planning & Strategy"
    ],
    "headlineStat": "-45% Consensus Gap",
    "headlineLabel": "Forecast Alignment Impact",
    "timeSaved": "-45% Consensus Gap",
    "toilHoursBefore": "19% Channel Variance",
    "toilHoursAfter": "<6% Aligned Plan",
    "primaryAgentId": "cpfr_sync_agent",
    "agentIds": [
      "cpfr_sync_agent",
      "npi_demand_profiler",
      "demand_sensing_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Demand Forecasting: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "19% retailer gap",
        "afterTime": "<6% reconciled",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose demand forecasting variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Forecast Reconciliation automatically identifies unmodeled drivers across eCommerce and retail channels \u2014 replaces black-box variance models.",
        "agentId": "cpfr_sync_agent",
        "toilDuration": "19% retailer gap",
        "afterDuration": "<6% reconciled"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Demand Sensing Agent Alignment",
        "isToil": true,
        "toilTime": "30d ERP lag",
        "afterTime": "Daily POS sync",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent demand forecasting teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Demand Sensing Agent synthesizes POS velocity, weather anomalies, and macro trends \u2014 detects demand shifts 7\u201314 days earlier. The Demand Sensing Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "demand_sensing_agent",
        "toilDuration": "30d ERP lag",
        "afterDuration": "Daily POS sync"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "52% launch WAPE",
        "afterTime": "34% lookalike fit",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "NPI Demand Profiler matches launch packaging and attributes to historical lookalikes \u2014 cuts 90-day launch forecast errors. The Npi Demand Profiler continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "npi_demand_profiler",
        "toilDuration": "52% launch WAPE",
        "afterDuration": "34% lookalike fit"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Demand Forecasting Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "Demand Forecasting"
      }
    ],
    "impactDimension": "Forecast Alignment",
    "story": "Owns commercial sales channel harmonization across e-commerce, wholesale clubs, and national retail accounts. Reconciles field sales forecasts, marketing promotion lift assumptions, and retailer POS sell-through to eliminate consensus gaps between commercial goals and operational supply reality.",
    "roleOverview": "Owns commercial sales channel harmonization across e-commerce, wholesale clubs, and national retail accounts. Reconciles field sales forecasts, marketing promotion lift assumptions, and retailer POS sell-through to eliminate consensus gaps between commercial goals and operational supply reality."
  },
  "brand_innovation_mgr": {
    "id": "brand_innovation_mgr",
    "deptId": "demand_sop",
    "subPillarId": "demand_forecasting",
    "subPillarName": "Demand Forecasting",
    "subPillarColor": "#2563eb",
    "icon": "\ud83d\ude80",
    "name": "Brand & Innovation Manager",
    "role": "Demand Forecasting \u00b7 Planning & Strategy",
    "mandate": "Leads demand forecasting across Planning & Strategy: matches launch packaging and attributes to historical lookalikes.",
    "summary": "Directs new product introductions (NPI) and product portfolio lifecycle transitions. Forecasts launch volume profiles by modeling historical SKU lookalikes, attributes, and packaging configurations, ensuring manufacturing readiness without excess launch inventory or costly stockouts.",
    "focusAreas": [
      "Demand Forecasting",
      "NPI Demand Profiler",
      "Cuts 90-day launch forecast errors",
      "Planning & Strategy"
    ],
    "headlineStat": "-32% NPI Launch Error",
    "headlineLabel": "Launch Accuracy Impact",
    "timeSaved": "-32% NPI Launch Error",
    "toilHoursBefore": "52% 90-Day Error",
    "toilHoursAfter": "34% Analog Fit",
    "primaryAgentId": "npi_demand_profiler",
    "agentIds": [
      "npi_demand_profiler",
      "demand_sensing_agent",
      "cpfr_sync_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Demand Forecasting: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "52% launch WAPE",
        "afterTime": "34% lookalike fit",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose demand forecasting variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "NPI Demand Profiler automatically matches launch packaging and attributes to historical lookalikes \u2014 cuts 90-day launch forecast errors. The Npi Demand Profiler continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "npi_demand_profiler",
        "toilDuration": "52% launch WAPE",
        "afterDuration": "34% lookalike fit"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Demand Sensing Agent Alignment",
        "isToil": true,
        "toilTime": "30d ERP lag",
        "afterTime": "Daily POS sync",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent demand forecasting teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Demand Sensing Agent synthesizes POS velocity, weather anomalies, and macro trends \u2014 detects demand shifts 7\u201314 days earlier. The Demand Sensing Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "demand_sensing_agent",
        "toilDuration": "30d ERP lag",
        "afterDuration": "Daily POS sync"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "19% retailer gap",
        "afterTime": "<6% reconciled",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Forecast Reconciliation identifies unmodeled drivers across eCommerce and retail channels \u2014 replaces black-box variance models. The Cpfr Sync Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "cpfr_sync_agent",
        "toilDuration": "19% retailer gap",
        "afterDuration": "<6% reconciled"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Demand Forecasting Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "Demand Forecasting"
      }
    ],
    "impactDimension": "Launch Accuracy",
    "story": "Directs new product introductions (NPI) and product portfolio lifecycle transitions. Forecasts launch volume profiles by modeling historical SKU lookalikes, attributes, and packaging configurations, ensuring manufacturing readiness without excess launch inventory or costly stockouts.",
    "roleOverview": "Directs new product introductions (NPI) and product portfolio lifecycle transitions. Forecasts launch volume profiles by modeling historical SKU lookalikes, attributes, and packaging configurations, ensuring manufacturing readiness without excess launch inventory or costly stockouts."
  },
  "trade_marketing_manager": {
    "id": "trade_marketing_manager",
    "deptId": "demand_sop",
    "subPillarId": "trade_promotion",
    "subPillarName": "Trade Promotion",
    "subPillarColor": "#ea580c",
    "icon": "\ud83c\udfaf",
    "name": "Trade Marketing Manager",
    "role": "Trade Promotion \u00b7 Planning & Strategy",
    "mandate": "Leads trade promotion across Planning & Strategy: simulates price elasticity, shelf lift, and incremental spend return.",
    "summary": "Designs and manages customer promotional campaigns, trade spend budgets, and retailer joint business plans. Evaluates price elasticity, shelf promotional lift, and cross-SKU cannibalization to maximize net promotional profit and prevent margin-dilutive trade spend leakage.",
    "focusAreas": [
      "Trade Promotion",
      "Campaign & Price Elasticity Optimizer",
      "Prevents break-even trade leakage",
      "Planning & Strategy"
    ],
    "headlineStat": "+18% Promo Net ROI",
    "headlineLabel": "Revenue & Margin Impact",
    "timeSaved": "+18% Promo Net ROI",
    "toilHoursBefore": "62% Losing Promos",
    "toilHoursAfter": "Pre-Validated Lift",
    "primaryAgentId": "promo_lift_simulator",
    "agentIds": [
      "promo_lift_simulator",
      "field_beat_distributor_sync_agent",
      "trade_scheme_claims_reconciler"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Trade Promotion: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "62% underwater promos",
        "afterTime": "Margin-gated lift",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose trade promotion variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Campaign & Price Elasticity Optimizer automatically simulates price elasticity, shelf lift, and incremental spend return \u2014 prevents break-even trade leakage. The Promo Lift Simulator continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "promo_lift_simulator",
        "toilDuration": "62% underwater promos",
        "afterDuration": "Margin-gated lift"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional JBP Negotiation Agent Alignment",
        "isToil": true,
        "toilTime": "6wk deck negotiation",
        "afterTime": "Live Pareto solver",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent trade promotion teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "JBP Negotiation Agent creates customized sell-in story decks and joint promotional calendars \u2014 aligns buyer margins and volume goals. The Field Beat Distributor Sync Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "field_beat_distributor_sync_agent",
        "toilDuration": "6wk deck negotiation",
        "afterDuration": "Live Pareto solver"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "4.5% invalid claims",
        "afterTime": "POS-verified audit",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Deduction Audit Agent audits scanned proof-of-performance circulars and invoices via OCR \u2014 resolves claim disputes in hours. The Trade Scheme Claims Reconciler continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "trade_scheme_claims_reconciler",
        "toilDuration": "4.5% invalid claims",
        "afterDuration": "POS-verified audit"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Trade Promotion Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "Trade Promotion"
      }
    ],
    "impactDimension": "Revenue & Margin",
    "story": "Designs and manages customer promotional campaigns, trade spend budgets, and retailer joint business plans. Evaluates price elasticity, shelf promotional lift, and cross-SKU cannibalization to maximize net promotional profit and prevent margin-dilutive trade spend leakage.",
    "roleOverview": "Designs and manages customer promotional campaigns, trade spend budgets, and retailer joint business plans. Evaluates price elasticity, shelf promotional lift, and cross-SKU cannibalization to maximize net promotional profit and prevent margin-dilutive trade spend leakage."
  },
  "key_account_manager": {
    "id": "key_account_manager",
    "deptId": "demand_sop",
    "subPillarId": "trade_promotion",
    "subPillarName": "Trade Promotion",
    "subPillarColor": "#ea580c",
    "icon": "\ud83d\udcbc",
    "name": "Key Account Manager (KAM)",
    "role": "Trade Promotion \u00b7 Planning & Strategy",
    "mandate": "Leads trade promotion across Planning & Strategy: creates customized sell-in story decks and joint promotional calendars.",
    "summary": "Manages commercial relationships and collaborative planning (CPFR) with top-tier retail accounts. Aligns joint promotional calendars, resolves order deduction disputes, and synchronizes retailer warehouse inventory targets with enterprise supply availability.",
    "focusAreas": [
      "Trade Promotion",
      "JBP Negotiation Agent",
      "Aligns buyer margins and volume goals",
      "Planning & Strategy"
    ],
    "headlineStat": "+3.4 pts Joint Margin",
    "headlineLabel": "Commercial Margin Impact",
    "timeSaved": "+3.4 pts Joint Margin",
    "toilHoursBefore": "4\u20136 wk JBP Cycles",
    "toilHoursAfter": "Live Margin Scenarios",
    "primaryAgentId": "field_beat_distributor_sync_agent",
    "agentIds": [
      "field_beat_distributor_sync_agent",
      "trade_scheme_claims_reconciler",
      "promo_lift_simulator"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Trade Promotion: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "6wk deck negotiation",
        "afterTime": "Live Pareto solver",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose trade promotion variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "JBP Negotiation Agent automatically creates customized sell-in story decks and joint promotional calendars \u2014 aligns buyer margins and volume goals.",
        "agentId": "field_beat_distributor_sync_agent",
        "toilDuration": "6wk deck negotiation",
        "afterDuration": "Live Pareto solver"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Campaign & Price Elasticity Optimizer Alignment",
        "isToil": true,
        "toilTime": "62% underwater promos",
        "afterTime": "Margin-gated lift",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent trade promotion teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Campaign & Price Elasticity Optimizer simulates price elasticity, shelf lift, and incremental spend return \u2014 prevents break-even trade leakage. The Promo Lift Simulator continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "promo_lift_simulator",
        "toilDuration": "62% underwater promos",
        "afterDuration": "Margin-gated lift"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "4.5% invalid claims",
        "afterTime": "POS-verified audit",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Deduction Audit Agent audits scanned proof-of-performance circulars and invoices via OCR \u2014 resolves claim disputes in hours. The Trade Scheme Claims Reconciler continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "trade_scheme_claims_reconciler",
        "toilDuration": "4.5% invalid claims",
        "afterDuration": "POS-verified audit"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Trade Promotion Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "Trade Promotion"
      }
    ],
    "impactDimension": "Commercial Margin",
    "story": "Manages commercial relationships and collaborative planning (CPFR) with top-tier retail accounts. Aligns joint promotional calendars, resolves order deduction disputes, and synchronizes retailer warehouse inventory targets with enterprise supply availability.",
    "roleOverview": "Manages commercial relationships and collaborative planning (CPFR) with top-tier retail accounts. Aligns joint promotional calendars, resolves order deduction disputes, and synchronizes retailer warehouse inventory targets with enterprise supply availability."
  },
  "revenue_trade_finance_lead": {
    "id": "revenue_trade_finance_lead",
    "deptId": "demand_sop",
    "subPillarId": "trade_promotion",
    "subPillarName": "Trade Promotion",
    "subPillarColor": "#ea580c",
    "icon": "\ud83e\uddfe",
    "name": "Revenue / Trade Finance Lead",
    "role": "Trade Promotion \u00b7 Planning & Strategy",
    "mandate": "Leads trade promotion across Planning & Strategy: audits scanned proof-of-performance circulars and invoices via ocr.",
    "summary": "Guarantees financial integrity of commercial trade marketing and post-promotional deductions. Audits retailer proof-of-performance circulars, validates bill-back claims against contractual agreements, and prevents unauthorized trade spend deductions.",
    "focusAreas": [
      "Trade Promotion",
      "Deduction Audit Agent",
      "Resolves claim disputes in hours",
      "Planning & Strategy"
    ],
    "headlineStat": "-65% Invalid Deductions",
    "headlineLabel": "Cost & Leakage Impact",
    "timeSaved": "-65% Invalid Deductions",
    "toilHoursBefore": "4.5% Claim Leakage",
    "toilHoursAfter": "94% Auto-Audited",
    "primaryAgentId": "trade_scheme_claims_reconciler",
    "agentIds": [
      "trade_scheme_claims_reconciler",
      "promo_lift_simulator",
      "field_beat_distributor_sync_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Trade Promotion: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "4.5% invalid claims",
        "afterTime": "POS-verified audit",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose trade promotion variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Deduction Audit Agent automatically audits scanned proof-of-performance circulars and invoices via OCR \u2014 resolves claim disputes in hours. The Trade Scheme Claims Reconciler continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "trade_scheme_claims_reconciler",
        "toilDuration": "4.5% invalid claims",
        "afterDuration": "POS-verified audit"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Campaign & Price Elasticity Optimizer Alignment",
        "isToil": true,
        "toilTime": "62% underwater promos",
        "afterTime": "Margin-gated lift",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent trade promotion teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Campaign & Price Elasticity Optimizer simulates price elasticity, shelf lift, and incremental spend return \u2014 prevents break-even trade leakage. The Promo Lift Simulator continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "promo_lift_simulator",
        "toilDuration": "62% underwater promos",
        "afterDuration": "Margin-gated lift"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "6wk deck negotiation",
        "afterTime": "Live Pareto solver",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "JBP Negotiation Agent creates customized sell-in story decks and joint promotional calendars \u2014 aligns buyer margins and volume goals. The Field Beat Distributor Sync Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "field_beat_distributor_sync_agent",
        "toilDuration": "6wk deck negotiation",
        "afterDuration": "Live Pareto solver"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Trade Promotion Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "Trade Promotion"
      }
    ],
    "impactDimension": "Cost & Leakage",
    "story": "Guarantees financial integrity of commercial trade marketing and post-promotional deductions. Audits retailer proof-of-performance circulars, validates bill-back claims against contractual agreements, and prevents unauthorized trade spend deductions.",
    "roleOverview": "Guarantees financial integrity of commercial trade marketing and post-promotional deductions. Audits retailer proof-of-performance circulars, validates bill-back claims against contractual agreements, and prevents unauthorized trade spend deductions."
  },
  "sop_supply_planning_dir": {
    "id": "sop_supply_planning_dir",
    "deptId": "demand_sop",
    "subPillarId": "sop_ibp",
    "subPillarName": "S&OP / IBP",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83e\udded",
    "name": "S&OP / Supply Planning Dir.",
    "role": "S&OP / IBP \u00b7 Planning & Strategy",
    "mandate": "Leads s&op / ibp across Planning & Strategy: reconciles unconstrained demand with factory plant bottleneck limits.",
    "summary": "Leads the monthly Sales & Operations Planning (S&OP) and Integrated Business Planning (IBP) consensus cycle. Reconciles unconstrained commercial demand against plant capacity constraints, raw material lead times, and executive financial targets to publish the single master operating plan.",
    "focusAreas": [
      "S&OP / IBP",
      "Consensus & Gap Agent",
      "Highlights margin-dilutive imbalances",
      "Planning & Strategy"
    ],
    "headlineStat": "+2.2 pts Plan Margin",
    "headlineLabel": "EBITDA & Margin Impact",
    "timeSaved": "+2.2 pts Plan Margin",
    "toilHoursBefore": "18d S&OP Cycle",
    "toilHoursAfter": "Margin-Optimal Lock",
    "primaryAgentId": "sop_scenario_weaver",
    "agentIds": [
      "sop_scenario_weaver",
      "disruption_war_room_orchestrator",
      "csco_control_tower_copilot"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "S&OP / IBP: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "18d siloed cycle",
        "afterTime": "Same-day P&L scenarios",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose s&op / ibp variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Consensus & Gap Agent automatically reconciles unconstrained demand with factory plant bottleneck limits \u2014 highlights margin-dilutive imbalances.",
        "agentId": "sop_scenario_weaver",
        "toilDuration": "18d siloed cycle",
        "afterDuration": "Same-day P&L scenarios"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Digital War-Room Agent Alignment",
        "isToil": true,
        "toilTime": "72h war-room lag",
        "afterTime": "<30m impact map",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent s&op / ibp teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Digital War-Room Agent evaluates co-packer shifts and allocation trade-offs during supply outages \u2014 rapid otif impact scenario brief. The Disruption War Room Orchestrator continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "disruption_war_room_orchestrator",
        "toilDuration": "72h war-room lag",
        "afterDuration": "<30m impact map"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "5d KPI deck assembly",
        "afterTime": "Live SQL + twin query",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Executive Copilot generates pre-read decks and tracks sign-offs across cross-functional leads \u2014 reduces deck preparation by days. The Csco Control Tower Copilot continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "csco_control_tower_copilot",
        "toilDuration": "5d KPI deck assembly",
        "afterDuration": "Live SQL + twin query"
      },
      {
        "time": "4:30 PM",
        "task": "Executive S&OP / IBP Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "S&OP / IBP"
      }
    ],
    "impactDimension": "EBITDA & Margin",
    "story": "Leads the monthly Sales & Operations Planning (S&OP) and Integrated Business Planning (IBP) consensus cycle. Reconciles unconstrained commercial demand against plant capacity constraints, raw material lead times, and executive financial targets to publish the single master operating plan.",
    "roleOverview": "Leads the monthly Sales & Operations Planning (S&OP) and Integrated Business Planning (IBP) consensus cycle. Reconciles unconstrained commercial demand against plant capacity constraints, raw material lead times, and executive financial targets to publish the single master operating plan."
  },
  "supply_chain_vp_coo": {
    "id": "supply_chain_vp_coo",
    "deptId": "demand_sop",
    "subPillarId": "sop_ibp",
    "subPillarName": "S&OP / IBP",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83d\udee1\ufe0f",
    "name": "Supply Chain VP / COO",
    "role": "S&OP / IBP \u00b7 Planning & Strategy",
    "mandate": "Leads s&op / ibp across Planning & Strategy: evaluates co-packer shifts and allocation trade-offs during supply outages.",
    "summary": "Oversees end-to-end supply chain execution, operational resiliency, and working capital optimization. Evaluates multi-scenario risk trade-offs across service levels, manufacturing costs, and inventory holding to protect enterprise gross margins and customer OTIF delivery.",
    "focusAreas": [
      "S&OP / IBP",
      "Digital War-Room Agent",
      "Rapid OTIF impact scenario brief",
      "Planning & Strategy"
    ],
    "headlineStat": "-60% Revenue-at-Risk",
    "headlineLabel": "Risk & OTIF Impact",
    "timeSaved": "-60% Revenue-at-Risk",
    "toilHoursBefore": "72h Crisis Triage",
    "toilHoursAfter": "<30m Playbook Lock",
    "primaryAgentId": "disruption_war_room_orchestrator",
    "agentIds": [
      "disruption_war_room_orchestrator",
      "csco_control_tower_copilot",
      "sop_scenario_weaver"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "S&OP / IBP: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "72h war-room lag",
        "afterTime": "<30m impact map",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose s&op / ibp variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Digital War-Room Agent automatically evaluates co-packer shifts and allocation trade-offs during supply outages \u2014 rapid otif impact scenario brief.",
        "agentId": "disruption_war_room_orchestrator",
        "toilDuration": "72h war-room lag",
        "afterDuration": "<30m impact map"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Consensus & Gap Agent Alignment",
        "isToil": true,
        "toilTime": "18d siloed cycle",
        "afterTime": "Same-day P&L scenarios",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent s&op / ibp teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Consensus & Gap Agent reconciles unconstrained demand with factory plant bottleneck limits \u2014 highlights margin-dilutive imbalances. The Sop Scenario Weaver continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "sop_scenario_weaver",
        "toilDuration": "18d siloed cycle",
        "afterDuration": "Same-day P&L scenarios"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "5d KPI deck assembly",
        "afterTime": "Live SQL + twin query",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Executive Copilot generates pre-read decks and tracks sign-offs across cross-functional leads \u2014 reduces deck preparation by days. The Csco Control Tower Copilot continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "csco_control_tower_copilot",
        "toilDuration": "5d KPI deck assembly",
        "afterDuration": "Live SQL + twin query"
      },
      {
        "time": "4:30 PM",
        "task": "Executive S&OP / IBP Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "S&OP / IBP"
      }
    ],
    "impactDimension": "Risk & OTIF",
    "story": "Oversees end-to-end supply chain execution, operational resiliency, and working capital optimization. Evaluates multi-scenario risk trade-offs across service levels, manufacturing costs, and inventory holding to protect enterprise gross margins and customer OTIF delivery.",
    "roleOverview": "Oversees end-to-end supply chain execution, operational resiliency, and working capital optimization. Evaluates multi-scenario risk trade-offs across service levels, manufacturing costs, and inventory holding to protect enterprise gross margins and customer OTIF delivery."
  },
  "ibp_lead_chief_planning_off": {
    "id": "ibp_lead_chief_planning_off",
    "deptId": "demand_sop",
    "subPillarId": "sop_ibp",
    "subPillarName": "S&OP / IBP",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83c\udfdb\ufe0f",
    "name": "IBP Lead / Chief Planning Off.",
    "role": "S&OP / IBP \u00b7 Planning & Strategy",
    "mandate": "Leads s&op / ibp across Planning & Strategy: generates pre-read decks and tracks sign-offs across cross-functional leads.",
    "summary": "Directs the digital transformation of Integrated Business Planning (IBP) and enterprise digital twin strategy. Orchestrates continuous cross-functional synchronization between financial revenue planning, supply constraints, and operational execution.",
    "focusAreas": [
      "S&OP / IBP",
      "Executive Copilot",
      "Reduces deck preparation by days",
      "Planning & Strategy"
    ],
    "headlineStat": "5 Days \u2192 90 Secs",
    "headlineLabel": "Decision Speed Impact",
    "timeSaved": "5 Days \u2192 90 Secs",
    "toilHoursBefore": "5d Board Pack Prep",
    "toilHoursAfter": "Live Root-Cause Twin",
    "primaryAgentId": "csco_control_tower_copilot",
    "agentIds": [
      "csco_control_tower_copilot",
      "sop_scenario_weaver",
      "disruption_war_room_orchestrator"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "S&OP / IBP: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "5d KPI deck assembly",
        "afterTime": "Live SQL + twin query",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose s&op / ibp variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Executive Copilot automatically generates pre-read decks and tracks sign-offs across cross-functional leads \u2014 reduces deck preparation by days.",
        "agentId": "csco_control_tower_copilot",
        "toilDuration": "5d KPI deck assembly",
        "afterDuration": "Live SQL + twin query"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Consensus & Gap Agent Alignment",
        "isToil": true,
        "toilTime": "18d siloed cycle",
        "afterTime": "Same-day P&L scenarios",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent s&op / ibp teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Consensus & Gap Agent reconciles unconstrained demand with factory plant bottleneck limits \u2014 highlights margin-dilutive imbalances. The Sop Scenario Weaver continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "sop_scenario_weaver",
        "toilDuration": "18d siloed cycle",
        "afterDuration": "Same-day P&L scenarios"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "72h war-room lag",
        "afterTime": "<30m impact map",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Digital War-Room Agent evaluates co-packer shifts and allocation trade-offs during supply outages \u2014 rapid otif impact scenario brief. The Disruption War Room Orchestrator continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "disruption_war_room_orchestrator",
        "toilDuration": "72h war-room lag",
        "afterDuration": "<30m impact map"
      },
      {
        "time": "4:30 PM",
        "task": "Executive S&OP / IBP Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "S&OP / IBP"
      }
    ],
    "impactDimension": "Decision Speed",
    "story": "Directs the digital transformation of Integrated Business Planning (IBP) and enterprise digital twin strategy. Orchestrates continuous cross-functional synchronization between financial revenue planning, supply constraints, and operational execution.",
    "roleOverview": "Directs the digital transformation of Integrated Business Planning (IBP) and enterprise digital twin strategy. Orchestrates continuous cross-functional synchronization between financial revenue planning, supply constraints, and operational execution."
  },
  "category_manager_portfolio": {
    "id": "category_manager_portfolio",
    "deptId": "demand_sop",
    "subPillarId": "portfolio_sku",
    "subPillarName": "Portfolio & SKU",
    "subPillarColor": "#059669",
    "icon": "\u2702\ufe0f",
    "name": "Category Manager",
    "role": "Portfolio & SKU \u00b7 Planning & Strategy",
    "mandate": "Leads portfolio & sku across Planning & Strategy: scores velocity, plant changeover cost, and shelf revenue yield.",
    "summary": "Manages category product line profitability, SKU rationalization, and assortment strategy. Balances high-velocity core products with seasonal offerings, optimizing shelf space, gross margins, and inventory turns across all market segments.",
    "focusAreas": [
      "Portfolio & SKU",
      "SKU Pruning Agent",
      "Unlocks tail working capital",
      "Planning & Strategy"
    ],
    "headlineStat": "-18% Tail Capital Drag",
    "headlineLabel": "Working Capital Impact",
    "timeSaved": "-18% Tail Capital Drag",
    "toilHoursBefore": "34% Low-GMROI Tail",
    "toilHoursAfter": "Pruned High-Velocity Mix",
    "primaryAgentId": "working_capital_cash_bridge",
    "agentIds": [
      "working_capital_cash_bridge",
      "eco_cutover_orchestrator",
      "network_twin_architect"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Portfolio & SKU: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "34% sub-hurdle SKUs",
        "afterTime": "True GMROI ranking",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose portfolio & sku variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "SKU Pruning Agent automatically scores velocity, plant changeover cost, and shelf revenue yield \u2014 unlocks tail working capital. The Working Capital Cash Bridge continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "working_capital_cash_bridge",
        "toilDuration": "34% sub-hurdle SKUs",
        "afterDuration": "True GMROI ranking"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional PIPO Run-Out Agent Alignment",
        "isToil": true,
        "toilTime": "2.4% packaging scrap",
        "afterTime": "Synced BOM depletion",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent portfolio & sku teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "PIPO Run-Out Agent orchestrates transition buffers to sync packaging and formulation cuts \u2014 eliminates stranded write-offs. The Eco Cutover Orchestrator continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "eco_cutover_orchestrator",
        "toilDuration": "2.4% packaging scrap",
        "afterDuration": "Synced BOM depletion"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "14% underwater accounts",
        "afterTime": "True activity costing",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Cost-to-Serve Diagnostic calculates net-net margin across Club, Grocery, and eCommerce packs \u2014 re-engineers moq and pack rules. The Network Twin Architect continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "network_twin_architect",
        "toilDuration": "14% underwater accounts",
        "afterDuration": "True activity costing"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Portfolio & SKU Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "Portfolio & SKU"
      }
    ],
    "impactDimension": "Working Capital",
    "story": "Manages category product line profitability, SKU rationalization, and assortment strategy. Balances high-velocity core products with seasonal offerings, optimizing shelf space, gross margins, and inventory turns across all market segments.",
    "roleOverview": "Manages category product line profitability, SKU rationalization, and assortment strategy. Balances high-velocity core products with seasonal offerings, optimizing shelf space, gross margins, and inventory turns across all market segments."
  },
  "lifecycle_materials_mgr": {
    "id": "lifecycle_materials_mgr",
    "deptId": "demand_sop",
    "subPillarId": "portfolio_sku",
    "subPillarName": "Portfolio & SKU",
    "subPillarColor": "#059669",
    "icon": "\ud83d\udd04",
    "name": "Lifecycle / Materials Mgr",
    "role": "Portfolio & SKU \u00b7 Planning & Strategy",
    "mandate": "Leads portfolio & sku across Planning & Strategy: orchestrates transition buffers to sync packaging and formulation cuts.",
    "summary": "Coordinates material cutover schedules and phase-in/phase-out transitions for new packaging and reformulated products. Minimizes obsolete raw material write-offs while ensuring smooth production ramp-ups without plant downtime.",
    "focusAreas": [
      "Portfolio & SKU",
      "PIPO Run-Out Agent",
      "Eliminates stranded write-offs",
      "Planning & Strategy"
    ],
    "headlineStat": "-70% Cutover Scrap",
    "headlineLabel": "Write-Off Avoidance Impact",
    "timeSaved": "-70% Cutover Scrap",
    "toilHoursBefore": "2.4% PIPO Write-Offs",
    "toilHoursAfter": "Zero-Waste Run-Out",
    "primaryAgentId": "eco_cutover_orchestrator",
    "agentIds": [
      "eco_cutover_orchestrator",
      "network_twin_architect",
      "working_capital_cash_bridge"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Portfolio & SKU: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "2.4% packaging scrap",
        "afterTime": "Synced BOM depletion",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose portfolio & sku variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "PIPO Run-Out Agent automatically orchestrates transition buffers to sync packaging and formulation cuts \u2014 eliminates stranded write-offs. The Eco Cutover Orchestrator continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "eco_cutover_orchestrator",
        "toilDuration": "2.4% packaging scrap",
        "afterDuration": "Synced BOM depletion"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional SKU Pruning Agent Alignment",
        "isToil": true,
        "toilTime": "34% sub-hurdle SKUs",
        "afterTime": "True GMROI ranking",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent portfolio & sku teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "SKU Pruning Agent scores velocity, plant changeover cost, and shelf revenue yield \u2014 unlocks tail working capital. The Working Capital Cash Bridge continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "working_capital_cash_bridge",
        "toilDuration": "34% sub-hurdle SKUs",
        "afterDuration": "True GMROI ranking"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "14% underwater accounts",
        "afterTime": "True activity costing",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Cost-to-Serve Diagnostic calculates net-net margin across Club, Grocery, and eCommerce packs \u2014 re-engineers moq and pack rules. The Network Twin Architect continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "network_twin_architect",
        "toilDuration": "14% underwater accounts",
        "afterDuration": "True activity costing"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Portfolio & SKU Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "Portfolio & SKU"
      }
    ],
    "impactDimension": "Write-Off Avoidance",
    "story": "Coordinates material cutover schedules and phase-in/phase-out transitions for new packaging and reformulated products. Minimizes obsolete raw material write-offs while ensuring smooth production ramp-ups without plant downtime.",
    "roleOverview": "Coordinates material cutover schedules and phase-in/phase-out transitions for new packaging and reformulated products. Minimizes obsolete raw material write-offs while ensuring smooth production ramp-ups without plant downtime."
  },
  "commercial_finance_director": {
    "id": "commercial_finance_director",
    "deptId": "demand_sop",
    "subPillarId": "portfolio_sku",
    "subPillarName": "Portfolio & SKU",
    "subPillarColor": "#059669",
    "icon": "\ud83d\udcb9",
    "name": "Commercial Finance Director",
    "role": "Portfolio & SKU \u00b7 Planning & Strategy",
    "mandate": "Leads portfolio & sku across Planning & Strategy: calculates net-net margin across club, grocery, and ecommerce packs.",
    "summary": "Partners with supply chain executives to govern capital allocation, working capital investment, and cost-to-serve analytics. Models P&L impacts of inventory holding costs, logistics expediting, and trade promotion returns to protect corporate operating profit.",
    "focusAreas": [
      "Portfolio & SKU",
      "Cost-to-Serve Diagnostic",
      "Re-engineers MOQ and pack rules",
      "Planning & Strategy"
    ],
    "headlineStat": "-8.5% Cost-to-Serve",
    "headlineLabel": "Cost-to-Serve Impact",
    "timeSaved": "-8.5% Cost-to-Serve",
    "toilHoursBefore": "14% Negative-Margin Lanes",
    "toilHoursAfter": "Optimized MOQ & Nodes",
    "primaryAgentId": "network_twin_architect",
    "agentIds": [
      "network_twin_architect",
      "working_capital_cash_bridge",
      "eco_cutover_orchestrator"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Portfolio & SKU: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "14% underwater accounts",
        "afterTime": "True activity costing",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose portfolio & sku variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Cost-to-Serve Diagnostic automatically calculates net-net margin across Club, Grocery, and eCommerce packs \u2014 re-engineers moq and pack rules.",
        "agentId": "network_twin_architect",
        "toilDuration": "14% underwater accounts",
        "afterDuration": "True activity costing"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional SKU Pruning Agent Alignment",
        "isToil": true,
        "toilTime": "34% sub-hurdle SKUs",
        "afterTime": "True GMROI ranking",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent portfolio & sku teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "SKU Pruning Agent scores velocity, plant changeover cost, and shelf revenue yield \u2014 unlocks tail working capital. The Working Capital Cash Bridge continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "working_capital_cash_bridge",
        "toilDuration": "34% sub-hurdle SKUs",
        "afterDuration": "True GMROI ranking"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "2.4% packaging scrap",
        "afterTime": "Synced BOM depletion",
        "before": "Manually keys line-by-line adjustments into SAP IBP after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "PIPO Run-Out Agent orchestrates transition buffers to sync packaging and formulation cuts \u2014 eliminates stranded write-offs. The Eco Cutover Orchestrator continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "eco_cutover_orchestrator",
        "toilDuration": "2.4% packaging scrap",
        "afterDuration": "Synced BOM depletion"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Portfolio & SKU Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Supply Chain Planning & Strategy.",
        "tag": "Portfolio & SKU"
      }
    ],
    "impactDimension": "Cost-to-Serve",
    "story": "Partners with supply chain executives to govern capital allocation, working capital investment, and cost-to-serve analytics. Models P&L impacts of inventory holding costs, logistics expediting, and trade promotion returns to protect corporate operating profit.",
    "roleOverview": "Partners with supply chain executives to govern capital allocation, working capital investment, and cost-to-serve analytics. Models P&L impacts of inventory holding costs, logistics expediting, and trade promotion returns to protect corporate operating profit."
  },
  "procurement_dir_risk_mgr": {
    "id": "procurement_dir_risk_mgr",
    "deptId": "sourcing_procurement",
    "subPillarId": "supplier_network",
    "subPillarName": "Supplier Network",
    "subPillarColor": "#e11d48",
    "icon": "\ud83c\udf10",
    "name": "Procurement Dir. / Risk Mgr",
    "role": "Supplier Network \u00b7 Sourcing & Procurement",
    "mandate": "Leads supplier network across Sourcing & Procurement: monitors multi-tier supply feeds, port delays, and vendor financials.",
    "summary": "Directs strategic supplier relationship management and multi-tier supply chain risk governance. Identifies sub-tier supplier vulnerabilities, geopolitical chokepoints, and financial insolvencies to establish resilient sourcing contingency networks.",
    "focusAreas": [
      "Supplier Network",
      "Disruption Sensing Agent",
      "2\u20133 week advance disruption warning",
      "Sourcing & Procurement"
    ],
    "headlineStat": "21-Day Early Warning",
    "headlineLabel": "Supply Continuity Impact",
    "timeSaved": "21-Day Early Warning",
    "toilHoursBefore": "Tier-2+ Blindspots",
    "toilHoursAfter": "Mapped Sub-Tier Shield",
    "primaryAgentId": "tier_n_risk_sentinel",
    "agentIds": [
      "tier_n_risk_sentinel",
      "supplier_quality_sentinel",
      "carbon_scope3_ledger"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Supplier Network: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Zero Tier-2 visibility",
        "afterTime": "3-tier BOM risk graph",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose supplier network variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Disruption Sensing Agent automatically monitors multi-tier supply feeds, port delays, and vendor financials \u2014 2\u20133 week advance disruption warning.",
        "agentId": "tier_n_risk_sentinel",
        "toilDuration": "Zero Tier-2 visibility",
        "afterDuration": "3-tier BOM risk graph"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Onboarding & Qual. Agent Alignment",
        "isToil": true,
        "toilTime": "28d cert/ISO chase",
        "afterTime": "Auto-parsed compliance",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent supplier network teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Onboarding & Qual. Agent parses BRC/ISO audits, food-safety filings, and tax registrations \u2014 cuts onboarding from weeks to <48h.",
        "agentId": "supplier_quality_sentinel",
        "toilDuration": "28d cert/ISO chase",
        "afterDuration": "Auto-parsed compliance"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Annual survey chase",
        "afterTime": "Automated BOM/lane CO2e",
        "before": "Manually keys line-by-line adjustments into SAP Ariba after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "ESG & Scope 3 Auditor standardizes chain-of-custody certificates (RSPO/FSC) and packaging LCAs \u2014 automates scope 3 disclosure audits. The Carbon Scope3 Ledger continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "carbon_scope3_ledger",
        "toilDuration": "Annual survey chase",
        "afterDuration": "Automated BOM/lane CO2e"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Supplier Network Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Strategic Procurement.",
        "tag": "Supplier Network"
      }
    ],
    "impactDimension": "Supply Continuity",
    "story": "Directs strategic supplier relationship management and multi-tier supply chain risk governance. Identifies sub-tier supplier vulnerabilities, geopolitical chokepoints, and financial insolvencies to establish resilient sourcing contingency networks.",
    "roleOverview": "Directs strategic supplier relationship management and multi-tier supply chain risk governance. Identifies sub-tier supplier vulnerabilities, geopolitical chokepoints, and financial insolvencies to establish resilient sourcing contingency networks."
  },
  "procurement_operations_lead": {
    "id": "procurement_operations_lead",
    "deptId": "sourcing_procurement",
    "subPillarId": "supplier_network",
    "subPillarName": "Supplier Network",
    "subPillarColor": "#e11d48",
    "icon": "\ud83d\udccb",
    "name": "Procurement Operations Lead",
    "role": "Supplier Network \u00b7 Sourcing & Procurement",
    "mandate": "Leads supplier network across Sourcing & Procurement: parses brc/iso audits, food-safety filings, and tax registrations.",
    "summary": "Oversees the day-to-day procurement operations, purchase order expediting, and supplier delivery tracking. Resolves operational material bottlenecks and PO exceptions to keep manufacturing plants supplied without costly downtime.",
    "focusAreas": [
      "Supplier Network",
      "Onboarding & Qual. Agent",
      "Cuts onboarding from weeks to <48h",
      "Sourcing & Procurement"
    ],
    "headlineStat": "28 Days \u2192 36 Hours",
    "headlineLabel": "Cycle & Compliance Impact",
    "timeSaved": "28 Days \u2192 36 Hours",
    "toilHoursBefore": "4\u20136 wk Onboarding",
    "toilHoursAfter": "<36h Automated Vetting",
    "primaryAgentId": "supplier_quality_sentinel",
    "agentIds": [
      "supplier_quality_sentinel",
      "carbon_scope3_ledger",
      "tier_n_risk_sentinel"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Supplier Network: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "28d cert/ISO chase",
        "afterTime": "Auto-parsed compliance",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose supplier network variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Onboarding & Qual. Agent automatically parses BRC/ISO audits, food-safety filings, and tax registrations \u2014 cuts onboarding from weeks to <48h.",
        "agentId": "supplier_quality_sentinel",
        "toilDuration": "28d cert/ISO chase",
        "afterDuration": "Auto-parsed compliance"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Disruption Sensing Agent Alignment",
        "isToil": true,
        "toilTime": "Zero Tier-2 visibility",
        "afterTime": "3-tier BOM risk graph",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent supplier network teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Disruption Sensing Agent monitors multi-tier supply feeds, port delays, and vendor financials \u2014 2\u20133 week advance disruption warning. The Tier N Risk Sentinel continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "tier_n_risk_sentinel",
        "toilDuration": "Zero Tier-2 visibility",
        "afterDuration": "3-tier BOM risk graph"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Annual survey chase",
        "afterTime": "Automated BOM/lane CO2e",
        "before": "Manually keys line-by-line adjustments into SAP Ariba after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "ESG & Scope 3 Auditor standardizes chain-of-custody certificates (RSPO/FSC) and packaging LCAs \u2014 automates scope 3 disclosure audits. The Carbon Scope3 Ledger continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "carbon_scope3_ledger",
        "toilDuration": "Annual survey chase",
        "afterDuration": "Automated BOM/lane CO2e"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Supplier Network Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Strategic Procurement.",
        "tag": "Supplier Network"
      }
    ],
    "impactDimension": "Cycle & Compliance",
    "story": "Oversees the day-to-day procurement operations, purchase order expediting, and supplier delivery tracking. Resolves operational material bottlenecks and PO exceptions to keep manufacturing plants supplied without costly downtime.",
    "roleOverview": "Oversees the day-to-day procurement operations, purchase order expediting, and supplier delivery tracking. Resolves operational material bottlenecks and PO exceptions to keep manufacturing plants supplied without costly downtime."
  },
  "chief_sustainability_officer": {
    "id": "chief_sustainability_officer",
    "deptId": "sourcing_procurement",
    "subPillarId": "supplier_network",
    "subPillarName": "Supplier Network",
    "subPillarColor": "#e11d48",
    "icon": "\ud83c\udf3f",
    "name": "Chief Sustainability Officer",
    "role": "Supplier Network \u00b7 Sourcing & Procurement",
    "mandate": "Leads supplier network across Sourcing & Procurement: standardizes chain-of-custody certificates (rspo/fsc) and packaging lcas.",
    "summary": "Establishes corporate Scope 1, 2, and 3 emissions reduction strategies and ethical sourcing compliance. Audits supplier environmental disclosures, deforestation tracking (EUDR), and carbon footprint data to ensure global regulatory compliance.",
    "focusAreas": [
      "Supplier Network",
      "ESG & Scope 3 Auditor",
      "Automates Scope 3 disclosure audits",
      "Sourcing & Procurement"
    ],
    "headlineStat": "-75% Audit Cost & CBAM Risk",
    "headlineLabel": "Compliance & Cost Impact",
    "timeSaved": "-75% Audit Cost & CBAM Risk",
    "toilHoursBefore": "Spend-Factor Estimates",
    "toilHoursAfter": "SKU-Level Primary Ledger",
    "primaryAgentId": "carbon_scope3_ledger",
    "agentIds": [
      "carbon_scope3_ledger",
      "tier_n_risk_sentinel",
      "supplier_quality_sentinel"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Supplier Network: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Annual survey chase",
        "afterTime": "Automated BOM/lane CO2e",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose supplier network variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "ESG & Scope 3 Auditor automatically standardizes chain-of-custody certificates (RSPO/FSC) and packaging LCAs \u2014 automates scope 3 disclosure audits.",
        "agentId": "carbon_scope3_ledger",
        "toilDuration": "Annual survey chase",
        "afterDuration": "Automated BOM/lane CO2e"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Disruption Sensing Agent Alignment",
        "isToil": true,
        "toilTime": "Zero Tier-2 visibility",
        "afterTime": "3-tier BOM risk graph",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent supplier network teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Disruption Sensing Agent monitors multi-tier supply feeds, port delays, and vendor financials \u2014 2\u20133 week advance disruption warning. The Tier N Risk Sentinel continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "tier_n_risk_sentinel",
        "toilDuration": "Zero Tier-2 visibility",
        "afterDuration": "3-tier BOM risk graph"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "28d cert/ISO chase",
        "afterTime": "Auto-parsed compliance",
        "before": "Manually keys line-by-line adjustments into SAP Ariba after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Onboarding & Qual. Agent parses BRC/ISO audits, food-safety filings, and tax registrations \u2014 cuts onboarding from weeks to <48h.",
        "agentId": "supplier_quality_sentinel",
        "toilDuration": "28d cert/ISO chase",
        "afterDuration": "Auto-parsed compliance"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Supplier Network Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Strategic Procurement.",
        "tag": "Supplier Network"
      }
    ],
    "impactDimension": "Compliance & Cost",
    "story": "Establishes corporate Scope 1, 2, and 3 emissions reduction strategies and ethical sourcing compliance. Audits supplier environmental disclosures, deforestation tracking (EUDR), and carbon footprint data to ensure global regulatory compliance.",
    "roleOverview": "Establishes corporate Scope 1, 2, and 3 emissions reduction strategies and ethical sourcing compliance. Audits supplier environmental disclosures, deforestation tracking (EUDR), and carbon footprint data to ensure global regulatory compliance."
  },
  "category_sourcing_mgr_direct": {
    "id": "category_sourcing_mgr_direct",
    "deptId": "sourcing_procurement",
    "subPillarId": "material_packaging",
    "subPillarName": "Material & Packaging",
    "subPillarColor": "#d97706",
    "icon": "\ud83d\udcca",
    "name": "Category Sourcing Mgr (Direct)",
    "role": "Material & Packaging \u00b7 Sourcing & Procurement",
    "mandate": "Leads material & packaging across Sourcing & Procurement: correlates cbot/platts feedstocks with depletion to advise hedging.",
    "summary": "Leads direct material and ingredient category sourcing strategies and contract negotiations. Models commodity feedstock index fluctuations and clean-sheet cost breakdowns to lock in favorable forward supply contracts.",
    "focusAreas": [
      "Material & Packaging",
      "Commodity Index Advisor",
      "Optimizes forward-contract windows",
      "Sourcing & Procurement"
    ],
    "headlineStat": "-5.4% Commodity Spend",
    "headlineLabel": "Direct Material Spend Impact",
    "timeSaved": "-5.4% Commodity Spend",
    "toilHoursBefore": "Spot Peak Buying",
    "toilHoursAfter": "Index-Timed Forward Locks",
    "primaryAgentId": "commodity_index_advisor",
    "agentIds": [
      "commodity_index_advisor",
      "rfq_should_cost_agent",
      "sustainable_packaging_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Material & Packaging: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Unhedged spot spikes",
        "afterTime": "Statistical hedge bands",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose material & packaging variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Commodity Index Advisor automatically correlates CBOT/Platts feedstocks with depletion to advise hedging \u2014 optimizes forward-contract windows.",
        "agentId": "commodity_index_advisor",
        "toilDuration": "Unhedged spot spikes",
        "afterDuration": "Statistical hedge bands"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Dynamic Should-Cost Agent Alignment",
        "isToil": true,
        "toilTime": "9% quote padding",
        "afterTime": "BOM + labor decomposition",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent material & packaging teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dynamic Should-Cost Agent deconstructs packaging specs (resin weight, corrugate, conversion energy) \u2014 fact-based margin leverage in rfps. The Rfq Should Cost Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "rfq_should_cost_agent",
        "toilDuration": "9% quote padding",
        "afterDuration": "BOM + labor decomposition"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Rising EPR/plastic tax",
        "afterTime": "Fee-optimized spec",
        "before": "Manually keys line-by-line adjustments into SAP Ariba after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Sustainable Packaging Agent evaluates PCR resins and barrier materials against line runnability & taxes \u2014 mitigates epr and landfill taxation.",
        "agentId": "sustainable_packaging_agent",
        "toilDuration": "Rising EPR/plastic tax",
        "afterDuration": "Fee-optimized spec"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Material & Packaging Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Strategic Procurement.",
        "tag": "Material & Packaging"
      }
    ],
    "impactDimension": "Direct Material Spend",
    "story": "Leads direct material and ingredient category sourcing strategies and contract negotiations. Models commodity feedstock index fluctuations and clean-sheet cost breakdowns to lock in favorable forward supply contracts.",
    "roleOverview": "Leads direct material and ingredient category sourcing strategies and contract negotiations. Models commodity feedstock index fluctuations and clean-sheet cost breakdowns to lock in favorable forward supply contracts."
  },
  "strategic_sourcing_lead": {
    "id": "strategic_sourcing_lead",
    "deptId": "sourcing_procurement",
    "subPillarId": "material_packaging",
    "subPillarName": "Material & Packaging",
    "subPillarColor": "#d97706",
    "icon": "\ud83e\uddee",
    "name": "Strategic Sourcing Lead",
    "role": "Material & Packaging \u00b7 Sourcing & Procurement",
    "mandate": "Leads material & packaging across Sourcing & Procurement: deconstructs packaging specs (resin weight, corrugate, conversion energy).",
    "summary": "Executes complex RFQ events, supplier qualification audits, and competitive benchmarking for critical raw materials and packaging. Builds parametric should-cost models to negotiate fair market pricing and secure volume allocations.",
    "focusAreas": [
      "Material & Packaging",
      "Dynamic Should-Cost Agent",
      "Fact-based margin leverage in RFPs",
      "Sourcing & Procurement"
    ],
    "headlineStat": "-7.2% Negotiated Unit Cost",
    "headlineLabel": "Negotiation Savings Impact",
    "timeSaved": "-7.2% Negotiated Unit Cost",
    "toilHoursBefore": "Opaque Vendor Quotes",
    "toilHoursAfter": "Clean-Sheet Should-Cost",
    "primaryAgentId": "rfq_should_cost_agent",
    "agentIds": [
      "rfq_should_cost_agent",
      "sustainable_packaging_agent",
      "commodity_index_advisor"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Material & Packaging: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "9% quote padding",
        "afterTime": "BOM + labor decomposition",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose material & packaging variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dynamic Should-Cost Agent automatically deconstructs packaging specs (resin weight, corrugate, conversion energy) \u2014 fact-based margin leverage in rfps.",
        "agentId": "rfq_should_cost_agent",
        "toilDuration": "9% quote padding",
        "afterDuration": "BOM + labor decomposition"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Commodity Index Advisor Alignment",
        "isToil": true,
        "toilTime": "Unhedged spot spikes",
        "afterTime": "Statistical hedge bands",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent material & packaging teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Commodity Index Advisor correlates CBOT/Platts feedstocks with depletion to advise hedging \u2014 optimizes forward-contract windows. The Commodity Index Advisor continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "commodity_index_advisor",
        "toilDuration": "Unhedged spot spikes",
        "afterDuration": "Statistical hedge bands"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Rising EPR/plastic tax",
        "afterTime": "Fee-optimized spec",
        "before": "Manually keys line-by-line adjustments into SAP Ariba after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Sustainable Packaging Agent evaluates PCR resins and barrier materials against line runnability & taxes \u2014 mitigates epr and landfill taxation.",
        "agentId": "sustainable_packaging_agent",
        "toilDuration": "Rising EPR/plastic tax",
        "afterDuration": "Fee-optimized spec"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Material & Packaging Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Strategic Procurement.",
        "tag": "Material & Packaging"
      }
    ],
    "impactDimension": "Negotiation Savings",
    "story": "Executes complex RFQ events, supplier qualification audits, and competitive benchmarking for critical raw materials and packaging. Builds parametric should-cost models to negotiate fair market pricing and secure volume allocations.",
    "roleOverview": "Executes complex RFQ events, supplier qualification audits, and competitive benchmarking for critical raw materials and packaging. Builds parametric should-cost models to negotiate fair market pricing and secure volume allocations."
  },
  "packaging_rd_engineer": {
    "id": "packaging_rd_engineer",
    "deptId": "sourcing_procurement",
    "subPillarId": "material_packaging",
    "subPillarName": "Material & Packaging",
    "subPillarColor": "#d97706",
    "icon": "\ud83e\uddea",
    "name": "Packaging R&D Engineer",
    "role": "Material & Packaging \u00b7 Sourcing & Procurement",
    "mandate": "Leads material & packaging across Sourcing & Procurement: evaluates pcr resins and barrier materials against line runnability & taxes.",
    "summary": "Designs sustainable, high-performance packaging specifications and material alternatives. Balances barrier protection, structural integrity, and eco-friendly recyclability with automated pallet cube fit and manufacturing line speed.",
    "focusAreas": [
      "Material & Packaging",
      "Sustainable Packaging Agent",
      "Mitigates EPR and landfill taxation",
      "Sourcing & Procurement"
    ],
    "headlineStat": "-19% EPR Fees & Resin",
    "headlineLabel": "Tax & Material Cost Impact",
    "timeSaved": "-19% EPR Fees & Resin",
    "toilHoursBefore": "EPR Penalty Exposure",
    "toilHoursAfter": "Lightweight Recyclable Spec",
    "primaryAgentId": "sustainable_packaging_agent",
    "agentIds": [
      "sustainable_packaging_agent",
      "commodity_index_advisor",
      "rfq_should_cost_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Material & Packaging: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Rising EPR/plastic tax",
        "afterTime": "Fee-optimized spec",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose material & packaging variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Sustainable Packaging Agent automatically evaluates PCR resins and barrier materials against line runnability & taxes \u2014 mitigates epr and landfill taxation.",
        "agentId": "sustainable_packaging_agent",
        "toilDuration": "Rising EPR/plastic tax",
        "afterDuration": "Fee-optimized spec"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Commodity Index Advisor Alignment",
        "isToil": true,
        "toilTime": "Unhedged spot spikes",
        "afterTime": "Statistical hedge bands",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent material & packaging teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Commodity Index Advisor correlates CBOT/Platts feedstocks with depletion to advise hedging \u2014 optimizes forward-contract windows. The Commodity Index Advisor continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "commodity_index_advisor",
        "toilDuration": "Unhedged spot spikes",
        "afterDuration": "Statistical hedge bands"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "9% quote padding",
        "afterTime": "BOM + labor decomposition",
        "before": "Manually keys line-by-line adjustments into SAP Ariba after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dynamic Should-Cost Agent deconstructs packaging specs (resin weight, corrugate, conversion energy) \u2014 fact-based margin leverage in rfps. The Rfq Should Cost Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "rfq_should_cost_agent",
        "toilDuration": "9% quote padding",
        "afterDuration": "BOM + labor decomposition"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Material & Packaging Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Strategic Procurement.",
        "tag": "Material & Packaging"
      }
    ],
    "impactDimension": "Tax & Material Cost",
    "story": "Designs sustainable, high-performance packaging specifications and material alternatives. Balances barrier protection, structural integrity, and eco-friendly recyclability with automated pallet cube fit and manufacturing line speed.",
    "roleOverview": "Designs sustainable, high-performance packaging specifications and material alternatives. Balances barrier protection, structural integrity, and eco-friendly recyclability with automated pallet cube fit and manufacturing line speed."
  },
  "commercial_sourcing_legal": {
    "id": "commercial_sourcing_legal",
    "deptId": "sourcing_procurement",
    "subPillarId": "contract_po_mgmt",
    "subPillarName": "Contract & PO Mgmt",
    "subPillarColor": "#4f46e5",
    "icon": "\u2696\ufe0f",
    "name": "Commercial Sourcing / Legal",
    "role": "Contract & PO Mgmt \u00b7 Sourcing & Procurement",
    "mandate": "Leads contract & po mgmt across Sourcing & Procurement: reconciles live spend against negotiated rebate tiers and volume discount scales.",
    "summary": "Drafts and negotiates master service agreements (MSAs), SLA terms, and compliance covenants with global suppliers. Streamlines legal contract review and redlining while safeguarding enterprise intellectual property and liability.",
    "focusAreas": [
      "Contract & PO Mgmt",
      "Contract Leakage Agent",
      "Recovers missed rebates & surcharges",
      "Sourcing & Procurement"
    ],
    "headlineStat": "3.2% Rebates & Price Recovered",
    "headlineLabel": "Spend Recovery Impact",
    "timeSaved": "3.2% Rebates & Price Recovered",
    "toilHoursBefore": "3.8% Contract Leakage",
    "toilHoursAfter": "100% Tier & Clause Capture",
    "primaryAgentId": "tariff_esg_agent",
    "agentIds": [
      "tariff_esg_agent",
      "master_data_leadtime_steward",
      "three_way_match_dispute"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Contract & PO Mgmt: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Missed volume rebates",
        "afterTime": "Live tier threshold alerts",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose contract & po mgmt variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Contract Leakage Agent automatically reconciles live spend against negotiated rebate tiers and volume discount scales \u2014 recovers missed rebates & surcharges.",
        "agentId": "tariff_esg_agent",
        "toilDuration": "Missed volume rebates",
        "afterDuration": "Live tier threshold alerts"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional PO Expediting Agent Alignment",
        "isToil": true,
        "toilTime": "40% stale ERP lead times",
        "afterTime": "Calibrated vendor actuals",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent contract & po mgmt teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "PO Expediting Agent monitors EDI 855/856 delay feeds and orchestrates supplier split-shipments \u2014 resolves ~70% of standard po delays. The Master Data Leadtime Steward continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "master_data_leadtime_steward",
        "toilDuration": "40% stale ERP lead times",
        "afterDuration": "Calibrated vendor actuals"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "$15/inv manual exception",
        "afterTime": "PO-GRN-Inv root-cause",
        "before": "Manually keys line-by-line adjustments into SAP Ariba after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Three-Way Match Dispute diagnoses price/quantity discrepancies across POs, GRNs, and carrier invoices \u2014 prevents vendor holds & saves discounts.",
        "agentId": "three_way_match_dispute",
        "toilDuration": "$15/inv manual exception",
        "afterDuration": "PO-GRN-Inv root-cause"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Contract & PO Mgmt Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Strategic Procurement.",
        "tag": "Contract & PO Mgmt"
      }
    ],
    "impactDimension": "Spend Recovery",
    "story": "Drafts and negotiates master service agreements (MSAs), SLA terms, and compliance covenants with global suppliers. Streamlines legal contract review and redlining while safeguarding enterprise intellectual property and liability.",
    "roleOverview": "Drafts and negotiates master service agreements (MSAs), SLA terms, and compliance covenants with global suppliers. Streamlines legal contract review and redlining while safeguarding enterprise intellectual property and liability."
  },
  "buyer_procurement_coord": {
    "id": "buyer_procurement_coord",
    "deptId": "sourcing_procurement",
    "subPillarId": "contract_po_mgmt",
    "subPillarName": "Contract & PO Mgmt",
    "subPillarColor": "#4f46e5",
    "icon": "\u26a1",
    "name": "Buyer / Procurement Coord.",
    "role": "Contract & PO Mgmt \u00b7 Sourcing & Procurement",
    "mandate": "Leads contract & po mgmt across Sourcing & Procurement: monitors edi 855/856 delay feeds and orchestrates supplier split-shipments.",
    "summary": "Manages operational purchase order creation, confirmation tracking, and vendor delivery promises. Communicates daily with suppliers to expedite urgent material requisitions and update ERP delivery dates.",
    "focusAreas": [
      "Contract & PO Mgmt",
      "PO Expediting Agent",
      "Resolves ~70% of standard PO delays",
      "Sourcing & Procurement"
    ],
    "headlineStat": "-42% Rush Air/Spot Expedites",
    "headlineLabel": "Expedite Avoidance Impact",
    "timeSaved": "-42% Rush Air/Spot Expedites",
    "toilHoursBefore": "Stale Static Lead Times",
    "toilHoursAfter": "70% Auto-Resolved POs",
    "primaryAgentId": "master_data_leadtime_steward",
    "agentIds": [
      "master_data_leadtime_steward",
      "three_way_match_dispute",
      "tariff_esg_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Contract & PO Mgmt: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "40% stale ERP lead times",
        "afterTime": "Calibrated vendor actuals",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose contract & po mgmt variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "PO Expediting Agent automatically monitors EDI 855/856 delay feeds and orchestrates supplier split-shipments \u2014 resolves ~70% of standard po delays.",
        "agentId": "master_data_leadtime_steward",
        "toilDuration": "40% stale ERP lead times",
        "afterDuration": "Calibrated vendor actuals"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Contract Leakage Agent Alignment",
        "isToil": true,
        "toilTime": "Missed volume rebates",
        "afterTime": "Live tier threshold alerts",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent contract & po mgmt teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Contract Leakage Agent reconciles live spend against negotiated rebate tiers and volume discount scales \u2014 recovers missed rebates & surcharges.",
        "agentId": "tariff_esg_agent",
        "toilDuration": "Missed volume rebates",
        "afterDuration": "Live tier threshold alerts"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "$15/inv manual exception",
        "afterTime": "PO-GRN-Inv root-cause",
        "before": "Manually keys line-by-line adjustments into SAP Ariba after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Three-Way Match Dispute diagnoses price/quantity discrepancies across POs, GRNs, and carrier invoices \u2014 prevents vendor holds & saves discounts.",
        "agentId": "three_way_match_dispute",
        "toilDuration": "$15/inv manual exception",
        "afterDuration": "PO-GRN-Inv root-cause"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Contract & PO Mgmt Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Strategic Procurement.",
        "tag": "Contract & PO Mgmt"
      }
    ],
    "impactDimension": "Expedite Avoidance",
    "story": "Manages operational purchase order creation, confirmation tracking, and vendor delivery promises. Communicates daily with suppliers to expedite urgent material requisitions and update ERP delivery dates.",
    "roleOverview": "Manages operational purchase order creation, confirmation tracking, and vendor delivery promises. Communicates daily with suppliers to expedite urgent material requisitions and update ERP delivery dates."
  },
  "accounts_payable_lead": {
    "id": "accounts_payable_lead",
    "deptId": "sourcing_procurement",
    "subPillarId": "contract_po_mgmt",
    "subPillarName": "Contract & PO Mgmt",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83d\udcb3",
    "name": "Accounts Payable Lead",
    "role": "Contract & PO Mgmt \u00b7 Sourcing & Procurement",
    "mandate": "Leads contract & po mgmt across Sourcing & Procurement: diagnoses price/quantity discrepancies across pos, grns, and carrier invoices.",
    "summary": "Governs the 3-way matching process between purchase orders, receiving dock receipts, and supplier invoices. Resolves quantity and price discrepancies to prevent vendor payment holds and capture early-payment cash discounts.",
    "focusAreas": [
      "Contract & PO Mgmt",
      "Three-Way Match Dispute",
      "Prevents vendor holds & saves discounts",
      "Sourcing & Procurement"
    ],
    "headlineStat": "$15.20 \u2192 $2.20 / Invoice",
    "headlineLabel": "P2P Processing Cost Impact",
    "timeSaved": "$15.20 \u2192 $2.20 / Invoice",
    "toilHoursBefore": "24% Blocked Invoices",
    "toilHoursAfter": "93% Touchless 3-Way Match",
    "primaryAgentId": "three_way_match_dispute",
    "agentIds": [
      "three_way_match_dispute",
      "tariff_esg_agent",
      "master_data_leadtime_steward"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Contract & PO Mgmt: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "$15/inv manual exception",
        "afterTime": "PO-GRN-Inv root-cause",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose contract & po mgmt variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Three-Way Match Dispute automatically diagnoses price/quantity discrepancies across POs, GRNs, and carrier invoices \u2014 prevents vendor holds & saves discounts.",
        "agentId": "three_way_match_dispute",
        "toilDuration": "$15/inv manual exception",
        "afterDuration": "PO-GRN-Inv root-cause"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Contract Leakage Agent Alignment",
        "isToil": true,
        "toilTime": "Missed volume rebates",
        "afterTime": "Live tier threshold alerts",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent contract & po mgmt teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Contract Leakage Agent reconciles live spend against negotiated rebate tiers and volume discount scales \u2014 recovers missed rebates & surcharges.",
        "agentId": "tariff_esg_agent",
        "toilDuration": "Missed volume rebates",
        "afterDuration": "Live tier threshold alerts"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "40% stale ERP lead times",
        "afterTime": "Calibrated vendor actuals",
        "before": "Manually keys line-by-line adjustments into SAP Ariba after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "PO Expediting Agent monitors EDI 855/856 delay feeds and orchestrates supplier split-shipments \u2014 resolves ~70% of standard po delays. The Master Data Leadtime Steward continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "master_data_leadtime_steward",
        "toilDuration": "40% stale ERP lead times",
        "afterDuration": "Calibrated vendor actuals"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Contract & PO Mgmt Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Strategic Procurement.",
        "tag": "Contract & PO Mgmt"
      }
    ],
    "impactDimension": "P2P Processing Cost",
    "story": "Governs the 3-way matching process between purchase orders, receiving dock receipts, and supplier invoices. Resolves quantity and price discrepancies to prevent vendor payment holds and capture early-payment cash discounts.",
    "roleOverview": "Governs the 3-way matching process between purchase orders, receiving dock receipts, and supplier invoices. Resolves quantity and price discrepancies to prevent vendor payment holds and capture early-payment cash discounts."
  },
  "master_production_scheduler": {
    "id": "master_production_scheduler",
    "deptId": "manufacturing_prod",
    "subPillarId": "production_scheduling",
    "subPillarName": "Production Scheduling",
    "subPillarColor": "#ea580c",
    "icon": "\ud83d\uddd3\ufe0f",
    "name": "Master Production Scheduler",
    "role": "Production Scheduling \u00b7 Manufacturing & Production",
    "mandate": "Leads production scheduling across Manufacturing & Production: sequences allergen, kosher, and packaging runs to minimize washdowns.",
    "summary": "Builds and maintains the finite master production schedule across all manufacturing lines and plant facilities. Balances production batch sizes, customer demand priorities, and line capacity to maximize plant throughput.",
    "focusAreas": [
      "Production Scheduling",
      "Changeover Optimizer",
      "Cuts sanitation downtime by 15\u201325%",
      "Manufacturing & Production"
    ],
    "headlineStat": "-22% Changeover Downtime",
    "headlineLabel": "Plant OEE & Yield Impact",
    "timeSaved": "-22% Changeover Downtime",
    "toilHoursBefore": "18% Washout Runtime Loss",
    "toilHoursAfter": "Campaign-Sequenced OEE",
    "primaryAgentId": "finite_production_scheduler",
    "agentIds": [
      "finite_production_scheduler",
      "line_schedule_optimizer",
      "labor_line_balancing_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Production Scheduling: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "18% CIP/allergen wash loss",
        "afterTime": "CP-SAT sequence wheel",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose production scheduling variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Changeover Optimizer automatically sequences allergen, kosher, and packaging runs to minimize washdowns \u2014 cuts sanitation downtime by 15\u201325%.",
        "agentId": "finite_production_scheduler",
        "toilDuration": "18% CIP/allergen wash loss",
        "afterDuration": "CP-SAT sequence wheel"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Disruption Re-sequencer Alignment",
        "isToil": true,
        "toilTime": "3.5h whiteboard replan",
        "afterTime": "<3m live line re-route",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent production scheduling teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Disruption Re-sequencer detects machine halts and re-routes perishable WIP to alternate lines \u2014 line reallocation in <3 minutes. The Line Schedule Optimizer continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "line_schedule_optimizer",
        "toilDuration": "3.5h whiteboard replan",
        "afterDuration": "<3m live line re-route"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Uncertified line stalls",
        "afterTime": "Verified skill-matrix fit",
        "before": "Manually keys line-by-line adjustments into Siemens Opcenter after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Labor & Line Balancing maps shift skill certifications and fatigue constraints to line speeds \u2014 prevents certified skill bottlenecks. The Labor Line Balancing Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "labor_line_balancing_agent",
        "toilDuration": "Uncertified line stalls",
        "afterDuration": "Verified skill-matrix fit"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Production Scheduling Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Intelligent Shop Floor.",
        "tag": "Production Scheduling"
      }
    ],
    "impactDimension": "Plant OEE & Yield",
    "story": "Builds and maintains the finite master production schedule across all manufacturing lines and plant facilities. Balances production batch sizes, customer demand priorities, and line capacity to maximize plant throughput.",
    "roleOverview": "Builds and maintains the finite master production schedule across all manufacturing lines and plant facilities. Balances production batch sizes, customer demand priorities, and line capacity to maximize plant throughput."
  },
  "shop_floor_shift_lead": {
    "id": "shop_floor_shift_lead",
    "deptId": "manufacturing_prod",
    "subPillarId": "production_scheduling",
    "subPillarName": "Production Scheduling",
    "subPillarColor": "#ea580c",
    "icon": "\u2699\ufe0f",
    "name": "Shop Floor / Shift Lead",
    "role": "Production Scheduling \u00b7 Manufacturing & Production",
    "mandate": "Leads production scheduling across Manufacturing & Production: detects machine halts and re-routes perishable wip to alternate lines.",
    "summary": "Supervises real-time plant floor execution, operator staffing, and machinery uptime during production shifts. Responds rapidly to line stoppages, quality deviations, and material shortages to hit daily production targets.",
    "focusAreas": [
      "Production Scheduling",
      "Disruption Re-sequencer",
      "Line reallocation in <3 minutes",
      "Manufacturing & Production"
    ],
    "headlineStat": "3.5 Hrs \u2192 <3 Mins Replan",
    "headlineLabel": "Schedule Resilience Impact",
    "timeSaved": "3.5 Hrs \u2192 <3 Mins Replan",
    "toilHoursBefore": "3.5h Line-Down Chaos",
    "toilHoursAfter": "<3m Margin-Safe Resequence",
    "primaryAgentId": "line_schedule_optimizer",
    "agentIds": [
      "line_schedule_optimizer",
      "labor_line_balancing_agent",
      "finite_production_scheduler"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Production Scheduling: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "3.5h whiteboard replan",
        "afterTime": "<3m live line re-route",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose production scheduling variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Disruption Re-sequencer automatically detects machine halts and re-routes perishable WIP to alternate lines \u2014 line reallocation in <3 minutes.",
        "agentId": "line_schedule_optimizer",
        "toilDuration": "3.5h whiteboard replan",
        "afterDuration": "<3m live line re-route"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Changeover Optimizer Alignment",
        "isToil": true,
        "toilTime": "18% CIP/allergen wash loss",
        "afterTime": "CP-SAT sequence wheel",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent production scheduling teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Changeover Optimizer sequences allergen, kosher, and packaging runs to minimize washdowns \u2014 cuts sanitation downtime by 15\u201325%. The Finite Production Scheduler continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "finite_production_scheduler",
        "toilDuration": "18% CIP/allergen wash loss",
        "afterDuration": "CP-SAT sequence wheel"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Uncertified line stalls",
        "afterTime": "Verified skill-matrix fit",
        "before": "Manually keys line-by-line adjustments into Siemens Opcenter after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Labor & Line Balancing maps shift skill certifications and fatigue constraints to line speeds \u2014 prevents certified skill bottlenecks. The Labor Line Balancing Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "labor_line_balancing_agent",
        "toilDuration": "Uncertified line stalls",
        "afterDuration": "Verified skill-matrix fit"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Production Scheduling Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Intelligent Shop Floor.",
        "tag": "Production Scheduling"
      }
    ],
    "impactDimension": "Schedule Resilience",
    "story": "Supervises real-time plant floor execution, operator staffing, and machinery uptime during production shifts. Responds rapidly to line stoppages, quality deviations, and material shortages to hit daily production targets.",
    "roleOverview": "Supervises real-time plant floor execution, operator staffing, and machinery uptime during production shifts. Responds rapidly to line stoppages, quality deviations, and material shortages to hit daily production targets."
  },
  "plant_operations_manager": {
    "id": "plant_operations_manager",
    "deptId": "manufacturing_prod",
    "subPillarId": "production_scheduling",
    "subPillarName": "Production Scheduling",
    "subPillarColor": "#ea580c",
    "icon": "\ud83d\udc77",
    "name": "Plant Operations Manager",
    "role": "Production Scheduling \u00b7 Manufacturing & Production",
    "mandate": "Leads production scheduling across Manufacturing & Production: maps shift skill certifications and fatigue constraints to line speeds.",
    "summary": "Directs overall manufacturing facility performance, overall equipment effectiveness (OEE), and plant safety. Optimizes operating budgets, labor utilization, and asset maintenance to deliver high-quality products on schedule.",
    "focusAreas": [
      "Production Scheduling",
      "Labor & Line Balancing",
      "Prevents certified skill bottlenecks",
      "Manufacturing & Production"
    ],
    "headlineStat": "-28% Overtime & Skill Gaps",
    "headlineLabel": "Labor Efficiency Impact",
    "timeSaved": "-28% Overtime & Skill Gaps",
    "toilHoursBefore": "14% Overtime Premium",
    "toilHoursAfter": "Skill-Balanced Crewing",
    "primaryAgentId": "labor_line_balancing_agent",
    "agentIds": [
      "labor_line_balancing_agent",
      "finite_production_scheduler",
      "line_schedule_optimizer"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Production Scheduling: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Uncertified line stalls",
        "afterTime": "Verified skill-matrix fit",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose production scheduling variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Labor & Line Balancing automatically maps shift skill certifications and fatigue constraints to line speeds \u2014 prevents certified skill bottlenecks.",
        "agentId": "labor_line_balancing_agent",
        "toilDuration": "Uncertified line stalls",
        "afterDuration": "Verified skill-matrix fit"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Changeover Optimizer Alignment",
        "isToil": true,
        "toilTime": "18% CIP/allergen wash loss",
        "afterTime": "CP-SAT sequence wheel",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent production scheduling teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Changeover Optimizer sequences allergen, kosher, and packaging runs to minimize washdowns \u2014 cuts sanitation downtime by 15\u201325%. The Finite Production Scheduler continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "finite_production_scheduler",
        "toilDuration": "18% CIP/allergen wash loss",
        "afterDuration": "CP-SAT sequence wheel"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "3.5h whiteboard replan",
        "afterTime": "<3m live line re-route",
        "before": "Manually keys line-by-line adjustments into Siemens Opcenter after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Disruption Re-sequencer detects machine halts and re-routes perishable WIP to alternate lines \u2014 line reallocation in <3 minutes. The Line Schedule Optimizer continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "line_schedule_optimizer",
        "toilDuration": "3.5h whiteboard replan",
        "afterDuration": "<3m live line re-route"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Production Scheduling Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Intelligent Shop Floor.",
        "tag": "Production Scheduling"
      }
    ],
    "impactDimension": "Labor Efficiency",
    "story": "Directs overall manufacturing facility performance, overall equipment effectiveness (OEE), and plant safety. Optimizes operating budgets, labor utilization, and asset maintenance to deliver high-quality products on schedule.",
    "roleOverview": "Directs overall manufacturing facility performance, overall equipment effectiveness (OEE), and plant safety. Optimizes operating budgets, labor utilization, and asset maintenance to deliver high-quality products on schedule."
  },
  "supply_chain_ops_director": {
    "id": "supply_chain_ops_director",
    "deptId": "manufacturing_prod",
    "subPillarId": "capacity_planning",
    "subPillarName": "Capacity Planning",
    "subPillarColor": "#2563eb",
    "icon": "\ud83d\udd27",
    "name": "Supply Chain Ops Director",
    "role": "Capacity Planning \u00b7 Manufacturing & Production",
    "mandate": "Leads capacity planning across Manufacturing & Production: assesses cip utilities, boiler loads, and cold storage holding limits.",
    "summary": "Coordinates manufacturing network strategy and capacity allocation across internal factories and external co-manufacturers. Ensures agile cross-facility load balancing to absorb demand surges and supply disruptions.",
    "focusAreas": [
      "Capacity Planning",
      "Bottleneck Diagnostic",
      "Flags facility constraints 3\u20136 mos out",
      "Manufacturing & Production"
    ],
    "headlineStat": "-35% Unplanned Downtime",
    "headlineLabel": "Uptime & Capacity Impact",
    "timeSaved": "-35% Unplanned Downtime",
    "toilHoursBefore": "11% Unplanned Stops",
    "toilHoursAfter": "90-Day Bottleneck Shield",
    "primaryAgentId": "predictive_oee_sentinel",
    "agentIds": [
      "predictive_oee_sentinel",
      "copacker_allocation_agent",
      "capex_simulator_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Capacity Planning: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Surprise bearing/motor fail",
        "afterTime": "Vibration/thermal alert",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose capacity planning variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Bottleneck Diagnostic automatically assesses CIP utilities, boiler loads, and cold storage holding limits \u2014 flags facility constraints 3\u20136 mos out.",
        "agentId": "predictive_oee_sentinel",
        "toilDuration": "Surprise bearing/motor fail",
        "afterDuration": "Vibration/thermal alert"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Co-Packer Allocation Alignment",
        "isToil": true,
        "toilTime": "16% reactive tolling premium",
        "afterTime": "Internal vs CMO MILP",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent capacity planning teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Co-Packer Allocation models internal conversion costs against co-packer tolling agreements \u2014 optimizes net gross margin per case. The Copacker Allocation Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "copacker_allocation_agent",
        "toilDuration": "16% reactive tolling premium",
        "afterDuration": "Internal vs CMO MILP"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Single-point IRR blindspot",
        "afterTime": "10,000-run demand fan",
        "before": "Manually keys line-by-line adjustments into Siemens Opcenter after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "CapEx Simulator simulates multi-year volume trends to test high-speed line expansions \u2014 delivers defensible board capex roi. The Capex Simulator Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "capex_simulator_agent",
        "toilDuration": "Single-point IRR blindspot",
        "afterDuration": "10,000-run demand fan"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Capacity Planning Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Intelligent Shop Floor.",
        "tag": "Capacity Planning"
      }
    ],
    "impactDimension": "Uptime & Capacity",
    "story": "Coordinates manufacturing network strategy and capacity allocation across internal factories and external co-manufacturers. Ensures agile cross-facility load balancing to absorb demand surges and supply disruptions.",
    "roleOverview": "Coordinates manufacturing network strategy and capacity allocation across internal factories and external co-manufacturers. Ensures agile cross-facility load balancing to absorb demand surges and supply disruptions."
  },
  "external_sourcing_cmo_lead": {
    "id": "external_sourcing_cmo_lead",
    "deptId": "manufacturing_prod",
    "subPillarId": "capacity_planning",
    "subPillarName": "Capacity Planning",
    "subPillarColor": "#2563eb",
    "icon": "\ud83e\udd1d",
    "name": "External Sourcing / CMO Lead",
    "role": "Capacity Planning \u00b7 Manufacturing & Production",
    "mandate": "Leads capacity planning across Manufacturing & Production: models internal conversion costs against co-packer tolling agreements.",
    "summary": "Manages commercial relationships, production scheduling, and quality oversight with contract manufacturing organizations (CMOs). Monitors outsourced production milestones and raw material handoffs to ensure contract compliance.",
    "focusAreas": [
      "Capacity Planning",
      "Co-Packer Allocation",
      "Optimizes net gross margin per case",
      "Manufacturing & Production"
    ],
    "headlineStat": "+2.8 pts Co-Pack Margin",
    "headlineLabel": "Gross Margin / COGS Impact",
    "timeSaved": "+2.8 pts Co-Pack Margin",
    "toilHoursBefore": "16% Tolling Penalty",
    "toilHoursAfter": "Landed-Margin Optimal Split",
    "primaryAgentId": "copacker_allocation_agent",
    "agentIds": [
      "copacker_allocation_agent",
      "capex_simulator_agent",
      "predictive_oee_sentinel"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Capacity Planning: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "16% reactive tolling premium",
        "afterTime": "Internal vs CMO MILP",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose capacity planning variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Co-Packer Allocation automatically models internal conversion costs against co-packer tolling agreements \u2014 optimizes net gross margin per case.",
        "agentId": "copacker_allocation_agent",
        "toilDuration": "16% reactive tolling premium",
        "afterDuration": "Internal vs CMO MILP"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Bottleneck Diagnostic Alignment",
        "isToil": true,
        "toilTime": "Surprise bearing/motor fail",
        "afterTime": "Vibration/thermal alert",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent capacity planning teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Bottleneck Diagnostic assesses CIP utilities, boiler loads, and cold storage holding limits \u2014 flags facility constraints 3\u20136 mos out. The Predictive Oee Sentinel continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "predictive_oee_sentinel",
        "toilDuration": "Surprise bearing/motor fail",
        "afterDuration": "Vibration/thermal alert"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Single-point IRR blindspot",
        "afterTime": "10,000-run demand fan",
        "before": "Manually keys line-by-line adjustments into Siemens Opcenter after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "CapEx Simulator simulates multi-year volume trends to test high-speed line expansions \u2014 delivers defensible board capex roi. The Capex Simulator Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "capex_simulator_agent",
        "toilDuration": "Single-point IRR blindspot",
        "afterDuration": "10,000-run demand fan"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Capacity Planning Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Intelligent Shop Floor.",
        "tag": "Capacity Planning"
      }
    ],
    "impactDimension": "Gross Margin / COGS",
    "story": "Manages commercial relationships, production scheduling, and quality oversight with contract manufacturing organizations (CMOs). Monitors outsourced production milestones and raw material handoffs to ensure contract compliance.",
    "roleOverview": "Manages commercial relationships, production scheduling, and quality oversight with contract manufacturing organizations (CMOs). Monitors outsourced production milestones and raw material handoffs to ensure contract compliance."
  },
  "vp_manufacturing_engineering": {
    "id": "vp_manufacturing_engineering",
    "deptId": "manufacturing_prod",
    "subPillarId": "capacity_planning",
    "subPillarName": "Capacity Planning",
    "subPillarColor": "#2563eb",
    "icon": "\ud83c\udfd7\ufe0f",
    "name": "VP Manufacturing Engineering",
    "role": "Capacity Planning \u00b7 Manufacturing & Production",
    "mandate": "Leads capacity planning across Manufacturing & Production: simulates multi-year volume trends to test high-speed line expansions.",
    "summary": "Leads manufacturing process engineering, automation initiatives, and smart factory digital tooling. Evaluates equipment capabilities, cycle times, and robotics to improve plant floor productivity and worker safety.",
    "focusAreas": [
      "Capacity Planning",
      "CapEx Simulator",
      "Delivers defensible board CapEx ROI",
      "Manufacturing & Production"
    ],
    "headlineStat": "+24% CapEx ROIC Accuracy",
    "headlineLabel": "Capital Efficiency Impact",
    "timeSaved": "+24% CapEx ROIC Accuracy",
    "toilHoursBefore": "Static Spreadsheet IRR",
    "toilHoursAfter": "Monte-Carlo Network ROIC",
    "primaryAgentId": "capex_simulator_agent",
    "agentIds": [
      "capex_simulator_agent",
      "predictive_oee_sentinel",
      "copacker_allocation_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Capacity Planning: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Single-point IRR blindspot",
        "afterTime": "10,000-run demand fan",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose capacity planning variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "CapEx Simulator automatically simulates multi-year volume trends to test high-speed line expansions \u2014 delivers defensible board capex roi. The Capex Simulator Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "capex_simulator_agent",
        "toilDuration": "Single-point IRR blindspot",
        "afterDuration": "10,000-run demand fan"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Bottleneck Diagnostic Alignment",
        "isToil": true,
        "toilTime": "Surprise bearing/motor fail",
        "afterTime": "Vibration/thermal alert",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent capacity planning teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Bottleneck Diagnostic assesses CIP utilities, boiler loads, and cold storage holding limits \u2014 flags facility constraints 3\u20136 mos out. The Predictive Oee Sentinel continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "predictive_oee_sentinel",
        "toilDuration": "Surprise bearing/motor fail",
        "afterDuration": "Vibration/thermal alert"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "16% reactive tolling premium",
        "afterTime": "Internal vs CMO MILP",
        "before": "Manually keys line-by-line adjustments into Siemens Opcenter after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Co-Packer Allocation models internal conversion costs against co-packer tolling agreements \u2014 optimizes net gross margin per case. The Copacker Allocation Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "copacker_allocation_agent",
        "toilDuration": "16% reactive tolling premium",
        "afterDuration": "Internal vs CMO MILP"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Capacity Planning Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Intelligent Shop Floor.",
        "tag": "Capacity Planning"
      }
    ],
    "impactDimension": "Capital Efficiency",
    "story": "Leads manufacturing process engineering, automation initiatives, and smart factory digital tooling. Evaluates equipment capabilities, cycle times, and robotics to improve plant floor productivity and worker safety.",
    "roleOverview": "Leads manufacturing process engineering, automation initiatives, and smart factory digital tooling. Evaluates equipment capabilities, cycle times, and robotics to improve plant floor productivity and worker safety."
  },
  "qa_manager_line_inspector": {
    "id": "qa_manager_line_inspector",
    "deptId": "manufacturing_prod",
    "subPillarId": "quality_compliance",
    "subPillarName": "Quality & Compliance",
    "subPillarColor": "#e11d48",
    "icon": "\ud83d\udcf7",
    "name": "QA Manager / Line Inspector",
    "role": "Quality & Compliance \u00b7 Manufacturing & Production",
    "mandate": "Leads quality & compliance across Manufacturing & Production: inspects high-speed video frames for crimped seals, lot codes, and labels.",
    "summary": "Governs product quality assurance, line inspection protocols, and HACCP/GMP compliance. Investigates defects, enforces non-conformance quarantines, and coordinates corrective actions to maintain brand integrity.",
    "focusAreas": [
      "Quality & Compliance",
      "Visual Defect Triager",
      "Prevents full pallet scrap & holds",
      "Manufacturing & Production"
    ],
    "headlineStat": "-42% Scrap & Pallet Holds",
    "headlineLabel": "Scrap & Yield Impact",
    "timeSaved": "-42% Scrap & Pallet Holds",
    "toilHoursBefore": "3.6% Line Defect Scrap",
    "toilHoursAfter": "<1.8% Closed-Loop Yield",
    "primaryAgentId": "inline_yield_guardian",
    "agentIds": [
      "inline_yield_guardian",
      "batch_record_auditor",
      "scrap_defect_root_cause_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Quality & Compliance: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "End-of-shift pallet scrap",
        "afterTime": "Real-time vision catch",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose quality & compliance variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Visual Defect Triager automatically inspects high-speed video frames for crimped seals, lot codes, and labels \u2014 prevents full pallet scrap & holds.",
        "agentId": "inline_yield_guardian",
        "toilDuration": "End-of-shift pallet scrap",
        "afterDuration": "Real-time vision catch"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Batch Record Auditor Alignment",
        "isToil": true,
        "toilTime": "200-page eBR/PDF review",
        "afterTime": "Auto-audited CPP/CQA",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent quality & compliance teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Batch Record Auditor parses BPR and COA documents to flag pasteurization & CCP deviations \u2014 60\u201380% faster batch release review. The Batch Record Auditor continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "batch_record_auditor",
        "toilDuration": "200-page eBR/PDF review",
        "afterDuration": "Auto-audited CPP/CQA"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "21d manual 5-Why lag",
        "afterTime": "Lot + PLC + humidity correlation",
        "before": "Manually keys line-by-line adjustments into Siemens Opcenter after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "RCA & CAPA Copilot correlates consumer complaints with ingredient lots and machine telemetry \u2014 speeds 5-why investigation closures. The Scrap Defect Root Cause Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "scrap_defect_root_cause_agent",
        "toilDuration": "21d manual 5-Why lag",
        "afterDuration": "Lot + PLC + humidity correlation"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Quality & Compliance Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Intelligent Shop Floor.",
        "tag": "Quality & Compliance"
      }
    ],
    "impactDimension": "Scrap & Yield",
    "story": "Governs product quality assurance, line inspection protocols, and HACCP/GMP compliance. Investigates defects, enforces non-conformance quarantines, and coordinates corrective actions to maintain brand integrity.",
    "roleOverview": "Governs product quality assurance, line inspection protocols, and HACCP/GMP compliance. Investigates defects, enforces non-conformance quarantines, and coordinates corrective actions to maintain brand integrity."
  },
  "regulatory_compliance_lead": {
    "id": "regulatory_compliance_lead",
    "deptId": "manufacturing_prod",
    "subPillarId": "quality_compliance",
    "subPillarName": "Quality & Compliance",
    "subPillarColor": "#e11d48",
    "icon": "\ud83d\udcd1",
    "name": "Regulatory Compliance Lead",
    "role": "Quality & Compliance \u00b7 Manufacturing & Production",
    "mandate": "Leads quality & compliance across Manufacturing & Production: parses bpr and coa documents to flag pasteurization & ccp deviations.",
    "summary": "Ensures manufacturing processes meet stringent FDA, OSHA, ISO, and local safety standards. Maintains validated electronic batch records, audit logs, and compliance documentation for global market release.",
    "focusAreas": [
      "Quality & Compliance",
      "Batch Record Auditor",
      "60\u201380% faster batch release review",
      "Manufacturing & Production"
    ],
    "headlineStat": "12 Days \u2192 <24h Batch Release",
    "headlineLabel": "Working Capital & QA Impact",
    "timeSaved": "12 Days \u2192 <24h Batch Release",
    "toilHoursBefore": "12d Quarantine Lockup",
    "toilHoursAfter": "Review-by-Exception (<24h)",
    "primaryAgentId": "batch_record_auditor",
    "agentIds": [
      "batch_record_auditor",
      "scrap_defect_root_cause_agent",
      "inline_yield_guardian"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Quality & Compliance: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "200-page eBR/PDF review",
        "afterTime": "Auto-audited CPP/CQA",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose quality & compliance variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Batch Record Auditor automatically parses BPR and COA documents to flag pasteurization & CCP deviations \u2014 60\u201380% faster batch release review.",
        "agentId": "batch_record_auditor",
        "toilDuration": "200-page eBR/PDF review",
        "afterDuration": "Auto-audited CPP/CQA"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Visual Defect Triager Alignment",
        "isToil": true,
        "toilTime": "End-of-shift pallet scrap",
        "afterTime": "Real-time vision catch",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent quality & compliance teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Visual Defect Triager inspects high-speed video frames for crimped seals, lot codes, and labels \u2014 prevents full pallet scrap & holds. The Inline Yield Guardian continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "inline_yield_guardian",
        "toilDuration": "End-of-shift pallet scrap",
        "afterDuration": "Real-time vision catch"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "21d manual 5-Why lag",
        "afterTime": "Lot + PLC + humidity correlation",
        "before": "Manually keys line-by-line adjustments into Siemens Opcenter after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "RCA & CAPA Copilot correlates consumer complaints with ingredient lots and machine telemetry \u2014 speeds 5-why investigation closures. The Scrap Defect Root Cause Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "scrap_defect_root_cause_agent",
        "toilDuration": "21d manual 5-Why lag",
        "afterDuration": "Lot + PLC + humidity correlation"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Quality & Compliance Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Intelligent Shop Floor.",
        "tag": "Quality & Compliance"
      }
    ],
    "impactDimension": "Working Capital & QA",
    "story": "Ensures manufacturing processes meet stringent FDA, OSHA, ISO, and local safety standards. Maintains validated electronic batch records, audit logs, and compliance documentation for global market release.",
    "roleOverview": "Ensures manufacturing processes meet stringent FDA, OSHA, ISO, and local safety standards. Maintains validated electronic batch records, audit logs, and compliance documentation for global market release."
  },
  "continuous_improvement_lead": {
    "id": "continuous_improvement_lead",
    "deptId": "manufacturing_prod",
    "subPillarId": "quality_compliance",
    "subPillarName": "Quality & Compliance",
    "subPillarColor": "#e11d48",
    "icon": "\ud83c\udfaf",
    "name": "Continuous Improvement Lead",
    "role": "Quality & Compliance \u00b7 Manufacturing & Production",
    "mandate": "Leads quality & compliance across Manufacturing & Production: correlates consumer complaints with ingredient lots and machine telemetry.",
    "summary": "Drives Lean, Six Sigma, and Kaizen operational excellence programs across manufacturing plants. Identifies scrap root causes, bottleneck line stages, and changeover delays to boost yield and reduce manufacturing costs.",
    "focusAreas": [
      "Quality & Compliance",
      "RCA & CAPA Copilot",
      "Speeds 5-Why investigation closures",
      "Manufacturing & Production"
    ],
    "headlineStat": "-48% Recurring CAPAs",
    "headlineLabel": "Repeat Defect Reduction Impact",
    "timeSaved": "-48% Recurring CAPAs",
    "toilHoursBefore": "21d 5-Why Investigation",
    "toilHoursAfter": "4h Multi-Variate RCA",
    "primaryAgentId": "scrap_defect_root_cause_agent",
    "agentIds": [
      "scrap_defect_root_cause_agent",
      "inline_yield_guardian",
      "batch_record_auditor"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Quality & Compliance: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "21d manual 5-Why lag",
        "afterTime": "Lot + PLC + humidity correlation",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose quality & compliance variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "RCA & CAPA Copilot automatically correlates consumer complaints with ingredient lots and machine telemetry \u2014 speeds 5-why investigation closures.",
        "agentId": "scrap_defect_root_cause_agent",
        "toilDuration": "21d manual 5-Why lag",
        "afterDuration": "Lot + PLC + humidity correlation"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Visual Defect Triager Alignment",
        "isToil": true,
        "toilTime": "End-of-shift pallet scrap",
        "afterTime": "Real-time vision catch",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent quality & compliance teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Visual Defect Triager inspects high-speed video frames for crimped seals, lot codes, and labels \u2014 prevents full pallet scrap & holds. The Inline Yield Guardian continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "inline_yield_guardian",
        "toilDuration": "End-of-shift pallet scrap",
        "afterDuration": "Real-time vision catch"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "200-page eBR/PDF review",
        "afterTime": "Auto-audited CPP/CQA",
        "before": "Manually keys line-by-line adjustments into Siemens Opcenter after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Batch Record Auditor parses BPR and COA documents to flag pasteurization & CCP deviations \u2014 60\u201380% faster batch release review. The Batch Record Auditor continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "batch_record_auditor",
        "toilDuration": "200-page eBR/PDF review",
        "afterDuration": "Auto-audited CPP/CQA"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Quality & Compliance Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Intelligent Shop Floor.",
        "tag": "Quality & Compliance"
      }
    ],
    "impactDimension": "Repeat Defect Reduction",
    "story": "Drives Lean, Six Sigma, and Kaizen operational excellence programs across manufacturing plants. Identifies scrap root causes, bottleneck line stages, and changeover delays to boost yield and reduce manufacturing costs.",
    "roleOverview": "Drives Lean, Six Sigma, and Kaizen operational excellence programs across manufacturing plants. Identifies scrap root causes, bottleneck line stages, and changeover delays to boost yield and reduce manufacturing costs."
  },
  "inventory_optimization_lead": {
    "id": "inventory_optimization_lead",
    "deptId": "inventory_warehouse",
    "subPillarId": "positioning_optimization",
    "subPillarName": "Positioning & Optimization",
    "subPillarColor": "#0284c7",
    "icon": "\ud83d\udcca",
    "name": "Inventory Optimization Lead",
    "role": "Positioning & Optimization \u00b7 Inventory & Warehousing",
    "mandate": "Leads positioning & optimization across Inventory & Warehousing: recalibrates multi-echelon buffers using live lead-time and demand variance.",
    "summary": "Calculates and optimizes multi-echelon safety stock buffers, reorder points, and inventory positioning across plants, RDCs, and forward fulfillment centers. Balances customer service level targets against inventory carrying costs.",
    "focusAreas": [
      "Positioning & Optimization",
      "Safety Stock Agent",
      "Cuts working capital by 10\u201318%",
      "Inventory & Warehousing"
    ],
    "headlineStat": "-16% Inventory Working Capital",
    "headlineLabel": "Working Capital Impact",
    "timeSaved": "-16% Inventory Working Capital",
    "toilHoursBefore": "Static Single-DC Buffers",
    "toilHoursAfter": "Multi-Echelon Optimal Stock",
    "primaryAgentId": "meio_safety_stock_agent",
    "agentIds": [
      "meio_safety_stock_agent",
      "slob_disposition_agent",
      "crossdock_transfer_orchestrator"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Positioning & Optimization: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Double-buffered echelons",
        "afterTime": "Network-pooled safety stock",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose positioning & optimization variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Safety Stock Agent automatically recalibrates multi-echelon buffers using live lead-time and demand variance \u2014 cuts working capital by 10\u201318%.",
        "agentId": "meio_safety_stock_agent",
        "toilDuration": "Double-buffered echelons",
        "afterDuration": "Network-pooled safety stock"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional SLOB Disposition Agent Alignment",
        "isToil": true,
        "toilTime": "90d late dead-stock flag",
        "afterTime": "45d early risk velocity",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent positioning & optimization teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "SLOB Disposition Agent analyzes shelf-life risk and triggers promotional bundles or liquidations \u2014 prevents expired stock write-offs. The Slob Disposition Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "slob_disposition_agent",
        "toilDuration": "90d late dead-stock flag",
        "afterDuration": "45d early risk velocity"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "East stockout / West excess",
        "afterTime": "Net-margin lateral rebalance",
        "before": "Manually keys line-by-line adjustments into SAP IBP MEIO after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Inter-Facility Rebalancer generates automated inter-DC and store transfers to balance localized gluts \u2014 eliminates regional out-of-stocks. The Crossdock Transfer Orchestrator continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "crossdock_transfer_orchestrator",
        "toilDuration": "East stockout / West excess",
        "afterDuration": "Net-margin lateral rebalance"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Positioning & Optimization Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Dynamic Fulfillment.",
        "tag": "Positioning & Optimization"
      }
    ],
    "impactDimension": "Working Capital",
    "story": "Calculates and optimizes multi-echelon safety stock buffers, reorder points, and inventory positioning across plants, RDCs, and forward fulfillment centers. Balances customer service level targets against inventory carrying costs.",
    "roleOverview": "Calculates and optimizes multi-echelon safety stock buffers, reorder points, and inventory positioning across plants, RDCs, and forward fulfillment centers. Balances customer service level targets against inventory carrying costs."
  },
  "inventory_controller_buyer": {
    "id": "inventory_controller_buyer",
    "deptId": "inventory_warehouse",
    "subPillarId": "positioning_optimization",
    "subPillarName": "Positioning & Optimization",
    "subPillarColor": "#0284c7",
    "icon": "\u23f3",
    "name": "Inventory Controller / Buyer",
    "role": "Positioning & Optimization \u00b7 Inventory & Warehousing",
    "mandate": "Leads positioning & optimization across Inventory & Warehousing: analyzes shelf-life risk and triggers promotional bundles or liquidations.",
    "summary": "Monitors stock health, inventory velocity, and slow-moving or obsolete (SLOB) goods across the distribution network. Initiates replenishment purchase orders and stock transfer orders to keep distribution centers balanced.",
    "focusAreas": [
      "Positioning & Optimization",
      "SLOB Disposition Agent",
      "Prevents expired stock write-offs",
      "Inventory & Warehousing"
    ],
    "headlineStat": "-38% SLOB Write-Off Loss",
    "headlineLabel": "Write-Off Recovery Impact",
    "timeSaved": "-38% SLOB Write-Off Loss",
    "toilHoursBefore": "2.8% Obsolescence Write-Off",
    "toilHoursAfter": "Early Margin Recovery",
    "primaryAgentId": "slob_disposition_agent",
    "agentIds": [
      "slob_disposition_agent",
      "crossdock_transfer_orchestrator",
      "meio_safety_stock_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Positioning & Optimization: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "90d late dead-stock flag",
        "afterTime": "45d early risk velocity",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose positioning & optimization variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "SLOB Disposition Agent automatically analyzes shelf-life risk and triggers promotional bundles or liquidations \u2014 prevents expired stock write-offs.",
        "agentId": "slob_disposition_agent",
        "toilDuration": "90d late dead-stock flag",
        "afterDuration": "45d early risk velocity"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Safety Stock Agent Alignment",
        "isToil": true,
        "toilTime": "Double-buffered echelons",
        "afterTime": "Network-pooled safety stock",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent positioning & optimization teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Safety Stock Agent recalibrates multi-echelon buffers using live lead-time and demand variance \u2014 cuts working capital by 10\u201318%. The Meio Safety Stock Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "meio_safety_stock_agent",
        "toilDuration": "Double-buffered echelons",
        "afterDuration": "Network-pooled safety stock"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "East stockout / West excess",
        "afterTime": "Net-margin lateral rebalance",
        "before": "Manually keys line-by-line adjustments into SAP IBP MEIO after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Inter-Facility Rebalancer generates automated inter-DC and store transfers to balance localized gluts \u2014 eliminates regional out-of-stocks. The Crossdock Transfer Orchestrator continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "crossdock_transfer_orchestrator",
        "toilDuration": "East stockout / West excess",
        "afterDuration": "Net-margin lateral rebalance"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Positioning & Optimization Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Dynamic Fulfillment.",
        "tag": "Positioning & Optimization"
      }
    ],
    "impactDimension": "Write-Off Recovery",
    "story": "Monitors stock health, inventory velocity, and slow-moving or obsolete (SLOB) goods across the distribution network. Initiates replenishment purchase orders and stock transfer orders to keep distribution centers balanced.",
    "roleOverview": "Monitors stock health, inventory velocity, and slow-moving or obsolete (SLOB) goods across the distribution network. Initiates replenishment purchase orders and stock transfer orders to keep distribution centers balanced."
  },
  "replenishment_planner": {
    "id": "replenishment_planner",
    "deptId": "inventory_warehouse",
    "subPillarId": "positioning_optimization",
    "subPillarName": "Positioning & Optimization",
    "subPillarColor": "#0284c7",
    "icon": "\ud83d\udd04",
    "name": "Replenishment Planner",
    "role": "Positioning & Optimization \u00b7 Inventory & Warehousing",
    "mandate": "Leads positioning & optimization across Inventory & Warehousing: generates automated inter-dc and store transfers to balance localized gluts.",
    "summary": "Generates weekly and daily stock transfer orders (STOs) to replenish regional and forward distribution centers from manufacturing plants. Accounts for transit lead times, warehouse receiving capacities, and demand spikes.",
    "focusAreas": [
      "Positioning & Optimization",
      "Inter-Facility Rebalancer",
      "Eliminates regional out-of-stocks",
      "Inventory & Warehousing"
    ],
    "headlineStat": "-45% Regional Stockouts",
    "headlineLabel": "Service & Stockouts Impact",
    "timeSaved": "-45% Regional Stockouts",
    "toilHoursBefore": "Imbalanced Regional DCs",
    "toilHoursAfter": "Pre-Positioned Hub Balance",
    "primaryAgentId": "crossdock_transfer_orchestrator",
    "agentIds": [
      "crossdock_transfer_orchestrator",
      "meio_safety_stock_agent",
      "slob_disposition_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Positioning & Optimization: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "East stockout / West excess",
        "afterTime": "Net-margin lateral rebalance",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose positioning & optimization variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Inter-Facility Rebalancer automatically generates automated inter-DC and store transfers to balance localized gluts \u2014 eliminates regional out-of-stocks.",
        "agentId": "crossdock_transfer_orchestrator",
        "toilDuration": "East stockout / West excess",
        "afterDuration": "Net-margin lateral rebalance"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Safety Stock Agent Alignment",
        "isToil": true,
        "toilTime": "Double-buffered echelons",
        "afterTime": "Network-pooled safety stock",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent positioning & optimization teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Safety Stock Agent recalibrates multi-echelon buffers using live lead-time and demand variance \u2014 cuts working capital by 10\u201318%. The Meio Safety Stock Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "meio_safety_stock_agent",
        "toilDuration": "Double-buffered echelons",
        "afterDuration": "Network-pooled safety stock"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "90d late dead-stock flag",
        "afterTime": "45d early risk velocity",
        "before": "Manually keys line-by-line adjustments into SAP IBP MEIO after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "SLOB Disposition Agent analyzes shelf-life risk and triggers promotional bundles or liquidations \u2014 prevents expired stock write-offs. The Slob Disposition Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "slob_disposition_agent",
        "toilDuration": "90d late dead-stock flag",
        "afterDuration": "45d early risk velocity"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Positioning & Optimization Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Dynamic Fulfillment.",
        "tag": "Positioning & Optimization"
      }
    ],
    "impactDimension": "Service & Stockouts",
    "story": "Generates weekly and daily stock transfer orders (STOs) to replenish regional and forward distribution centers from manufacturing plants. Accounts for transit lead times, warehouse receiving capacities, and demand spikes.",
    "roleOverview": "Generates weekly and daily stock transfer orders (STOs) to replenish regional and forward distribution centers from manufacturing plants. Accounts for transit lead times, warehouse receiving capacities, and demand spikes."
  },
  "dc_operations_mgr": {
    "id": "dc_operations_mgr",
    "deptId": "inventory_warehouse",
    "subPillarId": "warehouse_operations",
    "subPillarName": "Warehouse Operations",
    "subPillarColor": "#d97706",
    "icon": "\ud83d\udce6",
    "name": "DC Operations Mgr / IE Lead",
    "role": "Warehouse Operations \u00b7 Inventory & Warehousing",
    "mandate": "Leads warehouse operations across Inventory & Warehousing: evaluates co-pick affinity matrices to recommend fast-pick zone re-slotting.",
    "summary": "Directs distribution center throughput, warehouse slotting architecture, and labor productivity. Optimizes putaway, wave picking, and packing flows to achieve high outbound dock velocity and low cost-per-unit handled.",
    "focusAreas": [
      "Warehouse Operations",
      "Dynamic Slotting Agent",
      "Reduces picker transit time by 15\u201330%",
      "Inventory & Warehousing"
    ],
    "headlineStat": "+18% Pick Productivity",
    "headlineLabel": "Warehouse Efficiency Impact",
    "timeSaved": "+18% Pick Productivity",
    "toilHoursBefore": "55% Aisle Walk Waste",
    "toilHoursAfter": "Velocity & Affinity Slotted",
    "primaryAgentId": "warehouse_slotting_agent",
    "agentIds": [
      "warehouse_slotting_agent",
      "dock_to_stock_agent",
      "wave_fulfillment_copilot"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Warehouse Operations: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "55% labor spent walking",
        "afterTime": "Golden-zone affinity map",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose warehouse operations variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dynamic Slotting Agent automatically evaluates co-pick affinity matrices to recommend fast-pick zone re-slotting \u2014 reduces picker transit time by 15\u201330%.",
        "agentId": "warehouse_slotting_agent",
        "toilDuration": "55% labor spent walking",
        "afterDuration": "Golden-zone affinity map"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Dock-to-Stock Agent Alignment",
        "isToil": true,
        "toilTime": "14h floor staging backlog",
        "afterTime": "Direct cross-dock/putaway",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent warehouse operations teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dock-to-Stock Agent parses scanned BOLs and pallet photos to reconcile open ASN variances \u2014 dock turnaround in minutes vs. hours.",
        "agentId": "dock_to_stock_agent",
        "toilDuration": "14h floor staging backlog",
        "afterDuration": "Direct cross-dock/putaway"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Pack-station starvation",
        "afterTime": "Live pick-to-pack pacing",
        "before": "Manually keys line-by-line adjustments into SAP IBP MEIO after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Wave Fulfillment Copilot balances picker lines dynamically to protect carrier pickup cutoff times \u2014 prevents missed dispatch windows (otif).",
        "agentId": "wave_fulfillment_copilot",
        "toilDuration": "Pack-station starvation",
        "afterDuration": "Live pick-to-pack pacing"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Warehouse Operations Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Dynamic Fulfillment.",
        "tag": "Warehouse Operations"
      }
    ],
    "impactDimension": "Warehouse Efficiency",
    "story": "Directs distribution center throughput, warehouse slotting architecture, and labor productivity. Optimizes putaway, wave picking, and packing flows to achieve high outbound dock velocity and low cost-per-unit handled.",
    "roleOverview": "Directs distribution center throughput, warehouse slotting architecture, and labor productivity. Optimizes putaway, wave picking, and packing flows to achieve high outbound dock velocity and low cost-per-unit handled."
  },
  "inbound_receiving_supervisor": {
    "id": "inbound_receiving_supervisor",
    "deptId": "inventory_warehouse",
    "subPillarId": "warehouse_operations",
    "subPillarName": "Warehouse Operations",
    "subPillarColor": "#d97706",
    "icon": "\ud83d\ude9b",
    "name": "Inbound Receiving Supervisor",
    "role": "Warehouse Operations \u00b7 Inventory & Warehousing",
    "mandate": "Leads warehouse operations across Inventory & Warehousing: parses scanned bols and pallet photos to reconcile open asn variances.",
    "summary": "Oversees inbound dock appointments, trailer unloading, and quality receiving verification. Directs ASN validation, cross-dock flow-through, and putaway staging to minimize dock congestion and carrier detention.",
    "focusAreas": [
      "Warehouse Operations",
      "Dock-to-Stock Agent",
      "Dock turnaround in minutes vs. hours",
      "Inventory & Warehousing"
    ],
    "headlineStat": "14 Hrs \u2192 75 Mins Dock-to-Stock",
    "headlineLabel": "Receiving Throughput Impact",
    "timeSaved": "14 Hrs \u2192 75 Mins Dock-to-Stock",
    "toilHoursBefore": "14h Staging Congestion",
    "toilHoursAfter": "75m ASN-Directed Putaway",
    "primaryAgentId": "dock_to_stock_agent",
    "agentIds": [
      "dock_to_stock_agent",
      "wave_fulfillment_copilot",
      "warehouse_slotting_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Warehouse Operations: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "14h floor staging backlog",
        "afterTime": "Direct cross-dock/putaway",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose warehouse operations variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dock-to-Stock Agent automatically parses scanned BOLs and pallet photos to reconcile open ASN variances \u2014 dock turnaround in minutes vs. hours.",
        "agentId": "dock_to_stock_agent",
        "toilDuration": "14h floor staging backlog",
        "afterDuration": "Direct cross-dock/putaway"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Dynamic Slotting Agent Alignment",
        "isToil": true,
        "toilTime": "55% labor spent walking",
        "afterTime": "Golden-zone affinity map",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent warehouse operations teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dynamic Slotting Agent evaluates co-pick affinity matrices to recommend fast-pick zone re-slotting \u2014 reduces picker transit time by 15\u201330%. The Warehouse Slotting Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "warehouse_slotting_agent",
        "toilDuration": "55% labor spent walking",
        "afterDuration": "Golden-zone affinity map"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Pack-station starvation",
        "afterTime": "Live pick-to-pack pacing",
        "before": "Manually keys line-by-line adjustments into SAP IBP MEIO after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Wave Fulfillment Copilot balances picker lines dynamically to protect carrier pickup cutoff times \u2014 prevents missed dispatch windows (otif).",
        "agentId": "wave_fulfillment_copilot",
        "toilDuration": "Pack-station starvation",
        "afterDuration": "Live pick-to-pack pacing"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Warehouse Operations Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Dynamic Fulfillment.",
        "tag": "Warehouse Operations"
      }
    ],
    "impactDimension": "Receiving Throughput",
    "story": "Oversees inbound dock appointments, trailer unloading, and quality receiving verification. Directs ASN validation, cross-dock flow-through, and putaway staging to minimize dock congestion and carrier detention.",
    "roleOverview": "Oversees inbound dock appointments, trailer unloading, and quality receiving verification. Directs ASN validation, cross-dock flow-through, and putaway staging to minimize dock congestion and carrier detention."
  },
  "dc_shift_floor_lead": {
    "id": "dc_shift_floor_lead",
    "deptId": "inventory_warehouse",
    "subPillarId": "warehouse_operations",
    "subPillarName": "Warehouse Operations",
    "subPillarColor": "#d97706",
    "icon": "\u26a1",
    "name": "DC Shift Floor Lead",
    "role": "Warehouse Operations \u00b7 Inventory & Warehousing",
    "mandate": "Leads warehouse operations across Inventory & Warehousing: balances picker lines dynamically to protect carrier pickup cutoff times.",
    "summary": "Coordinates warehouse floor teams, wave release timing, and material handling equipment during active picking shifts. Resolves picking bottlenecks, pack station starvation, and carrier cutoff deadlines.",
    "focusAreas": [
      "Warehouse Operations",
      "Wave Fulfillment Copilot",
      "Prevents missed dispatch windows (OTIF)",
      "Inventory & Warehousing"
    ],
    "headlineStat": "99.1% Carrier Cutoff Hit Rate",
    "headlineLabel": "Dispatch & Labor Impact",
    "timeSaved": "99.1% Carrier Cutoff Hit Rate",
    "toilHoursBefore": "Missed 4PM Carrier Cutoffs",
    "toilHoursAfter": "Dynamic Wave Re-Balancing",
    "primaryAgentId": "wave_fulfillment_copilot",
    "agentIds": [
      "wave_fulfillment_copilot",
      "warehouse_slotting_agent",
      "dock_to_stock_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Warehouse Operations: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Pack-station starvation",
        "afterTime": "Live pick-to-pack pacing",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose warehouse operations variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Wave Fulfillment Copilot automatically balances picker lines dynamically to protect carrier pickup cutoff times \u2014 prevents missed dispatch windows (otif).",
        "agentId": "wave_fulfillment_copilot",
        "toilDuration": "Pack-station starvation",
        "afterDuration": "Live pick-to-pack pacing"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Dynamic Slotting Agent Alignment",
        "isToil": true,
        "toilTime": "55% labor spent walking",
        "afterTime": "Golden-zone affinity map",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent warehouse operations teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dynamic Slotting Agent evaluates co-pick affinity matrices to recommend fast-pick zone re-slotting \u2014 reduces picker transit time by 15\u201330%. The Warehouse Slotting Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "warehouse_slotting_agent",
        "toilDuration": "55% labor spent walking",
        "afterDuration": "Golden-zone affinity map"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "14h floor staging backlog",
        "afterTime": "Direct cross-dock/putaway",
        "before": "Manually keys line-by-line adjustments into SAP IBP MEIO after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dock-to-Stock Agent parses scanned BOLs and pallet photos to reconcile open ASN variances \u2014 dock turnaround in minutes vs. hours.",
        "agentId": "dock_to_stock_agent",
        "toilDuration": "14h floor staging backlog",
        "afterDuration": "Direct cross-dock/putaway"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Warehouse Operations Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Dynamic Fulfillment.",
        "tag": "Warehouse Operations"
      }
    ],
    "impactDimension": "Dispatch & Labor",
    "story": "Coordinates warehouse floor teams, wave release timing, and material handling equipment during active picking shifts. Resolves picking bottlenecks, pack station starvation, and carrier cutoff deadlines.",
    "roleOverview": "Coordinates warehouse floor teams, wave release timing, and material handling equipment during active picking shifts. Resolves picking bottlenecks, pack station starvation, and carrier cutoff deadlines."
  },
  "store_operations_omni_lead": {
    "id": "store_operations_omni_lead",
    "deptId": "inventory_warehouse",
    "subPillarId": "omnichannel_visibility",
    "subPillarName": "Omnichannel Visibility",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83d\udc41\ufe0f",
    "name": "Store Operations / Omni Lead",
    "role": "Omnichannel Visibility \u00b7 Inventory & Warehousing",
    "mandate": "Leads omnichannel visibility across Inventory & Warehousing: identifies shrinkage anomalies when on-hand stock stops scanning at pos.",
    "summary": "Governs store-level fulfillment operations, Ship-from-Store (SFS), and Buy-Online-Pickup-In-Store (BOPIS) execution. Optimizes in-store picking labor, retail backroom staging, and customer order handoffs.",
    "focusAreas": [
      "Omnichannel Visibility",
      "Phantom Inventory Sensor",
      "Triggers targeted floor cycle counts",
      "Inventory & Warehousing"
    ],
    "headlineStat": "-52% Store Phantom Stock",
    "headlineLabel": "On-Shelf Availability Impact",
    "timeSaved": "-52% Store Phantom Stock",
    "toilHoursBefore": "11% Ghost Inventory",
    "toilHoursAfter": "98.5% Shelf Accuracy",
    "primaryAgentId": "planogram_merchandising_vision_auditor",
    "agentIds": [
      "planogram_merchandising_vision_auditor",
      "atp_order_promising_agent",
      "returns_triage_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Omnichannel Visibility: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "11% phantom ERP stock",
        "afterTime": "Vision + POS anomaly flag",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose omnichannel visibility variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Phantom Inventory Sensor automatically identifies shrinkage anomalies when on-hand stock stops scanning at POS \u2014 triggers targeted floor cycle counts.",
        "agentId": "planogram_merchandising_vision_auditor",
        "toilDuration": "11% phantom ERP stock",
        "afterDuration": "Vision + POS anomaly flag"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Omnichannel Order Promising (ATP) Agent Alignment",
        "isToil": true,
        "toilTime": "19% margin-killing splits",
        "afterTime": "Single-node consolidation",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent omnichannel visibility teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Omnichannel Order Promising (ATP) Agent selects lowest-cost fulfillment nodes based on store labor and parcel zones \u2014 lowers parcel costs & split rates. The Atp Order Promising Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "atp_order_promising_agent",
        "toilDuration": "19% margin-killing splits",
        "afterDuration": "Single-node consolidation"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "9d dock pileup",
        "afterTime": "Instant A/B/C disposition",
        "before": "Manually keys line-by-line adjustments into SAP IBP MEIO after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Returns Triage Agent evaluates item condition scans to triage restock, vendor return, or liquidation \u2014 restocks sellable returns within 24h.",
        "agentId": "returns_triage_agent",
        "toilDuration": "9d dock pileup",
        "afterDuration": "Instant A/B/C disposition"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Omnichannel Visibility Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Dynamic Fulfillment.",
        "tag": "Omnichannel Visibility"
      }
    ],
    "impactDimension": "On-Shelf Availability",
    "story": "Governs store-level fulfillment operations, Ship-from-Store (SFS), and Buy-Online-Pickup-In-Store (BOPIS) execution. Optimizes in-store picking labor, retail backroom staging, and customer order handoffs.",
    "roleOverview": "Governs store-level fulfillment operations, Ship-from-Store (SFS), and Buy-Online-Pickup-In-Store (BOPIS) execution. Optimizes in-store picking labor, retail backroom staging, and customer order handoffs."
  },
  "omnichannel_fulfillment_dir": {
    "id": "omnichannel_fulfillment_dir",
    "deptId": "inventory_warehouse",
    "subPillarId": "omnichannel_visibility",
    "subPillarName": "Omnichannel Visibility",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83d\uded2",
    "name": "Omnichannel Fulfillment Dir.",
    "role": "Omnichannel Visibility \u00b7 Inventory & Warehousing",
    "mandate": "Leads omnichannel visibility across Inventory & Warehousing: selects lowest-cost fulfillment nodes based on store labor and parcel zones.",
    "summary": "Directs omnichannel distributed order management (DOM) strategy across retail stores, e-commerce fulfillment hubs, and 3PL partners. Minimizes split shipments and parcel delivery costs while meeting customer delivery SLAs.",
    "focusAreas": [
      "Omnichannel Visibility",
      "Omnichannel Order Promising (ATP) Agent",
      "Lowers parcel costs & split rates",
      "Inventory & Warehousing"
    ],
    "headlineStat": "-22% Split-Shipment Cost",
    "headlineLabel": "Fulfillment Margin Impact",
    "timeSaved": "-22% Split-Shipment Cost",
    "toilHoursBefore": "19% Split-Order Rate",
    "toilHoursAfter": "Margin-Optimal Node Promise",
    "primaryAgentId": "atp_order_promising_agent",
    "agentIds": [
      "atp_order_promising_agent",
      "returns_triage_agent",
      "planogram_merchandising_vision_auditor"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Omnichannel Visibility: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "19% margin-killing splits",
        "afterTime": "Single-node consolidation",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose omnichannel visibility variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Omnichannel Order Promising (ATP) Agent automatically selects lowest-cost fulfillment nodes based on store labor and parcel zones \u2014 lowers parcel costs & split rates.",
        "agentId": "atp_order_promising_agent",
        "toilDuration": "19% margin-killing splits",
        "afterDuration": "Single-node consolidation"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Phantom Inventory Sensor Alignment",
        "isToil": true,
        "toilTime": "11% phantom ERP stock",
        "afterTime": "Vision + POS anomaly flag",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent omnichannel visibility teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Phantom Inventory Sensor identifies shrinkage anomalies when on-hand stock stops scanning at POS \u2014 triggers targeted floor cycle counts. The Planogram Merchandising Vision Auditor continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "planogram_merchandising_vision_auditor",
        "toilDuration": "11% phantom ERP stock",
        "afterDuration": "Vision + POS anomaly flag"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "9d dock pileup",
        "afterTime": "Instant A/B/C disposition",
        "before": "Manually keys line-by-line adjustments into SAP IBP MEIO after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Returns Triage Agent evaluates item condition scans to triage restock, vendor return, or liquidation \u2014 restocks sellable returns within 24h.",
        "agentId": "returns_triage_agent",
        "toilDuration": "9d dock pileup",
        "afterDuration": "Instant A/B/C disposition"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Omnichannel Visibility Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Dynamic Fulfillment.",
        "tag": "Omnichannel Visibility"
      }
    ],
    "impactDimension": "Fulfillment Margin",
    "story": "Directs omnichannel distributed order management (DOM) strategy across retail stores, e-commerce fulfillment hubs, and 3PL partners. Minimizes split shipments and parcel delivery costs while meeting customer delivery SLAs.",
    "roleOverview": "Directs omnichannel distributed order management (DOM) strategy across retail stores, e-commerce fulfillment hubs, and 3PL partners. Minimizes split shipments and parcel delivery costs while meeting customer delivery SLAs."
  },
  "reverse_logistics_lead_wh": {
    "id": "reverse_logistics_lead_wh",
    "deptId": "inventory_warehouse",
    "subPillarId": "omnichannel_visibility",
    "subPillarName": "Omnichannel Visibility",
    "subPillarColor": "#4f46e5",
    "icon": "\u21a9\ufe0f",
    "name": "Reverse Logistics Lead",
    "role": "Omnichannel Visibility \u00b7 Inventory & Warehousing",
    "mandate": "Leads omnichannel visibility across Inventory & Warehousing: evaluates item condition scans to triage restock, vendor return, or liquidation.",
    "summary": "Manages warehouse return processing, inspection sorting, and product disposition routing. Directs refurbishment, repackaging, liquidation, and recycling streams to recover maximum asset value from returned merchandise.",
    "focusAreas": [
      "Omnichannel Visibility",
      "Returns Triage Agent",
      "Restocks sellable returns within 24h",
      "Inventory & Warehousing"
    ],
    "headlineStat": "9 Days \u2192 <24h Return Restock",
    "headlineLabel": "Resale Velocity Impact",
    "timeSaved": "9 Days \u2192 <24h Return Restock",
    "toilHoursBefore": "9d Return Quarantine",
    "toilHoursAfter": "<24h Grade-A Resale Live",
    "primaryAgentId": "returns_triage_agent",
    "agentIds": [
      "returns_triage_agent",
      "planogram_merchandising_vision_auditor",
      "atp_order_promising_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Omnichannel Visibility: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "9d dock pileup",
        "afterTime": "Instant A/B/C disposition",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose omnichannel visibility variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Returns Triage Agent automatically evaluates item condition scans to triage restock, vendor return, or liquidation \u2014 restocks sellable returns within 24h.",
        "agentId": "returns_triage_agent",
        "toilDuration": "9d dock pileup",
        "afterDuration": "Instant A/B/C disposition"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Phantom Inventory Sensor Alignment",
        "isToil": true,
        "toilTime": "11% phantom ERP stock",
        "afterTime": "Vision + POS anomaly flag",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent omnichannel visibility teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Phantom Inventory Sensor identifies shrinkage anomalies when on-hand stock stops scanning at POS \u2014 triggers targeted floor cycle counts. The Planogram Merchandising Vision Auditor continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "planogram_merchandising_vision_auditor",
        "toilDuration": "11% phantom ERP stock",
        "afterDuration": "Vision + POS anomaly flag"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "19% margin-killing splits",
        "afterTime": "Single-node consolidation",
        "before": "Manually keys line-by-line adjustments into SAP IBP MEIO after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Omnichannel Order Promising (ATP) Agent selects lowest-cost fulfillment nodes based on store labor and parcel zones \u2014 lowers parcel costs & split rates. The Atp Order Promising Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "atp_order_promising_agent",
        "toilDuration": "19% margin-killing splits",
        "afterDuration": "Single-node consolidation"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Omnichannel Visibility Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Dynamic Fulfillment.",
        "tag": "Omnichannel Visibility"
      }
    ],
    "impactDimension": "Resale Velocity",
    "story": "Manages warehouse return processing, inspection sorting, and product disposition routing. Directs refurbishment, repackaging, liquidation, and recycling streams to recover maximum asset value from returned merchandise.",
    "roleOverview": "Manages warehouse return processing, inspection sorting, and product disposition routing. Directs refurbishment, repackaging, liquidation, and recycling streams to recover maximum asset value from returned merchandise."
  },
  "transport_planner_inbound_mgr": {
    "id": "transport_planner_inbound_mgr",
    "deptId": "logistics_fleet",
    "subPillarId": "first_mid_mile",
    "subPillarName": "First & Mid-Mile",
    "subPillarColor": "#2563eb",
    "icon": "\ud83d\udcd0",
    "name": "Transport Planner / Inbound Mgr",
    "role": "First & Mid-Mile \u00b7 Distribution & Logistics",
    "mandate": "Leads first & mid-mile across Distribution & Logistics: consolidates vendor ltls into multi-stop ftl linehauls via cube & weight modeling.",
    "summary": "Plans and tenders inbound raw material and finished goods linehaul freight across ocean, rail, and motor carriers. Optimizes load consolidation, lane routing, and carrier contract compliance to control transportation spend.",
    "focusAreas": [
      "First & Mid-Mile",
      "Load Consolidation",
      "12\u201318% higher trailer fill rate",
      "Distribution & Logistics"
    ],
    "headlineStat": "68% \u2192 84% Trailer Cube Fill",
    "headlineLabel": "Fleet & Freight Cost Impact",
    "timeSaved": "68% \u2192 84% Trailer Cube Fill",
    "toilHoursBefore": "28% Unused Trailer Air",
    "toilHoursAfter": "Axle-Legal 3D Multi-Stop",
    "primaryAgentId": "load_consolidation_agent",
    "agentIds": [
      "load_consolidation_agent",
      "yard_dock_sequencer",
      "cold_chain_auditor"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "First & Mid-Mile: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "68% weight-only cube",
        "afterTime": "84% 3D LIFO + axle fit",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose first & mid-mile variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Load Consolidation automatically consolidates vendor LTLs into multi-stop FTL linehauls via cube & weight modeling \u2014 12\u201318% higher trailer fill rate.",
        "agentId": "load_consolidation_agent",
        "toilDuration": "68% weight-only cube",
        "afterDuration": "84% 3D LIFO + axle fit"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Yard Disruption Agent Alignment",
        "isToil": true,
        "toilTime": "3.2h trailer dwell",
        "afterTime": "Live ETA dynamic door slot",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent first & mid-mile teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Yard Disruption Agent parses GPS & gate feeds to flag delays and reassign dock staging doors dynamically \u2014 eliminates demurrage & line starvation.",
        "agentId": "yard_dock_sequencer",
        "toilDuration": "3.2h trailer dwell",
        "afterDuration": "Live ETA dynamic door slot"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Post-delivery logger shock",
        "afterTime": "Live IoT MKT excursion alert",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Cold-Chain Auditor analyzes reefer IoT telemetry to flag thermal excursions and file carrier claims \u2014 prevents perishable food spoilage. The Cold Chain Auditor continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "cold_chain_auditor",
        "toilDuration": "Post-delivery logger shock",
        "afterDuration": "Live IoT MKT excursion alert"
      },
      {
        "time": "4:30 PM",
        "task": "Executive First & Mid-Mile Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "First & Mid-Mile"
      }
    ],
    "impactDimension": "Fleet & Freight Cost",
    "story": "Plans and tenders inbound raw material and finished goods linehaul freight across ocean, rail, and motor carriers. Optimizes load consolidation, lane routing, and carrier contract compliance to control transportation spend.",
    "roleOverview": "Plans and tenders inbound raw material and finished goods linehaul freight across ocean, rail, and motor carriers. Optimizes load consolidation, lane routing, and carrier contract compliance to control transportation spend."
  },
  "yard_master_plant_logistics": {
    "id": "yard_master_plant_logistics",
    "deptId": "logistics_fleet",
    "subPillarId": "first_mid_mile",
    "subPillarName": "First & Mid-Mile",
    "subPillarColor": "#2563eb",
    "icon": "\ud83d\udea7",
    "name": "Yard Master / Plant Logistics",
    "role": "First & Mid-Mile \u00b7 Distribution & Logistics",
    "mandate": "Leads first & mid-mile across Distribution & Logistics: parses gps & gate feeds to flag delays and reassign dock staging doors dynamically.",
    "summary": "Governs trailer yard management, dock door scheduling, and hostler spotter movements at production plants and DCs. Eliminates trailer detention fees and keeps dock doors fed with scheduled loads.",
    "focusAreas": [
      "First & Mid-Mile",
      "Yard Disruption Agent",
      "Eliminates demurrage & line starvation",
      "Distribution & Logistics"
    ],
    "headlineStat": "-68% Carrier Detention Fees",
    "headlineLabel": "Detention & Flow Impact",
    "timeSaved": "-68% Carrier Detention Fees",
    "toilHoursBefore": "$110/hr Gate Wait Fees",
    "toilHoursAfter": "<35m Sequenced Turnaround",
    "primaryAgentId": "yard_dock_sequencer",
    "agentIds": [
      "yard_dock_sequencer",
      "cold_chain_auditor",
      "load_consolidation_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "First & Mid-Mile: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "3.2h trailer dwell",
        "afterTime": "Live ETA dynamic door slot",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose first & mid-mile variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Yard Disruption Agent automatically parses GPS & gate feeds to flag delays and reassign dock staging doors dynamically \u2014 eliminates demurrage & line starvation.",
        "agentId": "yard_dock_sequencer",
        "toilDuration": "3.2h trailer dwell",
        "afterDuration": "Live ETA dynamic door slot"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Load Consolidation Alignment",
        "isToil": true,
        "toilTime": "68% weight-only cube",
        "afterTime": "84% 3D LIFO + axle fit",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent first & mid-mile teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Load Consolidation consolidates vendor LTLs into multi-stop FTL linehauls via cube & weight modeling \u2014 12\u201318% higher trailer fill rate. The Load Consolidation Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "load_consolidation_agent",
        "toilDuration": "68% weight-only cube",
        "afterDuration": "84% 3D LIFO + axle fit"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Post-delivery logger shock",
        "afterTime": "Live IoT MKT excursion alert",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Cold-Chain Auditor analyzes reefer IoT telemetry to flag thermal excursions and file carrier claims \u2014 prevents perishable food spoilage. The Cold Chain Auditor continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "cold_chain_auditor",
        "toilDuration": "Post-delivery logger shock",
        "afterDuration": "Live IoT MKT excursion alert"
      },
      {
        "time": "4:30 PM",
        "task": "Executive First & Mid-Mile Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "First & Mid-Mile"
      }
    ],
    "impactDimension": "Detention & Flow",
    "story": "Governs trailer yard management, dock door scheduling, and hostler spotter movements at production plants and DCs. Eliminates trailer detention fees and keeps dock doors fed with scheduled loads.",
    "roleOverview": "Governs trailer yard management, dock door scheduling, and hostler spotter movements at production plants and DCs. Eliminates trailer detention fees and keeps dock doors fed with scheduled loads."
  },
  "cold_chain_qa_logistics_dir": {
    "id": "cold_chain_qa_logistics_dir",
    "deptId": "logistics_fleet",
    "subPillarId": "first_mid_mile",
    "subPillarName": "First & Mid-Mile",
    "subPillarColor": "#2563eb",
    "icon": "\u2744\ufe0f",
    "name": "Cold Chain QA / Logistics Dir.",
    "role": "First & Mid-Mile \u00b7 Distribution & Logistics",
    "mandate": "Leads first & mid-mile across Distribution & Logistics: analyzes reefer iot telemetry to flag thermal excursions and file carrier claims.",
    "summary": "Oversees temperature-controlled refrigerated transportation and cold storage compliance. Monitors real-time IoT temperature sensor streams and reefer telematics to prevent spoilage and cargo claims.",
    "focusAreas": [
      "First & Mid-Mile",
      "Cold-Chain Auditor",
      "Prevents perishable food spoilage",
      "Distribution & Logistics"
    ],
    "headlineStat": "-58% Reefer Spoilage Loss",
    "headlineLabel": "Spoilage & QA Risk Impact",
    "timeSaved": "-58% Reefer Spoilage Loss",
    "toilHoursBefore": "3.2% Excursion Rejection",
    "toilHoursAfter": "Live MKT Intervention",
    "primaryAgentId": "cold_chain_auditor",
    "agentIds": [
      "cold_chain_auditor",
      "load_consolidation_agent",
      "yard_dock_sequencer"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "First & Mid-Mile: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Post-delivery logger shock",
        "afterTime": "Live IoT MKT excursion alert",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose first & mid-mile variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Cold-Chain Auditor automatically analyzes reefer IoT telemetry to flag thermal excursions and file carrier claims \u2014 prevents perishable food spoilage.",
        "agentId": "cold_chain_auditor",
        "toilDuration": "Post-delivery logger shock",
        "afterDuration": "Live IoT MKT excursion alert"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Load Consolidation Alignment",
        "isToil": true,
        "toilTime": "68% weight-only cube",
        "afterTime": "84% 3D LIFO + axle fit",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent first & mid-mile teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Load Consolidation consolidates vendor LTLs into multi-stop FTL linehauls via cube & weight modeling \u2014 12\u201318% higher trailer fill rate. The Load Consolidation Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "load_consolidation_agent",
        "toilDuration": "68% weight-only cube",
        "afterDuration": "84% 3D LIFO + axle fit"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "3.2h trailer dwell",
        "afterTime": "Live ETA dynamic door slot",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Yard Disruption Agent parses GPS & gate feeds to flag delays and reassign dock staging doors dynamically \u2014 eliminates demurrage & line starvation.",
        "agentId": "yard_dock_sequencer",
        "toilDuration": "3.2h trailer dwell",
        "afterDuration": "Live ETA dynamic door slot"
      },
      {
        "time": "4:30 PM",
        "task": "Executive First & Mid-Mile Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "First & Mid-Mile"
      }
    ],
    "impactDimension": "Spoilage & QA Risk",
    "story": "Oversees temperature-controlled refrigerated transportation and cold storage compliance. Monitors real-time IoT temperature sensor streams and reefer telematics to prevent spoilage and cargo claims.",
    "roleOverview": "Oversees temperature-controlled refrigerated transportation and cold storage compliance. Monitors real-time IoT temperature sensor streams and reefer telematics to prevent spoilage and cargo claims."
  },
  "outbound_lead_industrial_eng": {
    "id": "outbound_lead_industrial_eng",
    "deptId": "logistics_fleet",
    "subPillarId": "store_replenishment",
    "subPillarName": "Store Replenishment",
    "subPillarColor": "#d97706",
    "icon": "\ud83e\uddf1",
    "name": "Outbound Lead / Industrial Eng.",
    "role": "Store Replenishment \u00b7 Distribution & Logistics",
    "mandate": "Leads store replenishment across Distribution & Logistics: sequences dc pick waves to match individual store planograms and shelf layouts.",
    "summary": "Designs outbound shipping processes, trailer loading patterns, and pallet stacking algorithms. Implements 3D load consolidation and aisle-aligned store pallet sequencing to optimize cubic space and speed store restocking.",
    "focusAreas": [
      "Store Replenishment",
      "Load & Pallet Sequence Optimizer",
      "Cuts store stocking labor by 20\u201335%",
      "Distribution & Logistics"
    ],
    "headlineStat": "-28% In-Store Stocking Labor",
    "headlineLabel": "Store Labor Cost Impact",
    "timeSaved": "-28% In-Store Stocking Labor",
    "toilHoursBefore": "Mixed-Aisle Sort Chaos",
    "toilHoursAfter": "Aisle-Pure Roll-Off Pallets",
    "primaryAgentId": "aisle_aligned_pallet_agent",
    "agentIds": [
      "aisle_aligned_pallet_agent",
      "store_capacity_agent",
      "port_drayage_orchestrator"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Store Replenishment: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "45m backroom pallet breakdown",
        "afterTime": "Direct-to-aisle bay build",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose store replenishment variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Load & Pallet Sequence Optimizer automatically sequences DC pick waves to match individual store planograms and shelf layouts \u2014 cuts store stocking labor by 20\u201335%.",
        "agentId": "aisle_aligned_pallet_agent",
        "toilDuration": "45m backroom pallet breakdown",
        "afterDuration": "Direct-to-aisle bay build"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Node & Receiving Capacity Agent Alignment",
        "isToil": true,
        "toilTime": "125% backroom cube jam",
        "afterTime": "Store-cube-capped push",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent store replenishment teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Node & Receiving Capacity Agent throttles push replenishment based on store backroom limits and live POS velocity \u2014 reduces backroom stock by 25%. The Node & Receiving Capacity Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "store_capacity_agent",
        "toilDuration": "125% backroom cube jam",
        "afterDuration": "Store-cube-capped push"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "$500+ urban curfew fines",
        "afterTime": "Municipal ordinance routing",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Curfew Orchestrator coordinates municipal delivery curfews and store dock shift schedules dynamically \u2014 98%+ on-time store window compliance.",
        "agentId": "port_drayage_orchestrator",
        "toilDuration": "$500+ urban curfew fines",
        "afterDuration": "Municipal ordinance routing"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Store Replenishment Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "Store Replenishment"
      }
    ],
    "impactDimension": "Store Labor Cost",
    "story": "Designs outbound shipping processes, trailer loading patterns, and pallet stacking algorithms. Implements 3D load consolidation and aisle-aligned store pallet sequencing to optimize cubic space and speed store restocking.",
    "roleOverview": "Designs outbound shipping processes, trailer loading patterns, and pallet stacking algorithms. Implements 3D load consolidation and aisle-aligned store pallet sequencing to optimize cubic space and speed store restocking."
  },
  "store_replenishment_lead": {
    "id": "store_replenishment_lead",
    "deptId": "logistics_fleet",
    "subPillarId": "store_replenishment",
    "subPillarName": "Store Replenishment",
    "subPillarColor": "#d97706",
    "icon": "\ud83c\udfec",
    "name": "Store Replenishment Lead",
    "role": "Store Replenishment \u00b7 Distribution & Logistics",
    "mandate": "Leads store replenishment across Distribution & Logistics: throttles push replenishment based on store backroom limits and live pos velocity.",
    "summary": "Coordinates store delivery windows, cross-dock route schedules, and direct store delivery (DSD) replenishment. Aligns distribution center dispatches with individual store receiving dock capacities.",
    "focusAreas": [
      "Store Replenishment",
      "Node & Receiving Capacity Agent",
      "Reduces backroom stock by 25%",
      "Distribution & Logistics"
    ],
    "headlineStat": "-26% Backroom Overflow",
    "headlineLabel": "Backroom Efficiency Impact",
    "timeSaved": "-26% Backroom Overflow",
    "toilHoursBefore": "Congested Store Backrooms",
    "toilHoursAfter": "Cubic-Paced Delivery Waves",
    "primaryAgentId": "store_capacity_agent",
    "agentIds": [
      "store_capacity_agent",
      "port_drayage_orchestrator",
      "aisle_aligned_pallet_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Store Replenishment: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "125% backroom cube jam",
        "afterTime": "Store-cube-capped push",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose store replenishment variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Node & Receiving Capacity Agent automatically throttles push replenishment based on store backroom limits and live POS velocity \u2014 reduces backroom stock by 25%.",
        "agentId": "store_capacity_agent",
        "toilDuration": "125% backroom cube jam",
        "afterDuration": "Store-cube-capped push"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Load & Pallet Sequence Optimizer Alignment",
        "isToil": true,
        "toilTime": "45m backroom pallet breakdown",
        "afterTime": "Direct-to-aisle bay build",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent store replenishment teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Load & Pallet Sequence Optimizer sequences DC pick waves to match individual store planograms and shelf layouts \u2014 cuts store stocking labor by 20\u201335%. The Aisle Aligned Pallet Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "aisle_aligned_pallet_agent",
        "toilDuration": "45m backroom pallet breakdown",
        "afterDuration": "Direct-to-aisle bay build"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "$500+ urban curfew fines",
        "afterTime": "Municipal ordinance routing",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Curfew Orchestrator coordinates municipal delivery curfews and store dock shift schedules dynamically \u2014 98%+ on-time store window compliance.",
        "agentId": "port_drayage_orchestrator",
        "toilDuration": "$500+ urban curfew fines",
        "afterDuration": "Municipal ordinance routing"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Store Replenishment Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "Store Replenishment"
      }
    ],
    "impactDimension": "Backroom Efficiency",
    "story": "Coordinates store delivery windows, cross-dock route schedules, and direct store delivery (DSD) replenishment. Aligns distribution center dispatches with individual store receiving dock capacities.",
    "roleOverview": "Coordinates store delivery windows, cross-dock route schedules, and direct store delivery (DSD) replenishment. Aligns distribution center dispatches with individual store receiving dock capacities."
  },
  "retail_logistics_dispatcher": {
    "id": "retail_logistics_dispatcher",
    "deptId": "logistics_fleet",
    "subPillarId": "store_replenishment",
    "subPillarName": "Store Replenishment",
    "subPillarColor": "#d97706",
    "icon": "\ud83d\udd50",
    "name": "Retail Logistics Dispatcher",
    "role": "Store Replenishment \u00b7 Distribution & Logistics",
    "mandate": "Leads store replenishment across Distribution & Logistics: coordinates municipal delivery curfews and store dock shift schedules dynamically.",
    "summary": "Dispatches dedicated private fleet routes and common carrier truckloads to retail stores and commercial customers. Tracks en-route transit milestones and resolves driver delays to ensure on-time store delivery.",
    "focusAreas": [
      "Store Replenishment",
      "Curfew Orchestrator",
      "98%+ on-time store window compliance",
      "Distribution & Logistics"
    ],
    "headlineStat": "98.6% Urban Window Hit Rate",
    "headlineLabel": "Compliance & OTIF Impact",
    "timeSaved": "98.6% Urban Window Hit Rate",
    "toilHoursBefore": "Curfew Fines & Refusals",
    "toilHoursAfter": "Noise/EV/Window Sequenced",
    "primaryAgentId": "port_drayage_orchestrator",
    "agentIds": [
      "port_drayage_orchestrator",
      "aisle_aligned_pallet_agent",
      "store_capacity_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Store Replenishment: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "$500+ urban curfew fines",
        "afterTime": "Municipal ordinance routing",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose store replenishment variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Curfew Orchestrator automatically coordinates municipal delivery curfews and store dock shift schedules dynamically \u2014 98%+ on-time store window compliance.",
        "agentId": "port_drayage_orchestrator",
        "toilDuration": "$500+ urban curfew fines",
        "afterDuration": "Municipal ordinance routing"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Load & Pallet Sequence Optimizer Alignment",
        "isToil": true,
        "toilTime": "45m backroom pallet breakdown",
        "afterTime": "Direct-to-aisle bay build",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent store replenishment teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Load & Pallet Sequence Optimizer sequences DC pick waves to match individual store planograms and shelf layouts \u2014 cuts store stocking labor by 20\u201335%. The Aisle Aligned Pallet Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "aisle_aligned_pallet_agent",
        "toilDuration": "45m backroom pallet breakdown",
        "afterDuration": "Direct-to-aisle bay build"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "125% backroom cube jam",
        "afterTime": "Store-cube-capped push",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Node & Receiving Capacity Agent throttles push replenishment based on store backroom limits and live POS velocity \u2014 reduces backroom stock by 25%. The Node & Receiving Capacity Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "store_capacity_agent",
        "toilDuration": "125% backroom cube jam",
        "afterDuration": "Store-cube-capped push"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Store Replenishment Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "Store Replenishment"
      }
    ],
    "impactDimension": "Compliance & OTIF",
    "story": "Dispatches dedicated private fleet routes and common carrier truckloads to retail stores and commercial customers. Tracks en-route transit milestones and resolves driver delays to ensure on-time store delivery.",
    "roleOverview": "Dispatches dedicated private fleet routes and common carrier truckloads to retail stores and commercial customers. Tracks en-route transit milestones and resolves driver delays to ensure on-time store delivery."
  },
  "last_mile_operations_lead": {
    "id": "last_mile_operations_lead",
    "deptId": "logistics_fleet",
    "subPillarId": "last_mile_delivery",
    "subPillarName": "Last-Mile Delivery",
    "subPillarColor": "#059669",
    "icon": "\ud83d\uddfa\ufe0f",
    "name": "Last-Mile Operations Lead",
    "role": "Last-Mile Delivery \u00b7 Distribution & Logistics",
    "mandate": "Leads last-mile delivery across Distribution & Logistics: interprets gate codes, apartment delivery notes, and aerial imagery to guide drivers.",
    "summary": "Directs urban last-mile delivery networks, courier partnerships, and dynamic parcel routing. Minimizes failed delivery drops and address exceptions through accurate geocoding and automated driver guidance.",
    "focusAreas": [
      "Last-Mile Delivery",
      "Geocoding Intelligence",
      "Drops failed deliveries by 30\u201345%",
      "Distribution & Logistics"
    ],
    "headlineStat": "-38% Failed First Drops",
    "headlineLabel": "Last-Mile Cost Impact",
    "timeSaved": "-38% Failed First Drops",
    "toilHoursBefore": "6.4% Failed-Drop Re-Runs",
    "toilHoursAfter": "Rooftop & Gate-Pin Verified",
    "primaryAgentId": "geocoding_intelligence_agent",
    "agentIds": [
      "geocoding_intelligence_agent",
      "multimodal_mode_shift_agent",
      "otif_penalty_shield"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Last-Mile Delivery: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "$16.50 failed-drop cost",
        "afterTime": "Pre-dispatch pin correction",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose last-mile delivery variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Geocoding Intelligence automatically interprets gate codes, apartment delivery notes, and aerial imagery to guide drivers \u2014 drops failed deliveries by 30\u201345%.",
        "agentId": "geocoding_intelligence_agent",
        "toilDuration": "$16.50 failed-drop cost",
        "afterDuration": "Pre-dispatch pin correction"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Courier Allocation Alignment",
        "isToil": true,
        "toilTime": "DIM-weight surcharge leaks",
        "afterTime": "Carton + carrier rate shop",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent last-mile delivery teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Courier Allocation routes parcels dynamically across internal fleet, 3PL, and gig couriers by rate card \u2014 lowers last-mile cost by 8\u201314%. The Multimodal Mode Shift Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "multimodal_mode_shift_agent",
        "toilDuration": "DIM-weight surcharge leaks",
        "afterDuration": "Carton + carrier rate shop"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "$6.50/call WISMO volume",
        "afterTime": "Proactive SMS/portal ETA",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Delivery Exception Copilot detects en-route exceptions and updates customers proactively with reschedule links \u2014 decreases wismo calls by up to 60%.",
        "agentId": "otif_penalty_shield",
        "toilDuration": "$6.50/call WISMO volume",
        "afterDuration": "Proactive SMS/portal ETA"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Last-Mile Delivery Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "Last-Mile Delivery"
      }
    ],
    "impactDimension": "Last-Mile Cost",
    "story": "Directs urban last-mile delivery networks, courier partnerships, and dynamic parcel routing. Minimizes failed delivery drops and address exceptions through accurate geocoding and automated driver guidance.",
    "roleOverview": "Directs urban last-mile delivery networks, courier partnerships, and dynamic parcel routing. Minimizes failed delivery drops and address exceptions through accurate geocoding and automated driver guidance."
  },
  "ecommerce_logistics_dir": {
    "id": "ecommerce_logistics_dir",
    "deptId": "logistics_fleet",
    "subPillarId": "last_mile_delivery",
    "subPillarName": "Last-Mile Delivery",
    "subPillarColor": "#059669",
    "icon": "\ud83d\udce6",
    "name": "E-Commerce Logistics Dir.",
    "role": "Last-Mile Delivery \u00b7 Distribution & Logistics",
    "mandate": "Leads last-mile delivery across Distribution & Logistics: routes parcels dynamically across internal fleet, 3pl, and gig couriers by rate card.",
    "summary": "Governs e-commerce parcel fulfillment strategy, carrier rate card negotiations, and delivery experience SLAs. Balances expedited air freight and ground regional parcel injection to reduce shipping costs.",
    "focusAreas": [
      "Last-Mile Delivery",
      "Courier Allocation",
      "Lowers last-mile cost by 8\u201314%",
      "Distribution & Logistics"
    ],
    "headlineStat": "-11.5% Last-Mile Cost / Order",
    "headlineLabel": "Parcel & Shipping Spend Impact",
    "timeSaved": "-11.5% Last-Mile Cost / Order",
    "toilHoursBefore": "Static Carrier Overpay",
    "toilHoursAfter": "Dynamic Rate- & SLA-Shopped",
    "primaryAgentId": "multimodal_mode_shift_agent",
    "agentIds": [
      "multimodal_mode_shift_agent",
      "otif_penalty_shield",
      "geocoding_intelligence_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Last-Mile Delivery: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "DIM-weight surcharge leaks",
        "afterTime": "Carton + carrier rate shop",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose last-mile delivery variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Courier Allocation automatically routes parcels dynamically across internal fleet, 3PL, and gig couriers by rate card \u2014 lowers last-mile cost by 8\u201314%.",
        "agentId": "multimodal_mode_shift_agent",
        "toilDuration": "DIM-weight surcharge leaks",
        "afterDuration": "Carton + carrier rate shop"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Geocoding Intelligence Alignment",
        "isToil": true,
        "toilTime": "$16.50 failed-drop cost",
        "afterTime": "Pre-dispatch pin correction",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent last-mile delivery teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Geocoding Intelligence interprets gate codes, apartment delivery notes, and aerial imagery to guide drivers \u2014 drops failed deliveries by 30\u201345%.",
        "agentId": "geocoding_intelligence_agent",
        "toilDuration": "$16.50 failed-drop cost",
        "afterDuration": "Pre-dispatch pin correction"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "$6.50/call WISMO volume",
        "afterTime": "Proactive SMS/portal ETA",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Delivery Exception Copilot detects en-route exceptions and updates customers proactively with reschedule links \u2014 decreases wismo calls by up to 60%.",
        "agentId": "otif_penalty_shield",
        "toilDuration": "$6.50/call WISMO volume",
        "afterDuration": "Proactive SMS/portal ETA"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Last-Mile Delivery Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "Last-Mile Delivery"
      }
    ],
    "impactDimension": "Parcel & Shipping Spend",
    "story": "Governs e-commerce parcel fulfillment strategy, carrier rate card negotiations, and delivery experience SLAs. Balances expedited air freight and ground regional parcel injection to reduce shipping costs.",
    "roleOverview": "Governs e-commerce parcel fulfillment strategy, carrier rate card negotiations, and delivery experience SLAs. Balances expedited air freight and ground regional parcel injection to reduce shipping costs."
  },
  "customer_support_ops_lead": {
    "id": "customer_support_ops_lead",
    "deptId": "logistics_fleet",
    "subPillarId": "last_mile_delivery",
    "subPillarName": "Last-Mile Delivery",
    "subPillarColor": "#059669",
    "icon": "\ud83d\udcac",
    "name": "Customer Support Ops Lead",
    "role": "Last-Mile Delivery \u00b7 Distribution & Logistics",
    "mandate": "Leads last-mile delivery across Distribution & Logistics: detects en-route exceptions and updates customers proactively with reschedule links.",
    "summary": "Oversees order tracking customer support, delivery exception management, and delivery reschedule notifications. Resolves 'Where Is My Order' (WISMO) queries quickly with real-time carrier tracking telemetry.",
    "focusAreas": [
      "Last-Mile Delivery",
      "Delivery Exception Copilot",
      "Decreases WISMO calls by up to 60%",
      "Distribution & Logistics"
    ],
    "headlineStat": "-56% WISMO Support Tickets",
    "headlineLabel": "Support & OTIF Cost Impact",
    "timeSaved": "-56% WISMO Support Tickets",
    "toilHoursBefore": "38% Inbound WISMO Calls",
    "toilHoursAfter": "Proactive Exception Rescue",
    "primaryAgentId": "otif_penalty_shield",
    "agentIds": [
      "otif_penalty_shield",
      "geocoding_intelligence_agent",
      "multimodal_mode_shift_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Last-Mile Delivery: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "$6.50/call WISMO volume",
        "afterTime": "Proactive SMS/portal ETA",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose last-mile delivery variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Delivery Exception Copilot automatically detects en-route exceptions and updates customers proactively with reschedule links \u2014 decreases wismo calls by up to 60%.",
        "agentId": "otif_penalty_shield",
        "toilDuration": "$6.50/call WISMO volume",
        "afterDuration": "Proactive SMS/portal ETA"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Geocoding Intelligence Alignment",
        "isToil": true,
        "toilTime": "$16.50 failed-drop cost",
        "afterTime": "Pre-dispatch pin correction",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent last-mile delivery teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Geocoding Intelligence interprets gate codes, apartment delivery notes, and aerial imagery to guide drivers \u2014 drops failed deliveries by 30\u201345%.",
        "agentId": "geocoding_intelligence_agent",
        "toilDuration": "$16.50 failed-drop cost",
        "afterDuration": "Pre-dispatch pin correction"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "DIM-weight surcharge leaks",
        "afterTime": "Carton + carrier rate shop",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Courier Allocation routes parcels dynamically across internal fleet, 3PL, and gig couriers by rate card \u2014 lowers last-mile cost by 8\u201314%. The Multimodal Mode Shift Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "multimodal_mode_shift_agent",
        "toilDuration": "DIM-weight surcharge leaks",
        "afterDuration": "Carton + carrier rate shop"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Last-Mile Delivery Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "Last-Mile Delivery"
      }
    ],
    "impactDimension": "Support & OTIF Cost",
    "story": "Oversees order tracking customer support, delivery exception management, and delivery reschedule notifications. Resolves 'Where Is My Order' (WISMO) queries quickly with real-time carrier tracking telemetry.",
    "roleOverview": "Oversees order tracking customer support, delivery exception management, and delivery reschedule notifications. Resolves 'Where Is My Order' (WISMO) queries quickly with real-time carrier tracking telemetry."
  },
  "fleet_dispatcher_central_ops": {
    "id": "fleet_dispatcher_central_ops",
    "deptId": "logistics_fleet",
    "subPillarId": "route_carrier",
    "subPillarName": "Route & Carrier",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83d\ude9a",
    "name": "Fleet Dispatcher / Central Ops",
    "role": "Route & Carrier \u00b7 Distribution & Logistics",
    "mandate": "Leads route & carrier across Distribution & Logistics: recalculates multi-stop routes using live google maps traffic, radar, and bridge limits.",
    "summary": "Manages central route dispatch, hours-of-service (HOS) driver compliance, and dynamic route optimization using live traffic and weather radar. Re-routes vehicles around highway bottlenecks to protect delivery commitments.",
    "focusAreas": [
      "Route & Carrier",
      "Dynamic Rerouter",
      "Cuts fleet fuel usage by 6\u201310%",
      "Distribution & Logistics"
    ],
    "headlineStat": "-8.4% Fleet Fuel & Empty Miles",
    "headlineLabel": "Fuel & Fleet Efficiency Impact",
    "timeSaved": "-8.4% Fleet Fuel & Empty Miles",
    "toilHoursBefore": "Out-of-Route & Traffic Burn",
    "toilHoursAfter": "Live VRP + HOS Rerouting",
    "primaryAgentId": "fleetflow_dispatch",
    "agentIds": [
      "fleetflow_dispatch",
      "freight_control_tower",
      "freight_bill_audit_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Route & Carrier: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Weather/closure delays",
        "afterTime": "Live VRP corridor reroute",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose route & carrier variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dynamic Rerouter automatically recalculates multi-stop routes using live Google Maps traffic, radar, and bridge limits \u2014 cuts fleet fuel usage by 6\u201310%.",
        "agentId": "fleetflow_dispatch",
        "toilDuration": "Weather/closure delays",
        "afterDuration": "Live VRP corridor reroute"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Routing Guide Compliance Alignment",
        "isToil": true,
        "toilTime": "22% primary tender rejects",
        "afterTime": "Acceptance-scored cascade",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent route & carrier teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Routing Guide Compliance tracks carrier tender acceptance & OTIF to reprioritize waterfall routing guides \u2014 reduces spot freight by 15\u201320%. The Freight Control Tower continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "freight_control_tower",
        "toilDuration": "22% primary tender rejects",
        "afterDuration": "Acceptance-scored cascade"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Unverified detention/fuel",
        "afterTime": "GPS geofence + DOE check",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Freight Bill Audit Agent extracts signed PODs and rate contracts via OCR to audit accessorial surcharges \u2014 captures 3\u20137% in overbilled fees.",
        "agentId": "freight_bill_audit_agent",
        "toilDuration": "Unverified detention/fuel",
        "afterDuration": "GPS geofence + DOE check"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Route & Carrier Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "Route & Carrier"
      }
    ],
    "impactDimension": "Fuel & Fleet Efficiency",
    "story": "Manages central route dispatch, hours-of-service (HOS) driver compliance, and dynamic route optimization using live traffic and weather radar. Re-routes vehicles around highway bottlenecks to protect delivery commitments.",
    "roleOverview": "Manages central route dispatch, hours-of-service (HOS) driver compliance, and dynamic route optimization using live traffic and weather radar. Re-routes vehicles around highway bottlenecks to protect delivery commitments."
  },
  "transport_procurement_lead": {
    "id": "transport_procurement_lead",
    "deptId": "logistics_fleet",
    "subPillarId": "route_carrier",
    "subPillarName": "Route & Carrier",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83d\udccb",
    "name": "Transport Procurement Lead",
    "role": "Route & Carrier \u00b7 Distribution & Logistics",
    "mandate": "Leads route & carrier across Distribution & Logistics: tracks carrier tender acceptance & otif to reprioritize waterfall routing guides.",
    "summary": "Negotiates annual freight carrier rate contracts, spot market tenders, and dedicated fleet capacity agreements across motor, intermodal, ocean, and air modes. Optimizes carrier performance and freight budgets.",
    "focusAreas": [
      "Route & Carrier",
      "Routing Guide Compliance",
      "Reduces spot freight by 15\u201320%",
      "Distribution & Logistics"
    ],
    "headlineStat": "-19% Spot-Market Premium",
    "headlineLabel": "Contract vs. Spot Spend Impact",
    "timeSaved": "-19% Spot-Market Premium",
    "toilHoursBefore": "22% Tender Rejection Leak",
    "toilHoursAfter": "94% Routing-Guide Compliance",
    "primaryAgentId": "freight_control_tower",
    "agentIds": [
      "freight_control_tower",
      "freight_bill_audit_agent",
      "fleetflow_dispatch"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Route & Carrier: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "22% primary tender rejects",
        "afterTime": "Acceptance-scored cascade",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose route & carrier variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Routing Guide Compliance automatically tracks carrier tender acceptance & OTIF to reprioritize waterfall routing guides \u2014 reduces spot freight by 15\u201320%.",
        "agentId": "freight_control_tower",
        "toilDuration": "22% primary tender rejects",
        "afterDuration": "Acceptance-scored cascade"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Dynamic Rerouter Alignment",
        "isToil": true,
        "toilTime": "Weather/closure delays",
        "afterTime": "Live VRP corridor reroute",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent route & carrier teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dynamic Rerouter recalculates multi-stop routes using live Google Maps traffic, radar, and bridge limits \u2014 cuts fleet fuel usage by 6\u201310%. The Fleetflow Dispatch continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "fleetflow_dispatch",
        "toilDuration": "Weather/closure delays",
        "afterDuration": "Live VRP corridor reroute"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Unverified detention/fuel",
        "afterTime": "GPS geofence + DOE check",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Freight Bill Audit Agent extracts signed PODs and rate contracts via OCR to audit accessorial surcharges \u2014 captures 3\u20137% in overbilled fees.",
        "agentId": "freight_bill_audit_agent",
        "toilDuration": "Unverified detention/fuel",
        "afterDuration": "GPS geofence + DOE check"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Route & Carrier Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "Route & Carrier"
      }
    ],
    "impactDimension": "Contract vs. Spot Spend",
    "story": "Negotiates annual freight carrier rate contracts, spot market tenders, and dedicated fleet capacity agreements across motor, intermodal, ocean, and air modes. Optimizes carrier performance and freight budgets.",
    "roleOverview": "Negotiates annual freight carrier rate contracts, spot market tenders, and dedicated fleet capacity agreements across motor, intermodal, ocean, and air modes. Optimizes carrier performance and freight budgets."
  },
  "freight_controller_claims": {
    "id": "freight_controller_claims",
    "deptId": "logistics_fleet",
    "subPillarId": "route_carrier",
    "subPillarName": "Route & Carrier",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83e\uddfe",
    "name": "Freight Controller / Claims",
    "role": "Route & Carrier \u00b7 Distribution & Logistics",
    "mandate": "Leads route & carrier across Distribution & Logistics: extracts signed pods and rate contracts via ocr to audit accessorial surcharges.",
    "summary": "Audits carrier freight bills against agreed rate sheets, tenders, and accessorial fees. Files and recovers loss, damage, and detention claims (OS&D) to protect transportation budgets from billing errors.",
    "focusAreas": [
      "Route & Carrier",
      "Freight Bill Audit Agent",
      "Captures 3\u20137% in overbilled fees",
      "Distribution & Logistics"
    ],
    "headlineStat": "4.8% Overbilled Freight Saved",
    "headlineLabel": "Freight Spend Recovery Impact",
    "timeSaved": "4.8% Overbilled Freight Saved",
    "toilHoursBefore": "5.6% EDI 210 Billing Errors",
    "toilHoursAfter": "100% Line-by-Line Tariff Audit",
    "primaryAgentId": "freight_bill_audit_agent",
    "agentIds": [
      "freight_bill_audit_agent",
      "fleetflow_dispatch",
      "freight_control_tower"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Route & Carrier: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Unverified detention/fuel",
        "afterTime": "GPS geofence + DOE check",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose route & carrier variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Freight Bill Audit Agent automatically extracts signed PODs and rate contracts via OCR to audit accessorial surcharges \u2014 captures 3\u20137% in overbilled fees.",
        "agentId": "freight_bill_audit_agent",
        "toilDuration": "Unverified detention/fuel",
        "afterDuration": "GPS geofence + DOE check"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Dynamic Rerouter Alignment",
        "isToil": true,
        "toilTime": "Weather/closure delays",
        "afterTime": "Live VRP corridor reroute",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent route & carrier teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Dynamic Rerouter recalculates multi-stop routes using live Google Maps traffic, radar, and bridge limits \u2014 cuts fleet fuel usage by 6\u201310%. The Fleetflow Dispatch continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "fleetflow_dispatch",
        "toilDuration": "Weather/closure delays",
        "afterDuration": "Live VRP corridor reroute"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "22% primary tender rejects",
        "afterTime": "Acceptance-scored cascade",
        "before": "Manually keys line-by-line adjustments into Oracle OTM after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Routing Guide Compliance tracks carrier tender acceptance & OTIF to reprioritize waterfall routing guides \u2014 reduces spot freight by 15\u201320%. The Freight Control Tower continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "freight_control_tower",
        "toilDuration": "22% primary tender rejects",
        "afterDuration": "Acceptance-scored cascade"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Route & Carrier Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across End-to-End Fulfillment.",
        "tag": "Route & Carrier"
      }
    ],
    "impactDimension": "Freight Spend Recovery",
    "story": "Audits carrier freight bills against agreed rate sheets, tenders, and accessorial fees. Files and recovers loss, damage, and detention claims (OS&D) to protect transportation budgets from billing errors.",
    "roleOverview": "Audits carrier freight bills against agreed rate sheets, tenders, and accessorial fees. Files and recovers loss, damage, and detention claims (OS&D) to protect transportation budgets from billing errors."
  },
  "reverse_logistics_fraud_lead": {
    "id": "reverse_logistics_fraud_lead",
    "deptId": "circular_enable",
    "subPillarId": "returns_claims_mgmt",
    "subPillarName": "Returns & Claims Mgmt",
    "subPillarColor": "#059669",
    "icon": "\ud83d\udd0d",
    "name": "Reverse Logistics / Fraud Lead",
    "role": "Returns & Claims Mgmt \u00b7 Returns & Reverse Logistics",
    "mandate": "Leads returns & claims mgmt across Returns & Reverse Logistics: analyzes item photos and packaging video feeds to detect wear or swapped tags.",
    "summary": "Directs customer return authorization policies, warranty validation, and return fraud prevention. Implements computer vision and return history scoring to identify serial fraud claims and wardrobing abuse.",
    "focusAreas": [
      "Returns & Claims Mgmt",
      "Return Fraud Sentinel",
      "Cuts returns fraud abuse by 25\u201340%",
      "Returns & Reverse Logistics"
    ],
    "headlineStat": "-34% Return Fraud Leakage",
    "headlineLabel": "Fraud & Margin Protection Impact",
    "timeSaved": "-34% Return Fraud Leakage",
    "toilHoursBefore": "13.7% Abusive/Fraud RMAs",
    "toilHoursAfter": "Serial- & Risk-Gated RMA",
    "primaryAgentId": "reverse_rma_optimizer",
    "agentIds": [
      "reverse_rma_optimizer",
      "keep_it_routing_advisor",
      "osd_freight_claims_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Returns & Claims Mgmt: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Empty-box / swap fraud",
        "afterTime": "Serial + receipt verification",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose returns & claims mgmt variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Return Fraud Sentinel automatically analyzes item photos and packaging video feeds to detect wear or swapped tags \u2014 cuts returns fraud abuse by 25\u201340%.",
        "agentId": "reverse_rma_optimizer",
        "toilDuration": "Empty-box / swap fraud",
        "afterDuration": "Serial + receipt verification"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Keep-It & Routing Advisor Alignment",
        "isToil": true,
        "toilTime": "$14 return ship on $12 item",
        "afterTime": "Margin-positive Keep-It/donate",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent returns & claims mgmt teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Keep-It & Routing Advisor evaluates salvage margins vs reverse freight to determine keep-it instant refunds \u2014 lowers net return costs by 15\u201322%.",
        "agentId": "keep_it_routing_advisor",
        "toilDuration": "$14 return ship on $12 item",
        "afterDuration": "Margin-positive Keep-It/donate"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Missed 9-month/5-day window",
        "afterTime": "Auto-triggered dock filing",
        "before": "Manually keys line-by-line adjustments into SAP Claims & Returns after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "OS&D Freight Claims reconciles eBOLs, dock damage logs, and carrier contracts to auto-file disputes \u2014 resolves carrier claims in <72 hours. The Osd Freight Claims Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "osd_freight_claims_agent",
        "toilDuration": "Missed 9-month/5-day window",
        "afterDuration": "Auto-triggered dock filing"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Returns & Claims Mgmt Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Circularity & Value Recovery.",
        "tag": "Returns & Claims Mgmt"
      }
    ],
    "impactDimension": "Fraud & Margin Protection",
    "story": "Directs customer return authorization policies, warranty validation, and return fraud prevention. Implements computer vision and return history scoring to identify serial fraud claims and wardrobing abuse.",
    "roleOverview": "Directs customer return authorization policies, warranty validation, and return fraud prevention. Implements computer vision and return history scoring to identify serial fraud claims and wardrobing abuse."
  },
  "customer_experience_cx_lead": {
    "id": "customer_experience_cx_lead",
    "deptId": "circular_enable",
    "subPillarId": "returns_claims_mgmt",
    "subPillarName": "Returns & Claims Mgmt",
    "subPillarColor": "#059669",
    "icon": "\ud83d\udc9d",
    "name": "Customer Experience (CX) Lead",
    "role": "Returns & Claims Mgmt \u00b7 Returns & Reverse Logistics",
    "mandate": "Leads returns & claims mgmt across Returns & Reverse Logistics: evaluates salvage margins vs reverse freight to determine keep-it instant refunds.",
    "summary": "Designs customer-friendly return, exchange, and instant refund policies that protect brand loyalty. Coordinates 'keep-it' salvage recommendations to eliminate costly reverse shipping on low-value items.",
    "focusAreas": [
      "Returns & Claims Mgmt",
      "Keep-It & Routing Advisor",
      "Lowers net return costs by 15\u201322%",
      "Returns & Reverse Logistics"
    ],
    "headlineStat": "-19% Net Reverse Cost",
    "headlineLabel": "Net Return Recovery Impact",
    "timeSaved": "-19% Net Reverse Cost",
    "toilHoursBefore": "Negative-Margin Return Shipping",
    "toilHoursAfter": "Profit-Optimal RMA Routing",
    "primaryAgentId": "keep_it_routing_advisor",
    "agentIds": [
      "keep_it_routing_advisor",
      "osd_freight_claims_agent",
      "reverse_rma_optimizer"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Returns & Claims Mgmt: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "$14 return ship on $12 item",
        "afterTime": "Margin-positive Keep-It/donate",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose returns & claims mgmt variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Keep-It & Routing Advisor automatically evaluates salvage margins vs reverse freight to determine keep-it instant refunds \u2014 lowers net return costs by 15\u201322%.",
        "agentId": "keep_it_routing_advisor",
        "toilDuration": "$14 return ship on $12 item",
        "afterDuration": "Margin-positive Keep-It/donate"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Return Fraud Sentinel Alignment",
        "isToil": true,
        "toilTime": "Empty-box / swap fraud",
        "afterTime": "Serial + receipt verification",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent returns & claims mgmt teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Return Fraud Sentinel analyzes item photos and packaging video feeds to detect wear or swapped tags \u2014 cuts returns fraud abuse by 25\u201340%. The Reverse Rma Optimizer continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "reverse_rma_optimizer",
        "toilDuration": "Empty-box / swap fraud",
        "afterDuration": "Serial + receipt verification"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Missed 9-month/5-day window",
        "afterTime": "Auto-triggered dock filing",
        "before": "Manually keys line-by-line adjustments into SAP Claims & Returns after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "OS&D Freight Claims reconciles eBOLs, dock damage logs, and carrier contracts to auto-file disputes \u2014 resolves carrier claims in <72 hours. The Osd Freight Claims Agent continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "osd_freight_claims_agent",
        "toilDuration": "Missed 9-month/5-day window",
        "afterDuration": "Auto-triggered dock filing"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Returns & Claims Mgmt Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Circularity & Value Recovery.",
        "tag": "Returns & Claims Mgmt"
      }
    ],
    "impactDimension": "Net Return Recovery",
    "story": "Designs customer-friendly return, exchange, and instant refund policies that protect brand loyalty. Coordinates 'keep-it' salvage recommendations to eliminate costly reverse shipping on low-value items.",
    "roleOverview": "Designs customer-friendly return, exchange, and instant refund policies that protect brand loyalty. Coordinates 'keep-it' salvage recommendations to eliminate costly reverse shipping on low-value items."
  },
  "claims_specialist_controller": {
    "id": "claims_specialist_controller",
    "deptId": "circular_enable",
    "subPillarId": "returns_claims_mgmt",
    "subPillarName": "Returns & Claims Mgmt",
    "subPillarColor": "#059669",
    "icon": "\ud83d\udcd1",
    "name": "Claims Specialist / Controller",
    "role": "Returns & Claims Mgmt \u00b7 Returns & Reverse Logistics",
    "mandate": "Leads returns & claims mgmt across Returns & Reverse Logistics: reconciles ebols, dock damage logs, and carrier contracts to auto-file disputes.",
    "summary": "Manages commercial freight damage claims, Over-Short-and-Damage (OS&D) settlements, and vendor chargebacks. Resolves discrepancies between electronic bills of lading and dock receiving damage logs.",
    "focusAreas": [
      "Returns & Claims Mgmt",
      "OS&D Freight Claims",
      "Resolves carrier claims in <72 hours",
      "Returns & Reverse Logistics"
    ],
    "headlineStat": "+42% Carrier OS&D Recovery",
    "headlineLabel": "Claims Recovery Impact",
    "timeSaved": "+42% Carrier OS&D Recovery",
    "toilHoursBefore": "38% Missed Claim Windows",
    "toilHoursAfter": "<48h Filed Evidence Packets",
    "primaryAgentId": "osd_freight_claims_agent",
    "agentIds": [
      "osd_freight_claims_agent",
      "reverse_rma_optimizer",
      "keep_it_routing_advisor"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Returns & Claims Mgmt: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Missed 9-month/5-day window",
        "afterTime": "Auto-triggered dock filing",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose returns & claims mgmt variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "OS&D Freight Claims automatically reconciles eBOLs, dock damage logs, and carrier contracts to auto-file disputes \u2014 resolves carrier claims in <72 hours.",
        "agentId": "osd_freight_claims_agent",
        "toilDuration": "Missed 9-month/5-day window",
        "afterDuration": "Auto-triggered dock filing"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Return Fraud Sentinel Alignment",
        "isToil": true,
        "toilTime": "Empty-box / swap fraud",
        "afterTime": "Serial + receipt verification",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent returns & claims mgmt teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Return Fraud Sentinel analyzes item photos and packaging video feeds to detect wear or swapped tags \u2014 cuts returns fraud abuse by 25\u201340%. The Reverse Rma Optimizer continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations to human planners in under 45 seconds.",
        "agentId": "reverse_rma_optimizer",
        "toilDuration": "Empty-box / swap fraud",
        "afterDuration": "Serial + receipt verification"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "$14 return ship on $12 item",
        "afterTime": "Margin-positive Keep-It/donate",
        "before": "Manually keys line-by-line adjustments into SAP Claims & Returns after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Keep-It & Routing Advisor evaluates salvage margins vs reverse freight to determine keep-it instant refunds \u2014 lowers net return costs by 15\u201322%.",
        "agentId": "keep_it_routing_advisor",
        "toilDuration": "$14 return ship on $12 item",
        "afterDuration": "Margin-positive Keep-It/donate"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Returns & Claims Mgmt Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Circularity & Value Recovery.",
        "tag": "Returns & Claims Mgmt"
      }
    ],
    "impactDimension": "Claims Recovery",
    "story": "Manages commercial freight damage claims, Over-Short-and-Damage (OS&D) settlements, and vendor chargebacks. Resolves discrepancies between electronic bills of lading and dock receiving damage logs.",
    "roleOverview": "Manages commercial freight damage claims, Over-Short-and-Damage (OS&D) settlements, and vendor chargebacks. Resolves discrepancies between electronic bills of lading and dock receiving damage logs."
  },
  "merchandising_store_ops_mgr": {
    "id": "merchandising_store_ops_mgr",
    "deptId": "circular_enable",
    "subPillarId": "expiry_markdowns",
    "subPillarName": "Expiry & Markdowns",
    "subPillarColor": "#d97706",
    "icon": "\ud83c\udff7\ufe0f",
    "name": "Merchandising / Store Ops Mgr",
    "role": "Expiry & Markdowns \u00b7 Returns & Reverse Logistics",
    "mandate": "Leads expiry & markdowns across Returns & Reverse Logistics: correlates days-to-expiry (dte) with sales velocity to trigger esl shelf price cuts.",
    "summary": "Governs in-store markdown schedules, shelf clearance velocity, and seasonal product liquidation. Uses sales velocity analytics to discount aging inventory dynamically before expiration.",
    "focusAreas": [
      "Expiry & Markdowns",
      "Shelf-Life & Dynamic Pricing Agent",
      "Cuts perishable scrap by 20\u201335%",
      "Returns & Reverse Logistics"
    ],
    "headlineStat": "-30% Perishable Expiry Shrink",
    "headlineLabel": "Shrink & Gross Margin Impact",
    "timeSaved": "-30% Perishable Expiry Shrink",
    "toilHoursBefore": "4.6% Fresh Write-Offs",
    "toilHoursAfter": "Elasticity-Timed Clearance",
    "primaryAgentId": "dynamic_markdown_agent",
    "agentIds": [
      "dynamic_markdown_agent",
      "short_dated_redistributor",
      "food_waste_esg_copilot"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Expiry & Markdowns: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Late 50%-off panic dump",
        "afterTime": "Day-by-day price elasticity",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose expiry & markdowns variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Shelf-Life & Dynamic Pricing Agent automatically correlates days-to-expiry (DTE) with sales velocity to trigger ESL shelf price cuts \u2014 cuts perishable scrap by 20\u201335%.",
        "agentId": "dynamic_markdown_agent",
        "toilDuration": "Late 50%-off panic dump",
        "afterDuration": "Day-by-day price elasticity"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Short-Dated Redistributor Alignment",
        "isToil": true,
        "toilTime": "Retailer 75%-life rejection",
        "afterTime": "Matched to high-turn stores",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent expiry & markdowns teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Short-Dated Redistributor matches near-date DC lots with discounters or food banks before acceptance cutoffs \u2014 diverts bulk perishables from landfill.",
        "agentId": "short_dated_redistributor",
        "toilDuration": "Retailer 75%-life rejection",
        "afterDuration": "Matched to high-turn stores"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Unclaimed IRC 170(e)(3) tax",
        "afterTime": " Certified donation tax pack",
        "before": "Manually keys line-by-line adjustments into SAP Claims & Returns after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Spoilage, Scrap & ESG Recovery Copilot aggregates store shrink and organic haul logs to generate audited GHG diversion filings \u2014 automates annual circularity reporting.",
        "agentId": "food_waste_esg_copilot",
        "toilDuration": "Unclaimed IRC 170(e)(3) tax",
        "afterDuration": " Certified donation tax pack"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Expiry & Markdowns Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Circularity & Value Recovery.",
        "tag": "Expiry & Markdowns"
      }
    ],
    "impactDimension": "Shrink & Gross Margin",
    "story": "Governs in-store markdown schedules, shelf clearance velocity, and seasonal product liquidation. Uses sales velocity analytics to discount aging inventory dynamically before expiration.",
    "roleOverview": "Governs in-store markdown schedules, shelf clearance velocity, and seasonal product liquidation. Uses sales velocity analytics to discount aging inventory dynamically before expiration."
  },
  "inventory_disposition_lead": {
    "id": "inventory_disposition_lead",
    "deptId": "circular_enable",
    "subPillarId": "expiry_markdowns",
    "subPillarName": "Expiry & Markdowns",
    "subPillarColor": "#d97706",
    "icon": "\ud83d\udce6",
    "name": "Inventory Disposition Lead",
    "role": "Expiry & Markdowns \u00b7 Returns & Reverse Logistics",
    "mandate": "Leads expiry & markdowns across Returns & Reverse Logistics: matches near-date dc lots with discounters or food banks before acceptance cutoffs.",
    "summary": "Coordinates bulk secondary market liquidation, salvage auction tenders, and product diversion to off-price retailers. Recovers working capital from discontinued and returned merchandise.",
    "focusAreas": [
      "Expiry & Markdowns",
      "Short-Dated Redistributor",
      "Diverts bulk perishables from landfill",
      "Returns & Reverse Logistics"
    ],
    "headlineStat": "-36% Short-Dated DC Scrap",
    "headlineLabel": "Write-Off Avoidance Impact",
    "timeSaved": "-36% Short-Dated DC Scrap",
    "toilHoursBefore": "FEFO Shelf-Life Rejections",
    "toilHoursAfter": "High-Velocity Channel Match",
    "primaryAgentId": "short_dated_redistributor",
    "agentIds": [
      "short_dated_redistributor",
      "food_waste_esg_copilot",
      "dynamic_markdown_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Expiry & Markdowns: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Retailer 75%-life rejection",
        "afterTime": "Matched to high-turn stores",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose expiry & markdowns variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Short-Dated Redistributor automatically matches near-date DC lots with discounters or food banks before acceptance cutoffs \u2014 diverts bulk perishables from landfill.",
        "agentId": "short_dated_redistributor",
        "toilDuration": "Retailer 75%-life rejection",
        "afterDuration": "Matched to high-turn stores"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Shelf-Life & Dynamic Pricing Agent Alignment",
        "isToil": true,
        "toilTime": "Late 50%-off panic dump",
        "afterTime": "Day-by-day price elasticity",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent expiry & markdowns teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Shelf-Life & Dynamic Pricing Agent correlates days-to-expiry (DTE) with sales velocity to trigger ESL shelf price cuts \u2014 cuts perishable scrap by 20\u201335%.",
        "agentId": "dynamic_markdown_agent",
        "toilDuration": "Late 50%-off panic dump",
        "afterDuration": "Day-by-day price elasticity"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Unclaimed IRC 170(e)(3) tax",
        "afterTime": " Certified donation tax pack",
        "before": "Manually keys line-by-line adjustments into SAP Claims & Returns after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Spoilage, Scrap & ESG Recovery Copilot aggregates store shrink and organic haul logs to generate audited GHG diversion filings \u2014 automates annual circularity reporting.",
        "agentId": "food_waste_esg_copilot",
        "toilDuration": "Unclaimed IRC 170(e)(3) tax",
        "afterDuration": " Certified donation tax pack"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Expiry & Markdowns Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Circularity & Value Recovery.",
        "tag": "Expiry & Markdowns"
      }
    ],
    "impactDimension": "Write-Off Avoidance",
    "story": "Coordinates bulk secondary market liquidation, salvage auction tenders, and product diversion to off-price retailers. Recovers working capital from discontinued and returned merchandise.",
    "roleOverview": "Coordinates bulk secondary market liquidation, salvage auction tenders, and product diversion to off-price retailers. Recovers working capital from discontinued and returned merchandise."
  },
  "cso_circular_lead": {
    "id": "cso_circular_lead",
    "deptId": "circular_enable",
    "subPillarId": "expiry_markdowns",
    "subPillarName": "Expiry & Markdowns",
    "subPillarColor": "#d97706",
    "icon": "\ud83c\udf31",
    "name": "Chief Sustainability Officer",
    "role": "Expiry & Markdowns \u00b7 Returns & Reverse Logistics",
    "mandate": "Leads expiry & markdowns across Returns & Reverse Logistics: aggregates store shrink and organic haul logs to generate audited ghg diversion filings.",
    "summary": "Drives circular economy initiatives, closed-loop packaging reuse, and corporate zero-waste landfill targets. Tracks greenhouse gas offsets and recycled material flows for audited ESG sustainability reporting.",
    "focusAreas": [
      "Expiry & Markdowns",
      "Spoilage, Scrap & ESG Recovery Copilot",
      "Automates annual circularity reporting",
      "Returns & Reverse Logistics"
    ],
    "headlineStat": "100% Tax-Credit & Zero-Waste Audit",
    "headlineLabel": "Tax & ESG Value Impact",
    "timeSaved": "100% Tax-Credit & Zero-Waste Audit",
    "toilHoursBefore": "Unclaimed Donation Credits",
    "toilHoursAfter": "Automated Upcycle & Tax Ledger",
    "primaryAgentId": "food_waste_esg_copilot",
    "agentIds": [
      "food_waste_esg_copilot",
      "dynamic_markdown_agent",
      "short_dated_redistributor"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Expiry & Markdowns: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Unclaimed IRC 170(e)(3) tax",
        "afterTime": " Certified donation tax pack",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose expiry & markdowns variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Spoilage, Scrap & ESG Recovery Copilot automatically aggregates store shrink and organic haul logs to generate audited GHG diversion filings \u2014 automates annual circularity reporting.",
        "agentId": "food_waste_esg_copilot",
        "toilDuration": "Unclaimed IRC 170(e)(3) tax",
        "afterDuration": " Certified donation tax pack"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Shelf-Life & Dynamic Pricing Agent Alignment",
        "isToil": true,
        "toilTime": "Late 50%-off panic dump",
        "afterTime": "Day-by-day price elasticity",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent expiry & markdowns teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Shelf-Life & Dynamic Pricing Agent correlates days-to-expiry (DTE) with sales velocity to trigger ESL shelf price cuts \u2014 cuts perishable scrap by 20\u201335%.",
        "agentId": "dynamic_markdown_agent",
        "toilDuration": "Late 50%-off panic dump",
        "afterDuration": "Day-by-day price elasticity"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Retailer 75%-life rejection",
        "afterTime": "Matched to high-turn stores",
        "before": "Manually keys line-by-line adjustments into SAP Claims & Returns after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Short-Dated Redistributor matches near-date DC lots with discounters or food banks before acceptance cutoffs \u2014 diverts bulk perishables from landfill.",
        "agentId": "short_dated_redistributor",
        "toilDuration": "Retailer 75%-life rejection",
        "afterDuration": "Matched to high-turn stores"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Expiry & Markdowns Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Circularity & Value Recovery.",
        "tag": "Expiry & Markdowns"
      }
    ],
    "impactDimension": "Tax & ESG Value",
    "story": "Drives circular economy initiatives, closed-loop packaging reuse, and corporate zero-waste landfill targets. Tracks greenhouse gas offsets and recycled material flows for audited ESG sustainability reporting.",
    "roleOverview": "Drives circular economy initiatives, closed-loop packaging reuse, and corporate zero-waste landfill targets. Tracks greenhouse gas offsets and recycled material flows for audited ESG sustainability reporting."
  },
  "asset_recovery_rti_manager": {
    "id": "asset_recovery_rti_manager",
    "deptId": "circular_enable",
    "subPillarId": "pallet_tote_reclamation",
    "subPillarName": "Pallet & Tote Reclamation",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83d\udd04",
    "name": "Asset Recovery / RTI Manager",
    "role": "Pallet & Tote Reclamation \u00b7 Returns & Reverse Logistics",
    "mandate": "Leads pallet & tote reclamation across Returns & Reverse Logistics: reconciles rfid portal scans with chep/peco statements to detect hoarding nodes.",
    "summary": "Manages reusable transport items (RTIs)\u2014including reusable plastic totes, pallets, and cryogenic containers. Tracks asset cycles and minimizes loss across customer supply loops.",
    "focusAreas": [
      "Pallet & Tote Reclamation",
      "RTI Balance Reconciler",
      "Eliminates 30% in non-return fee fines",
      "Returns & Reverse Logistics"
    ],
    "headlineStat": "-32% Pallet & Tote Loss Fees",
    "headlineLabel": "Asset CapEx & Fines Impact",
    "timeSaved": "-32% Pallet & Tote Loss Fees",
    "toilHoursBefore": "15% Annual RTI Shrinkage",
    "toilHoursAfter": "Serialized Pool Reconciliation",
    "primaryAgentId": "rti_balance_reconciler",
    "agentIds": [
      "rti_balance_reconciler",
      "intermodal_rail_linehaul_agent",
      "sanitation_health_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Pallet & Tote Reclamation: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Unbilled distributor tote holds",
        "afterTime": "BOL in/out ledger match",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose pallet & tote reclamation variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "RTI Balance Reconciler automatically reconciles RFID portal scans with CHEP/PECO statements to detect hoarding nodes \u2014 eliminates 30% in non-return fee fines.",
        "agentId": "rti_balance_reconciler",
        "toilDuration": "Unbilled distributor tote holds",
        "afterDuration": "BOL in/out ledger match"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional Milk-Run Consolidation Alignment",
        "isToil": true,
        "toilTime": "Empty store-return trailers",
        "afterTime": "Scheduled tote/RMA sweeps",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent pallet & tote reclamation teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Milk-Run Consolidation schedules dynamic backhauls to collect empty roll cages and RPCs from retail stores \u2014 boosts backhaul fill rate by 25\u201340%.",
        "agentId": "intermodal_rail_linehaul_agent",
        "toilDuration": "Empty store-return trailers",
        "afterDuration": "Scheduled tote/RMA sweeps"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Paper wash-log blindspots",
        "afterTime": "RFID wash-temp/ATP lock",
        "before": "Manually keys line-by-line adjustments into SAP Claims & Returns after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Sanitation & Health Agent inspects return photos and wash logs for structural fatigue and chemical compliance \u2014 extends reusable lifecycle by 15\u201320%.",
        "agentId": "sanitation_health_agent",
        "toilDuration": "Paper wash-log blindspots",
        "afterDuration": "RFID wash-temp/ATP lock"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Pallet & Tote Reclamation Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Circularity & Value Recovery.",
        "tag": "Pallet & Tote Reclamation"
      }
    ],
    "impactDimension": "Asset CapEx & Fines",
    "story": "Manages reusable transport items (RTIs)\u2014including reusable plastic totes, pallets, and cryogenic containers. Tracks asset cycles and minimizes loss across customer supply loops.",
    "roleOverview": "Manages reusable transport items (RTIs)\u2014including reusable plastic totes, pallets, and cryogenic containers. Tracks asset cycles and minimizes loss across customer supply loops."
  },
  "reverse_transport_planner": {
    "id": "reverse_transport_planner",
    "deptId": "circular_enable",
    "subPillarId": "pallet_tote_reclamation",
    "subPillarName": "Pallet & Tote Reclamation",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83d\ude9b",
    "name": "Reverse Transport Planner",
    "role": "Pallet & Tote Reclamation \u00b7 Returns & Reverse Logistics",
    "mandate": "Leads pallet & tote reclamation across Returns & Reverse Logistics: schedules dynamic backhauls to collect empty roll cages and rpcs from retail stores.",
    "summary": "Plans cost-effective return shipping, backhaul consolidation, and regional return consolidation center (RCC) routing. Integrates empty backhaul trailers into primary freight routes to cut return shipping expenses.",
    "focusAreas": [
      "Pallet & Tote Reclamation",
      "Milk-Run Consolidation",
      "Boosts backhaul fill rate by 25\u201340%",
      "Returns & Reverse Logistics"
    ],
    "headlineStat": "+34% Return Fleet Cube Fill",
    "headlineLabel": "Backhaul Efficiency Impact",
    "timeSaved": "+34% Return Fleet Cube Fill",
    "toilHoursBefore": "36% Empty Return Trailers",
    "toilHoursAfter": "Consolidated Milk-Run Sweeps",
    "primaryAgentId": "intermodal_rail_linehaul_agent",
    "agentIds": [
      "intermodal_rail_linehaul_agent",
      "sanitation_health_agent",
      "rti_balance_reconciler"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Pallet & Tote Reclamation: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Empty store-return trailers",
        "afterTime": "Scheduled tote/RMA sweeps",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose pallet & tote reclamation variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Milk-Run Consolidation automatically schedules dynamic backhauls to collect empty roll cages and RPCs from retail stores \u2014 boosts backhaul fill rate by 25\u201340%.",
        "agentId": "intermodal_rail_linehaul_agent",
        "toilDuration": "Empty store-return trailers",
        "afterDuration": "Scheduled tote/RMA sweeps"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional RTI Balance Reconciler Alignment",
        "isToil": true,
        "toilTime": "Unbilled distributor tote holds",
        "afterTime": "BOL in/out ledger match",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent pallet & tote reclamation teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "RTI Balance Reconciler reconciles RFID portal scans with CHEP/PECO statements to detect hoarding nodes \u2014 eliminates 30% in non-return fee fines.",
        "agentId": "rti_balance_reconciler",
        "toilDuration": "Unbilled distributor tote holds",
        "afterDuration": "BOL in/out ledger match"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Paper wash-log blindspots",
        "afterTime": "RFID wash-temp/ATP lock",
        "before": "Manually keys line-by-line adjustments into SAP Claims & Returns after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Sanitation & Health Agent inspects return photos and wash logs for structural fatigue and chemical compliance \u2014 extends reusable lifecycle by 15\u201320%.",
        "agentId": "sanitation_health_agent",
        "toilDuration": "Paper wash-log blindspots",
        "afterDuration": "RFID wash-temp/ATP lock"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Pallet & Tote Reclamation Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Circularity & Value Recovery.",
        "tag": "Pallet & Tote Reclamation"
      }
    ],
    "impactDimension": "Backhaul Efficiency",
    "story": "Plans cost-effective return shipping, backhaul consolidation, and regional return consolidation center (RCC) routing. Integrates empty backhaul trailers into primary freight routes to cut return shipping expenses.",
    "roleOverview": "Plans cost-effective return shipping, backhaul consolidation, and regional return consolidation center (RCC) routing. Integrates empty backhaul trailers into primary freight routes to cut return shipping expenses."
  },
  "packaging_qa_food_safety": {
    "id": "packaging_qa_food_safety",
    "deptId": "circular_enable",
    "subPillarId": "pallet_tote_reclamation",
    "subPillarName": "Pallet & Tote Reclamation",
    "subPillarColor": "#4f46e5",
    "icon": "\ud83e\uddfc",
    "name": "Packaging QA / Food Safety",
    "role": "Pallet & Tote Reclamation \u00b7 Returns & Reverse Logistics",
    "mandate": "Leads pallet & tote reclamation across Returns & Reverse Logistics: inspects return photos and wash logs for structural fatigue and chemical compliance.",
    "summary": "Audits return packaging integrity, food contact safety compliance, and hazardous material return transport. Enforces sanitary handling standards to prevent contamination in circular packaging loops.",
    "focusAreas": [
      "Pallet & Tote Reclamation",
      "Sanitation & Health Agent",
      "Extends reusable lifecycle by 15\u201320%",
      "Returns & Reverse Logistics"
    ],
    "headlineStat": "+18% Reusable Asset Lifespan",
    "headlineLabel": "Asset Life & QA Impact",
    "timeSaved": "+18% Reusable Asset Lifespan",
    "toilHoursBefore": "Premature Scrapping & QA Risk",
    "toilHoursAfter": "Cycle-Verified Wash & Repair",
    "primaryAgentId": "sanitation_health_agent",
    "agentIds": [
      "sanitation_health_agent",
      "rti_balance_reconciler",
      "intermodal_rail_linehaul_agent"
    ],
    "dayInLife": [
      {
        "time": "8:30 AM",
        "task": "Pallet & Tote Reclamation: Signal & Telemetry Triage",
        "isToil": true,
        "toilTime": "Paper wash-log blindspots",
        "afterTime": "RFID wash-temp/ATP lock",
        "before": "Manually pulls ERP, WMS/TMS, and portal spreadsheets to diagnose pallet & tote reclamation variances and exceptions across regions. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Sanitation & Health Agent automatically inspects return photos and wash logs for structural fatigue and chemical compliance \u2014 extends reusable lifecycle by 15\u201320%.",
        "agentId": "sanitation_health_agent",
        "toilDuration": "Paper wash-log blindspots",
        "afterDuration": "RFID wash-temp/ATP lock"
      },
      {
        "time": "11:00 AM",
        "task": "Cross-Functional RTI Balance Reconciler Alignment",
        "isToil": true,
        "toilTime": "Unbilled distributor tote holds",
        "afterTime": "BOL in/out ledger match",
        "before": "Chases email approvals and reconciles conflicting assumptions across adjacent pallet & tote reclamation teams. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "RTI Balance Reconciler reconciles RFID portal scans with CHEP/PECO statements to detect hoarding nodes \u2014 eliminates 30% in non-return fee fines.",
        "agentId": "rti_balance_reconciler",
        "toilDuration": "Unbilled distributor tote holds",
        "afterDuration": "BOL in/out ledger match"
      },
      {
        "time": "2:00 PM",
        "task": "Exception Resolution & ERP Write-Back",
        "isToil": true,
        "toilTime": "Empty store-return trailers",
        "afterTime": "Scheduled tote/RMA sweeps",
        "before": "Manually keys line-by-line adjustments into SAP Claims & Returns after afternoon fire-drills. Planners spend hours exporting multi-system spreadsheets, running broken VLOOKUPs, and chasing email updates across departments, causing 2\u20133 week analysis lags and reactive fire-drills.",
        "after": "Milk-Run Consolidation schedules dynamic backhauls to collect empty roll cages and RPCs from retail stores \u2014 boosts backhaul fill rate by 25\u201340%.",
        "agentId": "intermodal_rail_linehaul_agent",
        "toilDuration": "Empty store-return trailers",
        "afterDuration": "Scheduled tote/RMA sweeps"
      },
      {
        "time": "4:30 PM",
        "task": "Executive Pallet & Tote Reclamation Governance Review",
        "isToil": false,
        "activity": "Reviews exception-only scorecards and locks decisions across Circularity & Value Recovery.",
        "tag": "Pallet & Tote Reclamation"
      }
    ],
    "impactDimension": "Asset Life & QA",
    "story": "Audits return packaging integrity, food contact safety compliance, and hazardous material return transport. Enforces sanitary handling standards to prevent contamination in circular packaging loops.",
    "roleOverview": "Audits return packaging integrity, food contact safety compliance, and hazardous material return transport. Enforces sanitary handling standards to prevent contamination in circular packaging loops."
  }
};

    Object.defineProperty(PERSONAS, 'demand_planning_dir', { get: () => PERSONAS['demand_planner_forecaster'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'cpfr_channel_mgr', { get: () => PERSONAS['commercial_planning_lead'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'promo_launch_planner', { get: () => PERSONAS['trade_marketing_manager'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'area_sales_field_ops_lead', { get: () => PERSONAS['key_account_manager'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'distributor_claims_settlement_spec', { get: () => PERSONAS['revenue_trade_finance_lead'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'sop_ibp_lead', { get: () => PERSONAS['sop_supply_planning_dir'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'bom_change_launch_lead', { get: () => PERSONAS['lifecycle_materials_mgr'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'sc_finops_network_architect', { get: () => PERSONAS['commercial_finance_director'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'supplier_risk_lead', { get: () => PERSONAS['procurement_dir_risk_mgr'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'supplier_quality_lead', { get: () => PERSONAS['procurement_operations_lead'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'sc_sustainability_esg_lead', { get: () => PERSONAS['chief_sustainability_officer'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'category_sourcing_mgr', { get: () => PERSONAS['category_sourcing_mgr_direct'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'tariff_compliance_spec', { get: () => PERSONAS['commercial_sourcing_legal'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'mps_scheduling_lead', { get: () => PERSONAS['master_production_scheduler'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'plant_oee_maintenance_mgr', { get: () => PERSONAS['supply_chain_ops_director'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'manufacturing_quality_eng', { get: () => PERSONAS['qa_manager_line_inspector'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'meio_inventory_mgr', { get: () => PERSONAS['inventory_optimization_lead'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'warehouse_slotting_lead', { get: () => PERSONAS['dc_operations_mgr'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'dock_yard_supervisor', { get: () => PERSONAS['inbound_receiving_supervisor'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'tmd_merchandising_mgr', { get: () => PERSONAS['store_operations_omni_lead'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'atp_fulfillment_spec', { get: () => PERSONAS['omnichannel_fulfillment_dir'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'network_logistics_lead', { get: () => PERSONAS['transport_planner_inbound_mgr'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'air_cargo_charter_lead', { get: () => PERSONAS['outbound_lead_industrial_eng'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'global_trade_port_mgr', { get: () => PERSONAS['retail_logistics_dispatcher'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'otif_customer_service_lead', { get: () => PERSONAS['customer_support_ops_lead'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'fleet_dispatch_mgr', { get: () => PERSONAS['fleet_dispatcher_central_ops'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'freight_claims_analyst', { get: () => PERSONAS['freight_controller_claims'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'reverse_logistics_mgr', { get: () => PERSONAS['reverse_logistics_fraud_lead'], enumerable: false, configurable: true });
    Object.defineProperty(PERSONAS, 'intermodal_rail_linehaul_lead', { get: () => PERSONAS['reverse_transport_planner'], enumerable: false, configurable: true });
