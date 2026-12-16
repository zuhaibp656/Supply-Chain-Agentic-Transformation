// End-to-End Value Chains (VALUE_CHAINS) & Embedded Brand Assets

    /* 5. FOUR END-TO-END 6-STAGE AGENTIC VALUE CHAINS (F2F, O2D, S2P, P2R) */
    const VALUE_CHAINS = {
  "f2f": {
    "id": "f2f",
    "shortTitle": "Forecast-to-Fulfill (F2F)",
    "title": "Forecast-to-Fulfill (F2F) Value Stream Process",
    "flowBadge": "End-to-End Planning \u2192 Manufacturing \u2192 Inventory Pipeline",
    "cardSubtitle": "Connects Demand Forecasting, Trade Promotion, S&OP / IBP, Production Scheduling, Inventory Positioning & Warehouse Slotting.",
    "cardFooterLeft": "6 Stages \u00b7 6 Sub-Pillars \u00b7 6 Personas & Agents",
    "color": "#2563eb",
    "sculpture": "sculpture_emerald_ribbon.png",
    "animGif": "anim_genome_dark.gif",
    "cadType": "demand_wave",
    "headlineStat": "7\u201314d Earlier",
    "headlineLabel": "Demand Shift Detection to Synchronized DC Slotting",
    "toilHoursBefore": "21-day siloed spreadsheet planning cycle",
    "toilHoursAfter": "45-minute synchronized Golden Thread loop",
    "summary": "Unifies Core Planning Lifecycle (Pillar 01), Manufacturing Operations (Pillar 03), and Inventory & DC Spine (Pillar 04) into a single continuous flow.",
    "focusAreas": [
      "Demand Forecasting",
      "Trade Promotion",
      "S&OP / IBP",
      "Production Scheduling",
      "Positioning & Optimization",
      "Warehouse Operations"
    ],
    "videoSrc": "videos/demand_sensing_demo.mp4",
    "hasPreloadedVideo": true,
    "problem": "Demand forecasting, trade promotions, S&OP, plant scheduling, and DC inventory buffers operate in sequential spreadsheet silos.",
    "solution": "Six agents across Pillars 01, 03, and 04 pass demand shifts, promotional lift, capacity envelopes, changeover schedules, and safety stock targets along one Golden Thread.",
    "advantage": "Detects demand shifts 7\u201314 days earlier, prevents break-even trade leakage, cuts sanitation downtime 15\u201325%, and reduces working capital 10\u201318%.",
    "stages": [
      {
        "num": "Stage 01",
        "name": "Demand Forecasting \u00b7 Demand Sensing",
        "ownerPersonaId": "demand_planner_forecaster",
        "ownerLabel": "Demand Planner / Forecaster",
        "agentId": "demand_sensing_agent",
        "modality": "TimesFM + Weather & POS",
        "color": "#2563eb",
        "systems": [
          "SAP IBP",
          "POS Velocity",
          "Weather Anomalies",
          "BigQuery"
        ],
        "toilTime": "30d ERP lag",
        "afterTime": "Daily POS sync",
        "before": "Regional POS and macro trends arrive weeks late in disconnected spreadsheets.",
        "after": "Demand Sensing Agent synthesizes POS velocity, weather anomalies, and macro trends to detect demand shifts 7\u201314 days earlier.",
        "goldenThread": "Publishes P10/P50/P90 demand shift vectors to Trade Promotion & S&OP."
      },
      {
        "num": "Stage 02",
        "name": "Trade Promotion \u00b7 Promo ROI Simulation",
        "ownerPersonaId": "trade_marketing_manager",
        "ownerLabel": "Trade Marketing Manager",
        "agentId": "promo_lift_simulator",
        "modality": "Price Elasticity & Lift",
        "color": "#ea580c",
        "systems": [
          "TPM Portal",
          "Nielsen/Circana",
          "SAP IBP",
          "BigQuery ML"
        ],
        "toilTime": "62% underwater promos",
        "afterTime": "Margin-gated lift",
        "before": "Trade promotions are planned on flat historical averages without cannibalization checks.",
        "after": "Campaign & Price Elasticity Optimizer models price elasticity, shelf lift, and incremental spend return to prevent break-even trade leakage.",
        "goldenThread": "Locks net incremental promo volume into Consensus S&OP."
      },
      {
        "num": "Stage 03",
        "name": "S&OP / IBP \u00b7 Consensus & Gap Alignment",
        "ownerPersonaId": "sop_supply_planning_dir",
        "ownerLabel": "S&OP / Supply Planning Dir.",
        "agentId": "sop_scenario_weaver",
        "modality": "OR-Tools Capacity MILP",
        "color": "#4f46e5",
        "systems": [
          "SAP IBP S&OP",
          "Plant RCCP",
          "Finance P&L",
          "Vertex AI"
        ],
        "toilTime": "18d siloed cycle",
        "afterTime": "Same-day P&L scenarios",
        "before": "Unconstrained commercial demand clashes with factory line bottlenecks in late-month meetings.",
        "after": "Consensus & Gap Agent reconciles unconstrained demand with factory plant bottleneck limits and highlights margin-dilutive imbalances.",
        "goldenThread": "Releases constrained master production targets to Plant Scheduling."
      },
      {
        "num": "Stage 04",
        "name": "Production Scheduling \u00b7 Changeover Optimizer",
        "ownerPersonaId": "master_production_scheduler",
        "ownerLabel": "Master Production Scheduler",
        "agentId": "finite_production_scheduler",
        "modality": "CP-SAT Allergen/Washdown",
        "color": "#ea580c",
        "systems": [
          "SAP PP/DS",
          "Siemens Opcenter",
          "OR-Tools CP-SAT"
        ],
        "toilTime": "18% CIP/allergen wash loss",
        "afterTime": "CP-SAT sequence wheel",
        "before": "Manual sequencing of allergen, kosher, and packaging runs causes excessive sanitation washdowns.",
        "after": "Changeover Optimizer sequences allergen, kosher, and packaging runs to cut sanitation downtime by 15\u201325%.",
        "goldenThread": "Streams finished-goods output timestamps to Multi-Echelon Inventory."
      },
      {
        "num": "Stage 05",
        "name": "Positioning & Optimization \u00b7 Safety Stock",
        "ownerPersonaId": "inventory_optimization_lead",
        "ownerLabel": "Inventory Optimization Lead",
        "agentId": "meio_safety_stock_agent",
        "modality": "Multi-Echelon Buffer Solver",
        "color": "#0284c7",
        "systems": [
          "SAP IBP MEIO",
          "Cloud Spanner",
          "BigQuery"
        ],
        "toilTime": "Double-buffered echelons",
        "afterTime": "Network-pooled safety stock",
        "before": "Static safety stock rules trap working capital in low-velocity regional DCs.",
        "after": "Safety Stock Agent recalibrates multi-echelon buffers using live lead-time and demand variance, cutting working capital by 10\u201318%.",
        "goldenThread": "Sends SKU velocity tiers to Warehouse Operations for zone slotting."
      },
      {
        "num": "Stage 06",
        "name": "Warehouse Operations \u00b7 Dynamic Slotting",
        "ownerPersonaId": "dc_operations_mgr",
        "ownerLabel": "DC Operations Mgr / IE Lead",
        "agentId": "warehouse_slotting_agent",
        "modality": "Co-Pick Affinity Matrix",
        "color": "#d97706",
        "systems": [
          "Manhattan Active WMS",
          "Blue Yonder WMS",
          "OR-Tools"
        ],
        "toilTime": "55% labor spent walking",
        "afterTime": "Golden-zone affinity map",
        "before": "Quarterly manual slotting leaves high-affinity promotional SKUs far from golden pick zones.",
        "after": "Dynamic Slotting Agent evaluates co-pick affinity matrices to recommend fast-pick zone re-slotting, reducing picker transit time by 15\u201330%.",
        "goldenThread": "Closes the F2F loop with real-time DC pick-wave readiness."
      }
    ],
    "legacyStory": "Historically, demand planning and manufacturing operate in disconnected monthly batches across ERP silos. Forecasters export monthly shipments to offline Excel sheets; trade marketing plans promotional discounts based on flat historical averages without checking cannibalization; S&OP meetings spend 3 weeks debating whose spreadsheet numbers are correct; plant schedulers receive late master builds forcing frantic allergen washdowns; and warehouses discover high-velocity promotional SKUs only when picking lines choke. Between 30% and 45% of forecasting shifts and promotional plans fail to deliver expected margins because signals arrive 3 weeks too late.",
    "agenticStory": "Our agentic architecture unites Planning, Manufacturing, and Inventory along a single synchronized Golden Thread. PulseCast detects demand shifts 7\u201314 days earlier using TimesFM; ElasticityIQ verifies promotional margin lift; Synapse aligns S&OP constraints; FlowMaster sequences washdown wheels in CP-SAT; EchelonFlow rebalances safety stock; and SlotMaster optimizes pick bays\u2014all in a continuous 45-minute loop that eliminates margin-dilutive surprises.",
    "proofTitle": "Demand Shift Detection & S&OP Planning Latency Benchmark",
    "proofBenchmark": "McKinsey & Company Global Supply Chain Practice ('Rethinking S&OP Cadence in CPG & Retail') & Gartner CSCO Benchmark: Traditional monthly S&OP cycles operate on a 21-day latency between point-of-sale consumption and master production schedule updates. Over 45% of forecasting errors occur during abrupt weather shifts or trade promotions because regional store scan signals take weeks to be cleaned and fed into legacy statistical models, creating bullwhip oscillations and trapping 15%\u201325% excess working capital in safety stock buffers.",
    "proofRootCause": "Disconnected planning spreadsheets, batch overnight ERP jobs, and monthly meeting cadences prevent planners from synchronizing commercial demand signals with physical plant capacity envelopes before master schedules freeze.",
    "proofSolutionOutcomes": "PulseCast with Vertex AI TimesFM neural forecasting detects demand shifts 7\u201314 days earlier, shrinking planning latency from 21 days to a continuous 45-minute loop, reducing working capital by 10%\u201318%, and cutting sanitation changeover downtime by 15%\u201325%.",
    "proofDeployments": "Deployed across Fortune 500 CPG and consumer goods leaders (including Unilever, FM Logistic, and national retail networks)."
  },
  "o2d": {
    "id": "o2d",
    "shortTitle": "Order-to-Delivery (O2D)",
    "title": "Order-to-Delivery (O2D) Value Stream Process",
    "flowBadge": "Omnichannel Order \u2192 DC Wave \u2192 Store & Last-Mile Dispatch",
    "cardSubtitle": "Connects SFS/BOPIS Sourcing, Wave Fulfillment, First/Mid-Mile Consolidation, Load & Pallet Sequence Optimizers, Dynamic Rerouting & Exception Copilot.",
    "cardFooterLeft": "6 Stages \u00b7 6 Sub-Pillars \u00b7 6 Personas & Agents",
    "color": "#059669",
    "sculpture": "sculpture_cyan_helix.png",
    "animGif": "anim_Read_dark.gif",
    "cadType": "corridor_lifo",
    "headlineStat": "-30\u201345% Fails",
    "headlineLabel": "Failed Deliveries Cut & +12\u201318% Trailer Fill",
    "toilHoursBefore": "Fragmented WMS, TMS, store dock & courier handoffs",
    "toilHoursAfter": "Synchronized omnichannel & fleet execution spine",
    "summary": "Orchestrates Dynamic Fulfillment (Pillar 04) and End-to-End Logistics (Pillar 05) from order promising through store replenishment and last-mile delivery.",
    "focusAreas": [
      "Omnichannel Visibility",
      "Warehouse Operations",
      "First & Mid-Mile",
      "Store Replenishment",
      "Route & Carrier",
      "Last-Mile Delivery"
    ],
    "videoSrc": "videos/fleetflow_dispatch_demo.mp4",
    "hasPreloadedVideo": true,
    "problem": "Sub-optimal node selection splits parcels, under-filled LTLs waste freight spend, mixed pallets slow store stocking, and en-route traffic causes missed windows.",
    "solution": "Six agents synchronize SFS/BOPIS order sourcing, wave cutoff balancing, FTL load consolidation, aisle-aligned pallet building, live Google Maps rerouting, and proactive customer alerts.",
    "advantage": "Boosts trailer fill rate 12\u201318%, cuts store stocking labor 20\u201335%, cuts fleet fuel 6\u201310%, and drops WISMO support calls by up to 60%.",
    "stages": [
      {
        "num": "Stage 01",
        "name": "Omnichannel Visibility \u00b7 Omnichannel Order Promising (ATP) Agent",
        "ownerPersonaId": "omnichannel_fulfillment_dir",
        "ownerLabel": "Omnichannel Fulfillment Dir.",
        "agentId": "atp_order_promising_agent",
        "modality": "Sub-50ms Node Optimizer",
        "color": "#4f46e5",
        "systems": [
          "Cloud Spanner ATP",
          "OMS",
          "Parcel Rate Cards"
        ],
        "toilTime": "19% margin-killing splits",
        "afterTime": "Single-node consolidation",
        "before": "Static DOM rules assign orders to congested stores or high-zone parcel lanes, inflating split shipments.",
        "after": "Omnichannel Order Promising (ATP) Agent selects lowest-cost fulfillment nodes based on store labor and parcel zones, lowering parcel costs & split rates.",
        "goldenThread": "Releases node-allocated order waves to DC Floor Operations."
      },
      {
        "num": "Stage 02",
        "name": "Warehouse Operations \u00b7 Wave Fulfillment Copilot",
        "ownerPersonaId": "dc_shift_floor_lead",
        "ownerLabel": "DC Shift Floor Lead",
        "agentId": "wave_fulfillment_copilot",
        "modality": "Dynamic Cutoff Balancer",
        "color": "#d97706",
        "systems": [
          "Manhattan Active WMS",
          "WES Labor Feed",
          "Carrier Schedule"
        ],
        "toilTime": "Pack-station starvation",
        "afterTime": "Live pick-to-pack pacing",
        "before": "Imbalanced pick zones bottleneck packing stations right before carrier pickup cutoffs.",
        "after": "Wave Fulfillment Copilot balances picker lines dynamically to protect carrier pickup cutoff times and prevent missed OTIF windows.",
        "goldenThread": "Hands staged outbound waves to First & Mid-Mile Consolidation."
      },
      {
        "num": "Stage 03",
        "name": "First & Mid-Mile \u00b7 Load Consolidation",
        "ownerPersonaId": "transport_planner_inbound_mgr",
        "ownerLabel": "Transport Planner / Inbound Mgr",
        "agentId": "load_consolidation_agent",
        "modality": "3D Cube & Weight Solver",
        "color": "#2563eb",
        "systems": [
          "Oracle OTM",
          "Blue Yonder TMS",
          "OR-Tools 3D Bin"
        ],
        "toilTime": "68% weight-only cube",
        "afterTime": "84% 3D LIFO + axle fit",
        "before": "Planners ship partial LTL trailers because multi-stop cube and axle-weight limits are too complex to model manually.",
        "after": "Load Consolidation merges vendor LTLs into multi-stop FTL linehauls via cube & weight modeling for 12\u201318% higher trailer fill.",
        "goldenThread": "Transmits trailer manifests to Store Replenishment pallet builders."
      },
      {
        "num": "Stage 04",
        "name": "Store Replenishment \u00b7 Load & Pallet Sequence Optimizer",
        "ownerPersonaId": "outbound_lead_industrial_eng",
        "ownerLabel": "Outbound Lead / Industrial Eng.",
        "agentId": "aisle_aligned_pallet_agent",
        "modality": "Planogram Wave Sequencer",
        "color": "#d97706",
        "systems": [
          "WMS Pick Wave",
          "Store Planogram DB",
          "Robotic Palletizer"
        ],
        "toilTime": "45m backroom pallet breakdown",
        "afterTime": "Direct-to-aisle bay build",
        "before": "DC pallets arrive mixed across multiple store aisles, forcing store associates to sort cases in backrooms.",
        "after": "Load & Pallet Sequence Optimizer sequences DC pick waves to match individual store planograms, cutting store stocking labor by 20\u201335%.",
        "goldenThread": "Dispatches store-ready trailers to Fleet & Route Operations."
      },
      {
        "num": "Stage 05",
        "name": "Route & Carrier \u00b7 Dynamic Rerouter",
        "ownerPersonaId": "fleet_dispatcher_central_ops",
        "ownerLabel": "Fleet Dispatcher / Central Ops",
        "agentId": "fleetflow_dispatch",
        "modality": "Google Maps Live CVRPTW",
        "color": "#4f46e5",
        "systems": [
          "Google Maps Routes API",
          "Fleet Engine",
          "Samsara ELD"
        ],
        "toilTime": "Weather/closure delays",
        "afterTime": "Live VRP corridor reroute",
        "before": "Static morning route sheets fail when highway accidents, weather radar, or bridge limits block corridors.",
        "after": "Dynamic Rerouter recalculates multi-stop routes using live Google Maps traffic, radar, and bridge limits, cutting fleet fuel by 6\u201310%.",
        "goldenThread": "Streams live stop ETAs to Last-Mile Delivery & Customer Support."
      },
      {
        "num": "Stage 06",
        "name": "Last-Mile Delivery \u00b7 Delivery Exception Copilot",
        "ownerPersonaId": "customer_support_ops_lead",
        "ownerLabel": "Customer Support Ops Lead",
        "agentId": "otif_penalty_shield",
        "modality": "Proactive WISMO & Reschedule",
        "color": "#059669",
        "systems": [
          "Courier Telemetry",
          "CRM / OMS",
          "Gemini Enterprise"
        ],
        "toilTime": "$6.50/call WISMO volume",
        "afterTime": "Proactive SMS/portal ETA",
        "before": "Customers discover delivery delays after windows pass, flooding support centers with WISMO calls.",
        "after": "Delivery Exception Copilot detects en-route exceptions and updates customers proactively with reschedule links, decreasing WISMO calls by up to 60%.",
        "goldenThread": "Feeds verified POD and exception logs back to Carrier Compliance."
      }
    ],
    "legacyStory": "Historically, order management, DC floor execution, and logistics carriers work in blind handoffs. Orders are allocated using static DOM rules that split parcels across far-away nodes; pick waves starve packing stations right before carrier cutoffs; trailers depart 30% empty because 3D cube and axle limits are too tedious to calculate manually; store staff spend 45 minutes sorting mixed pallets in cramped backrooms; and static morning route sheets fall apart during traffic and weather delays. Over 30%\u201345% of first-attempt deliveries fail or suffer costly customer WISMO escalations.",
    "agenticStory": "Our multi-agent system orchestrates order promising, DC wave pacing, and fleet dispatch in continuous real-time harmony. PromiseGuard evaluates sub-50ms Spanner ATP to prevent split shipments; Wave Fulfillment balances picker throughput to hit carrier cutoffs; CubeMaster 3D consolidates LTLs for 12\u201318% higher trailer fill; Load & Pallet Sequence Optimizer builds store-ready pallets; and FleetFlow dynamically reroutes drivers with Google Maps, cutting delivery failures by 30%\u201345% and reducing fuel by 6%\u201310%.",
    "proofTitle": "Last-Mile Delivery Failure Reduction & Fleet Cube Optimization Benchmark",
    "proofBenchmark": "Capgemini Research Institute ('The Last-Mile Delivery Challenge') & Convey Logistics Performance: Last-mile delivery constitutes 53% of overall shipping expenses. Between 4% and 8% of residential parcel drops fail on the initial attempt due to unverified geocodes, missing gate codes, and rigid morning delivery routes. Each failed attempt incurs an average re-delivery cost of $15.00\u2013$18.50, while Where-Is-My-Order (WISMO) queries generate 35%\u201345% of total customer support ticket volume.",
    "proofRootCause": "Legacy static routing engines run batch calculations the prior evening, leaving drivers blind to en-route traffic gridlock, weather closures, or multi-stop axle constraints. In parallel, warehouse pallet building is uncoordinated with store shelf planograms, causing backroom congestion and dock delays.",
    "proofSolutionOutcomes": "Google Maps Platform Fleet Engine paired with OR-Tools 3D bin-packing dynamically resolves route deviations, builds aisle-aligned store pallets, and drops first-attempt delivery failures by 30%\u201345%, increases multi-stop trailer cube fill by +12%\u201318%, reduces fleet fuel consumption by 6%\u201310%, and slashes WISMO inquiries by up to 60%.",
    "proofDeployments": "Validated in retail distribution, GE Appliances linehauls, and regional parcel fulfillment fleets."
  },
  "s2p": {
    "id": "s2p",
    "shortTitle": "Source-to-Pay (S2P)",
    "title": "Source-to-Pay (S2P) Strategic Procurement Process",
    "flowBadge": "Supplier Network \u2192 Material Should-Cost \u2192 Contract & PO Spine",
    "cardSubtitle": "Connects Disruption Sensing, Commodity Hedging, Dynamic Should-Costing, Supplier Onboarding, PO Expediting & 3-Way Match.",
    "cardFooterLeft": "6 Stages \u00b7 3 Sub-Pillars \u00b7 6 Personas & Agents",
    "color": "#7c3aed",
    "sculpture": "sculpture_amber_Mobius.png",
    "animGif": "anim_Discuss_dark.gif",
    "cadType": "supplier_graph",
    "headlineStat": "<48h Onboard",
    "headlineLabel": "2\u20133 Wk Advance Risk Warning & ~70% PO Delays Resolved",
    "toilHoursBefore": "6-week manual onboarding, blind RFPs & AP invoice holds",
    "toilHoursAfter": "Autonomous Procurement Lifecycle Spine (Pillar 02)",
    "summary": "Executes the complete Pillar 02 Strategic Procurement Lifecycle Spine across Supplier Network, Material & Packaging, and Contract & PO Management.",
    "focusAreas": [
      "Supplier Network",
      "Material & Packaging",
      "Contract & PO Mgmt",
      "Clean-Sheet Should-Cost",
      "EDI 855/856 Expediting",
      "Three-Way Match"
    ],
    "videoSrc": "videos/rfq_should_cost_demo.mp4",
    "hasPreloadedVideo": true,
    "problem": "Procurement teams get blindsided by sub-tier disruptions, negotiate without feedstock should-cost models, spend weeks onboarding backup vendors, and suffer AP holds on invoice mismatches.",
    "solution": "Six agents across the Procurement Lifecycle Spine sense multi-tier risks 2\u20133 weeks early, advise commodity hedging, deconstruct packaging specs, qualify vendors in <48h, expedite EDI POs, and resolve 3-way match disputes.",
    "advantage": "Delivers 2\u20133 week advance disruption warnings, cuts onboarding to <48h, resolves ~70% of standard PO delays, and prevents vendor holds while capturing early-pay discounts.",
    "stages": [
      {
        "num": "Stage 01",
        "name": "Supplier Network \u00b7 Disruption Sensing Agent",
        "ownerPersonaId": "procurement_dir_risk_mgr",
        "ownerLabel": "Procurement Dir. / Risk Mgr",
        "agentId": "tier_n_risk_sentinel",
        "modality": "Spanner Multi-Tier Graph",
        "color": "#e11d48",
        "systems": [
          "Cloud Spanner Graph",
          "Port AIS Feeds",
          "D&B Financials"
        ],
        "toilTime": "Zero Tier-2 visibility",
        "afterTime": "3-tier BOM risk graph",
        "before": "Sub-tier supplier insolvencies or port closures remain invisible until Tier-1 shipments fail to arrive.",
        "after": "Disruption Sensing Agent monitors multi-tier supply feeds, port delays, and vendor financials for 2\u20133 week advance disruption warning.",
        "goldenThread": "Flags affected raw materials and packaging categories for Hedging & Sourcing."
      },
      {
        "num": "Stage 02",
        "name": "Material & Packaging \u00b7 Commodity Index Advisor",
        "ownerPersonaId": "category_sourcing_mgr_direct",
        "ownerLabel": "Category Sourcing Mgr (Direct)",
        "agentId": "commodity_index_advisor",
        "modality": "CBOT/Platts Feedstock Model",
        "color": "#d97706",
        "systems": [
          "CBOT / Platts",
          "SAP Ariba",
          "BigQuery ML"
        ],
        "toilTime": "Unhedged spot spikes",
        "afterTime": "Statistical hedge bands",
        "before": "Category managers lock forward contracts without correlating feedstock indices against plant depletion rates.",
        "after": "Commodity Index Advisor correlates CBOT/Platts feedstocks with depletion to advise hedging and optimize forward-contract windows.",
        "goldenThread": "Feeds live feedstock index curves into Dynamic Should-Costing."
      },
      {
        "num": "Stage 03",
        "name": "Material & Packaging \u00b7 Dynamic Should-Cost Agent",
        "ownerPersonaId": "strategic_sourcing_lead",
        "ownerLabel": "Strategic Sourcing Lead",
        "agentId": "rfq_should_cost_agent",
        "modality": "Parametric Spec Teardown",
        "color": "#d97706",
        "systems": [
          "PLM Spec Sheets",
          "Resin/Corrugate Indices",
          "SAP Ariba RFQ"
        ],
        "toilTime": "9% quote padding",
        "afterTime": "BOM + labor decomposition",
        "before": "Suppliers quote opaque bundled unit prices that hide resin weight and conversion energy margins.",
        "after": "Dynamic Should-Cost Agent deconstructs packaging specs (resin weight, corrugate, conversion energy) for fact-based margin leverage in RFPs.",
        "goldenThread": "Sends target award packages to Supplier Qualification & Onboarding."
      },
      {
        "num": "Stage 04",
        "name": "Supplier Network \u00b7 Onboarding & Qual. Agent",
        "ownerPersonaId": "procurement_operations_lead",
        "ownerLabel": "Procurement Operations Lead",
        "agentId": "supplier_quality_sentinel",
        "modality": "Document AI BRC/ISO Parser",
        "color": "#e11d48",
        "systems": [
          "Document AI",
          "BRC/ISO Registry",
          "SAP Business Partner"
        ],
        "toilTime": "28d cert/ISO chase",
        "afterTime": "Auto-parsed compliance",
        "before": "Manual review of BRC/ISO certificates, food-safety filings, and tax forms delays vendor activation for weeks.",
        "after": "Onboarding & Qual. Agent parses BRC/ISO audits, food-safety filings, and tax registrations, cutting onboarding from weeks to <48h.",
        "goldenThread": "Activates approved vendor master records for Contract & PO Execution."
      },
      {
        "num": "Stage 05",
        "name": "Contract & PO Mgmt \u00b7 PO Expediting Agent",
        "ownerPersonaId": "buyer_procurement_coord",
        "ownerLabel": "Buyer / Procurement Coord.",
        "agentId": "master_data_leadtime_steward",
        "modality": "EDI 855/856 Split-Ship",
        "color": "#4f46e5",
        "systems": [
          "SAP MM POs",
          "EDI 855/856",
          "Supplier Portal"
        ],
        "toilTime": "40% stale ERP lead times",
        "afterTime": "Calibrated vendor actuals",
        "before": "Buyers chase late PO acknowledgments via email and discover shortages when lines are about to starve.",
        "after": "PO Expediting Agent monitors EDI 855/856 delay feeds and orchestrates supplier split-shipments, resolving ~70% of standard PO delays.",
        "goldenThread": "Streams verified ASN and GRN quantities to Accounts Payable."
      },
      {
        "num": "Stage 06",
        "name": "Contract & PO Mgmt \u00b7 Three-Way Match Dispute",
        "ownerPersonaId": "accounts_payable_lead",
        "ownerLabel": "Accounts Payable Lead",
        "agentId": "three_way_match_dispute",
        "modality": "PO / GRN / Invoice Reconciler",
        "color": "#4f46e5",
        "systems": [
          "SAP FI-AP",
          "Goods Receipt (MIGO)",
          "Carrier Invoices"
        ],
        "toilTime": "$15/inv manual exception",
        "afterTime": "PO-GRN-Inv root-cause",
        "before": "Price or quantity variances across POs, GRNs, and invoices trigger manual AP blocks and lost early-pay discounts.",
        "after": "Three-Way Match Dispute diagnoses discrepancies across POs, GRNs, and carrier invoices, preventing vendor holds & saving discounts.",
        "goldenThread": "Closes the S2P loop and posts Rebate Tier compliance back to Sourcing."
      }
    ],
    "legacyStory": "Historically, procurement teams lack visibility beyond Tier-1 suppliers. When a sub-tier facility shutdown or port strike occurs, buyers are blindsided until shipments fail to arrive. Onboarding backup vendors takes 6 to 8 weeks of manual compliance paper-chasing; category managers lock forward contracts without clean-sheet should-cost models; and invoice mismatches trigger AP holds that lose early-pay discounts.",
    "agenticStory": "The strategic procurement spine continuously scans multi-tier supplier graphs in Cloud Spanner, predicts feedstock commodity price spikes, decomposes clean-sheet should-cost models, accelerates vendor compliance and onboarding to <48 hours, and automates 3-way match reconciliation, resolving ~70% of purchase order delays automatically.",
    "proofTitle": "Multi-Tier Supplier Disruption Advance Warning & Onboarding Benchmark",
    "proofBenchmark": "CAPS Research ('Multi-Tier Supplier Disruption Visibility') & Harvard Business Review: 82% of major supply chain disruptions originate beyond Tier-1 suppliers at Tier-2 and Tier-3 sub-component or raw material providers. Traditional procurement teams experience an 18-to-24 day lag before discovering a sub-tier facility shutdown or port embargo. Meanwhile, onboarding and qualifying a compliant replacement supplier requires 6 to 8 weeks of manual MSA redlining and audit chasing.",
    "proofRootCause": "Annual static supplier self-assessments and disconnected ERP vendor master tables create zero real-time visibility into multi-tier bill-of-material dependencies or live port embargoes.",
    "proofSolutionOutcomes": "NexusShield maps multi-tier supplier graphs in Cloud Spanner to deliver 2\u20133 weeks advance disruption notice, while SourcePulse and ClauseGuard accelerate supplier qualification from 6 weeks to <48 hours and resolve ~70% of standard PO delays.",
    "proofDeployments": "Demonstrated across discrete manufacturing, automotive electronics, and packaging procurement networks."
  },
  "p2r": {
    "id": "p2r",
    "shortTitle": "Plan-to-Recovery (P2R)",
    "title": "Plan-to-Recovery (P2R) Circular & Quality Value Stream",
    "flowBadge": "Dock Receiving \u2192 Inline QA \u2192 Expiry Markdown \u2192 Circular Recovery",
    "cardSubtitle": "Connects Dock-to-Stock, Visual Defect QA, Dynamic Markdowns, Return Fraud Sentinel, RTI Pallet Reclamation & Food Waste ESG.",
    "cardFooterLeft": "6 Stages \u00b7 5 Sub-Pillars \u00b7 6 Personas & Agents",
    "color": "#e11d48",
    "sculpture": "sculpture_violet_torus.png",
    "animGif": "anim_build_dark.gif",
    "cadType": "circular_loop",
    "headlineStat": "-25\u201340% Fraud",
    "headlineLabel": "Return Fraud Cut & -20\u201335% Perishable Scrap",
    "toilHoursBefore": "Dock bottlenecks, pallet holds, expiry write-offs & lost CHEP pallets",
    "toilHoursAfter": "Autonomous Circularity & Value Recovery Spine (Pillar 06)",
    "summary": "Links Inbound Receiving (Pillar 04) and Quality & Compliance (Pillar 03) with Returns, Expiry Markdowns, and Pallet Reclamation (Pillar 06).",
    "focusAreas": [
      "Warehouse Operations",
      "Quality & Compliance",
      "Expiry & Markdowns",
      "Returns & Claims Mgmt",
      "Pallet & Tote Reclamation",
      "Circular ESG Reporting"
    ],
    "videoSrc": "videos/reverse_rma_demo.mp4",
    "hasPreloadedVideo": true,
    "problem": "Slow dock receiving, undetected packaging defects, unpriced short-dated stock, fraudulent customer returns, and unreturned CHEP/PECO pallets drain millions in margin.",
    "solution": "Six agents reconcile dock BOLs in minutes, triage inline defects via vision, trigger dynamic ESL expiry markdowns, block return fraud, reconcile RFID pallet balances, and automate GHG circularity filings.",
    "advantage": "Cuts perishable scrap 20\u201335%, cuts return fraud 25\u201340%, eliminates 30% in non-return pallet fines, and automates annual circularity reporting.",
    "stages": [
      {
        "num": "Stage 01",
        "name": "Warehouse Operations \u00b7 Dock-to-Stock Agent",
        "ownerPersonaId": "inbound_receiving_supervisor",
        "ownerLabel": "Inbound Receiving Supervisor",
        "agentId": "dock_to_stock_agent",
        "modality": "BOL OCR & Pallet Vision",
        "color": "#d97706",
        "systems": [
          "Manhattan WMS",
          "Dock Vision Portal",
          "EDI 856 ASN"
        ],
        "toilTime": "14h floor staging backlog",
        "afterTime": "Direct cross-dock/putaway",
        "before": "Manual paper BOL checks and ASN discrepancy hunts leave inbound pallets sitting on staging docks for hours.",
        "after": "Dock-to-Stock Agent parses scanned BOLs and pallet photos to reconcile open ASN variances, cutting dock turnaround to minutes.",
        "goldenThread": "Registers lot codes and shelf-life dates into Quality & Inventory."
      },
      {
        "num": "Stage 02",
        "name": "Quality & Compliance \u00b7 Visual Defect Triager",
        "ownerPersonaId": "qa_manager_line_inspector",
        "ownerLabel": "QA Manager / Line Inspector",
        "agentId": "inline_yield_guardian",
        "modality": "High-Speed Frame Vision",
        "color": "#e11d48",
        "systems": [
          "Line Cameras",
          "Gemini Flash Vision",
          "SAP QM"
        ],
        "toilTime": "End-of-shift pallet scrap",
        "afterTime": "Real-time vision catch",
        "before": "Crimped seals or misprinted lot codes go unnoticed until full pallets are quarantined at final inspection.",
        "after": "Visual Defect Triager inspects high-speed video frames for crimped seals, lot codes, and labels, preventing full pallet scrap & holds.",
        "goldenThread": "Certifies lot quality and passes DTE shelf-life tracking to Merchandising."
      },
      {
        "num": "Stage 03",
        "name": "Expiry & Markdowns \u00b7 Shelf-Life & Dynamic Pricing Agent",
        "ownerPersonaId": "merchandising_store_ops_mgr",
        "ownerLabel": "Merchandising / Store Ops Mgr",
        "agentId": "dynamic_markdown_agent",
        "modality": "DTE Velocity ESL Pricing",
        "color": "#d97706",
        "systems": [
          "ESL Electronic Shelf Labels",
          "POS Velocity",
          "Lot DTE Ledger"
        ],
        "toilTime": "Late 50%-off panic dump",
        "afterTime": "Day-by-day price elasticity",
        "before": "Store associates apply flat manual markdown stickers too late, sending unsold perishables to landfill.",
        "after": "Shelf-Life & Dynamic Pricing Agent correlates days-to-expiry (DTE) with sales velocity to trigger ESL shelf price cuts, cutting perishable scrap by 20\u201335%.",
        "goldenThread": "Routes remaining near-date or returned stock to Reverse Logistics."
      },
      {
        "num": "Stage 04",
        "name": "Returns & Claims \u00b7 Return Fraud Sentinel",
        "ownerPersonaId": "reverse_logistics_fraud_lead",
        "ownerLabel": "Reverse Logistics / Fraud Lead",
        "agentId": "reverse_rma_optimizer",
        "modality": "Multimodal Return Inspection",
        "color": "#059669",
        "systems": [
          "Loop RMA Portal",
          "Return Bench Cameras",
          "SAP Returns"
        ],
        "toilTime": "Empty-box / swap fraud",
        "afterTime": "Serial + receipt verification",
        "before": "Worn items and swapped barcode tags slip through manual return benches, eroding net recovery margins.",
        "after": "Return Fraud Sentinel analyzes item photos and packaging video feeds to detect wear or swapped tags, cutting return fraud abuse by 25\u201340%.",
        "goldenThread": "Releases verified reusable totes and pallets to Asset Recovery."
      },
      {
        "num": "Stage 05",
        "name": "Pallet & Tote Reclamation \u00b7 RTI Balance Reconciler",
        "ownerPersonaId": "asset_recovery_rti_manager",
        "ownerLabel": "Asset Recovery / RTI Manager",
        "agentId": "rti_balance_reconciler",
        "modality": "RFID & CHEP/PECO Audit",
        "color": "#4f46e5",
        "systems": [
          "RFID Dock Portals",
          "CHEP / PECO Statements",
          "BigQuery"
        ],
        "toilTime": "Unbilled distributor tote holds",
        "afterTime": "BOL in/out ledger match",
        "before": "Unreconciled pallet pool statements and store hoarding result in steep CHEP/PECO non-return penalty fines.",
        "after": "RTI Balance Reconciler reconciles RFID portal scans with CHEP/PECO statements to detect hoarding nodes, eliminating 30% in non-return fee fines.",
        "goldenThread": "Streams asset reuse and waste diversion metrics to Sustainability."
      },
      {
        "num": "Stage 06",
        "name": "Expiry & Markdowns \u00b7 Spoilage, Scrap & ESG Recovery Copilot",
        "ownerPersonaId": "cso_circular_lead",
        "ownerLabel": "Chief Sustainability Officer",
        "agentId": "food_waste_esg_copilot",
        "modality": "Audited GHG Diversion Ledger",
        "color": "#e11d48",
        "systems": [
          "Store Shrink Logs",
          "Organic Haul Manifests",
          "CSRD / SEC Ledger"
        ],
        "toilTime": "Unclaimed IRC 170(e)(3) tax",
        "afterTime": " Certified donation tax pack",
        "before": "Sustainability teams spend weeks stitching store shrink and organic haul spreadsheets for annual ESG filings.",
        "after": "Spoilage, Scrap & ESG Recovery Copilot aggregates store shrink and organic haul logs to generate audited GHG diversion filings automatically.",
        "goldenThread": "Completes the Circular Value Stream loop back to Executive Planning."
      }
    ],
    "legacyStory": "Historically, disruption recovery and reverse logistics operate in reactive silos. Teams scramble across uncoordinated email chains and fragmented spreadsheets; returns are held in warehouse holding pens without optical fraud screening; and near-date perishable inventory languishes until expiration thresholds are crossed, resulting in 20%\u201335% landfill scrap.",
    "agenticStory": "StormShield War Room and Working Capital Cash Bridge ingest multi-modal telemetry across all pillars, running automated cross-functional recovery simulations that cut downtime by 60%\u201375%, while ReturnLoop cuts return fraud by 25%\u201340% with Gemini 3.8 Flash multimodal inspection and matches near-date lots to food rescue networks before expiration.",
    "proofTitle": "Reverse Logistics Fraud Prevention & Scrap Recovery Benchmark",
    "proofBenchmark": "National Retail Federation (NRF) Reverse Logistics Study & Gartner Supply Chain Benchmark: Returns account for up to 18%\u201325% of gross merchandise volume, with fraudulent return claims and return fraud leakage costing retailers and brands $24B+ annually. At the same time, delayed return disposition and near-expiry goods languish in regional warehouses, generating 20%\u201335% scrap and landfill waste.",
    "proofRootCause": "Returns and quality claims are handled in disconnected RMA portals; warehouse inspection is purely manual; and near-date perishable inventory sits unflagged until acceptance date thresholds expire.",
    "proofSolutionOutcomes": "ReturnLoop with Gemini 3.8 Flash multimodal inspection reduces return fraud by 25%\u201340%, while dynamic markdown and short-dated lot redistribution cuts perishable scrap by 20%\u201335%.",
    "proofDeployments": "Implemented across omnichannel apparel, consumer electronics, and fresh food cold chains."
  }
};

    /* BASE64 EMBEDDED DESIGN ASSETS (BRAND LOGOS & SPARKLES ONLY) */
    const EMBEDDED_WEBP_BLOBS = {"gemini_enterprise_dark.webp": "data:image/webp;base64,UklGRkoZAABXRUJQVlA4WAoAAAAQAAAAjwEALwAAQUxQSOETAAABsMb//2op0ff3+59zBwaB0UHAbl0YQtdlTRSTUDfs7tyyu4W1W5Syu1mwWzA3bMEuBGZomGDu3HP+v++DE/feYbaeRcQEoIIB/vjp5hD8/9BhJq9B+P8Dh20a+QKcdB5RdU5VuhhRlSqpyn9EorLqFXA6/ZJtEXQSCUNkhoF0IU4B1WqoA+DKkbCS8u8uBBCsaoKeM9nOCzpLAKBmvYahQwes4wAJugwFNt0IcJVTYIPNgCCfoLLy703Ra0MHXcUUu9KM3/eFdgIBag64ctrspW2tiz574orfAiJdg6Df5B+/m9APrlKCwi1fz3loIwR5BP2OOe6YY/Mfc9wx/SD/zhTHvvH1EyMgqxbwIo3GEzqBCsLz/mXMWXrvVECkKwDeJcknC5AKAQ+Q5If10ByKEZ7l2whoVURURbquEMeQ5MKBkFVJMYZJa+yBajtg729IluIoKpWiKCqR/GI4oKueYDtG5ju4HVxlBGuXIm/t/D1cruHN5i2/t+adqiPo2gWFGdZhJU5CuAoJ3Cwak9cgrI4DbiDp6Y2p3tOTdh4gq5ziAE8y4p6VG1AkGdkx0HytNDLOG8UrdqyKw94Xn3fBRQMhXZRi3Y/oGdvfVqkQl9KTpFnbdgirocCzzJz99P33T/+KSTNej1VfsB5JzyVbQCsD9FhMM+NOcLl2amUFd4OrQgGPkOSR0C5KFNNYMvIyBKtOiF3avCXo+VEvuCoATzOikUvOH7pOjUj3dYeOW0kaeTRklYPgIpL8MxwqLDjMSN4ElXKM3x5/2l9ynvrHdSBVCDE+KkbRfpAuCg6/mk/yve5YdR3W/57G9Jh3QqViAa5iTGN0U0/k7PsgfXwIFF2gYI9H79sVkEpBsPU9j+8PCMrxfBOdOMQEevKArguKjSa8elEtZJVx6DWTxmzj5XCVCjGixZO27DeAqIqIqBPg7NYjECC/qDrnVCSHiEhCVJ1TyRBV55xKGgQARAARkYSoOqcqaRAkBRV4C4HkThGRhIiqU5UMKWBi4kCoSA4RVXWqkkdEJCGqThWAiCREVJ2q5BIRSYiqqkCQFKSLpoqUI6pOVaUCAVZ7jsa8Mc+FakUE4ZuMyXg4AuQVwfZwyCuKvJqRrshWACLI1pSyFTk1pZI5HCosgmxNgeD2xL7Iq4KcKhnpikxBqiiyRbNSRVFRRV6XQxQ5VfJJiH4vMWL+iBcCYSUcfucjeh6LAspUOORVIBh25cufzJ55z5F9gCClUF9f36ebAptf+easDx7dvwcUDlj95Kc/mvXupD0L0ES3PvX1fboDQX19fZ/uCqx3zkufffbKlUMELlHoU1/fp0cn0V51dXW1CvQ65OEZM1+4diuFA9C9bk3cmTik++p1db00EQC9x9z+6oyZUy/bOgRcitbV1dV1E2Cz86e9NfWM1dCzrq6ulwK99r3njZmv3j66FnBptXV1db0c0GOfu9949Y7tEfSuq6vrlRAFNjvz8ZkzXr3z8LUAl+GA7rvf8PLMGdPH7VALuDzqMPQTepbrObEnwvIE4Uu0mE9CpBw45FVg1CfMtOv7Q4EAY9rpeSbWnMz0b3eBA84sMv1fQ6AQ/IE+4unANksZ8Wysfm3M9KnrwEExij7irXCdQNH/c3bwXuCPy5n+5kC4Am5lxGzPr9aHwqH29KXM/Gp/gQMUm9JKvA7rTWIy2gnvMea3wGHzmb74pAJcyiTGnDsIB/7E5PPYcgE9v4EAwNYvMHvKZpAUh8IxTcz86WiFZogDjllOYyXfGQaolLUxSb9yZ4SopqL2NpI0773R+P3uUAQYtZKeJ6z3Fb15bzR2/AY1U0kz743GBUOhglNoMf8CDFvCiCf1/ZBm5r3R+O26cIqRtLjT9PuMJU7CUyTNm5Fcvg1qcUsu4xfrQRWbv0XSkiT5cD0cFJuQEcfWfk7SvLXtgPfpOQvjSTPvjSRf2QiamEjP+eucStLM8ykMXUDjlxAITvIkLUlyxe8gABw2fpGkpZJ8pg8UgAQANvsbaayk57JxDnBO8h1FxnxJRaqhqH2KkRkzY7bsBefSLvqUJSaN3pZt8BRLzIw5qwaKU+ijlMWMeO777GDSyIjvhkj4qGKhZotkdPDmu1hkZsTv+wG3MM5BfrUeQgydy8iYblbiK72hkijx8onsMJJcsT3eY8wPLmUUMWnGiJ9vAgdgAmN+dLaPIpK0JxKeX0AcDmDsjZkxW3eEIkDDV4yMmRbxH/VQFwLod80KmrGyMfnT4T0AKUieexI3oIBMLZTrIMB4lkgunHb+aXfMJuk5dxMUEmSRxsXffz2XJI0/MyIXfPt1I0l6HluOsZ0R23+Y/cNSkox5KFw13kS5gn6f0rOVJfLnb75fRJIRzwNu8itLPuFLUTGevT5Q/xUjkj/cd+EVzy4g2cHxgCbIpuaIbF28jNwZ79EzMk+2zf1qzmLSs4MvFaAJY3MzY9rSJW18JUvRbx492fb8Bafe/CVpRbatBkXv91gi+dOjF1z2t0aSHZwOBXruel0b6VlxI/njiVsBkAzFRzTasQgyBOWLYB960u7vjeSR88iIj6EmjT6+qy+Ao+fSSBqXj1sNqLm02Yz2AVw59Hx/OIAN7yqS5D+qYfz+j+ecnXnWuQc6aMJI8tuDAax5/QqSnLs6tjrioN1foJHX/ebA/Q8ZXSt4lCVyyV+Q7HFnRHqOgEsjufjaHdYZcPzDv0pJPr09gHWvW0CygxdkkTFfPnLj9UeMvxZDsnZnbPb9lkge1UwunrY+BDcxMi69AMnCDZEx5tHY9qZX2SmXPzq2PyRrDo3NI+DSFFtcefWVV+X86/XDAXxDM94IOBFx2LaR5pt3AkYmjFcDTh32Wu5Js+UHAaqCS8yMC3uhHONzQCAOuIZGLl8dlSv73W5Zxq/XghMFTomM5BAkb6Un90LSYWR7bFyxJ1REHHAlzfguNOvHXyK1gHfoaWz/CyAiwK8/p9GWrwtJM16JzMFpggvpY56MbiIS4Jj51/0aUDSQZsv2g6iIAmeQMd/t/QMZFatnK0mOzRL8ROOybbIC/J7lTgEOJT3/gaDgkrU4gVHES4BRK0njexAHSA2eY0zPm1BQQDX4np4tO5TFOd0RAnBwX9Ozfc/qlKLsYjS9kEUOQgGAOjzLmDwaznXDpMTBCJxzwH2MY56O2sA55woh/kHP4mbIsK1Ro6JBGGSch9ABkBps00Qjz87wnAQEIhqGec6nxTwHYagCh02AUARTSOPN6B4651xYwBOMPX918kfzSe+rFJH2zYytsjRtuzyjWjqKpdSOUhSVSk8KnqdntA1y9viIJc5YPWHkbxEAQIhracbGdeEAIMAbNHb8rrwTESAZYhqNdlR1fM5S9GxNhucdcEjW4Ap68lIIQkxIHAABBBuuZMy3BDl/YyTPS4t5LQKkhgnPGVBFag0utZj8NM24cDMESLosxe/ojd/tCEALgcAFAHQePb8NkHP3Dot5JjDgijfJuCqepcdO6I2ciu9pbB+TZ2/PMp9F78/puWybnYZnjhj2LCO2bILRiSUFpAb4I2l8BwGSigdpLJUXrY50h+tI8i/VyT8jw8fcMSPAyaRxXAX2pMW8d8BuwzN3HF2k5+NpvrR9VpCgPxIB0hV959Bz2ZpIRJyAAKmaZ8PFMUm79XebAkAogMPu7TS+M2SX4ek7b7/vHHo+rQ6o/d2LpFWBt+0IIJA8M2nkqQizdp/XNL8x2TRvSeJR7LCUxrilLWdLRHoOTPsA6Q5HG42ToSkOD1XCc1YPSMYViVOrYJw95sD9M/c7dLimxWweCM043NM4tgLn0ciO1rbs1jbS8/UUz8/XheaJubwHcgZ4jZ4rh6fEPA2FssThbJonya+njd+3AIgEOJck21vbsltbPclPAC0ANQf8SFpFPPnSlkAQCnIKbiYj3oFCGtBt3fXWTd2ox/k04w3YNyZJnzuOomJpcMLz9YwAxxrJsTkerETM1wpIdxhXLc/XUa4kIn67fo5DYxrHlQVMSJjPHUXFaEZKzFd6QPLNR16HKTT6QxOePBJBeQKMJ33UEZMsfnf7epACbqaR5nNHUSn6HgAkBOruJq0CngtPAiRAfsFepOen/aAZuccxMh6Dg1nhLRPGNzJc2sWdaGz13kZNkB06QNO+y3OYr9A9rOysjOcK5cwu41qSdkSaHVgJCHDybJK+2BGRXHEcCriNnpVcmQBEgeNX0Mry/PsQiArK6ttGeh6GIEtUkg51bzM2DsUBnsYPbp1Q5u0T18aoru4tOOSvxKFxhabQGP/t5kkTct8+4YyM52vKmVvGFBr9IWmsDETQ+/QHPidJMyP/BNyamH7rxAm575hwSRqAACO+Z1xGxGm1CFDRyfTGb3pBMzIDjPSx8bu1sOsKet6H8gUj//M4MCG4nJ7+tyhfK7VitTwBXqJn+y7VgRQAbDDiyIdLJGmlQbiUJA9CNUP84gv6XBEfAgJU0mF4FJO8B9B8Dqt9RIt4CbD21/RcWBMGma4bUFsIAoz6z+OAtN/RIt6AHkF2DVz3wEllPOMD4DIE9d/Tc2m/qkgIoKAAwrXOL5LG+3BAkcZp6BZk1wC1YZAHDgPnMK/xWcChoqK4h57Gq4AgTwBMIs1WDEMNXqWn/z0CpAfYYCAQuP9EDkwoNonN87N6OKQ7bNsNgVbK8w2opBVwHo2cBakcVKDDCwINHICjI3p+jDUW07OpPxzSA2y5BlRzwWGXlhye79ZAUWGHdRfT0zgRUFEVURWFm0ij53gEAc4hjZ92RyACkQD4oPHifihg5H8UExPnIVARdH+B3vMyiIpAJMBO0fMHAq5C9KU/wamIaIBN53gzXlQNhRz1NE9FQQSiGi6k56fAy6RxIsSJQKSAwcvfPgLlBvgz4zSzub+AQ8UD7MPUj0cj567/otFzTm8IsNoK0vhULQABoE+R/ObPglFd3QyUW6Xracb3kQxwCCNax58BQAAMayT57hBUynzzQUhf/1sarX2jamDXD0i27AhABBjaSs8PgW3oGRfPBgABsO6PJD8cVoY4PMA4jccjRBUdTjHz9PSzThu0yfrrbzzkTx/ENHq2/RoOEPyZMY2zd693kLqt36P5Nh6Cro5cOv3FF3K+9MxgVMPhyIg0Thu2xX7TByN4njHJh7boBdT0Ob6dVuKCHhWjp03eZI1C7/4ntdAYcSwEVVjf4sjYcdQaCvTY4n0a+SAUjzEm+dSAXkDY5+BmssTWjcuAwzoLaCSNUxGgmiI4KaanZ3LZCiaNMZftCYcEpjEmyW/uuXrKhyQZ8UoUMLKrKzceURVB3TJj+pItgIGLaSQ545ZrH20kaVz2S7hKxfQk//XEG0XSGPOzXtAqKM6gJ8k5k6+8/iWSNA6Dw1pz6UnynduufXAuaRYV90DZDqcytbQxpCoQwagfSJqZJ0lvZkZ+uS0USYfwDdKbMWlm5AMBQoxstdhez3GMN28X5XjAvBUTFpXsz8CwRRbZq7nMm/0FGGlRh91SzvAWMzOfN/bNw4F+n1jJvskVmbexEEAxljSaj/zPm6OAEc2kGVO9ea48EKrY2HzJni2U8+OtjL2RpNGMjZshAHCHxebzNVpss6DAozRPY6oZeSUEAQY10syMSW9GHgtXFtDtK5LGqyGotsPad3SQjKPUmGTH+DXgkB4gvJtk1FFsL3bEpF0XQAKMiUm+nRHgBJK8LMdjJLkf8CeSPB3YppnkzDxXkeQZwGiSvL2cnUssv7Qz0P9Lkj9vkOMIkrwqAegDJM3HXDYAGmCbWSRLHcX2YoeRjSMhotiUJF+uyRdzIR4mfbHYEUVGfrI5AgCYQpKH5Bm6lOR3EAUmkow6iu3txYi06yACBNj8nyRLHcX2Yocnm/eFonzF4fRkyybQqiEANn3oyyIz2798cBPAIdsB+37YwvSWf4wGFAF2+7FxXtO0DIfDGxvnN52doZjcNK9xzl7AMQvmzllwErD1l40/N03NUlzYNL+x6WRg14Vz5ywYV8723zfOb8w/v/H77YG+M5t+bvrnejkOmN84r+mCFAEu+rKdZMd7G0DhUHv1V8z86d41IQLBRo3zfl7wcFnNdTjnO6Z/d30tAiSvb5o7v/H3eRo+b5rb9D4EChzxcQfTW/+5N1QAwCG8aHbM9HmPrwcnFen/NYu8EYpOKAB67nfVxCemT39swrjf9wQgyCsC7HH1lGnTp04auycgAgh6NAwaOGTDDEHdoIaGIWsie50hDYMaegJrbDWwYcs1gO4DBg8csqFkAH2HNDQMXgPoudXAgVutBckD1DYMaih3UEMt4DYdMnDw5iHSBb0HDWoY0hepAqy27zmXnrlvbwgAAXofd+MD06c/csvpGwCKZGFQw8AtNxRkJjxbNgD6nzPxqWcev+3U/oAide2hAxsG9YKkATUDBjcM3hQARIB9r7tr6vSpU/46EhBBqgLdj7jl/unTHxt/zhaAoqIBLme0chTCzgBIgKQqkoGgXFUAogCgiv9MHdIFqQ4AVAHAocKJmC3rIQAABwABOqUKACgAqCKnAwBRAAhQ4QB7LONbBUjnACQohAJoWAgElXSFAEBYcMgUTeYQVVXJoUkBxKk6AaDJPKKqKoA4VSfliFZSAGgyj6iqShYkCAthIMiUoOAALYSKbFV1WoZPiIahQAqhIlucqkouTaZBgkIAICg45Jeg4AAthIpKiwT/4kQU0JlFRFBFEcF/1iIiqGIeACKCzi0iqKSICKoZ4rriCGin+u+6jH+bvbfC/zD/PQHyfwZx+J/G24zY/G/mf5sB/k6yff3/HzhM/vCt99/q13UBAFZQOCBCBQAA8CIAnQEqkAEwAD49HIxEoiGhER5lqCADxLK3b1gKoAglf5X+M13H9JxVfwD8z/u/3EdoD7APUo/rvUa8wH7HfqBwgH9p/u3WRegB5n3+n/Yz4J/2j/Yb4AP1ozU3+S/gB+lfj3/Tfxc/Zzqdj4b83sAHqb/xmO2/z2i5elf+c8GGLn1Qf47/Wflv6uPyj/J+wH/If5V/r/zL/f/6K/YB+t3sT/pqPvT6lNG2X/U6Y19sEWOTQrdsmtELBM+fPSqeRME9wNd/6/Lg8apUZ+pHROsF3taGOknrYklTsd9Rwr6HTgK9fzryLvgZDrVOkeQG6tWeyz2XnPn/hrRkwVIhr41S6kQ18apZUhJbEXnoJh62+qHuNzwxwZkyPebxAktAAPy9Fgykso/gEQRJXn0v4ExcKidnUzFoO3/cgh1sR1pb6ODh7rS8IMl7J0YcMXM7wgkuqC5WPUP4tBBSvFqr95pBCrUdoPbauazNnfmV+foU6sKqDn7ibyQvKhwoIxINHmslXorPUpF9PC7r/8J3l0RUr0DPCBRDINKL5v4g6aaPGVSu5/kum66ZSJc53DAeuf5qkhmfJRpZdtl2wCuRHmqTM2dZiGIXkhflv/0beFsZ9++rt6re2Ee7kGoKrvFJDr9BwyAmgB00JLXWbfugA/qK/d6TKxXcvyST0Y8cE9LI0pMDlw73Rn4A9suUIdn2sF3/BCGomYMttOGH8deJv3oXkpfUfUI8q9eD5WBd++ioBL2Pj/Bak3wrOhXTZ9VlUIWvWX/w0gsk+/wHf//b+v/9uZP/btm6Wxf/WFr7lCeA26SwSQnkWpGXrf9UBmPf+VNRM/cVrsUon/0kPHuhjkuJZd0/9PsKz2KBI5YNHzeQ7ShmyWf//7Trcj+5DI23v364C6bWFMenN/DmkTG/9T00JAizb264tKu0h51OnbOBHXrAHitnF8u9MN9Q93LhK5b4qpXlsOqO843Ij9yJ7FRKNjVoOtdA8XJmgLsFijI4naXqC/eAS2DhMSTYGdsDCnSl4Ed8HFoZYFX1BgkmcBJpBOxDoFsM+L+GdKY36KNzJQVz5gr/hOvgXsi8cPj57WMDmrpIwpaKyuowxAY6BBWYbpF7aUh1bB/ZL+YhwI5upUNTfqScYZKLlgKvwEA6BidXOsHmOpvih9FuzrGkWLjuppPrknwalyjP17RRMTgMrd/mgIGThBSdZbdRHvtErYVLwJWJph0s5mtRrS2+JaX9VsFB+NnDXA/3kQzlEENDs6SOo79vQZOfHlkJa3c8N2b/8v7u+7Fc4w5OojeLz5Xf/Dc8kwavk/kWLqq6uwtCHRijj0ZR0AsadbF4H413xKORiliXQo7OHesVPjaXNUdXrmbaVh/zvoIWNXWk+30qV/dbH2MDRt8NSwbLOvsne+bhsBBkqVRWWzozhGJZ838++klg3iDls+LUqjo+YOfb0HPuSqdPD8IAAGpXv90c4zyLHlXRFsWSnQQOejX//RgQjf5Ur2peom4/AqnZ3uK449AT5ZP+LODUoZrAGfjAhSsSJTr86oV/qbVFXS+2arOx/uhdEZFDLSqgYPIVP7Y3+f9vf7s8cESe+P/8Xwa1Yaxd8jQybamTrmZvAHlAa9gJMyphdZ2qcQYgVfE7uZVwymP1eLdniMDvlzUucWNJkxwBGw8JeTrx2yGEtK90DZi5xQVtQPJxMrOR8J63nplJDubdvgiJIQL2Wq8Idu58/isIZYD1cmwUJ+CFymtjbCPNVPhyPNG/c5GKL/+6PutpGoh///tMC1NzPUKeY0D3AAA=", "google_cloud_logo.webp": "data:image/webp;base64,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", "sparkle_blue_violet.webp": "data:image/webp;base64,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"};
    const EMBEDDED_ASSET_MAP = {
      "gemini_enterprise_dark.png": "gemini_enterprise_dark.webp",
      "google_cloud_logo.png": "google_cloud_logo.webp",
      "sparkle_blue_violet.png": "sparkle_blue_violet.webp"
    };

    function resolveAsset(path) {
      if (!path) return '';
      const mapped = EMBEDDED_ASSET_MAP[path] || path;
      return EMBEDDED_WEBP_BLOBS[mapped] || path;
    }

    function hydrateAssets() {
      document.querySelectorAll('[data-asset]').forEach(el => {
        const asset = el.getAttribute('data-asset');
        const resolved = resolveAsset(asset);
        if (resolved && el.getAttribute('src') !== resolved) {
          el.setAttribute('src', resolved);
        }
      });
    }
