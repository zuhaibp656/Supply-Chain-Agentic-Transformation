// Agent Topologies, Flow Briefs, GenArch Diagrams, Live GE URLs & Cross-Pillar Consolidation

    /* =========================================================================
       PAGE 3 RENDERING: EXECUTIVE SELLING AGENT PAGE (#agent/<id>)
       ========================================================================= */
    /* =========================================================================
       AGENT-SPECIFIC MEANINGFUL FLOW & ARCHITECTURE DIAGRAM
       (8 STRUCTURALLY DISTINCT FULL-SVG TOPOLOGIES + VECTOR ICONS + REAL METADATA)
       ========================================================================= */
    /* =========================================================================
       AGENT-SPECIFIC MEANINGFUL FLOW & ARCHITECTURE DIAGRAM
       (OPEN, TECHNOLOGY-FIRST & CUSTOMER-AGNOSTIC: BIGQUERY, ON-PREM DBs, 3RD-PARTY MCPs)
       ========================================================================= */
    /* =========================================================================
       AGENT-SPECIFIC MEANINGFUL FLOW & ARCHITECTURE DIAGRAM
       (OPEN, TECHNOLOGY-FIRST & CUSTOMER-AGNOSTIC: BIGQUERY, ON-PREM DBs, 3RD-PARTY MCPs)
       ========================================================================= */
    const AGENT_TOPOLOGY_MAP = {
      // 1. Probabilistic Multi-Signal Sensing & Forecast Fan
      demand_sensing_agent: 'sensing_fan',
      npi_demand_profiler: 'sensing_fan',
      cpfr_sync_agent: 'sensing_fan',
      geocoding_intelligence_agent: 'sensing_fan',

      // 2. Price / Promo Elasticity & Counterfactual Revenue Curve
      promo_lift_simulator: 'elasticity_curve',
      dynamic_markdown_agent: 'elasticity_curve',
      trade_scheme_claims_reconciler: 'elasticity_curve',
      short_dated_redistributor: 'elasticity_curve',

      // 3. Closed-Loop MILP Optimization & Pareto Trade-Off Solver
      sop_scenario_weaver: 'milp_pareto_loop',
      sku_rationalization_agent: 'milp_pareto_loop',
      capex_simulator_agent: 'milp_pareto_loop',
      finite_production_scheduler: 'milp_pareto_loop',
      line_schedule_optimizer: 'milp_pareto_loop',
      labor_line_balancing_agent: 'milp_pareto_loop',
      copacker_allocation_agent: 'milp_pareto_loop',
      echelon_inventory_allocator: 'milp_pareto_loop',
      meio_safety_stock_agent: 'milp_pareto_loop',
      network_twin_architect: 'milp_pareto_loop',
      working_capital_cash_bridge: 'milp_pareto_loop',

      // 4. Multi-Hop Graph Traversal & Semantic Contract / Invoice Audit
      tier_n_risk_sentinel: 'graph_contract_audit',
      rfq_should_cost_agent: 'graph_contract_audit',
      commodity_index_advisor: 'graph_contract_audit',
      tariff_esg_agent: 'graph_contract_audit',
      sustainable_packaging_agent: 'graph_contract_audit',
      three_way_match_dispute: 'graph_contract_audit',
      freight_bill_audit_agent: 'graph_contract_audit',
      carbon_scope3_ledger: 'graph_contract_audit',
      food_waste_esg_copilot: 'graph_contract_audit',
      master_data_leadtime_steward: 'graph_contract_audit',

      // 5. Edge Multimodal Computer Vision, IoT Spectrogram & Line Actuator
      plant_oee_maintenance_agent: 'edge_vision_iot',
      predictive_oee_sentinel: 'edge_vision_iot',
      scrap_defect_root_cause_agent: 'edge_vision_iot',
      inline_quality_inspection_agent: 'edge_vision_iot',
      inline_yield_guardian: 'edge_vision_iot',
      batch_record_auditor: 'edge_vision_iot',
      supplier_quality_sentinel: 'edge_vision_iot',
      cold_chain_auditor: 'edge_vision_iot',
      planogram_merchandising_vision_auditor: 'edge_vision_iot',
      sanitation_health_agent: 'edge_vision_iot',
      eco_cutover_orchestrator: 'edge_vision_iot',

      // 6. Spatial 3D Warehouse, Yard Geofence & Low-Latency ATP Reservation
      warehouse_slotting_optimizer: 'spatial_wms_atp',
      warehouse_slotting_agent: 'spatial_wms_atp',
      dynamic_order_promising_atp: 'spatial_wms_atp',
      atp_order_promising_agent: 'spatial_wms_atp',
      crossdock_transfer_orchestrator: 'spatial_wms_atp',
      yard_dock_scheduling_agent: 'spatial_wms_atp',
      yard_dock_sequencer: 'spatial_wms_atp',
      dock_to_stock_agent: 'spatial_wms_atp',
      wave_fulfillment_copilot: 'spatial_wms_atp',
      slob_disposition_agent: 'spatial_wms_atp',
      aisle_aligned_pallet_agent: 'spatial_wms_atp',
      store_capacity_agent: 'spatial_wms_atp',
      rti_balance_reconciler: 'spatial_wms_atp',

      // 7. Multi-Modal Global Corridor, Fleet VRP & 3D Load Studio
      fleetflow_dispatch: 'multimodal_corridor_vrp',
      load_consolidation_agent: 'multimodal_corridor_vrp',
      port_drayage_orchestrator: 'multimodal_corridor_vrp',
      air_cargo_uld_optimizer: 'multimodal_corridor_vrp',
      intermodal_rail_linehaul_agent: 'multimodal_corridor_vrp',
      multimodal_mode_shift_agent: 'multimodal_corridor_vrp',
      freight_control_tower: 'multimodal_corridor_vrp',
      field_beat_distributor_sync_agent: 'multimodal_corridor_vrp',

      // 8. Circular Return Triage, OTIF Shield & War-Room Orchestration
      reverse_rma_optimizer: 'circular_warroom_triage',
      keep_it_routing_advisor: 'circular_warroom_triage',
      returns_triage_agent: 'circular_warroom_triage',
      osd_freight_claims_agent: 'circular_warroom_triage',
      otif_penalty_shield: 'circular_warroom_triage',
      csco_control_tower_copilot: 'circular_warroom_triage',
      disruption_war_room_orchestrator: 'circular_warroom_triage'
    };

    const TOPOLOGY_META = {
      sensing_fan: {
        badge: 'Demand & Signal Forecasting',
        icons: ['📡', '🗄️', '📈', '🛡️', '🎯'],
        stageLabels: ['1 · Live Signals', '2 · Clean Data', '3 · Forecast Fan', '4 · Policy Gate', '5 · Update Plan']
      },
      elasticity_curve: {
        badge: 'Price & Promo Optimization',
        icons: ['🏷️', '📊', '🧮', '⚖️', '💰'],
        stageLabels: ['1 · Price & Sales', '2 · Strip Baseline', '3 · Uplift Curve', '4 · Margin Gate', '5 · Publish Price']
      },
      milp_pareto_loop: {
        badge: 'Constraint & Math Optimization',
        icons: ['📥', '🔗', '⚙️', '🛡️', '🚀'],
        stageLabels: ['1 · Live Inputs', '2 · Check Limits', '3 · Math Solver', '4 · Policy Gate', '5 · Commit Plan']
      },
      graph_contract_audit: {
        badge: 'Supplier Graph & Document Audit',
        icons: ['📄', '🕸️', '🔍', '🔒', '✅'],
        stageLabels: ['1 · Docs & Alerts', '2 · Map Graph', '3 · Risk & Audit', '4 · Policy Gate', '5 · ERP Action']
      },
      edge_vision_iot: {
        badge: 'Edge Vision & Sensor AI',
        icons: ['📷', '⚡', '🔬', '🚨', '🔧'],
        stageLabels: ['1 · Camera & IoT', '2 · Sync Stream', '3 · Vision & AI', '4 · Safety Gate', '5 · Line Action']
      },
      spatial_wms_atp: {
        badge: 'Warehouse & Order Promising',
        icons: ['🛒', '📐', '📦', '🚦', '🏢'],
        stageLabels: ['1 · Orders & Yard', '2 · Live Stock', '3 · 3D & Wave AI', '4 · Policy Gate', '5 · WMS Commit']
      },
      multimodal_corridor_vrp: {
        badge: 'Route & Load Optimization',
        icons: ['🚢', '🗺️', '🚚', '🛣️', '📍'],
        stageLabels: ['1 · Fleet & GPS', '2 · Lane Check', '3 · Route & Load', '4 · Safety Gate', '5 · TMS Dispatch']
      },
      circular_warroom_triage: {
        badge: 'Exception Triage & Recovery',
        icons: ['🚨', '🧭', '🔀', '🛡️', '⚡'],
        stageLabels: ['1 · Alert Intake', '2 · Gather Facts', '3 · Rank Options', '4 · Policy Gate', '5 · Auto-Resolve']
      }
    };

    /* Concise, plain-English, zero-overflow Execution Flow copy for all 60 agents */
    const AGENT_FLOW_BRIEFS = {
      demand_sensing_agent: {
        s1a: 'POS & Weather Feeds', s1aSub: 'Daily store scans + weather',
        s1b: 'SAP IBP & ERP Stock', s1bSub: 'On-hand units + open promos',
        s2Title: 'Clean & Match Signals', s2Sub: 'Fixes stockout gaps & bias',
        p1: 'pos_store_scans', p2: 'fva_sales_bias',
        s3Title: 'P10 / P50 / P90 Forecast', s3Tech: 'TimesFM + BigQuery ML',
        s4Title: 'Update Supply Plan', s4Gate: 'Auto ≤15% shift · Review >15%', s4Target: 'SAP IBP & ERP'
      },
      cpfr_sync_agent: {
        s1a: 'Retailer EDI 830 / POS', s1aSub: 'Buyer order forecasts',
        s1b: 'Internal Supply Plan', s1bSub: 'Baseline forecast + promos',
        s2Title: 'Spot Forecast Gaps', s2Sub: 'Flags buyer vs. plan drift',
        p1: 'retailer_edi830', p2: 'cpfr_consensus',
        s3Title: 'Consensus Forecast', s3Tech: 'TimesFM + Gemini Pro',
        s4Title: 'Sync Joint Plan', s4Gate: 'Auto ≤10% gap · Review >10%', s4Target: 'Retail Portal & IBP'
      },
      npi_demand_profiler: {
        s1a: 'Launch Brief & Orders', s1aSub: 'New SKU specs + pre-orders',
        s1b: 'Past Launch History', s1bSub: 'Lookalike SKU sales curves',
        s2Title: 'Match Lookalike SKUs', s2Sub: 'Finds closest past launches',
        p1: 'lookalike_skus', p2: 'npi_90day_plan',
        s3Title: '90-Day Launch Curve', s3Tech: 'TimesFM + Vector Match',
        s4Title: 'Set First Allocation', s4Gate: 'Auto Class-B · Review Hero', s4Target: 'SAP IBP & ERP'
      },
      promo_lift_simulator: {
        s1a: 'TPM Promo Calendar', s1aSub: 'Planned discounts + displays',
        s1b: 'POS & Margin Ledger', s1bSub: 'Historical lift + SKU COGS',
        s2Title: 'Strip Baseline Sales', s2Sub: 'Splits true lift vs. pull-fwd',
        p1: 'promo_elasticity', p2: 'sku_cannibalization',
        s3Title: 'Net Promo ROI Curve', s3Tech: 'Causal ML + OR-Tools',
        s4Title: 'Approve / Tune Promo', s4Gate: 'Block <0% ROI · Flag <10%', s4Target: 'TPM & Demand Plan'
      },
      field_beat_distributor_sync_agent: {
        s1a: 'Distributor Stock', s1aSub: 'Secondary sales + beat orders',
        s1b: 'JBP Terms & Targets', s1bSub: 'Rebate tiers + margin floors',
        s2Title: 'Audit Beat & Margin', s2Sub: 'Checks sell-out vs. rebates',
        p1: 'dms_live_stock', p2: 'beat_store_outlets',
        s3Title: 'JBP Scenario Solver', s3Tech: 'OR-Tools + Gemini Pro',
        s4Title: 'Publish JBP Offer', s4Gate: 'Auto in band · Review <floor', s4Target: 'CRM & DMS Portal'
      },
      trade_scheme_claims_reconciler: {
        s1a: 'Retailer Deductions', s1aSub: 'EDI 812 claims + debit notes',
        s1b: 'Signed Trade Schemes', s1bSub: 'Promo contracts + POS proof',
        s2Title: 'Match Claim to Proof', s2Sub: 'Checks scan volume & dates',
        p1: 'trade_schemes', p2: 'claim_audit_log',
        s3Title: 'Valid vs. Invalid Split', s3Tech: 'Document AI + Gemini',
        s4Title: 'Settle or Dispute', s4Gate: 'Auto-clear <$2K · Hold >$2K', s4Target: 'ERP AR & Portal'
      },
      sop_scenario_weaver: {
        s1a: 'Consensus Demand Plan', s1aSub: 'Upside / downside SKU demand',
        s1b: 'Plant & Supply Limits', s1bSub: 'Line hours, stock & COGS',
        s2Title: 'Map Bottlenecks', s2Sub: 'Finds capacity & stock gaps',
        p1: 'plant_capacities', p2: 'sop_tradeoffs',
        s3Title: 'EBITDA Trade-Off Plan', s3Tech: 'OR-Tools MILP + Gemini',
        s4Title: 'Publish S&OP Options', s4Gate: 'Exec sign-off on cap shifts', s4Target: 'SAP IBP & S&OP'
      },
      disruption_war_room_orchestrator: {
        s1a: 'AIS, Weather & News', s1aSub: 'Port closures & storm delays',
        s1b: 'Open Orders & Stock', s1bSub: 'At-risk loads + SLA value',
        s2Title: 'Score Orders at Risk', s2Sub: 'Links delays to customer SLA',
        p1: 'incident_war_rooms', p2: 'ais_vessel_etas',
        s3Title: '3-Option Recovery Plan', s3Tech: 'OR-Tools + Gemini Pro',
        s4Title: 'Reroute & Buffer', s4Gate: 'Auto <$5K · Exec >$5K', s4Target: 'TMS, ERP & Tower'
      },
      csco_control_tower_copilot: {
        s1a: 'Cross-Pillar KPIs', s1aSub: 'OTIF, stockouts, freight, OEE',
        s1b: 'ERP & Finance Ledger', s1bSub: 'Working capital + backlog $',
        s2Title: 'Find Root Exceptions', s2Sub: 'Ranks top margin & SLA risks',
        p1: 'order_backlog', p2: 'exec_playbooks',
        s3Title: 'Executive Action Rank', s3Tech: 'Gemini Pro + BigQuery',
        s4Title: 'Dispatch Playbook', s4Gate: 'Human sign-off on P&L shifts', s4Target: 'Control Tower'
      },
      working_capital_cash_bridge: {
        s1a: 'SKU Margin & Turns', s1aSub: '12-mo velocity & tail SKUs',
        s1b: 'Stock & AP/AR Terms', s1bSub: 'Holding cost + vendor terms',
        s2Title: 'Flag Cash-Trap SKUs', s2Sub: 'Finds low-margin slow movers',
        p1: 'inventory_ledger', p2: 'sku_margin_turns',
        s3Title: 'SKU Pruning Optimizer', s3Tech: 'OR-Tools MILP + Gemini',
        s4Title: 'Phase Out Tail SKUs', s4Gate: 'Commercial review on delist', s4Target: 'ERP & Portfolio'
      },
      eco_cutover_orchestrator: {
        s1a: 'PLM BOM Changes', s1aSub: 'New specs + target dates',
        s1b: 'Old Stock & Open POs', s1bSub: 'Plant stock + supplier WIP',
        s2Title: 'Find Run-Out Date', s2Sub: 'Matches old stock vs. burn',
        p1: 'bom_effectivity', p2: 'eco_cutover_plan',
        s3Title: 'Zero-Scrap Cutover', s3Tech: 'OR-Tools MILP + Gemini',
        s4Title: 'Sync ERP BOM & POs', s4Gate: 'QA + Eng cutover sign-off', s4Target: 'ERP BOM & POs'
      },
      network_twin_architect: {
        s1a: 'Shipment & Demand', s1aSub: 'Lane volumes, rates & SLAs',
        s1b: 'DC Leases & Capacity', s1bSub: 'Fixed costs, cube & labor',
        s2Title: 'Map Cost-to-Serve', s2Sub: 'Scores lane + node cost/unit',
        p1: 'network_facilities', p2: 'cog_milp_scenarios',
        s3Title: 'Optimal Node & Lanes', s3Tech: 'Center-of-Gravity MILP',
        s4Title: 'Publish Network Plan', s4Gate: 'CapEx board review required', s4Target: 'Network Twin'
      },
      tier_n_risk_sentinel: {
        s1a: 'Customs & Risk Feeds', s1aSub: 'Sub-tier alerts, weather, AIS',
        s1b: 'Multi-Tier BOM & POs', s1bSub: 'Supplier sites + customer SKU',
        s2Title: 'Trace Tier-N Impact', s2Sub: 'Maps disrupted site to orders',
        p1: 'disruption_threats', p2: 'bom_sku_lineage',
        s3Title: 'Dual-Source & Buffer', s3Tech: 'Graph AI + OR-Tools',
        s4Title: 'Split PO & Buffer', s4Gate: 'Auto buffer · Buyer ok on PO', s4Target: 'SAP Ariba & ERP'
      },
      supplier_quality_sentinel: {
        s1a: 'Vendor Certs & COAs', s1aSub: 'ISO certs, audits & lab specs',
        s1b: 'Defect & Audit Log', s1bSub: 'Lot rejections + compliance',
        s2Title: 'Check Certs & Specs', s2Sub: 'Flags expired docs & COA gaps',
        p1: 'quality_deviations', p2: 'copq_vendor_ledger',
        s3Title: 'Supplier QA Risk Score', s3Tech: 'Document AI + Gemini',
        s4Title: 'Approve or Hold Lot', s4Gate: 'Auto-hold on safety spec fail', s4Target: 'QMS & ERP Master'
      },
      carbon_scope3_ledger: {
        s1a: 'Vendor Declarations', s1aSub: 'CBAM carbon + EUDR geo-plots',
        s1b: 'Satellite & PO Data', s1bSub: 'Plot imagery + load weights',
        s2Title: 'Verify Plot & Carbon', s2Sub: 'Checks forest & CO2 math',
        p1: 'cbam_declarations', p2: 'eudr_plot_checks',
        s3Title: 'Scope 3 Audit Calc', s3Tech: 'Earth Engine + Gemini',
        s4Title: 'File ESG Certificate', s4Gate: 'Block non-compliant imports', s4Target: 'ESG & Customs'
      },
      commodity_index_advisor: {
        s1a: 'Commodity Futures', s1aSub: 'LME, CBOT, resin & FX feeds',
        s1b: 'Contracts & BOMs', s1bSub: 'Unhedged spend + index rules',
        s2Title: 'Measure Price Risk', s2Sub: 'Tracks index bands & collars',
        p1: 'futures_index_feed', p2: 'hedge_positions',
        s3Title: 'Buy Window & Collar', s3Tech: 'TimesFM + Quant Solver',
        s4Title: 'Lock Buy or Rebate', s4Gate: 'Treasury ok >$50K hedge', s4Target: 'Sourcing & ERP'
      },
      rfq_should_cost_agent: {
        s1a: 'Supplier RFQ Bids', s1aSub: 'Quoted unit rates + tooling',
        s1b: 'Material & Labor DB', s1bSub: 'BOM weights, cycle & rates',
        s2Title: 'Build Should-Cost', s2Sub: 'Material, labor & margin',
        p1: 'commodity_rates', p2: 'award_scenarios',
        s3Title: 'Optimal Award Split', s3Tech: 'OR-Tools MILP + Gemini',
        s4Title: 'Send Counter-Offer', s4Gate: 'Category lead approves award', s4Target: 'SAP Ariba'
      },
      sustainable_packaging_agent: {
        s1a: 'Packaging BOM Specs', s1aSub: 'Resin type, grams & PCR %',
        s1b: 'EPR Plastic Tax Rules', s1bSub: 'Country fees + crush limits',
        s2Title: 'Audit Tax & Weight', s2Sub: 'Spots heavy, high-tax packs',
        p1: 'packaging_bom', p2: 'epr_tax_ledger',
        s3Title: 'Low-Tax Pack Spec', s3Tech: 'OR-Tools + Gemini Pro',
        s4Title: 'Update Pack Spec', s4Gate: 'QA transit test before switch', s4Target: 'PLM & EPR Filing'
      },
      tariff_esg_agent: {
        s1a: 'Contracts & Tariffs', s1aSub: 'Rebate tiers, SLAs & HTS',
        s1b: 'AP Invoices & Duties', s1bSub: 'Billed prices + duty paid',
        s2Title: 'Spot Spend Leakage', s2Sub: 'Catches missed rebates & HTS',
        p1: 'contract_clauses', p2: 'duty_impact_log',
        s3Title: 'Rebate & Duty Claim', s3Tech: 'Document AI + Gemini',
        s4Title: 'Issue Debit / Reclass', s4Gate: 'Trade/Legal sign-off on HTS', s4Target: 'ERP AP & Trade'
      },
      master_data_leadtime_steward: {
        s1a: 'ASN & Receipt Logs', s1aSub: 'Actual transit + vendor days',
        s1b: 'ERP Master Lead Time', s1bSub: 'Static MRP days + open POs',
        s2Title: 'Spot Lead-Time Drift', s2Sub: 'Flags late POs & stale MRP',
        p1: 'bom_leadtimes', p2: 'late_po_tracker',
        s3Title: 'True Lead-Time & Chase', s3Tech: 'BigQuery ML + Gemini',
        s4Title: 'Sync MRP & Chase PO', s4Gate: 'Auto nudge · Buyer ok on air', s4Target: 'ERP & Vendor'
      },
      three_way_match_dispute: {
        s1a: 'Vendor Invoices', s1aSub: 'Billed qty, unit price & tax',
        s1b: 'ERP PO & Dock GRN', s1bSub: 'Contract price + received qty',
        s2Title: '3-Way Line Match', s2Sub: 'Finds price or short-ship gap',
        p1: 'ap_invoices', p2: 'po_schedules',
        s3Title: 'Auto-Clear vs Dispute', s3Tech: 'Document AI + Gemini',
        s4Title: 'Pay or Send Debit', s4Gate: 'Auto ≤$250 · Hold >$250', s4Target: 'SAP FI/AP'
      },
      finite_production_scheduler: {
        s1a: 'Firm Orders & WIP', s1aSub: 'Due dates, priorities & stock',
        s1b: 'Line & Clean Matrix', s1bSub: 'Allergen wash + setup mins',
        s2Title: 'Check Setup & Crew', s2Sub: 'Maps sequence wash penalties',
        p1: 'changeover_matrix', p2: 'line_schedule',
        s3Title: 'Min-Setup Sequence', s3Tech: 'OR-Tools CP-SAT',
        s4Title: 'Publish Shift Plan', s4Gate: 'Scheduler lock <24h window', s4Target: 'MES & SAP PP/DS'
      },
      line_schedule_optimizer: {
        s1a: 'Live Line Stop / Rush', s1aSub: 'Machine fault or hot order',
        s1b: 'Active Shift Plan', s1bSub: 'Alt lines + material WIP',
        s2Title: 'Check Delayed Orders', s2Sub: 'Scores SLA risk & alt lines',
        p1: 'active_line_state', p2: 'line_schedule',
        s3Title: 'Fast Re-Sequence', s3Tech: 'OR-Tools CP-SAT + Gemini',
        s4Title: 'Move Jobs to Alt Line', s4Gate: 'Shift lead 1-click confirm', s4Target: 'Plant MES'
      },
      labor_line_balancing_agent: {
        s1a: 'Shift Attendance', s1aSub: 'Certified skills + clock-ins',
        s1b: 'Line Takt & Fatigue', s1bSub: 'Station cycle + overtime cap',
        s2Title: 'Spot Line Bottleneck', s2Sub: 'Finds skill gaps & OT risk',
        p1: 'shift_rosters', p2: 'fatigue_overtime',
        s3Title: 'Balanced Crew Plan', s3Tech: 'OR-Tools CP-SAT',
        s4Title: 'Publish Crew Roster', s4Gate: 'Enforces union & safety rules', s4Target: 'Workforce & MES'
      },
      predictive_oee_sentinel: {
        s1a: 'PLC Vibration & Temp', s1aSub: '100Hz bearing, amp & heat IoT',
        s1b: 'CMMS Spares & Plan', s1bSub: 'Spare parts + planned stops',
        s2Title: 'Spot Early Faults', s2Sub: 'Detects wear days in advance',
        p1: 'machine_telemetry', p2: 'oee_breakdowns',
        s3Title: 'Failure & PM Window', s3Tech: 'FFT Anomaly + OR-Tools',
        s4Title: 'Book Maintenance Slot', s4Gate: 'Auto PM ticket · Safe stop', s4Target: 'SAP PM & PLC'
      },
      copacker_allocation_agent: {
        s1a: 'Overflow SKU Demand', s1aSub: 'Promo surge + pack formats',
        s1b: 'CMO Rates & Yields', s1bSub: 'Tolling tiers, freight & QA',
        s2Title: 'Compare Landed Cost', s2Sub: 'Checks CMO cap, yield & lane',
        p1: 'tolling_contracts', p2: 'cmo_allocations',
        s3Title: 'Optimal CMO Split', s3Tech: 'OR-Tools MILP',
        s4Title: 'Issue Tolling POs', s4Gate: 'Sourcing ok >$25K shift', s4Target: 'ERP Subcontract'
      },
      capex_simulator_agent: {
        s1a: 'CapEx Proposals', s1aSub: 'Line cost, speed & OEE lift',
        s1b: '5-Yr Demand & WACC', s1bSub: 'Volume scenarios + hurdle %',
        s2Title: 'Stress-Test Payback', s2Sub: 'Tests volume dips & limits',
        p1: 'capex_proposals', p2: 'npv_simulations',
        s3Title: 'Monte Carlo NPV Rank', s3Tech: 'Monte Carlo + OR-Tools',
        s4Title: 'Rank CapEx Projects', s4Gate: 'Finance board sign-off', s4Target: 'CapEx & FP&A'
      },
      inline_yield_guardian: {
        s1a: 'Line Vision Cameras', s1aSub: 'Seal, fill, label & surface',
        s1b: 'Batch & PLC Targets', s1bSub: 'Weight, temp & torque limits',
        s2Title: 'Catch Micro-Defects', s2Sub: 'Links flaw to machine drift',
        p1: 'vision_frames', p2: 'batch_deviations',
        s3Title: 'Defect & Setpoint Fix', s3Tech: 'Gemini Vision + Edge AI',
        s4Title: 'Eject & Tune Recipe', s4Gate: 'QA interlock on spec bounds', s4Target: 'Line PLC & eBHR'
      },
      batch_record_auditor: {
        s1a: 'Digital Batch Logs', s1aSub: 'MES steps, lab COAs & signs',
        s1b: 'GMP & 21 CFR Rules', s1bSub: 'SOP limits + deviation log',
        s2Title: 'Scan Batch Exceptions', s2Sub: 'Flags missing signs & OOS',
        p1: 'batch_capa_logs', p2: 'cfr11_signoffs',
        s3Title: 'Lot Release Verdict', s3Tech: 'Document AI + Gemini Pro',
        s4Title: 'Fast-Track QA Release', s4Gate: 'Qualified Person final sign', s4Target: 'QMS & SAP QM'
      },
      scrap_defect_root_cause_agent: {
        s1a: 'Scrap & Defect Logs', s1aSub: 'Reject codes, lots & shifts',
        s1b: 'SCADA & Lot History', s1bSub: 'Temp, humidity & vendor lots',
        s2Title: 'Correlate Drift', s2Sub: 'Finds variable driving scrap',
        p1: 'param_correlations', p2: 'scada_setpoints',
        s3Title: 'Root Cause & CAPA', s3Tech: 'Causal ML + Gemini Pro',
        s4Title: 'Send CAPA & Setpoint', s4Gate: 'Process eng approves recipe', s4Target: 'QMS & SCADA'
      },
      meio_safety_stock_agent: {
        s1a: 'Demand Volatility', s1aSub: 'Forecast error across DCs',
        s1b: 'Lead-Time Spread', s1bSub: 'Vendor variance + target SLA',
        s2Title: 'Audit Buffer Levels', s2Sub: 'Finds excess cash vs. risk',
        p1: 'echelon_balances', p2: 'sla_projections',
        s3Title: 'Multi-Node Buffer Opt', s3Tech: 'MEIO Solver + BigQuery',
        s4Title: 'Update Safety Stocks', s4Gate: 'Auto ≤20% · Planner >20%', s4Target: 'SAP IBP & ERP'
      },
      slob_disposition_agent: {
        s1a: 'Aging & Slow Stock', s1aSub: 'Days-on-supply + shelf life',
        s1b: 'Outlet & Liq Bids', s1bSub: 'Recovery rates + handling $',
        s2Title: 'Score Write-Off Risk', s2Sub: 'Flags lots near expiry cliff',
        p1: 'aging_dos_ledger', p2: 'recovery_rates',
        s3Title: 'Best Recovery Channel', s3Tech: 'OR-Tools MILP + Gemini',
        s4Title: 'Markdown or Transfer', s4Gate: 'Finance ok >30% discount', s4Target: 'ERP & Outlet'
      },
      crossdock_transfer_orchestrator: {
        s1a: 'Regional Stockouts', s1aSub: 'DC gaps + store demand spike',
        s1b: 'Inbound & Alt DCs', s1bSub: 'Truck ETAs + surplus stock',
        s2Title: 'Match Surplus to Gap', s2Sub: 'Transfer cost vs. lost sales',
        p1: 'crossdock_dwell', p2: 'inbound_etas',
        s3Title: 'Cross-Dock Rebalance', s3Tech: 'OR-Tools MILP',
        s4Title: 'Divert Load / STO', s4Gate: 'Auto when margin > freight $', s4Target: 'WMS & ERP STO'
      },
      warehouse_slotting_agent: {
        s1a: 'Pick Velocity & Pairs', s1aSub: 'Fast movers + co-picked SKUs',
        s1b: '3D Rack & Cube Map', s1bSub: 'Golden-zone bins + weight',
        s2Title: 'Spot Pick Congestion', s2Sub: 'Finds mis-slotted fast SKUs',
        p1: 'picker_telemetry', p2: 'slot_moves',
        s3Title: 'Golden-Zone Re-Slot', s3Tech: '3D Spatial CP-SAT',
        s4Title: 'Queue Re-Slot Moves', s4Gate: 'Heavy-on-bottom safety rule', s4Target: 'WMS / SAP EWM'
      },
      dock_to_stock_agent: {
        s1a: 'ASN & Pallet Scans', s1aSub: 'Gate camera + barcode scans',
        s1b: 'Open POs & Free Bins', s1bSub: 'Backorders + open rack slots',
        s2Title: 'Check Receipt & Need', s2Sub: 'Flags urgent backorder items',
        p1: 'pallet_scan_logs', p2: 'turnaround_log',
        s3Title: 'Direct Bin / Crossdock', s3Tech: 'Gemini Vision + WMS AI',
        s4Title: 'Dispatch Forklift', s4Gate: 'Auto-hold damaged pallets', s4Target: 'WMS RF & ERP'
      },
      wave_fulfillment_copilot: {
        s1a: 'Live Order Backlog', s1aSub: 'eComm + truck wave cutoffs',
        s1b: 'Zone Crew & Sorters', s1bSub: 'Picker count + chute load',
        s2Title: 'Spot Cutoff Bottleneck', s2Sub: 'Predicts zone jam 2h ahead',
        p1: 'carrier_cutoffs', p2: 'wave_directives',
        s3Title: 'Dynamic Wave & Crew', s3Tech: 'OR-Tools CP-SAT',
        s4Title: 'Rebalance Wave & Crew', s4Gate: 'DC lead confirms zone flex', s4Target: 'WMS Wave Engine'
      },
      planogram_merchandising_vision_auditor: {
        s1a: 'Shelf Photos & POS', s1aSub: 'Store snaps + zero-scan SKUs',
        s1b: 'Planogram & On-Hand', s1bSub: 'Shelf map + backroom units',
        s2Title: 'Spot Phantom Stock', s2Sub: 'In backroom, missing on shelf',
        p1: 'planogram_specs', p2: 'store_shelf_tasks',
        s3Title: 'Shelf Gap & Task AI', s3Tech: 'Gemini Vision + Anomaly',
        s4Title: 'Send Restock Alert', s4Gate: 'Auto-push to store handheld', s4Target: 'Store App & SFA'
      },
      atp_order_promising_agent: {
        s1a: 'Live Checkout Orders', s1aSub: 'Cart SKUs, ZIP & SLA promise',
        s1b: 'Store + DC ATP & Rate', s1bSub: 'Live stock + parcel tariffs',
        s2Title: 'Check Split-Box Cost', s2Sub: 'Avoids costly split shipments',
        p1: 'order_requests', p2: 'tier_sla_rules',
        s3Title: 'Best Node Sourcing', s3Tech: 'Low-Latency MILP',
        s4Title: 'Commit Node & ETA', s4Gate: 'Protects walk-in store stock', s4Target: 'OMS & Store App'
      },
      returns_triage_agent: {
        s1a: 'Return Scan & Photos', s1aSub: 'RMA reason + dock camera',
        s1b: 'Resale & Refurb Value', s1bSub: 'Channel price + refurb cost',
        s2Title: 'Grade Item Condition', s2Sub: 'Sorts Grade-A, refurb, scrap',
        p1: 'return_intake', p2: 'optical_grading',
        s3Title: 'Best-Margin Routing', s3Tech: 'Gemini Vision + MILP',
        s4Title: 'Route Restock / Refurb', s4Gate: 'QA check on sealed items', s4Target: 'WMS & RMA'
      },
      load_consolidation_agent: {
        s1a: 'Orders & Pallet Dims', s1aSub: 'Cube, weight & stop windows',
        s1b: 'Trailer & Axle Limits', s1bSub: '53ft cube, crush & DOT rules',
        s2Title: 'Group Matching Stops', s2Sub: 'Aligns corridor, temp & seq',
        p1: 'voxel_load_plans', p2: 'axle_crush_rules',
        s3Title: '3D LIFO Load Plan', s3Tech: '3D Bin-Pack + OR-Tools',
        s4Title: 'Build & Tender FTL', s4Gate: '100% DOT axle & crush safe', s4Target: 'TMS & Dock Map'
      },
      yard_dock_sequencer: {
        s1a: 'Gate Cam & Truck GPS', s1aSub: 'Live ETAs + yard queue',
        s1b: 'Dock Doors & Crew', s1bSub: 'Door specs + detention timer',
        s2Title: 'Spot Detention Risk', s2Sub: 'Flags reefers & demurrage',
        p1: 'detention_risk', p2: 'dock_schedules',
        s3Title: 'Door & Shunt Solver', s3Tech: 'OR-Tools CP-SAT',
        s4Title: 'Assign Door & SMS', s4Gate: 'Priority lock on cold loads', s4Target: 'YMS, WMS & SMS'
      },
      cold_chain_auditor: {
        s1a: 'Reefer IoT Loggers', s1aSub: 'Live °C + door-open events',
        s1b: 'SKU Stability Specs', s1bSub: 'Max degree-hrs + shelf life',
        s2Title: 'Check Thermal Budget', s2Sub: 'Calculates true potency left',
        p1: 'stability_specs', p2: 'qa_claims_ledger',
        s3Title: 'Release vs. Hold Call', s3Tech: 'Kinetic Decay + Gemini',
        s4Title: 'Release or File Claim', s4Gate: 'QA lock on safety excursion', s4Target: 'SAP QM & Claims'
      },
      aisle_aligned_pallet_agent: {
        s1a: 'Store Case Orders', s1aSub: 'Replenishment cases by store',
        s1b: 'Aisle Map & Crush DB', s1bSub: 'Store layout + box strength',
        s2Title: 'Group by Store Aisle', s2Sub: 'Matches aisle order & weight',
        p1: 'crush_physics', p2: 'pallet_sequences',
        s3Title: 'Aisle-Ready 3D Layer', s3Tech: '3D Stacking CP-SAT',
        s4Title: 'Send Pallet Build Seq', s4Gate: 'Zero crush weight violation', s4Target: 'WMS & Palletizer'
      },
      store_capacity_agent: {
        s1a: 'Store POS & On-Hand', s1aSub: 'Live sales + backroom count',
        s1b: 'Backroom Cap & Drops', s1bSub: 'Max pallets + store crew hrs',
        s2Title: 'Spot Backroom Jam', s2Sub: 'Flags drops over store room',
        p1: 'store_onhand', p2: 'scheduled_drops',
        s3Title: 'Smoothed Drop Plan', s3Tech: 'OR-Tools MILP + TimesFM',
        s4Title: 'Pace & Shift Drops', s4Gate: 'Protects promo & A-SKUs', s4Target: 'Replenish & WMS'
      },
      port_drayage_orchestrator: {
        s1a: 'Fleet GPS & Curfews', s1aSub: 'Live truck ETA + quiet zones',
        s1b: 'TMS & Dock Roster', s1bSub: 'Bay doors + crew shift hours',
        s2Title: 'Spot Curfew Clash', s2Sub: 'Flags diesel trucks > 22:00',
        p1: 'curfew_rules', p2: 'dock_rosters',
        s3Title: 'Quiet-EV & Slot Swap', s3Tech: 'OR-Tools CP-SAT + Gemini',
        s4Title: 'Swap EV & Rebook Bay', s4Gate: 'Auto ≤30m · Review >$500', s4Target: 'TMS & Store WMS'
      },
      geocoding_intelligence_agent: {
        s1a: 'Driver GPS & Scans', s1aSub: 'Actual drop pin + gate snaps',
        s1b: 'Stop Address Master', s1bSub: 'Rooftop coords + dock notes',
        s2Title: 'Find True Dock Pin', s2Sub: 'Fixes rooftop vs. bay error',
        p1: 'rooftop_coords', p2: 'driver_dwell_logs',
        s3Title: 'Verified Bay Geofence', s3Tech: 'Geo-Cluster + Vision AI',
        s4Title: 'Update Stop Master', s4Gate: 'Auto-save >95% confidence', s4Target: 'TMS & Nav App'
      },
      multimodal_mode_shift_agent: {
        s1a: 'Outbound Shipments', s1aSub: 'Weight, dims, zone & SLA',
        s1b: 'Courier & LTL Rates', s1bSub: 'DIM fees + lane on-time %',
        s2Title: 'Compare Mode & SLA', s2Sub: 'Weighs ground vs air cost',
        p1: 'outbound_orders', p2: 'mode_split_rates',
        s3Title: 'Lowest-Cost SLA Mode', s3Tech: 'OR-Tools Rate Solver',
        s4Title: 'Book Mode & Label', s4Gate: '100% promised SLA date kept', s4Target: 'TMS & Pack Line'
      },
      otif_penalty_shield: {
        s1a: 'Live Carrier GPS', s1aSub: 'Truck ETA vs. retail slot',
        s1b: 'Retailer OTIF Rules', s1bSub: 'MABD window + fine schedule',
        s2Title: 'Score OTIF Fine Risk', s2Sub: 'Flags late loads pre-arrival',
        p1: 'open_retail_slas', p2: 'edi856_dossiers',
        s3Title: 'Rebook vs. Expedite', s3Tech: 'OR-Tools + Gemini Pro',
        s4Title: 'Rebook / Fight Fine', s4Gate: 'Auto rebook · Dispute proof', s4Target: 'Retail & TMS'
      },
      fleetflow_dispatch: {
        s1a: 'Traffic, Weather, HOS', s1aSub: 'Road delays + driver hours',
        s1b: 'Active Fleet & Loads', s1bSub: 'Open stops + empty return',
        s2Title: 'Spot Delay & Deadhead', s2Sub: 'Finds detours & backhauls',
        p1: 'corridor_orders', p2: 'backhaul_matches',
        s3Title: 'Dynamic Route & Reload', s3Tech: 'OR-Tools VRP + Maps API',
        s4Title: 'Push New Route Live', s4Gate: '100% DOT HOS & weight legal', s4Target: 'Driver ELD & TMS'
      },
      freight_control_tower: {
        s1a: 'Rejects & Spot Bids', s1aSub: 'Tender drops + broker quotes',
        s1b: 'Contract Route Guide', s1bSub: 'Awarded rates + backup list',
        s2Title: 'Audit Spot Leakage', s2Sub: 'Flags off-guide rate spikes',
        p1: 'routing_guide', p2: 'spot_bid_quotes',
        s3Title: 'Best Backup Carrier', s3Tech: 'OR-Tools + Gemini',
        s4Title: 'Tender Backup Carrier', s4Gate: 'Auto ≤15% over contract', s4Target: 'TMS Tendering'
      },
      freight_bill_audit_agent: {
        s1a: 'EDI 210 Freight Bills', s1aSub: 'Linehaul, fuel & detention',
        s1b: 'Tariffs & GPS Proof', s1bSub: 'Signed rates + yard geofence',
        s2Title: 'Audit Rate & Dwell', s2Sub: 'Catches billing & dwell errs',
        p1: 'edi210_invoices', p2: 'lane_rate_tables',
        s3Title: 'Line Audit Verdict', s3Tech: 'Document AI + Rules',
        s4Title: 'Pay Exact or Dispute', s4Gate: 'Block unverified detention', s4Target: 'Freight Pay & AP'
      },
      reverse_rma_optimizer: {
        s1a: 'RMA & Return Photos', s1aSub: 'Serial #, snaps & history',
        s1b: 'Order & Fleet Routes', s1bSub: 'Original sale + nearby vans',
        s2Title: 'Screen Fraud Signals', s2Sub: 'Spots box-swap & wardrobing',
        p1: 'rma_requests', p2: 'vision_grading',
        s3Title: 'Fraud & Pickup Match', s3Tech: 'Gemini Vision + VRP',
        s4Title: 'Approve or Hold RMA', s4Gate: 'Human check before deny', s4Target: 'RMA & TMS'
      },
      keep_it_routing_advisor: {
        s1a: 'Return Request', s1aSub: 'Item price, weight & reason',
        s1b: 'Reverse & Refurb Cost', s1bSub: 'Return shipping + labor $',
        s2Title: 'Calc Net Recovery $', s2Sub: 'Resale value vs. return cost',
        p1: 'keep_it_rules', p2: 'ltv_fraud_scores',
        s3Title: 'Keep-It vs. Ship Back', s3Tech: 'Margin Solver + Gemini',
        s4Title: 'Refund or Send Label', s4Gate: 'Strict per-user abuse cap', s4Target: 'RMA & OMS'
      },
      osd_freight_claims_agent: {
        s1a: 'Damage Photos & BOL', s1aSub: 'OS&D scans + signed POD',
        s1b: 'Carrier Claim Rules', s1bSub: 'Liability caps + deadlines',
        s2Title: 'Build Claim Proof', s2Sub: 'Links seal, temp & dock pics',
        p1: 'osd_inspections', p2: 'carmack_rules',
        s3Title: 'Liability Dossier AI', s3Tech: 'Gemini Vision + Doc AI',
        s4Title: 'File Carrier Claim', s4Gate: 'Lead review on >$5K claim', s4Target: 'Carrier & AR'
      },
      dynamic_markdown_agent: {
        s1a: 'Lot Expiry & Stock', s1aSub: 'Days-to-expiry + shelf qty',
        s1b: 'Sell-Through & Tags', s1bSub: 'Elasticity + digital tags',
        s2Title: 'Spot Spoilage Risk', s2Sub: 'Predicts unsold units at end',
        p1: 'dte_elasticity', p2: 'esl_markdowns',
        s3Title: 'Optimal Markdown %', s3Tech: 'Elasticity ML + Solver',
        s4Title: 'Push New Shelf Price', s4Gate: 'Enforces brand floor price', s4Target: 'Store ESL & POS'
      },
      short_dated_redistributor: {
        s1a: 'Short-Dated DC Lots', s1aSub: 'FEFO lots near code cutoff',
        s1b: 'Fast Outlets & Buyers', s1bSub: 'High-turn stores & charity',
        s2Title: 'Match Life to Turn', s2Sub: 'Checks transit vs. days left',
        p1: 'lane_transit_days', p2: 'secondary_buyers',
        s3Title: 'Best Diversion Path', s3Tech: 'OR-Tools MILP',
        s4Title: 'Divert or Donate Lot', s4Gate: 'Enforces min customer code', s4Target: 'WMS, OMS & Tax'
      },
      food_waste_esg_copilot: {
        s1a: 'Unsellable Organics', s1aSub: 'Spoiled weight & food class',
        s1b: 'Digester & Tax Rules', s1bSub: 'Local haulers + tax credits',
        s2Title: 'Rank EPA Diversion', s2Sub: 'Feed & compost over landfill',
        p1: 'epa_partners', p2: 'digestion_rates',
        s3Title: 'Zero-Landfill Route', s3Tech: 'OR-Tools + Gemini',
        s4Title: 'Book Hauler & Credit', s4Gate: 'Safety lock on feed routing', s4Target: 'Hauler & ESG Log'
      },
      rti_balance_reconciler: {
        s1a: 'RFID & Barcode Scans', s1aSub: 'Pallets, totes & kegs moved',
        s1b: 'Pool Rental Tariffs', s1bSub: 'CHEP/PECO rent + lost fees',
        s2Title: 'Spot Hoarded Assets', s2Sub: 'Finds sites holding pallets',
        p1: 'rti_balances', p2: 'pool_fee_tariffs',
        s3Title: 'Sweep & Fee Audit', s3Tech: 'BigQuery + OR-Tools',
        s4Title: 'Book Sweep / Bill Fee', s4Gate: 'Verify POD before billing', s4Target: 'TMS & ERP AR'
      },
      intermodal_rail_linehaul_agent: {
        s1a: 'Empty Returns & Loads', s1aSub: 'Return stops & reload freight',
        s1b: 'Rail & Truck Lanes', s1bSub: 'Rail schedules + OTR rates',
        s2Title: 'Pair Outbound & Back', s2Sub: 'Cuts empty deadhead miles',
        p1: 'corridor_loads', p2: 'rail_conversions',
        s3Title: 'Milk-Run & Rail Loop', s3Tech: 'OR-Tools VRP + MILP',
        s4Title: 'Book Combined Loop', s4Gate: 'Transit buffer keeps SLA', s4Target: 'TMS & Rail EDI'
      },
      sanitation_health_agent: {
        s1a: 'Wash & Swab Sensors', s1aSub: 'Temp, caustic & ATP swabs',
        s1b: 'HACCP Hygiene Rules', s1bSub: 'FSMA & allergen wash limits',
        s2Title: 'Verify Clean Proof', s2Sub: 'Flags missed wash or swab',
        p1: 'rfid_wash_logs', p2: 'atp_swab_tests',
        s3Title: 'Hygiene Clearance AI', s3Tech: 'Anomaly AI + Interlock',
        s4Title: 'Clear or Lock Fill', s4Gate: 'Hard block on failed swab', s4Target: 'WMS, MES & QA'
      }
    };

    /* Clean short fallback helper for any dynamically synthesized Enterprise Twin agent */
    function buildCleanFlowBrief(ag, sysArr, tables, subs, solverLabel, writebackFull) {
      if (AGENT_FLOW_BRIEFS[ag.id]) {
        return AGENT_FLOW_BRIEFS[ag.id];
      }
      const shortClean = (str, max = 21) => {
        const s = String(str || '')
          .replace(/\(MCP[^)]*\)/gi, '')
          .replace(/\(On-Prem[^)]*\)/gi, '')
          .replace(/\(Cloud[^)]*\)/gi, '')
          .replace(/\(API[^)]*\)/gi, '')
          .replace(/Mathematical Optimization Solver/gi, 'OR-Tools Solver')
          .replace(/Time-Series Forecasting (Foundation )?Model/gi, 'TimesFM')
          .replace(/Operational SQL & Vector DB/gi, 'Vector & SQL DB')
          .replace(/Low-Latency Transactional State DB/gi, 'State DB')
          .replace(/Multi-Hop Graph Database/gi, 'Supply Graph DB')
          .replace(/\s+/g, ' ')
          .trim();
        if (!s) return 'Enterprise System';
        if (s.length <= max) return s;
        const words = s.split(' ');
        let out = '';
        for (const w of words) {
          if ((out ? out.length + 1 + w.length : w.length) <= max) {
            out = out ? out + ' ' + w : w;
          } else break;
        }
        return out || s.slice(0, max);
      };
      return {
        s1a: shortClean(sysArr[0] || 'Live Feed', 21),
        s1aSub: 'Real-time events & signals',
        s1b: shortClean(sysArr[1] || 'ERP & Twin', 21),
        s1bSub: 'Master data & inventory',
        s2Title: shortClean((subs[0] && subs[0].name) || 'Validate Data', 20),
        s2Sub: 'Matches signals & limits',
        p1: shortClean(tables[0] || 'live_signals', 19),
        p2: shortClean(tables[1] || 'system_rules', 19),
        s3Title: shortClean((subs[1] && subs[1].name) || 'Optimize Action', 22),
        s3Tech: shortClean(solverLabel || 'OR-Tools + Gemini', 25),
        s4Title: shortClean(writebackFull || 'Commit Update', 21),
        s4Gate: 'Auto in bounds · Human > cap',
        s4Target: 'ERP, WMS & TMS'
      };
    }

    /* Maps product-specific vendor strings to concise, clean labels */
    function toOpenTechLabel(rawStr) {
      if (!rawStr) return 'Enterprise System';
      let s = String(rawStr).trim();
      const replacements = [
        [/\(MCP\s*\/\s*On-Prem\s*DB\)/gi, ''],
        [/\(On-Prem\s*\/\s*Cloud\)/gi, ''],
        [/\(Cloud\s*\/\s*On-Prem\)/gi, ''],
        [/\(MCP\s*\/\s*API\)/gi, ''],
        [/\(EDI\s*\/\s*MCP\)/gi, ''],
        [/Mathematical Optimization Solver \(MILP \/ CP-SAT\)/gi, 'OR-Tools MILP / CP-SAT'],
        [/Time-Series Forecasting Foundation Model/gi, 'TimesFM Forecaster'],
        [/Low-Latency Transactional State DB/gi, 'State DB'],
        [/Operational SQL & Vector DB/gi, 'SQL & Vector DB'],
        [/\s+/g, ' ']
      ];
      for (const [regex, rep] of replacements) {
        s = s.replace(regex, rep);
      }
      return s.trim();
    }

    function pickSystemIcon(sysName) {
      const s = String(sysName || '').toLowerCase();
      if (s.includes('weather') || s.includes('climate') || s.includes('satellite')) return '🌦️';
      if (s.includes('geo') || s.includes('routing') || s.includes('gps') || s.includes('fleet') || s.includes('curfew') || s.includes('traffic')) return '🗺️';
      if (s.includes('pos') || s.includes('edi') || s.includes('retail') || s.includes('promo') || s.includes('store')) return '🛒';
      if (s.includes('vision') || s.includes('camera') || s.includes('photo') || s.includes('scan')) return '📷';
      if (s.includes('plc') || s.includes('scada') || s.includes('vibration') || s.includes('iot') || s.includes('reefer') || s.includes('sensor') || s.includes('swab')) return '📳';
      if (s.includes('ais') || s.includes('ocean') || s.includes('port') || s.includes('customs')) return '🚢';
      if (s.includes('air') || s.includes('flight') || s.includes('courier')) return '✈️';
      if (s.includes('rail') || s.includes('intermodal')) return '🚆';
      if (s.includes('wms') || s.includes('warehouse') || s.includes('yard') || s.includes('dock') || s.includes('rack')) return '🏢';
      if (s.includes('tms') || s.includes('carrier') || s.includes('freight') || s.includes('trailer')) return '🚚';
      if (s.includes('procurement') || s.includes('sourcing') || s.includes('supplier') || s.includes('contract') || s.includes('rfq') || s.includes('vendor')) return '🤝';
      if (s.includes('rma') || s.includes('return')) return '↩️';
      if (s.includes('erp') || s.includes('ibp') || s.includes('plan') || s.includes('finance') || s.includes('invoice')) return '🏦';
      return '🔌';
    }

    function renderFullTopologySvg(topology, ctx) {
      const {
        ag, dept, cls,
        sys1, sys2,
        tables, subs, solverLabel, writebackFull
      } = ctx;

      const uid = ag.id;
      const brief = buildCleanFlowBrief(ag, [sys1, sys2], tables || [], subs || [], solverLabel, writebackFull);
      const ic1 = pickSystemIcon(brief.s1a);
      const ic2 = pickSystemIcon(brief.s1b);
      const badgeLabel = String(ag.badge || 'Verified ROI').trim();
      const personaRaw = String(ag.primaryPersonaName || 'Operations Lead').trim();
      const personaShort = personaRaw.length > 24 ? personaRaw.split('/').shift().trim().slice(0, 24) : personaRaw;

      // Center visual graphic for Stage 3 based on the 8 topologies (Original visual design)
      let centerGraphic = '';
      let stage2Kicker = '2 · DATA CHECK';
      let stage3Kicker = '3 · AI & MATH SOLVER';

      if (topology === 'sensing_fan') {
        stage2Kicker = '2 · CLEAN & MATCH';
        stage3Kicker = '3 · FORECAST ENGINE';
        centerGraphic = `
          <rect class="svg-viz-well" width="248" height="108" rx="10" stroke="${dept.color}66" stroke-width="1.2" />
          <path d="M 88 58 C 132 42, 182 22, 232 14 L 232 94 C 182 84, 132 72, 88 58 Z" fill="${dept.color}38" />
          <path d="M 16 76 Q 44 64, 66 68 T 88 58" fill="none" stroke="#94a3b8" stroke-width="2.4" />
          <path d="M 88 58 C 132 42, 182 22, 232 14" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 2" />
          <path d="M 88 58 C 136 52, 184 48, 232 44" fill="none" stroke="${dept.color}" stroke-width="2.8" />
          <path d="M 88 58 C 132 72, 182 84, 232 94" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 2" />
          <circle cx="88" cy="58" r="5" fill="#ffffff" stroke="${dept.color}" stroke-width="2" />
          <text x="16" y="24" class="svg-text-mono" font-size="10" font-weight="700">ACTUALS</text>
          <text x="172" y="18" fill="#38bdf8" font-size="9.5" font-weight="800" font-family="var(--font-mono)">P90 HIGH</text>
          <text x="172" y="41" fill="${dept.color}" font-size="9.5" font-weight="800" font-family="var(--font-mono)">P50 PLAN</text>
          <text x="172" y="92" fill="#fbbf24" font-size="9.5" font-weight="800" font-family="var(--font-mono)">P10 LOW</text>
        `;
      } else if (topology === 'elasticity_curve') {
        stage2Kicker = '2 · BASELINE SPLIT';
        stage3Kicker = '3 · MARGIN SIMULATOR';
        centerGraphic = `
          <rect class="svg-viz-well" width="248" height="108" rx="10" stroke="#10b98166" stroke-width="1.2" />
          <rect x="22" y="42" width="24" height="44" rx="4" fill="#38bdf8" />
          <rect x="58" y="18" width="24" height="32" rx="4" fill="#10b981" />
          <rect x="94" y="28" width="24" height="24" rx="4" fill="#f43f5e" />
          <rect x="130" y="22" width="24" height="64" rx="4" fill="#fbbf24" />
          <text x="34" y="100" text-anchor="middle" class="svg-text-mono" font-size="9">BASE</text>
          <text x="70" y="100" text-anchor="middle" fill="#10b981" font-size="9" font-weight="800">+LIFT</text>
          <text x="106" y="100" text-anchor="middle" fill="#fb7185" font-size="9" font-weight="800">-COST</text>
          <text x="142" y="100" text-anchor="middle" fill="#fbbf24" font-size="9" font-weight="800">NET $</text>
          <path d="M 168 82 C 184 76, 198 24, 232 18" fill="none" stroke="#38bdf8" stroke-width="2.4" />
          <circle cx="202" cy="34" r="5" fill="#10b981" stroke="#ffffff" stroke-width="1.5" />
          <text x="172" y="20" fill="#10b981" font-size="9.5" font-weight="800" font-family="var(--font-mono)">BEST ROI</text>
        `;
      } else if (topology === 'graph_contract_audit') {
        stage2Kicker = '2 · GRAPH & DOC MATCH';
        stage3Kicker = '3 · RISK & AUDIT AI';
        centerGraphic = `
          <rect class="svg-viz-well" width="248" height="108" rx="10" stroke="#38bdf866" stroke-width="1.2" />
          <line x1="42" y1="54" x2="112" y2="27" stroke="#38bdf8" stroke-width="2" />
          <line x1="42" y1="54" x2="112" y2="81" stroke="#38bdf8" stroke-width="2" />
          <line x1="112" y1="27" x2="196" y2="35" stroke="#f43f5e" stroke-width="2.2" stroke-dasharray="4 2" />
          <line x1="112" y1="81" x2="196" y2="75" stroke="#10b981" stroke-width="2" />
          <circle cx="42" cy="54" r="14" fill="var(--svg-node-fill)" stroke="#38bdf8" stroke-width="2" />
          <text x="42" y="58" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="800">PO</text>
          <circle cx="112" cy="27" r="14" fill="var(--svg-node-fill)" stroke="#fbbf24" stroke-width="2" />
          <text x="112" y="31" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="800">T-N</text>
          <circle cx="112" cy="81" r="14" fill="var(--svg-node-fill)" stroke="#10b981" stroke-width="2" />
          <text x="112" y="85" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="800">DOC</text>
          <circle cx="196" cy="35" r="15" fill="rgba(244,63,94,0.22)" stroke="#f43f5e" stroke-width="2.2" />
          <text x="196" y="39" text-anchor="middle" fill="#fb7185" font-size="9.5" font-weight="800">FLAG</text>
          <circle cx="196" cy="75" r="14" fill="var(--svg-node-fill)" stroke="#10b981" stroke-width="2" />
          <text x="196" y="79" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="800">OK</text>
        `;
      } else if (topology === 'edge_vision_iot') {
        stage2Kicker = '2 · STREAM CHECK';
        stage3Kicker = '3 · VISION & SENSOR AI';
        centerGraphic = `
          <rect class="svg-viz-well" width="248" height="108" rx="10" stroke="#f59e0b66" stroke-width="1.2" />
          <path d="M 14 56 L 30 56 L 38 22 L 46 86 L 54 16 L 62 80 L 70 38 L 78 66 L 88 56 L 112 56" fill="none" stroke="#fbbf24" stroke-width="2.2" />
          <text x="16" y="97" class="svg-text-mono" font-size="9" font-weight="700">LIVE SIGNAL</text>
          <rect x="126" y="14" width="108" height="80" rx="6" fill="var(--svg-node-fill)" stroke="#38bdf8" stroke-width="1.5" />
          <rect x="148" y="28" width="64" height="40" rx="4" fill="rgba(244,63,94,0.2)" stroke="#f43f5e" stroke-width="1.8" stroke-dasharray="4 2" />
          <circle cx="180" cy="48" r="8" fill="rgba(244,63,94,0.48)" stroke="#f43f5e" stroke-width="1.5" />
          <text x="180" y="85" text-anchor="middle" fill="#10b981" font-size="9" font-weight="800" font-family="var(--font-mono)">CAUGHT LIVE</text>
        `;
      } else if (topology === 'spatial_wms_atp') {
        stage2Kicker = '2 · LIVE STOCK & BINS';
        stage3Kicker = '3 · 3D & ORDER SOLVER';
        centerGraphic = `
          <rect class="svg-viz-well" width="248" height="108" rx="10" stroke="#10b98166" stroke-width="1.2" />
          <rect x="18" y="16" width="28" height="20" rx="3" fill="#334155" stroke="#64748b" />
          <rect x="52" y="16" width="28" height="20" rx="3" fill="#38bdf8" />
          <rect x="86" y="16" width="28" height="20" rx="3" fill="#334155" stroke="#64748b" />
          <rect x="18" y="42" width="28" height="20" rx="3" fill="#10b981" stroke="#ffffff" stroke-width="1.2" />
          <rect x="52" y="42" width="28" height="20" rx="3" fill="#10b981" stroke="#ffffff" stroke-width="1.2" />
          <rect x="86" y="42" width="28" height="20" rx="3" fill="#fbbf24" />
          <rect x="18" y="68" width="28" height="20" rx="3" fill="#38bdf8" />
          <rect x="52" y="68" width="28" height="20" rx="3" fill="#10b981" />
          <rect x="86" y="68" width="28" height="20" rx="3" fill="#334155" stroke="#64748b" />
          <path d="M 140 82 L 140 22 L 182 22 L 182 82 L 224 82 L 224 22" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="4 2" />
          <circle cx="140" cy="52" r="5" fill="#10b981" />
          <circle cx="182" cy="38" r="5" fill="#fbbf24" />
          <circle cx="224" cy="22" r="5.5" fill="#38bdf8" />
          <text x="182" y="99" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="800" font-family="var(--font-mono)">OPTIMAL PATH</text>
        `;
      } else if (topology === 'multimodal_corridor_vrp') {
        stage2Kicker = '2 · LANE & SLOT CHECK';
        stage3Kicker = '3 · ROUTE & LOAD SOLVER';
        centerGraphic = `
          <rect class="svg-viz-well" width="248" height="108" rx="10" stroke="#38bdf866" stroke-width="1.2" />
          <path d="M 22 38 Q 76 10, 130 30 T 226 18" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="4 2" />
          <circle cx="22" cy="38" r="5.5" fill="#f59e0b" />
          <circle cx="130" cy="30" r="5.5" fill="#38bdf8" />
          <circle cx="226" cy="18" r="6" fill="#10b981" />
          <rect x="22" y="56" width="150" height="32" rx="4" fill="var(--svg-node-fill)" stroke="#94a3b8" stroke-width="1.4" />
          <rect x="26" y="60" width="35" height="24" rx="2" fill="#10b981" />
          <rect x="65" y="60" width="35" height="24" rx="2" fill="#38bdf8" />
          <rect x="104" y="60" width="35" height="24" rx="2" fill="#fbbf24" />
          <text x="180" y="71" fill="#10b981" font-size="9.5" font-weight="800" font-family="var(--font-mono)">LEGAL SLOT</text>
          <text x="180" y="86" fill="#38bdf8" font-size="9.5" font-weight="800" font-family="var(--font-mono)">BEST ROUTE</text>
        `;
      } else if (topology === 'circular_warroom_triage') {
        stage2Kicker = '2 · EVIDENCE CHECK';
        stage3Kicker = '3 · DECISION ENGINE';
        centerGraphic = `
          <rect class="svg-viz-well" width="248" height="108" rx="10" stroke="#fb718566" stroke-width="1.2" />
          <path d="M 34 54 L 84 22 M 34 54 L 84 54 M 34 54 L 84 86" stroke="#94a3b8" stroke-width="2.2" />
          <circle cx="34" cy="54" r="13" fill="#f43f5e" />
          <text x="34" y="58" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="800">AI</text>
          <rect x="84" y="10" width="148" height="24" rx="5" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.4" />
          <text x="92" y="26" fill="#10b981" font-size="9.5" font-weight="800" font-family="var(--font-mono)">✓ BEST NET VALUE</text>
          <rect x="84" y="42" width="148" height="24" rx="5" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.4" />
          <text x="92" y="58" fill="#38bdf8" font-size="9.5" font-weight="800" font-family="var(--font-mono)">• BACKUP PATH</text>
          <rect x="84" y="74" width="148" height="24" rx="5" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.4" />
          <text x="92" y="90" fill="#fbbf24" font-size="9.5" font-weight="800" font-family="var(--font-mono)">• HUMAN REVIEW</text>
        `;
      } else {
        stage2Kicker = '2 · CHECK LIMITS';
        stage3Kicker = '3 · MATH OPTIMIZER';
        centerGraphic = `
          <rect class="svg-viz-well" width="248" height="108" rx="10" stroke="${cls.color}66" stroke-width="1.2" />
          <path d="M 24 20 C 30 72, 72 88, 134 92" fill="none" stroke="${cls.color}" stroke-width="2.6" />
          <circle cx="36" cy="46" r="5" fill="#38bdf8" />
          <circle cx="68" cy="74" r="6" fill="#10b981" stroke="#ffffff" stroke-width="1.6" />
          <circle cx="110" cy="88" r="5" fill="#fbbf24" />
          <text x="80" y="74" fill="#10b981" font-size="9.5" font-weight="800" font-family="var(--font-mono)">★ OPTIMAL</text>
          <circle cx="196" cy="54" r="28" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 3" />
          <circle r="4" fill="#10b981">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M 196 26 A 28 28 0 1 1 195.9 26" />
          </circle>
          <text x="196" y="58" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="800" font-family="var(--font-mono)">SOLVER</text>
        `;
      }

      return `
        <!-- Animated Connection Arrows Across the 4 Stages -->
        <path d="M 232 88 C 254 88, 254 132, 272 132" fill="none" stroke="${dept.color}" stroke-width="2.4" stroke-dasharray="5 3" />
        <path d="M 232 206 C 254 206, 254 164, 272 164" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="5 3" />
        <circle r="4" fill="${dept.color}"><animateMotion dur="1.6s" repeatCount="indefinite" path="M 232 88 C 254 88, 254 132, 272 132" /></circle>
        <circle r="4" fill="#38bdf8"><animateMotion dur="1.9s" repeatCount="indefinite" path="M 232 206 C 254 206, 254 164, 272 164" /></circle>

        <path d="M 488 148 L 524 148" fill="none" stroke="#38bdf8" stroke-width="2.8" marker-end="url(#arrowCyan_${uid})" />
        <circle r="4" fill="#38bdf8"><animateMotion dur="1.4s" repeatCount="indefinite" path="M 488 148 L 524 148" /></circle>

        <path d="M 808 148 L 844 148" fill="none" stroke="#10b981" stroke-width="2.8" marker-end="url(#arrowGreen_${uid})" />
        <circle r="4" fill="#10b981"><animateMotion dur="1.4s" repeatCount="indefinite" path="M 808 148 L 844 148" /></circle>

        <!-- STAGE 1: TWO SIMPLE INPUT CARDS -->
        <g transform="translate(12, 32)">
          <rect class="svg-node-box" width="220" height="106" rx="16" stroke="${dept.color}" stroke-width="2" />
          <text x="16" y="28" font-size="16">${ic1}</text>
          <text x="40" y="26" fill="${dept.color}" font-size="10.5" font-weight="800" font-family="var(--font-mono)">1A · LIVE SIGNAL</text>
          <text x="16" y="56" class="svg-text-main" font-size="14" font-weight="800">${brief.s1a}</text>
          <text x="16" y="80" class="svg-text-sub" font-size="11.5">${brief.s1aSub}</text>
        </g>

        <g transform="translate(12, 156)">
          <rect class="svg-node-box" width="220" height="106" rx="16" stroke="#38bdf8" stroke-width="2" />
          <text x="16" y="28" font-size="16">${ic2}</text>
          <text x="40" y="26" fill="#38bdf8" font-size="10.5" font-weight="800" font-family="var(--font-mono)">1B · SYSTEM DATA</text>
          <text x="16" y="56" class="svg-text-main" font-size="14" font-weight="800">${brief.s1b}</text>
          <text x="16" y="80" class="svg-text-sub" font-size="11.5">${brief.s1bSub}</text>
        </g>

        <!-- STAGE 2: SIMPLE DATA CHECK + 2 ACTUAL TABLES -->
        <g transform="translate(272, 32)">
          <rect class="svg-node-box-alt" width="216" height="230" rx="16" stroke="#38bdf8" stroke-width="2.2" />
          <text x="16" y="28" fill="#38bdf8" font-size="10.5" font-weight="800" font-family="var(--font-mono)">🔍 ${stage2Kicker}</text>
          <text x="16" y="55" class="svg-text-main" font-size="14.5" font-weight="800">${brief.s2Title}</text>
          <text x="16" y="77" class="svg-text-sub" font-size="11.5">${brief.s2Sub}</text>

          <text x="16" y="106" class="svg-text-mono" font-size="9.5" font-weight="800">KEY TABLES JOINED</text>
          <rect class="svg-pill-bg" x="14" y="116" width="188" height="38" rx="9" stroke="rgba(56,189,248,0.4)" />
          <text x="24" y="140" fill="#38bdf8" font-size="11" font-weight="800" font-family="var(--font-mono)">🗄️ ${brief.p1}</text>

          <rect class="svg-pill-bg" x="14" y="164" width="188" height="38" rx="9" stroke="rgba(16,185,129,0.4)" />
          <text x="24" y="188" fill="#10b981" font-size="11" font-weight="800" font-family="var(--font-mono)">🗄️ ${brief.p2}</text>
        </g>

        <!-- STAGE 3: CORE AI & MATH ENGINE -->
        <g transform="translate(524, 18)">
          <rect class="svg-node-box-alt" width="284" height="258" rx="18" stroke="${cls.color}" stroke-width="2.5" />
          <rect x="16" y="14" width="252" height="26" rx="8" fill="${cls.color}22" stroke="${cls.color}" />
          <text x="142" y="31" text-anchor="middle" class="svg-text-main" font-size="10.5" font-weight="800" font-family="var(--font-mono)">🧠 ${stage3Kicker}</text>
          <text x="142" y="64" text-anchor="middle" class="svg-text-main" font-size="15" font-weight="800">${brief.s3Title}</text>

          <g transform="translate(18, 78)">
            ${centerGraphic}
          </g>

          <rect class="svg-pill-bg" x="18" y="202" width="248" height="36" rx="9" stroke="${cls.color}55" />
          <text x="142" y="225" text-anchor="middle" fill="${cls.color}" font-size="11.5" font-weight="800" font-family="var(--font-mono)">⚙️ ${brief.s3Tech}</text>
        </g>

        <!-- STAGE 4: GOVERNED ACTION & BUSINESS RESULT -->
        <g transform="translate(844, 32)">
          <rect class="svg-node-box-out" width="264" height="230" rx="16" stroke="#10b981" stroke-width="2.2" />
          <text x="16" y="28" fill="#10b981" font-size="10.5" font-weight="800" font-family="var(--font-mono)">⚡ 4 · ACTION &amp; RESULT</text>
          <text x="16" y="55" class="svg-text-main" font-size="14.5" font-weight="800">${brief.s4Title}</text>
          <text x="16" y="76" class="svg-text-sub" font-size="11.5">Owner: ${personaShort}</text>

          <rect class="svg-pill-bg" x="14" y="94" width="236" height="48" rx="10" stroke="#f59e0b66" />
          <text x="24" y="113" fill="#f59e0b" font-size="10" font-weight="800" font-family="var(--font-mono)">🛡️ POLICY GATE</text>
          <text x="24" y="131" class="svg-text-main" font-size="11" font-weight="700">${brief.s4Gate}</text>

          <rect class="svg-pill-bg" x="14" y="152" width="236" height="60" rx="10" stroke="#10b98166" />
          <text x="24" y="174" fill="#10b981" font-size="12.5" font-weight="800">🚀 ${badgeLabel}</text>
          <text x="24" y="196" class="svg-text-sub" font-size="11.5">Updates ${brief.s4Target}</text>
        </g>
      `;
    }

    function shortStepHeading(rawTitle, fallback) {
      const s = String(rawTitle || fallback || '').trim();
      const words = s.split(/\s+/).filter(Boolean);
      return words.length <= 4 ? s : words.slice(0, 4).join(' ');
    }

    const GENARCH_DIAGRAMS = {
      enterprise_sc_ref_arch: {
        svg: 'assets/genarch/enterprise_sc_ref_arch.svg',
        shareUrl: 'http://go/genarch/view/5d2f2abf-9f9d-4a6a-91e0-19fdd7f0f80f',
        title: 'Enterprise Supply Chain Agentic Reference Architecture',
        flowPills: ['01 · POS & IIoT Telemetry', '02 · Cortex v7 + BigQuery', '03 · Vertex Agent Mesh + OR-Tools', '04 · HITL Gate → SAP / WMS']
      },
      sensing_fan: {
        svg: 'assets/genarch/topo_sensing_fan.svg',
        shareUrl: 'http://go/genarch/view/a7b34831-c5d9-43f1-829e-ce210e9588e6',
        title: 'Demand & Signal Forecasting Flow',
        flowPills: ['01 · POS, Weather & ERP', '02 · Cortex Dataform Harmonizer', '03 · TimesFM P10/P50/P90 Fan', '04 · HITL Gate → SAP IBP']
      },
      elasticity_curve: {
        svg: 'assets/genarch/topo_elasticity_curve.svg',
        shareUrl: 'http://go/genarch/view/3ab071f4-7380-439d-a285-b7db51b94c4e',
        title: 'Price & Promo Optimization Flow',
        flowPills: ['01 · TPM & POS Ledger', '02 · Causal Baseline Split', '03 · Double ML + OR-Tools ROI', '04 · Margin Gate → ERP']
      },
      milp_pareto_loop: {
        svg: 'assets/genarch/topo_milp_pareto_loop.svg',
        shareUrl: 'http://go/genarch/view/fadae0ef-b9f8-42a4-8b3b-2d6febcd8319',
        title: 'Constraint & Math Optimization Flow',
        flowPills: ['01 · Live Inputs & Limits', '02 · BQ Graph + Model Armor', '03 · GKE OR-Tools + Gemini Loop', '04 · HITL Sign-Off → ERP/APS']
      },
      graph_contract_audit: {
        svg: 'assets/genarch/topo_graph_contract_audit.svg',
        shareUrl: 'http://go/genarch/view/ee3e44f3-cb1c-4a9e-85b5-8f2230c22f4a',
        title: 'Supplier Graph & Document Audit Flow',
        flowPills: ['01 · Contracts & Risk Feeds', '02 · Document AI + Tier-N Graph', '03 · Gemini Clause Auditor', '04 · IAP HITL → Ariba / SAP']
      },
      edge_vision_iot: {
        svg: 'assets/genarch/topo_edge_vision_iot.svg',
        shareUrl: 'http://go/genarch/view/90fc46ae-7ee5-4051-a775-39f3ee16961c',
        title: 'Edge Vision & Sensor AI Flow',
        flowPills: ['01 · CCTV & PLC Sensors', '02 · GDC Edge Stream Sync', '03 · Vertex Vision + Gemma Edge', '04 · Safety Gate → Line / CMMS']
      },
      spatial_wms_atp: {
        svg: 'assets/genarch/topo_spatial_wms_atp.svg',
        shareUrl: 'http://go/genarch/view/ed58afd4-4f45-4257-b33b-4d79a0cd4f97',
        title: 'Warehouse & Order Promising Flow',
        flowPills: ['01 · OMS & Yard Telemetry', '02 · Dataflow + Cortex WMS', '03 · GKE 3D Pack + Wave Solver', '04 · Policy Gate → WMS Commit']
      },
      multimodal_corridor_vrp: {
        svg: 'assets/genarch/topo_multimodal_corridor_vrp.svg',
        shareUrl: 'http://go/genarch/view/e88cfad1-8f27-4f2a-9d8c-f86230d069ab',
        title: 'Route & Load Optimization Flow',
        flowPills: ['01 · Fleet GPS & Port ETAs', '02 · Maps Routes + Corridor Cache', '03 · GKE VRP + 3D LIFO Solver', '04 · Dispatcher Gate → TMS']
      },
      circular_warroom_triage: {
        svg: 'assets/genarch/topo_circular_warroom_triage.svg',
        shareUrl: 'http://go/genarch/view/2f5e96e1-d927-438a-ae65-9fa6b36e112d',
        title: 'Exception Triage & Recovery Flow',
        flowPills: ['01 · Disruption Alert Intake', '02 · MCP Multi-System Fact Mesh', '03 · Gemini Trade-off Simulator', '04 · War-Room Gate → Recovery']
      }
    };

    window.__GENARCH_SVG_CACHE__ = window.__GENARCH_SVG_CACHE__ || {};

    function _escSvgXml(s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    async function hydrateTwinGenarchSvg(imgEl, aid) {
      if (!imgEl || imgEl.dataset.twinHydrated === '1') return;
      const ag = (typeof AGENTS !== 'undefined') ? AGENTS[aid] : null;
      const baseAg = (typeof BASELINE_AGENTS !== 'undefined') ? BASELINE_AGENTS[aid] : null;
      const twin = window.__ACTIVE_TWIN__;
      if (!ag) return;

      const tailName = (typeof cleanAgentName === 'function') ? cleanAgentName(ag.name) : ag.name;
      const origName = ag.canonicalName || (baseAg ? ((typeof cleanAgentName === 'function') ? cleanAgentName(baseAg.name) : baseAg.name) : tailName);
      const tailPersona = ag.twinTargetPersona || ag.primaryPersonaName || '';
      const origPersona = (baseAg && baseAg.primaryPersonaName) || '';
      const company = (twin && (twin.company_name || twin.company)) ? String(twin.company_name || twin.company) : '';

      const needsPatch = Boolean(twin || (tailName && tailName !== origName) || (tailPersona && origPersona && tailPersona !== origPersona));
      if (!needsPatch) {
        imgEl.dataset.twinHydrated = '1';
        return;
      }

      const rawSrc = imgEl.getAttribute('data-base-svg') || imgEl.getAttribute('src');
      if (!rawSrc || rawSrc.startsWith('blob:')) return;

      const cacheKey = `${aid}::${company}::${tailName}::${tailPersona}`;
      if (window.__GENARCH_SVG_CACHE__[cacheKey]) {
        imgEl.dataset.twinHydrated = '1';
        imgEl.dataset.patchedSrc = window.__GENARCH_SVG_CACHE__[cacheKey];
        imgEl.src = window.__GENARCH_SVG_CACHE__[cacheKey];
        return;
      }

      try {
        const resp = await fetch(rawSrc);
        if (!resp.ok) return;
        let svgText = await resp.text();

        // Lightweight in-place text replacements for tailored persona & agent name
        if (origPersona && tailPersona && origPersona !== tailPersona) {
          svgText = svgText.split(_escSvgXml(origPersona)).join(_escSvgXml(tailPersona));
        }
        if (origName && tailName && origName !== tailName) {
          svgText = svgText.split(_escSvgXml(origName)).join(_escSvgXml(tailName));
        }

        // Add subtle Twin context banner in the SVG top header strip (inside viewBox y=-72)
        const pillLabel = [
          company ? `🏢 ${company}` : null,
          tailPersona ? `👤 ${tailPersona}` : null,
          tailName ? `🤖 ${tailName}` : null
        ].filter(Boolean).join('  ·  ');

        if (pillLabel) {
          const banner = `<g class="ga-twin-badge" pointer-events="none"><rect x="24" y="-72" width="1280" height="44" rx="14" fill="#eff6ff" stroke="#1a73e8" stroke-width="2"/><text x="44" y="-44" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="800" fill="#1e3a8a">${_escSvgXml(pillLabel)}</text></g>`;
          svgText = svgText.replace('</svg>', banner + '\n</svg>');
        }

        const blobUrl = URL.createObjectURL(new Blob([svgText], { type: 'image/svg+xml' }));
        window.__GENARCH_SVG_CACHE__[cacheKey] = blobUrl;
        imgEl.dataset.twinHydrated = '1';
        imgEl.dataset.patchedSrc = blobUrl;
        imgEl.src = blobUrl;
      } catch (e) {
        imgEl.dataset.twinHydrated = '1';
      }
    }

    function openGenarchLightbox(svgPath, title, shareUrl, imgSelectorId) {
      const targetImg = imgSelectorId ? document.getElementById(imgSelectorId) : null;
      const activeSrc = (targetImg && targetImg.dataset && targetImg.dataset.patchedSrc) ? targetImg.dataset.patchedSrc : svgPath;
      svgPath = activeSrc;
      let modal = document.getElementById('genarchLightboxModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'genarchLightboxModal';
        modal.style.cssText = 'position:fixed; inset:0; z-index:99999; background:rgba(15,23,42,0.82); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; padding:24px;';
        modal.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };
        document.body.appendChild(modal);
      }
      modal.innerHTML = `
        <div style="background:#ffffff; color:#0f172a; border-radius:20px; max-width:94vw; max-height:92vh; width:1240px; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 28px 80px rgba(0,0,0,0.45); border:1px solid rgba(15,23,42,0.12);">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:14px 20px; border-bottom:1px solid #e2e8f0; background:#f8fafc;">
            <div style="display:flex; align-items:center; gap:10px; min-width:0;">
              <span style="font-size:18px;">🎨</span>
              <div style="font-weight:800; font-size:15px; color:#0f172a; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${title || 'GenArch Architecture Flow'}</div>
              <span style="font-size:11px; font-weight:700; padding:3px 9px; border-radius:999px; background:#dbeafe; color:#1d4ed8;">LIVE ANIMATED FLOW</span>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              ${shareUrl ? `<a href="${shareUrl}" target="_blank" rel="noopener" style="text-decoration:none; font-size:12.5px; font-weight:700; padding:7px 14px; border-radius:999px; background:#1a73e8; color:#ffffff;">Open / Fork in GenArch ↗</a>` : ''}
              <button type="button" onclick="document.getElementById('genarchLightboxModal').style.display='none'" style="border:1px solid #cbd5e1; background:#ffffff; color:#0f172a; font-weight:700; font-size:13px; padding:6px 12px; border-radius:999px; cursor:pointer;">✕ Close</button>
            </div>
          </div>
          <div style="padding:18px; overflow:auto; background:#ffffff; display:flex; align-items:center; justify-content:center;">
            <img src="${svgPath}" alt="${title || 'GenArch Diagram'}" style="width:100%; height:auto; max-height:76vh; object-fit:contain; display:block;" />
          </div>
        </div>
      `;
      modal.style.display = 'flex';
    }

    const GENARCH_AGENT_MAP = {"disruption_war_room_orchestrator":{"id":"disruption_war_room_orchestrator","svg":"assets/genarch/agent_disruption_war_room_orchestrator.svg","shareUrl":"http://go/genarch/view/babd5fd7-cb5b-41cc-8687-e30eb7b155cc","title":"Digital War-Room Agent \u2014 End-to-End Flow","edges":14},"trade_scheme_claims_reconciler":{"id":"trade_scheme_claims_reconciler","svg":"assets/genarch/agent_trade_scheme_claims_reconciler.svg","shareUrl":"http://go/genarch/view/03dda6e3-6195-4e99-b458-89da29cd6c59","title":"Deduction Audit Agent \u2014 End-to-End Flow","edges":18},"npi_demand_profiler":{"id":"npi_demand_profiler","svg":"assets/genarch/agent_npi_demand_profiler.svg","shareUrl":"http://go/genarch/view/3d5c1ba4-412f-4074-b1cc-5b3cf8c39685","title":"NPI Demand Profiler \u2014 End-to-End Flow","edges":16},"working_capital_cash_bridge":{"id":"working_capital_cash_bridge","svg":"assets/genarch/agent_working_capital_cash_bridge.svg","shareUrl":"http://go/genarch/view/38f5ae05-fe66-418b-9577-b27302b6d1e6","title":"SKU Pruning Agent \u2014 End-to-End Flow","edges":19},"cpfr_sync_agent":{"id":"cpfr_sync_agent","svg":"assets/genarch/agent_cpfr_sync_agent.svg","shareUrl":"http://go/genarch/view/b11ddec8-96c3-4914-a5f5-77f93310208a","title":"Forecast Reconciliation \u2014 End-to-End Flow","edges":17},"sop_scenario_weaver":{"id":"sop_scenario_weaver","svg":"assets/genarch/agent_sop_scenario_weaver.svg","shareUrl":"http://go/genarch/view/72c88333-1144-4a88-873c-546ee725b6e6","title":"Consensus & Gap Agent \u2014 End-to-End Flow","edges":15},"csco_control_tower_copilot":{"id":"csco_control_tower_copilot","svg":"assets/genarch/agent_csco_control_tower_copilot.svg","shareUrl":"http://go/genarch/view/3bb6866f-d44b-4472-8000-4b30be9e2412","title":"Executive Copilot \u2014 End-to-End Flow","edges":19},"field_beat_distributor_sync_agent":{"id":"field_beat_distributor_sync_agent","svg":"assets/genarch/agent_field_beat_distributor_sync_agent.svg","shareUrl":"http://go/genarch/view/d09b1459-2c59-480c-86ce-6d566043f1fe","title":"JBP Negotiation Agent \u2014 End-to-End Flow","edges":18},"promo_lift_simulator":{"id":"promo_lift_simulator","svg":"assets/genarch/agent_promo_lift_simulator.svg","shareUrl":"http://go/genarch/view/2a87543c-297b-44c9-b56f-999920842618","title":"Campaign & Price Elasticity Optimizer \u2014 End-to-End Flow","edges":16},"demand_sensing_agent":{"id":"demand_sensing_agent","svg":"assets/genarch/agent_demand_sensing_agent.svg","shareUrl":"http://go/genarch/view/3b991ac6-ccb1-4fcb-9b5c-45d457f002a9","title":"Demand Sensing Agent \u2014 End-to-End Flow","edges":16},"supplier_quality_sentinel":{"id":"supplier_quality_sentinel","svg":"assets/genarch/agent_supplier_quality_sentinel.svg","shareUrl":"http://go/genarch/view/b4c42ce3-516b-4c0a-9064-91082537e9b5","title":"Onboarding & Qual. Agent \u2014 End-to-End Flow","edges":20},"carbon_scope3_ledger":{"id":"carbon_scope3_ledger","svg":"assets/genarch/agent_carbon_scope3_ledger.svg","shareUrl":"http://go/genarch/view/d456a49e-8c33-4f28-8de9-46cad247beb9","title":"ESG & Scope 3 Auditor \u2014 End-to-End Flow","edges":15},"eco_cutover_orchestrator":{"id":"eco_cutover_orchestrator","svg":"assets/genarch/agent_eco_cutover_orchestrator.svg","shareUrl":"http://go/genarch/view/45a17487-627f-4489-9cda-52e2537dd3cc","title":"PIPO Run-Out Agent \u2014 End-to-End Flow","edges":18},"commodity_index_advisor":{"id":"commodity_index_advisor","svg":"assets/genarch/agent_commodity_index_advisor.svg","shareUrl":"http://go/genarch/view/235654d5-8da8-4187-8350-f4efd80f77c7","title":"Commodity Index Advisor \u2014 End-to-End Flow","edges":20},"network_twin_architect":{"id":"network_twin_architect","svg":"assets/genarch/agent_network_twin_architect.svg","shareUrl":"http://go/genarch/view/de6aefbf-9af2-4dc6-a876-cd1ae8910f70","title":"Cost-to-Serve Diagnostic \u2014 End-to-End Flow","edges":13},"tier_n_risk_sentinel":{"id":"tier_n_risk_sentinel","svg":"assets/genarch/agent_tier_n_risk_sentinel.svg","shareUrl":"http://go/genarch/view/b81735ff-ed96-41ed-8f96-76b380cdc76c","title":"Disruption Sensing Agent \u2014 End-to-End Flow","edges":19},"tariff_esg_agent":{"id":"tariff_esg_agent","svg":"assets/genarch/agent_tariff_esg_agent.svg","shareUrl":"http://go/genarch/view/84ce64bc-6ed5-489e-83a8-55b07c2d5648","title":"Contract Leakage Agent \u2014 End-to-End Flow","edges":15},"sustainable_packaging_agent":{"id":"sustainable_packaging_agent","svg":"assets/genarch/agent_sustainable_packaging_agent.svg","shareUrl":"http://go/genarch/view/4c7cc7eb-efe2-47ab-a072-339772eee8cd","title":"Sustainable Packaging Agent \u2014 End-to-End Flow","edges":16},"rfq_should_cost_agent":{"id":"rfq_should_cost_agent","svg":"assets/genarch/agent_rfq_should_cost_agent.svg","shareUrl":"http://go/genarch/view/4662b82d-3a7e-4150-b9e7-dc8f5bf56a69","title":"Dynamic Should-Cost Agent \u2014 End-to-End Flow","edges":18},"master_data_leadtime_steward":{"id":"master_data_leadtime_steward","svg":"assets/genarch/agent_master_data_leadtime_steward.svg","shareUrl":"http://go/genarch/view/861a6b4e-74a7-4529-92ae-43b368a09bde","title":"PO Expediting Agent \u2014 End-to-End Flow","edges":17},"labor_line_balancing_agent":{"id":"labor_line_balancing_agent","svg":"assets/genarch/agent_labor_line_balancing_agent.svg","shareUrl":"http://go/genarch/view/0a982325-d217-4e0b-9c13-f0cc020f40e8","title":"Labor & Line Balancing \u2014 End-to-End Flow","edges":15},"finite_production_scheduler":{"id":"finite_production_scheduler","svg":"assets/genarch/agent_finite_production_scheduler.svg","shareUrl":"http://go/genarch/view/b6380ff8-5717-4f17-b9f6-df33c8839966","title":"Changeover Optimizer \u2014 End-to-End Flow","edges":14},"three_way_match_dispute":{"id":"three_way_match_dispute","svg":"assets/genarch/agent_three_way_match_dispute.svg","shareUrl":"http://go/genarch/view/5f1700e7-7410-4dc1-b01c-0b561b54e487","title":"Three-Way Match Dispute \u2014 End-to-End Flow","edges":16},"line_schedule_optimizer":{"id":"line_schedule_optimizer","svg":"assets/genarch/agent_line_schedule_optimizer.svg","shareUrl":"http://go/genarch/view/b9770164-8b23-447a-8234-2aa6aaf3bfe2","title":"Disruption Re-sequencer \u2014 End-to-End Flow","edges":16},"predictive_oee_sentinel":{"id":"predictive_oee_sentinel","svg":"assets/genarch/agent_predictive_oee_sentinel.svg","shareUrl":"http://go/genarch/view/8db33576-17d1-47e6-9633-c9d83de04159","title":"Bottleneck Diagnostic \u2014 End-to-End Flow","edges":19},"copacker_allocation_agent":{"id":"copacker_allocation_agent","svg":"assets/genarch/agent_copacker_allocation_agent.svg","shareUrl":"http://go/genarch/view/f9115a78-5065-468a-bfe9-57018d457f3c","title":"Co-Packer Allocation \u2014 End-to-End Flow","edges":14},"batch_record_auditor":{"id":"batch_record_auditor","svg":"assets/genarch/agent_batch_record_auditor.svg","shareUrl":"http://go/genarch/view/91099156-8551-454c-b7d0-35d1a124d992","title":"Batch Record Auditor \u2014 End-to-End Flow","edges":14},"inline_yield_guardian":{"id":"inline_yield_guardian","svg":"assets/genarch/agent_inline_yield_guardian.svg","shareUrl":"http://go/genarch/view/d07bb199-e0e7-4803-8f51-c5c7d276878c","title":"Visual Defect Triager \u2014 End-to-End Flow","edges":16},"capex_simulator_agent":{"id":"capex_simulator_agent","svg":"assets/genarch/agent_capex_simulator_agent.svg","shareUrl":"http://go/genarch/view/79bdcd85-b1ee-4696-9694-8878587cc840","title":"CapEx Simulator \u2014 End-to-End Flow","edges":14},"meio_safety_stock_agent":{"id":"meio_safety_stock_agent","svg":"assets/genarch/agent_meio_safety_stock_agent.svg","shareUrl":"http://go/genarch/view/84b9e82a-28eb-47c9-8894-4d0fe8b0dac2","title":"Safety Stock Agent \u2014 End-to-End Flow","edges":16},"crossdock_transfer_orchestrator":{"id":"crossdock_transfer_orchestrator","svg":"assets/genarch/agent_crossdock_transfer_orchestrator.svg","shareUrl":"http://go/genarch/view/9541bace-f0d1-4c45-98f2-208ef3acae6e","title":"Inter-Facility Rebalancer \u2014 End-to-End Flow","edges":17},"scrap_defect_root_cause_agent":{"id":"scrap_defect_root_cause_agent","svg":"assets/genarch/agent_scrap_defect_root_cause_agent.svg","shareUrl":"http://go/genarch/view/c926ce7a-4d4c-479d-b624-18927b892b79","title":"RCA & CAPA Copilot \u2014 End-to-End Flow","edges":19},"warehouse_slotting_agent":{"id":"warehouse_slotting_agent","svg":"assets/genarch/agent_warehouse_slotting_agent.svg","shareUrl":"http://go/genarch/view/3468482e-640b-4cc0-aa86-0a1c98297e8e","title":"Dynamic Slotting Agent \u2014 End-to-End Flow","edges":20},"slob_disposition_agent":{"id":"slob_disposition_agent","svg":"assets/genarch/agent_slob_disposition_agent.svg","shareUrl":"http://go/genarch/view/5e92ed13-d942-41ca-87cb-c3783432a6ac","title":"SLOB Disposition Agent \u2014 End-to-End Flow","edges":14},"dock_to_stock_agent":{"id":"dock_to_stock_agent","svg":"assets/genarch/agent_dock_to_stock_agent.svg","shareUrl":"http://go/genarch/view/fdc724ee-b2cc-4e59-a391-66b721ffc451","title":"Dock-to-Stock Agent \u2014 End-to-End Flow","edges":19},"planogram_merchandising_vision_auditor":{"id":"planogram_merchandising_vision_auditor","svg":"assets/genarch/agent_planogram_merchandising_vision_auditor.svg","shareUrl":"http://go/genarch/view/d2a5afac-5874-4b6f-9469-4b803265da57","title":"Phantom Inventory Sensor \u2014 End-to-End Flow","edges":14},"wave_fulfillment_copilot":{"id":"wave_fulfillment_copilot","svg":"assets/genarch/agent_wave_fulfillment_copilot.svg","shareUrl":"http://go/genarch/view/7d605c4e-acd9-4a52-9b83-3fc3bcbcad92","title":"Wave Fulfillment Copilot \u2014 End-to-End Flow","edges":17},"load_consolidation_agent":{"id":"load_consolidation_agent","svg":"assets/genarch/agent_load_consolidation_agent.svg","shareUrl":"http://go/genarch/view/1d2e3264-fc63-4898-b6d4-9ccec9e0ac07","title":"Load Consolidation \u2014 End-to-End Flow","edges":16},"atp_order_promising_agent":{"id":"atp_order_promising_agent","svg":"assets/genarch/agent_atp_order_promising_agent.svg","shareUrl":"http://go/genarch/view/d185b00e-f609-401d-8cfd-7f1df51c6984","title":"Omnichannel Order Promising (ATP) Agent \u2014 End-to-End Flow","edges":17},"cold_chain_auditor":{"id":"cold_chain_auditor","svg":"assets/genarch/agent_cold_chain_auditor.svg","shareUrl":"http://go/genarch/view/4f8fb34e-5e7a-4cdd-8be0-b3987c963c7c","title":"Cold-Chain Auditor \u2014 End-to-End Flow","edges":15},"returns_triage_agent":{"id":"returns_triage_agent","svg":"assets/genarch/agent_returns_triage_agent.svg","shareUrl":"http://go/genarch/view/c7fa799d-a3a7-4431-b160-9bf1e59ad293","title":"Returns Triage Agent \u2014 End-to-End Flow","edges":17},"yard_dock_sequencer":{"id":"yard_dock_sequencer","svg":"assets/genarch/agent_yard_dock_sequencer.svg","shareUrl":"http://go/genarch/view/30ba9cd4-d16e-4987-a764-694d7347ce8a","title":"Yard Disruption Agent \u2014 End-to-End Flow","edges":18},"aisle_aligned_pallet_agent":{"id":"aisle_aligned_pallet_agent","svg":"assets/genarch/agent_aisle_aligned_pallet_agent.svg","shareUrl":"http://go/genarch/view/6d222140-2684-4aa7-b34c-cc42af0cb0e7","title":"Load & Pallet Sequence Optimizer \u2014 End-to-End Flow","edges":18},"port_drayage_orchestrator":{"id":"port_drayage_orchestrator","svg":"assets/genarch/agent_port_drayage_orchestrator.svg","shareUrl":"http://go/genarch/view/d42a369d-6dbe-442d-a188-21ae02a6a267","title":"Curfew Orchestrator \u2014 End-to-End Flow","edges":14},"multimodal_mode_shift_agent":{"id":"multimodal_mode_shift_agent","svg":"assets/genarch/agent_multimodal_mode_shift_agent.svg","shareUrl":"http://go/genarch/view/7635156d-f3bb-46e0-8e59-8af6d26d4498","title":"Courier Allocation \u2014 End-to-End Flow","edges":14},"store_capacity_agent":{"id":"store_capacity_agent","svg":"assets/genarch/agent_store_capacity_agent.svg","shareUrl":"http://go/genarch/view/f8acfe93-1787-4ea0-9f17-bb13eac33790","title":"Node & Receiving Capacity Agent \u2014 End-to-End Flow","edges":15},"geocoding_intelligence_agent":{"id":"geocoding_intelligence_agent","svg":"assets/genarch/agent_geocoding_intelligence_agent.svg","shareUrl":"http://go/genarch/view/d910a078-900b-4dbc-af8f-e54280bfb7e5","title":"Geocoding Intelligence \u2014 End-to-End Flow","edges":19},"fleetflow_dispatch":{"id":"fleetflow_dispatch","svg":"assets/genarch/agent_fleetflow_dispatch.svg","shareUrl":"http://go/genarch/view/8dd16f7b-62ba-460e-b856-3427578dc9dd","title":"Dynamic Rerouter \u2014 End-to-End Flow","edges":16},"freight_bill_audit_agent":{"id":"freight_bill_audit_agent","svg":"assets/genarch/agent_freight_bill_audit_agent.svg","shareUrl":"http://go/genarch/view/31f194ba-2c82-4660-a7c2-4cc0e97c2fc0","title":"Freight Bill Audit Agent \u2014 End-to-End Flow","edges":17},"freight_control_tower":{"id":"freight_control_tower","svg":"assets/genarch/agent_freight_control_tower.svg","shareUrl":"http://go/genarch/view/c1ec821d-81d5-4521-8513-0ef8af5260ab","title":"Routing Guide Compliance \u2014 End-to-End Flow","edges":17},"otif_penalty_shield":{"id":"otif_penalty_shield","svg":"assets/genarch/agent_otif_penalty_shield.svg","shareUrl":"http://go/genarch/view/ffd2c479-2ec5-4027-a6c3-8d348cc1a68b","title":"Delivery Exception Copilot \u2014 End-to-End Flow","edges":18},"reverse_rma_optimizer":{"id":"reverse_rma_optimizer","svg":"assets/genarch/agent_reverse_rma_optimizer.svg","shareUrl":"http://go/genarch/view/e7a5a82c-3cde-4bd3-933f-cf209aa65d49","title":"Return Fraud Sentinel \u2014 End-to-End Flow","edges":18},"osd_freight_claims_agent":{"id":"osd_freight_claims_agent","svg":"assets/genarch/agent_osd_freight_claims_agent.svg","shareUrl":"http://go/genarch/view/b97006cb-b399-4d64-9fc7-edd92c87350b","title":"OS&D Freight Claims \u2014 End-to-End Flow","edges":20},"food_waste_esg_copilot":{"id":"food_waste_esg_copilot","svg":"assets/genarch/agent_food_waste_esg_copilot.svg","shareUrl":"http://go/genarch/view/b99c0d89-7c63-44db-acda-d8e52094705c","title":"Spoilage, Scrap & ESG Recovery Copilot \u2014 End-to-End Flow","edges":15},"dynamic_markdown_agent":{"id":"dynamic_markdown_agent","svg":"assets/genarch/agent_dynamic_markdown_agent.svg","shareUrl":"http://go/genarch/view/37e695d7-0452-4d38-8941-e5b6eaa877a7","title":"Shelf-Life & Dynamic Pricing Agent \u2014 End-to-End Flow","edges":18},"short_dated_redistributor":{"id":"short_dated_redistributor","svg":"assets/genarch/agent_short_dated_redistributor.svg","shareUrl":"http://go/genarch/view/0285654e-90e2-48b9-8901-33c2ac4c5766","title":"Short-Dated Redistributor \u2014 End-to-End Flow","edges":22},"keep_it_routing_advisor":{"id":"keep_it_routing_advisor","svg":"assets/genarch/agent_keep_it_routing_advisor.svg","shareUrl":"http://go/genarch/view/22e7b31a-5fd9-4cf1-a10a-8614e30af739","title":"Keep-It & Routing Advisor \u2014 End-to-End Flow","edges":18},"intermodal_rail_linehaul_agent":{"id":"intermodal_rail_linehaul_agent","svg":"assets/genarch/agent_intermodal_rail_linehaul_agent.svg","shareUrl":"http://go/genarch/view/205676f6-a84e-4e88-9c0a-325ba2380546","title":"Milk-Run Consolidation \u2014 End-to-End Flow","edges":15},"sanitation_health_agent":{"id":"sanitation_health_agent","svg":"assets/genarch/agent_sanitation_health_agent.svg","shareUrl":"http://go/genarch/view/2a85d551-9665-45ca-b072-0f87af5eee3f","title":"Sanitation & Health Agent \u2014 End-to-End Flow","edges":16},"rti_balance_reconciler":{"id":"rti_balance_reconciler","svg":"assets/genarch/agent_rti_balance_reconciler.svg","shareUrl":"http://go/genarch/view/d7f64e1c-25d1-4297-a2fc-13b3919cd2c5","title":"RTI Balance Reconciler \u2014 End-to-End Flow","edges":18}};

    const AGENT_GE_URLS = {"demand_sensing_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/4275760174019143309/session/-?mods=","promo_lift_simulator":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/7230495950759747643/session/-?mods=","sop_scenario_weaver":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/9189674696747625515/session/-?mods=","disruption_war_room_orchestrator":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/4685464268735078343/session/-?mods=","csco_control_tower_copilot":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/4015823380636158533/session/-?mods=","working_capital_cash_bridge":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/14094336958774128849/session/-?mods=","tier_n_risk_sentinel":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/6167693086894539620/session/-?mods=","carbon_scope3_ledger":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/12043431535905541673/session/-?mods=","rfq_should_cost_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/18006815538360774894/session/-?mods=","three_way_match_dispute":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/3963067958567898860/session/-?mods=","finite_production_scheduler":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/16838162618721244143/session/-?mods=","predictive_oee_sentinel":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/12855910931272362848/session/-?mods=","inline_yield_guardian":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/14928798980920927172/session/-?mods=","meio_safety_stock_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/9879109757966221077/session/-?mods=","warehouse_slotting_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/680853864033816982/session/-?mods=","atp_order_promising_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/6469216377587188453/session/-?mods=","load_consolidation_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/17846204712745878596/session/-?mods=","cold_chain_auditor":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/5823400487531018226/session/-?mods=","port_drayage_orchestrator":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/200992941311882772/session/-?mods=","geocoding_intelligence_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/7088606266716503770/session/-?mods=","fleetflow_dispatch":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/9502278280664039255/session/-?mods=","freight_bill_audit_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/7289375159680767377/session/-?mods=","reverse_rma_optimizer":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/2869479596817501852/session/-?mods=","dynamic_markdown_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/11982871860095077801/session/-?mods=","rti_balance_reconciler":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/16699165381032264857/session/-?mods=","yard_dock_sequencer":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/13894952638038502510/session/-?mods=","aisle_aligned_pallet_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/4425840194449317295/session/-?mods=","store_capacity_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/9877222810170171439/session/-?mods=","multimodal_mode_shift_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/9650827414407796887/session/-?mods=","otif_penalty_shield":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/3661643723290218713/session/-?mods=","freight_control_tower":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/10313484596104664959/session/-?mods=","keep_it_routing_advisor":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/3851887269918555105/session/-?mods=","osd_freight_claims_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/11604346230811147054/session/-?mods=","short_dated_redistributor":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/374272156355245468/session/-?mods=","food_waste_esg_copilot":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/10037702925741270884/session/-?mods=","intermodal_rail_linehaul_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/13844457953454901577/session/-?mods=","sanitation_health_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/11114379190038719987/session/-?mods=","cfa_wave_bay_orchestrator":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/2773771553799396308/session/-?mods=","fair_share_stock_allocation_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/9202118731352281302/session/-?mods=","eod_billing_cutoff_closer_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/7230909732670915574/session/-?mods=","mt_qcomm_slot_otif_copilot":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/14366296034264623629/session/-?mods=","territory_rtm_morning_pulse_gem":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/1654916665580027546/session/-?mods=","predictive_wd_reorder_dispatch_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/9152999501602931019/session/-?mods=","cpfr_sync_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/2484575087360320018/session/-?mods=","npi_demand_profiler":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/4720666794051798835/session/-?mods=","field_beat_distributor_sync_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/14783468693780952367/session/-?mods=","trade_scheme_claims_reconciler":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/14391746181496664413/session/-?mods=","eco_cutover_orchestrator":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/12033037248536543190/session/-?mods=","network_twin_architect":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/12889747342706317384/session/-?mods=","supplier_quality_sentinel":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/8438653713832652569/session/-?mods=","commodity_index_advisor":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/4146175393454135510/session/-?mods=","sustainable_packaging_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/17120929516664362577/session/-?mods=","tariff_esg_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/3826148805157814868/session/-?mods=","master_data_leadtime_steward":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/8736641496458876860/session/-?mods=","line_schedule_optimizer":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/9817921187620517534/session/-?mods=","labor_line_balancing_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/17588050450238453719/session/-?mods=","copacker_allocation_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/9599276596180099978/session/-?mods=","capex_simulator_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/13966068635134717199/session/-?mods=","batch_record_auditor":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/16144521235520821036/session/-?mods=","scrap_defect_root_cause_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/6738555534582520845/session/-?mods=","slob_disposition_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/2514168326836467265/session/-?mods=","crossdock_transfer_orchestrator":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/3958060700958870535/session/-?mods=","dock_to_stock_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/13041704963318748116/session/-?mods=","wave_fulfillment_copilot":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/13363288749855721082/session/-?mods=","planogram_merchandising_vision_auditor":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/3359570066544920469/session/-?mods=","returns_triage_agent":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/12994792059379084974/session/-?mods="};

    window.__agentArchViewMode = 'diagram';

    /* SUMAN_EXTRA_AGENTS_BOOTSTRAP */
    const SUMAN_EXTRA_AGENTS_SPEC = [{"id":"cfa_wave_bay_orchestrator","name":"CFA Wave & Bay Orchestrator","deptId":"inventory_warehouse","personaId":"dc_shift_floor_lead","subPillarId":"warehouse_ops","subPillarName":"Warehouse Operations","subPillarColor":"#0891b2","topology":"spatial_wms_atp","badge":"+28% Bay Throughput","liveUrl":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/2773771553799396308/session/-?mods=","samplePrompt":"How are morning pick waves and loading bays tracking at Bhiwandi and Kundli, and will any wave miss its dispatch cutoff?","shortDesc":"State CFAs simultaneously pick rapid Quick-Commerce waves (strict 75% Minimum Remaining Shelf-Life gate, 10:30 cutoff), Modern Trade pallets, and Gene","story":"State CFAs simultaneously pick rapid Quick-Commerce waves (strict 75% Minimum Remaining Shelf-Life gate, 10:30 cutoff), Modern Trade pallets, and General Trade Wholesale Dealer loads (55% MRSL gate). Unbalanced bays miss morning cutoffs while blind picking sends older batches to Quick-Commerce.","problem":"State CFAs simultaneously pick rapid Quick-Commerce waves (strict 75% Minimum Remaining Shelf-Life gate, 10:30 cutoff), Modern Trade pallets, and General Trade Wholesale Dealer loads (55% MRSL gate). Unbalanced bays miss morning cutoffs while blind picking sends older batches to Quick-Commerce.","solution":"Continuously ingests live Warehouse Management System (WMS), Distributor Management System (DMS), and Enterprise Resource Planning (ERP) order telemetry via BigQuery Cortex to rank priority exceptions and stage 1-click governed approvals in Gemini Enterprise.","advantage":"Replaces manual end-of-shift triage and spreadsheet fire-drills with deterministic constraint scoring and governed 1-click approval cards.","systems":["SAP S/4HANA","Manhattan WMS / DMS","BigQuery Cortex"],"solverStack":"Vertex AI Gemini + Google OR-Tools + BigQuery ML","apiWriteback":"Staged ERP / WMS / DMS Release via Apigee MCP (1-Click Human Sign-Off)","subAgents":[{"name":"Signal & Telemetry Reader","role":"Streams real-time depot, stock, and order-cutoff telemetry"},{"name":"Constraint & Priority Solver","role":"Scores allocation, bay capacity, and OTIF service-level trade-offs"},{"name":"Governed Write-Back Gate","role":"Prepares 1-click executive approval payloads behind Apigee MCP"}]},{"id":"fair_share_stock_allocation_agent","name":"Fair-Share Stock Allocation Agent","deptId":"inventory_warehouse","personaId":"replenishment_planner","subPillarId":"inventory_opt","subPillarName":"Inventory Optimization","subPillarColor":"#0891b2","topology":"milp_pareto_loop","badge":"-34% Stockout Imbalance","liveUrl":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/9202118731352281302/session/-?mods=","samplePrompt":"We are short on Biscuits Dark Fantasy 300g at Nelamangala depot. How should we split the 2,400 available cases across channels?","shortDesc":"When a high-velocity SKU like Biscuits Dark Fantasy 300g is short at a State CFA (2,400 cases available vs 3,650 ordered), standard SAP First-In-First","story":"When a high-velocity SKU like Biscuits Dark Fantasy 300g is short at a State CFA (2,400 cases available vs 3,650 ordered), standard SAP First-In-First-Out lets early Modern Trade bulk orders consume 100% of stock\u2014starving 18 General Trade Wholesale Dealers and UNNATI kiranas.","problem":"When a high-velocity SKU like Biscuits Dark Fantasy 300g is short at a State CFA (2,400 cases available vs 3,650 ordered), standard SAP First-In-First-Out lets early Modern Trade bulk orders consume 100% of stock\u2014starving 18 General Trade Wholesale Dealers and UNNATI kiranas.","solution":"Continuously ingests live Warehouse Management System (WMS), Distributor Management System (DMS), and Enterprise Resource Planning (ERP) order telemetry via BigQuery Cortex to rank priority exceptions and stage 1-click governed approvals in Gemini Enterprise.","advantage":"Replaces manual end-of-shift triage and spreadsheet fire-drills with deterministic constraint scoring and governed 1-click approval cards.","systems":["SAP S/4HANA","Manhattan WMS / DMS","BigQuery Cortex"],"solverStack":"Vertex AI Gemini + Google OR-Tools + BigQuery ML","apiWriteback":"Staged ERP / WMS / DMS Release via Apigee MCP (1-Click Human Sign-Off)","subAgents":[{"name":"Signal & Telemetry Reader","role":"Streams real-time depot, stock, and order-cutoff telemetry"},{"name":"Constraint & Priority Solver","role":"Scores allocation, bay capacity, and OTIF service-level trade-offs"},{"name":"Governed Write-Back Gate","role":"Prepares 1-click executive approval payloads behind Apigee MCP"}]},{"id":"eod_billing_cutoff_closer_agent","name":"EOD Billing & Cutoff Closer","deptId":"logistics_fleet","personaId":"outbound_lead_industrial_eng","subPillarId":"outbound_dispatch","subPillarName":"Outbound & Dispatch","subPillarColor":"#7c3aed","topology":"circular_warroom_triage","badge":"99.4% Same-Day Invoicing","liveUrl":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/7230909732670915574/session/-?mods=","samplePrompt":"Which loaded trucks at our depots are still unbilled before tonight's 9 PM SAP cutoff, and what is holding each one up?","shortDesc":"Every evening before the 21:00 IST gate lock, loaded trucks sit trapped at CFA gates because SAP outbound deliveries (`VL02N`) fail Post Goods Issue o","story":"Every evening before the 21:00 IST gate lock, loaded trucks sit trapped at CFA gates because SAP outbound deliveries (`VL02N`) fail Post Goods Issue or `VF01` billing due to FEFO batch-split variances, unsynced FinAgg dealer credit drawdowns, or hyphen typos in NIC E-Way Bill Part-B vehicle numbers.","problem":"Every evening before the 21:00 IST gate lock, loaded trucks sit trapped at CFA gates because SAP outbound deliveries (`VL02N`) fail Post Goods Issue or `VF01` billing due to FEFO batch-split variances, unsynced FinAgg dealer credit drawdowns, or hyphen typos in NIC E-Way Bill Part-B vehicle numbers.","solution":"Continuously ingests live Warehouse Management System (WMS), Distributor Management System (DMS), and Enterprise Resource Planning (ERP) order telemetry via BigQuery Cortex to rank priority exceptions and stage 1-click governed approvals in Gemini Enterprise.","advantage":"Replaces manual end-of-shift triage and spreadsheet fire-drills with deterministic constraint scoring and governed 1-click approval cards.","systems":["SAP S/4HANA","Manhattan WMS / DMS","BigQuery Cortex"],"solverStack":"Vertex AI Gemini + Google OR-Tools + BigQuery ML","apiWriteback":"Staged ERP / WMS / DMS Release via Apigee MCP (1-Click Human Sign-Off)","subAgents":[{"name":"Signal & Telemetry Reader","role":"Streams real-time depot, stock, and order-cutoff telemetry"},{"name":"Constraint & Priority Solver","role":"Scores allocation, bay capacity, and OTIF service-level trade-offs"},{"name":"Governed Write-Back Gate","role":"Prepares 1-click executive approval payloads behind Apigee MCP"}]},{"id":"mt_qcomm_slot_otif_copilot","name":"MT & Q-Comm Slot OTIF Agent","deptId":"logistics_fleet","personaId":"store_replenishment_lead","subPillarId":"omnichannel_delivery","subPillarName":"Omnichannel & Store Delivery","subPillarColor":"#7c3aed","topology":"multimodal_corridor_vrp","badge":"+6.2 pts Modern Trade OTIF","liveUrl":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/14366296034264623629/session/-?mods=","samplePrompt":"Which Blinkit, Zepto, Instamart, or DMart trucks are running late for their dock slot today or carrying short-shelf-life stock?","shortDesc":"Blinkit, Zepto, Swiggy Instamart, DMart, and Reliance enforce 15-to-30-minute dock arrival tolerances and strict 75% Minimum Remaining Shelf-Life gate","story":"Blinkit, Zepto, Swiggy Instamart, DMart, and Reliance enforce 15-to-30-minute dock arrival tolerances and strict 75% Minimum Remaining Shelf-Life gates. Missing a slot by 20 minutes or sending a 68%-MRSL batch triggers full truck turn-away and 5-10% PO chargebacks.","problem":"Blinkit, Zepto, Swiggy Instamart, DMart, and Reliance enforce 15-to-30-minute dock arrival tolerances and strict 75% Minimum Remaining Shelf-Life gates. Missing a slot by 20 minutes or sending a 68%-MRSL batch triggers full truck turn-away and 5-10% PO chargebacks.","solution":"Continuously ingests live Warehouse Management System (WMS), Distributor Management System (DMS), and Enterprise Resource Planning (ERP) order telemetry via BigQuery Cortex to rank priority exceptions and stage 1-click governed approvals in Gemini Enterprise.","advantage":"Replaces manual end-of-shift triage and spreadsheet fire-drills with deterministic constraint scoring and governed 1-click approval cards.","systems":["SAP S/4HANA","Manhattan WMS / DMS","BigQuery Cortex"],"solverStack":"Vertex AI Gemini + Google OR-Tools + BigQuery ML","apiWriteback":"Staged ERP / WMS / DMS Release via Apigee MCP (1-Click Human Sign-Off)","subAgents":[{"name":"Signal & Telemetry Reader","role":"Streams real-time depot, stock, and order-cutoff telemetry"},{"name":"Constraint & Priority Solver","role":"Scores allocation, bay capacity, and OTIF service-level trade-offs"},{"name":"Governed Write-Back Gate","role":"Prepares 1-click executive approval payloads behind Apigee MCP"}]},{"id":"territory_rtm_morning_pulse_gem","name":"Territory RTM Morning Pulse","deptId":"logistics_fleet","personaId":"last_mile_operations_lead","subPillarId":"last_mile_ops","subPillarName":"Last-Mile & Territory Ops","subPillarColor":"#7c3aed","topology":"sensing_fan","badge":"05:30 Shift Readiness","liveUrl":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/1654916665580027546/session/-?mods=","samplePrompt":"Give me this morning's territory pulse. Where did overnight UNNATI kirana orders jump and where did salesman beat productivity dip yesterday?","shortDesc":"Area Distribution Managers start every morning juggling four disconnected trackers: overnight UNNATI kirana app orders, yesterday's Vajra salesman bea","story":"Area Distribution Managers start every morning juggling four disconnected trackers: overnight UNNATI kirana app orders, yesterday's Vajra salesman beat strike rates, Wholesale Dealer stockout lines, and active trade schemes\u2014missing urgent beat course-corrections before 08:30.","problem":"Area Distribution Managers start every morning juggling four disconnected trackers: overnight UNNATI kirana app orders, yesterday's Vajra salesman beat strike rates, Wholesale Dealer stockout lines, and active trade schemes\u2014missing urgent beat course-corrections before 08:30.","solution":"Continuously ingests live Warehouse Management System (WMS), Distributor Management System (DMS), and Enterprise Resource Planning (ERP) order telemetry via BigQuery Cortex to rank priority exceptions and stage 1-click governed approvals in Gemini Enterprise.","advantage":"Replaces manual end-of-shift triage and spreadsheet fire-drills with deterministic constraint scoring and governed 1-click approval cards.","systems":["SAP S/4HANA","Manhattan WMS / DMS","BigQuery Cortex"],"solverStack":"Vertex AI Gemini + Google OR-Tools + BigQuery ML","apiWriteback":"Staged ERP / WMS / DMS Release via Apigee MCP (1-Click Human Sign-Off)","subAgents":[{"name":"Signal & Telemetry Reader","role":"Streams real-time depot, stock, and order-cutoff telemetry"},{"name":"Constraint & Priority Solver","role":"Scores allocation, bay capacity, and OTIF service-level trade-offs"},{"name":"Governed Write-Back Gate","role":"Prepares 1-click executive approval payloads behind Apigee MCP"}]},{"id":"predictive_wd_reorder_dispatch_agent","name":"Predictive Wholesale Reorder Agent","deptId":"logistics_fleet","personaId":"ecommerce_logistics_dir","subPillarId":"wholesale_dist","subPillarName":"Wholesale & Distribution","subPillarColor":"#7c3aed","topology":"sensing_fan","badge":"-24% Distributor Stockouts","liveUrl":"https://vertexaisearch.cloud.google.com/home/cid/47d2d150-f788-4afc-af12-df8dd05ed34a/r/agent/9152999501602931019/session/-?mods=","samplePrompt":"Which wholesale dealers have dropped below four days of stock on fast-moving SKUs and risk running dry in the next 48 hours?","shortDesc":"Wholesale Dealers frequently under-order core staples during UNNATI scheme surges (causing kirana stockouts within 48 hours) or hit credit-limit walls","story":"Wholesale Dealers frequently under-order core staples during UNNATI scheme surges (causing kirana stockouts within 48 hours) or hit credit-limit walls mid-week despite having approved FinAgg/SBI supply-chain credit headroom.","problem":"Wholesale Dealers frequently under-order core staples during UNNATI scheme surges (causing kirana stockouts within 48 hours) or hit credit-limit walls mid-week despite having approved FinAgg/SBI supply-chain credit headroom.","solution":"Continuously ingests live Warehouse Management System (WMS), Distributor Management System (DMS), and Enterprise Resource Planning (ERP) order telemetry via BigQuery Cortex to rank priority exceptions and stage 1-click governed approvals in Gemini Enterprise.","advantage":"Replaces manual end-of-shift triage and spreadsheet fire-drills with deterministic constraint scoring and governed 1-click approval cards.","systems":["SAP S/4HANA","Manhattan WMS / DMS","BigQuery Cortex"],"solverStack":"Vertex AI Gemini + Google OR-Tools + BigQuery ML","apiWriteback":"Staged ERP / WMS / DMS Release via Apigee MCP (1-Click Human Sign-Off)","subAgents":[{"name":"Signal & Telemetry Reader","role":"Streams real-time depot, stock, and order-cutoff telemetry"},{"name":"Constraint & Priority Solver","role":"Scores allocation, bay capacity, and OTIF service-level trade-offs"},{"name":"Governed Write-Back Gate","role":"Prepares 1-click executive approval payloads behind Apigee MCP"}]}];
    const SUMAN_PERSONA_EXTRAS = {};
    (function registerSumanExtraAgents() {
      if (typeof AGENTS === 'undefined') return;
      SUMAN_EXTRA_AGENTS_SPEC.forEach(spec => {
        if (!AGENTS[spec.id]) {
          AGENTS[spec.id] = {
            id: spec.id,
            name: spec.name,
            deptId: spec.deptId,
            subPillarId: spec.subPillarId,
            subPillarName: spec.subPillarName,
            subPillarColor: spec.subPillarColor,
            primaryPersonaId: spec.personaId,
            primaryPersonaName: (typeof PERSONAS !== 'undefined' && PERSONAS[spec.personaId]) ? PERSONAS[spec.personaId].name : 'Operations Lead',
            usedByPersonaIds: [spec.personaId],
            personaId: spec.personaId,
            badge: spec.badge,
            shortDesc: spec.shortDesc,
            story: spec.story,
            tagline: spec.shortDesc,
            outcome: spec.badge,
            problem: spec.problem,
            solution: spec.solution,
            advantage: spec.advantage,
            systems: spec.systems,
            solverStack: spec.solverStack,
            apiWriteback: spec.apiWriteback,
            subAgents: spec.subAgents,
            samplePrompt: spec.samplePrompt,
            liveUrl: spec.liveUrl,
            isSumanExtension: true
          };
          if (typeof AGENT_TOPOLOGY_MAP !== 'undefined') {
            AGENT_TOPOLOGY_MAP[spec.id] = spec.topology;
          }
          if (typeof DEPARTMENTS !== 'undefined' && DEPARTMENTS[spec.deptId]) {
            if (!DEPARTMENTS[spec.deptId].agentIds.includes(spec.id)) {
              DEPARTMENTS[spec.deptId].agentIds.push(spec.id);
            }
          }
        }
        if (!Array.isArray(SUMAN_PERSONA_EXTRAS[spec.personaId])) SUMAN_PERSONA_EXTRAS[spec.personaId] = [];
        if (!SUMAN_PERSONA_EXTRAS[spec.personaId].includes(spec.id)) SUMAN_PERSONA_EXTRAS[spec.personaId].push(spec.id);
      });
    })();
    /* END_SUMAN_EXTRA_AGENTS_BOOTSTRAP */

    /* CROSS_PILLAR_PERSONA_CONSOLIDATION */
    const PERSONA_MERGE_ALIASES = {
      cso_circular_lead: 'chief_sustainability_officer',
      reverse_logistics_lead_wh: 'reverse_logistics_fraud_lead',
      claims_specialist_controller: 'freight_controller_claims',
      merchandising_store_ops_mgr: 'store_operations_omni_lead',
      store_replenishment_lead: 'replenishment_planner',
      inventory_disposition_lead: 'inventory_controller_buyer',
      reverse_transport_planner: 'transport_planner_inbound_mgr',
      customer_support_ops_lead: 'customer_experience_cx_lead',
      outbound_lead_industrial_eng: 'dc_operations_mgr'
    };

    const PERSONA_CONSOLIDATION_SPECS = [
      {
        removeId: 'cso_circular_lead',
        keepId: 'chief_sustainability_officer',
        keepName: 'Chief Sustainability Officer',
        crossPillarsLabel: 'Sourcing & Procurement · Returns & Reverse Logistics'
      },
      {
        removeId: 'reverse_logistics_lead_wh',
        keepId: 'reverse_logistics_fraud_lead',
        keepName: 'Reverse Logistics & Returns Lead',
        crossPillarsLabel: 'Returns & Reverse Logistics · Inventory & Warehousing'
      },
      {
        removeId: 'claims_specialist_controller',
        keepId: 'freight_controller_claims',
        keepName: 'Freight & Claims Controller',
        crossPillarsLabel: 'Distribution & Logistics · Returns & Reverse Logistics'
      },
      {
        removeId: 'merchandising_store_ops_mgr',
        keepId: 'store_operations_omni_lead',
        keepName: 'Store Operations & Omni Lead',
        crossPillarsLabel: 'Inventory & Warehousing · Returns & Reverse Logistics'
      },
      {
        removeId: 'store_replenishment_lead',
        keepId: 'replenishment_planner',
        keepName: 'Replenishment Planner',
        crossPillarsLabel: 'Inventory & Warehousing · Distribution & Logistics'
      },
      {
        removeId: 'inventory_disposition_lead',
        keepId: 'inventory_controller_buyer',
        keepName: 'Inventory Controller & Disposition Lead',
        crossPillarsLabel: 'Inventory & Warehousing · Returns & Reverse Logistics'
      },
      {
        removeId: 'reverse_transport_planner',
        keepId: 'transport_planner_inbound_mgr',
        keepName: 'Transport Planner (Inbound & Reverse)',
        crossPillarsLabel: 'Distribution & Logistics · Returns & Reverse Logistics'
      },
      {
        removeId: 'customer_support_ops_lead',
        keepId: 'customer_experience_cx_lead',
        keepName: 'Customer Experience & Support Lead',
        crossPillarsLabel: 'Returns & Reverse Logistics · Distribution & Logistics'
      },
      {
        removeId: 'outbound_lead_industrial_eng',
        keepId: 'dc_operations_mgr',
        keepName: 'DC Operations & Outbound IE Lead',
        crossPillarsLabel: 'Inventory & Warehousing · Distribution & Logistics'
      }
    ];

    const NATIVE_CROSS_PILLAR_PERSONAS = {
      supply_chain_vp_coo: {
        label: 'All 6 Supply Chain Pillars (End-to-End CSCO)',
        deptIds: ['demand_sop', 'sourcing_procurement', 'manufacturing_prod', 'inventory_warehouse', 'logistics_fleet', 'circular_enable']
      },
      ibp_lead_chief_planning_off: {
        label: 'Planning & Strategy · Sourcing · Manufacturing · Logistics',
        deptIds: ['demand_sop', 'sourcing_procurement', 'manufacturing_prod', 'logistics_fleet']
      },
      external_sourcing_cmo_lead: {
        label: 'Manufacturing & Production · Sourcing & Procurement',
        deptIds: ['manufacturing_prod', 'sourcing_procurement']
      },
      transport_procurement_lead: {
        label: 'Distribution & Logistics · Sourcing & Procurement',
        deptIds: ['logistics_fleet', 'sourcing_procurement']
      },
      packaging_rd_engineer: {
        label: 'Sourcing & Procurement · Manufacturing · Returns & Reverse',
        deptIds: ['sourcing_procurement', 'manufacturing_prod', 'circular_enable']
      }
    };

    function _applyPersonaConsolidationNow() {
      if (typeof PERSONAS === 'undefined' || typeof DEPARTMENTS === 'undefined' || typeof AGENTS === 'undefined') return;

      PERSONA_CONSOLIDATION_SPECS.forEach(spec => {
        const rem = PERSONAS[spec.removeId];
        const keep = PERSONAS[spec.keepId];
        if (!keep) return;

        if (spec.keepName && (!keep._twinRenamed)) {
          keep.name = spec.keepName;
        }
        keep.isCrossPillar = true;
        keep.crossPillarsLabel = spec.crossPillarsLabel;
        if (!Array.isArray(keep.crossPillarDeptIds)) keep.crossPillarDeptIds = [keep.deptId];
        if (!Array.isArray(keep.crossPillarSubPillars)) keep.crossPillarSubPillars = [];

        if (rem) {
          if (rem.deptId && !keep.crossPillarDeptIds.includes(rem.deptId)) {
            keep.crossPillarDeptIds.push(rem.deptId);
          }
          if (rem.subPillarId && !keep.crossPillarSubPillars.some(x => x.subPillarId === rem.subPillarId)) {
            keep.crossPillarSubPillars.push({
              deptId: rem.deptId,
              subPillarId: rem.subPillarId,
              subPillarName: rem.subPillarName || ''
            });
          }

          // Transfer ALL agents from the redundant persona to the canonical persona (ZERO agents removed!)
          const mergedIds = new Set(Array.isArray(keep.agentIds) ? keep.agentIds : []);
          if (keep.primaryAgentId) mergedIds.add(keep.primaryAgentId);
          if (rem.primaryAgentId && AGENTS[rem.primaryAgentId]) mergedIds.add(rem.primaryAgentId);
          (rem.agentIds || []).forEach(aid => {
            // Prioritize the removed persona's own primary agent + unique agents without bloating
            if (aid === rem.primaryAgentId && AGENTS[aid]) mergedIds.add(aid);
          });
          keep.agentIds = Array.from(mergedIds);

          // Transfer any Suman extensions mapped to the removed persona
          if (typeof SUMAN_PERSONA_EXTRAS !== 'undefined' && Array.isArray(SUMAN_PERSONA_EXTRAS[spec.removeId])) {
            if (!Array.isArray(SUMAN_PERSONA_EXTRAS[spec.keepId])) SUMAN_PERSONA_EXTRAS[spec.keepId] = [];
            SUMAN_PERSONA_EXTRAS[spec.removeId].forEach(extraAid => {
              if (!SUMAN_PERSONA_EXTRAS[spec.keepId].includes(extraAid)) {
                SUMAN_PERSONA_EXTRAS[spec.keepId].push(extraAid);
              }
              if (AGENTS[extraAid]) {
                AGENTS[extraAid].personaId = spec.keepId;
                AGENTS[extraAid].primaryPersonaId = spec.keepId;
                AGENTS[extraAid].primaryPersonaName = keep.name;
                AGENTS[extraAid].usedByPersonaIds = [spec.keepId];
              }
            });
            delete SUMAN_PERSONA_EXTRAS[spec.removeId];
          }

          // Re-point any AGENTS whose primaryPersonaId was the removed persona
          Object.values(AGENTS).forEach(ag => {
            if (ag.primaryPersonaId === spec.removeId || ag.personaId === spec.removeId) {
              ag.primaryPersonaId = spec.keepId;
              ag.personaId = spec.keepId;
              ag.primaryPersonaName = keep.name;
            }
            if (Array.isArray(ag.usedByPersonaIds)) {
              ag.usedByPersonaIds = Array.from(new Set(ag.usedByPersonaIds.map(pid => pid === spec.removeId ? spec.keepId : pid)));
            }
          });

          // Remove redundant persona ID from DEPARTMENTS[...].personaIds
          Object.values(DEPARTMENTS).forEach(d => {
            if (Array.isArray(d.personaIds)) {
              d.personaIds = d.personaIds.filter(pid => pid !== spec.removeId);
            }
          });

          delete PERSONAS[spec.removeId];
        }
      });

      // Tag native cross-pillar personas
      Object.entries(NATIVE_CROSS_PILLAR_PERSONAS).forEach(([pid, meta]) => {
        const p = PERSONAS[pid];
        if (!p) return;
        p.isCrossPillar = true;
        p.crossPillarsLabel = meta.label;
        p.crossPillarDeptIds = Array.from(new Set([p.deptId, ...(meta.deptIds || [])]));
      });
    }

    _applyPersonaConsolidationNow();
    /* END_CROSS_PILLAR_PERSONA_CONSOLIDATION */
