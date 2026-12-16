// AI in Supply Chain Function Board & Architecture Page

/* =========================================================================
   PAGE 6 RENDERING: ENTERPRISE MULTI-AGENT REFERENCE ARCHITECTURE PAGE
   ========================================================================= */
let currentArchVerticalFilter = 'all';

function filterArchVertical(deptFilter) {
  currentArchVerticalFilter = deptFilter || 'all';
  openArchitecturePage(false);
}


/* =========================================================================
   AI IN SUPPLY CHAIN FUNCTION — 4-LAYER OPERATING MODEL DATA & RENDERER
   ========================================================================= */
const SC_AI_FUNCTION_TILES = {
  top_profitability: {
    layer: 'Top Layer · Executive Steering',
    accent: '#3b82f6',
    title: 'Predictive Cost-to-Serve & Margin',
    sub: '',
    summary: 'Continuously calculates true net profitability across channels, pack formats, and promotions after accounting for warehousing, pick-pack handling, freight, deductions, and returns.',
    agentIds: ['network_twin_architect', 'promo_lift_simulator', 'trade_scheme_claims_reconciler', 'tariff_esg_agent']
  },
  top_rolling_sop: {
    layer: 'Top Layer · Executive Steering',
    accent: '#3b82f6',
    title: 'Dynamic Rolling S&OP Forecasts',
    sub: '',
    summary: 'Replaces static monthly spreadsheets with continuous demand sensing, retail Point of Sale (POS) harmonization, launch analog modeling, and profit-optimal Sales & Operations Planning (S&OP) trade-offs.',
    agentIds: ['demand_sensing_agent', 'sop_scenario_weaver', 'cpfr_sync_agent', 'npi_demand_profiler']
  },
  top_working_capital: {
    layer: 'Top Layer · Executive Steering',
    accent: '#3b82f6',
    title: 'Multi-Echelon Working Capital (MEIO)',
    sub: '',
    summary: 'Right-sizes inventory buffers across plants, distribution centers, and stores while unlocking cash trapped in slow-moving stock and underperforming tail items.',
    agentIds: ['meio_safety_stock_agent', 'working_capital_cash_bridge', 'slob_disposition_agent', 'crossdock_transfer_orchestrator']
  },
  top_capex_warroom: {
    layer: 'Top Layer · Executive Steering',
    accent: '#3b82f6',
    title: 'Portfolio CapEx & Network Risk Allocation',
    sub: '',
    summary: 'Steers multi-year factory capital investments, internal-versus-co-packer volume splits, and executive disruption war-room recovery plans to protect customer service and return on capital.',
    agentIds: ['csco_control_tower_copilot', 'disruption_war_room_orchestrator', 'capex_simulator_agent', 'copacker_allocation_agent']
  },
  svc_transactional: {
    layer: 'Service Delivery Layer · Autonomous Workflows',
    accent: '#a855f7',
    title: 'Transactional',
    sub: '(S2P, O2D, R2R)',
    summary: 'Automates high-volume transactional execution across Source-to-Pay (3-way match, PO expediting), Order-to-Delivery (omnichannel order promising, freight bill audit), and Returns-to-Recovery (RMA fraud & claims).',
    agentIds: ['three_way_match_dispute', 'master_data_leadtime_steward', 'atp_order_promising_agent', 'freight_bill_audit_agent', 'reverse_rma_optimizer', 'osd_freight_claims_agent']
  },
  svc_technical: {
    layer: 'Service Delivery Layer · Specialist Optimization',
    accent: '#a855f7',
    title: 'Technical',
    sub: '(Should-Cost, Solvers, Trade & ESG)',
    summary: 'Runs mathematical optimization solvers, parametric should-cost models, commodity hedging analytics, 3D trailer load consolidation, dynamic route optimization, and Scope 3 carbon accounting.',
    agentIds: ['rfq_should_cost_agent', 'commodity_index_advisor', 'finite_production_scheduler', 'load_consolidation_agent', 'fleetflow_dispatch', 'carbon_scope3_ledger']
  },
  svc_embedded: {
    layer: 'Service Delivery Layer · Embedded Copilots',
    accent: '#a855f7',
    title: 'Embedded Plant, DC & Field Partners',
    sub: '',
    summary: 'Equips plant managers, warehouse supervisors, quality leads, and retail replenishment teams with real-time floor copilots for bottleneck diagnostics, 3D slotting, cold-chain release, and curfew-safe dispatch.',
    agentIds: ['predictive_oee_sentinel', 'inline_yield_guardian', 'warehouse_slotting_agent', 'wave_fulfillment_copilot', 'cold_chain_auditor', 'port_drayage_orchestrator']
  },
  core_erp_hub: {
    layer: 'Core Apps · Systems of Record',
    accent: '#10b981',
    title: 'Central ERP & Planning Hub',
    sub: '(e.g., SAP S/4HANA / Oracle / IBP)',
    summary: 'Core transactional system of record for purchase orders, production orders, financial ledgers, and baseline supply plans—augmented via governed read/write APIs and Model Context Protocol (MCP) connectors without rip-and-replace.',
    agentIds: ['sop_scenario_weaver', 'three_way_match_dispute', 'eco_cutover_orchestrator']
  },
  core_wms_tms: {
    layer: 'Core Apps · Execution Engines',
    accent: '#10b981',
    title: 'Warehouse & Transport Engines',
    sub: '(Enterprise WMS, Yard & TMS)',
    summary: 'Executes physical bin putaway, wave picking, dock door scheduling, carrier load tendering, and shipment tracking fed by AI slotting, wave, and consolidation directives.',
    agentIds: ['warehouse_slotting_agent', 'dock_to_stock_agent', 'yard_dock_sequencer', 'freight_control_tower']
  },
  core_mdg: {
    layer: 'Core Apps · Master Data Foundation',
    accent: '#10b981',
    title: 'Master Data Governance (MDG)',
    sub: '(Item, BOM, Vendor & Lead-Time)',
    summary: 'Maintains governed item hierarchies, multi-tier Bills of Materials (BOM), supplier lead-time distributions, packaging specs, and verified rooftop delivery coordinates.',
    agentIds: ['master_data_leadtime_steward', 'sustainable_packaging_agent', 'geocoding_intelligence_agent']
  },
  core_portals: {
    layer: 'Core Apps · Partner & Quality Systems',
    accent: '#10b981',
    title: 'Automated Quality & Trade Portals',
    sub: '(e.g., Ariba, EDI Gateways, QMS)',
    summary: 'Connects external supplier portals, Electronic Data Interchange (EDI 856/210) feeds, electronic batch records, and returnable transport asset ledgers.',
    agentIds: ['supplier_quality_sentinel', 'batch_record_auditor', 'rti_balance_reconciler']
  },
  inp_pos: {
    layer: 'Operational Inputs · Demand Telemetry',
    accent: '#f59e0b',
    title: 'POS & Demand Signals',
    sub: '',
    summary: 'Daily retail checkout scans, distributor sell-through, weather shifts, and store shelf phantom-inventory signals feeding demand sensing and markdown models.',
    agentIds: ['demand_sensing_agent', 'planogram_merchandising_vision_auditor', 'dynamic_markdown_agent']
  },
  inp_bom: {
    layer: 'Operational Inputs · Product Structure',
    accent: '#f59e0b',
    title: 'Bills of Materials (BOM)',
    sub: '',
    summary: 'Multi-level ingredient recipes, allergen matrices, packaging specifications, and engineering revision cutover schedules.',
    agentIds: ['eco_cutover_orchestrator', 'rfq_should_cost_agent', 'scrap_defect_root_cause_agent']
  },
  inp_orders: {
    layer: 'Operational Inputs · Fulfillment Stream',
    accent: '#f59e0b',
    title: 'Order Management',
    sub: '',
    summary: 'Live omnichannel customer orders, retail replenishment allocations, minimum shelf-life rules, and return authorizations.',
    agentIds: ['atp_order_promising_agent', 'store_capacity_agent', 'short_dated_redistributor']
  },
  inp_machine: {
    layer: 'Operational Inputs · Shop-Floor Cadence',
    accent: '#f59e0b',
    title: 'Machine Run Hours',
    sub: '',
    summary: 'Production line runtime, changeover washdown durations, operator shift coverage, and utility load telemetry.',
    agentIds: ['finite_production_scheduler', 'line_schedule_optimizer', 'labor_line_balancing_agent']
  },
  inp_supplier: {
    layer: 'Operational Inputs · Upstream Signals',
    accent: '#f59e0b',
    title: 'Supplier Delivery',
    sub: '',
    summary: 'Advance Shipping Notices (ASN), supplier On-Time In-Full (OTIF) receipts, upstream Tier-N risk alerts, and raw material market indices.',
    agentIds: ['tier_n_risk_sentinel', 'dock_to_stock_agent', 'supplier_quality_sentinel']
  },
  inp_iiot: {
    layer: 'Operational Inputs · Physical IoT Telemetry',
    accent: '#f59e0b',
    title: 'IIoT / MES & Fleet Telemetry',
    sub: '',
    summary: 'High-speed inline vision cameras, SCADA/PLC vibration & pasteurization sensors, refrigerated trailer temperature loggers, and live GPS truck feeds.',
    agentIds: ['inline_yield_guardian', 'cold_chain_auditor', 'otif_penalty_shield', 'sanitation_health_agent']
  }
};

const _activeScFnTileByMount = {};

function renderAiInSupplyChainFunctionBoard(mountKey = 'home') {
  const renderTile = (id) => {
    const t = SC_AI_FUNCTION_TILES[id];
    if (!t) return '';
    const selected = _activeScFnTileByMount[mountKey] === id ? 'is-selected' : '';
    return `
      <div class="sc-fn-tile ${selected}"
           data-fn-mount="${mountKey}"
           data-fn-tile="${id}"
           style="--tile-accent: ${t.accent};"
           onclick="selectScFunctionTile('${mountKey}', '${id}')">
        <div class="sc-fn-tile-title">${t.title}</div>
        ${t.sub ? `<div class="sc-fn-tile-sub">${t.sub}</div>` : ''}
      </div>
    `;
  };

  return `
    <div class="sc-fn-stack-wrap" id="scFnStackWrap_${mountKey}">
      <div class="sc-fn-stack-header">
        <h2 class="sc-fn-stack-title">AI in Supply Chain Function</h2>
        <span class="sc-fn-stack-hint">
          <span style="color:#ef533f;">●</span>
          <span>Agentic AI Layer Inside Dashed Zone · Click Any Tile to Inspect Connected AI Agents</span>
        </span>
      </div>

      <!-- CORAL-RED DASHED AGENTIC TRANSFORMATION ZONE (TOP LAYER + SERVICE DELIVERY LAYER) -->
      <div class="sc-fn-dashed-agentic-zone">
        <span class="sc-fn-zone-badge">✦ Agentic AI Operating Zone · 60 Specialized Agents</span>

        <!-- Row 1: Top Layer -->
        <div class="sc-fn-row">
          <div class="sc-fn-layer-head layer-blue">
            <div class="sc-fn-layer-head-title">Top Layer</div>
            <div class="sc-fn-layer-head-sub">Executive Steering &amp; Capital Allocation</div>
          </div>
          <div class="sc-fn-tiles-grid cols-4">
            ${renderTile('top_profitability')}
            ${renderTile('top_rolling_sop')}
            ${renderTile('top_working_capital')}
            ${renderTile('top_capex_warroom')}
          </div>
        </div>

        <!-- Row 2: Service Delivery Layer -->
        <div class="sc-fn-row">
          <div class="sc-fn-layer-head layer-purple">
            <div class="sc-fn-layer-head-title">Service Delivery Layer</div>
          </div>
          <div class="sc-fn-tiles-grid cols-3">
            ${renderTile('svc_transactional')}
            ${renderTile('svc_technical')}
            ${renderTile('svc_embedded')}
          </div>
        </div>
      </div>

      <div class="sc-cortex-oneliner" style="display:flex; width:100%; border-radius:12px; margin:10px 0 12px; padding:9px 16px;"><span>🧱 <strong>Semantic Data Foundation:</strong> All 60 agents query <strong>Google Cloud Cortex Framework (v7)</strong> Dataform &amp; BigQuery data products synced with Dataplex Knowledge Catalog — eliminating raw ERP schema drift.</span><a href="https://cloud.google.com/solutions/cortex" target="_blank" rel="noopener">Cortex Overview ↗</a><span style="opacity:0.45;">·</span><a href="https://cloud.google.com/cortex/docs/overview" target="_blank" rel="noopener">Architecture Docs ↗</a></div>

      <!-- FOUNDATION SYSTEMS & OPERATIONAL TELEMETRY INPUTS -->
      <div class="sc-fn-foundation-rows">
        <!-- Row 3: Core Apps -->
        <div class="sc-fn-row">
          <div class="sc-fn-layer-head layer-green">
            <div class="sc-fn-layer-head-title">Core Apps</div>
          </div>
          <div class="sc-fn-tiles-grid cols-4">
            ${renderTile('core_erp_hub')}
            ${renderTile('core_wms_tms')}
            ${renderTile('core_mdg')}
            ${renderTile('core_portals')}
          </div>
        </div>

        <!-- Row 4: Operational Inputs -->
        <div class="sc-fn-row">
          <div class="sc-fn-layer-head layer-amber">
            <div class="sc-fn-layer-head-title">Operational Inputs</div>
          </div>
          <div class="sc-fn-tiles-grid cols-6">
            ${renderTile('inp_pos')}
            ${renderTile('inp_bom')}
            ${renderTile('inp_orders')}
            ${renderTile('inp_machine')}
            ${renderTile('inp_supplier')}
            ${renderTile('inp_iiot')}
          </div>
        </div>
      </div>

      <div id="scFnInspectorDrawer_${mountKey}" style="display:none;"></div>
    </div>
  `;
}

function selectScFunctionTile(mountKey, tileId) {
  const drawer = document.getElementById('scFnInspectorDrawer_' + mountKey);
  const wrap = document.getElementById('scFnStackWrap_' + mountKey);
  if (!drawer || !wrap) return;

  if (_activeScFnTileByMount[mountKey] === tileId && drawer.style.display !== 'none') {
    _activeScFnTileByMount[mountKey] = null;
    drawer.style.display = 'none';
    wrap.querySelectorAll('.sc-fn-tile').forEach(el => el.classList.remove('is-selected'));
    return;
  }

  const tile = SC_AI_FUNCTION_TILES[tileId];
  if (!tile) return;
  _activeScFnTileByMount[mountKey] = tileId;

  wrap.querySelectorAll('.sc-fn-tile').forEach(el => {
    el.classList.toggle('is-selected', el.getAttribute('data-fn-tile') === tileId);
  });

  const agentCardsHtml = (tile.agentIds || [])
    .map(aid => AGENTS[aid])
    .filter(Boolean)
    .map(ag => {
      const dept = DEPARTMENTS[ag.deptId] || { color: tile.accent, name: '' };
      return `
        <button type="button" class="sc-fn-agent-link-chip" onclick="openAgentPage('${ag.id}', true, event)">
          <div style="display:flex; align-items:center; gap:10px; min-width:0;">
            ${renderAgentIconBadge(ag, 36, ag.subPillarColor || dept.color || tile.accent)}
            <div style="min-width:0;">
              <div style="font-family:var(--font-display); font-size:14.5px; font-weight:700; color:var(--text-primary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                ${cleanAgentName(ag.name)}
              </div>
              <div style="font-size:12px; color:var(--text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                ${ag.subPillarName || dept.name}
              </div>
            </div>
          </div>
          <span style="font-family:var(--font-mono); font-size:12px; font-weight:700; color:${tile.accent}; flex-shrink:0;">Open &rarr;</span>
        </button>
      `;
    })
    .join('');

  drawer.style.borderColor = tile.accent;
  drawer.style.display = 'block';
  drawer.innerHTML = `
    <div class="sc-fn-inspector-top">
      <div>
        <div style="font-family:var(--font-mono); font-size:11.5px; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; color:${tile.accent}; margin-bottom:4px;">
          ${tile.layer}
        </div>
        <div style="font-family:var(--font-display); font-size:21px; font-weight:800; color:var(--text-primary);">
          ${tile.title} ${tile.sub ? `<span style="font-weight:500; color:var(--text-secondary); font-size:16px;">${tile.sub}</span>` : ''}
        </div>
        <p style="font-size:14.5px; line-height:1.62; color:var(--text-secondary); margin:8px 0 0; max-width:980px;">
          ${tile.summary}
        </p>
      </div>
      <button type="button" class="back-btn" style="padding:6px 12px; font-size:12.5px; flex-shrink:0;" onclick="selectScFunctionTile('${mountKey}', '${tileId}')">
        ✕ Close
      </button>
    </div>
    <div style="font-family:var(--font-mono); font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:var(--text-secondary);">
      Connected Supply Chain AI Agents (${(tile.agentIds || []).length}) — Click to Open Live Agent &amp; Demo
    </div>
    <div class="sc-fn-inspector-agents">
      ${agentCardsHtml}
    </div>
  `;
}

function mountHomeAiFunctionStack() {
  const homeMount = document.getElementById('homeAiFunctionStackMount');
  if (homeMount) {
    homeMount.innerHTML = renderAiInSupplyChainFunctionBoard('home');
  }
}

function openArchitecturePage(pushHash = true, ev = null) {
  if (pushHash) {
    history.pushState({ page: 'architecture' }, '', '#architecture');
  }

  const transClass = getPageTransitionClass(ev, null);
  const container = document.getElementById('architecturePageContent');
  container.innerHTML = `
    <div class="${transClass}">
      <div class="back-bar">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="back-btn" onclick="openProcessesHubPage(true, event)">
            <span>&larr;</span>
            <span>All Processes</span>
          </button>
          <button type="button" class="back-btn" onclick="goToOrgChart()">
            <span>Operating Pillars</span>
          </button>
        </div>

        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="switch-pill" onclick="openPersonasDirectoryPage('all', '', true, 'agents', event)">
            Explore All 60 AI Agents &rarr;
          </button>
          <button type="button" class="switch-pill" onclick="openPersonasDirectoryPage('all', '', true, 'personas', event)">
            Explore All 51 Unique Personas &rarr;
          </button>
        </div>
      </div>

      <!-- GenArch Animated Enterprise Reference Architecture -->
      <div style="background:var(--surface-card, #ffffff); border:1px solid var(--border-subtle, rgba(15,23,42,0.1)); border-radius:20px; padding:20px 22px; margin-bottom:26px; box-shadow:0 8px 28px rgba(15,23,42,0.06);">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
          <div>
            <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; color:#1a73e8; margin-bottom:3px;">
              🎨 GENARCH ANIMATED REFERENCE FLOW &bull; GOOGLE CLOUD + CORTEX V7 + VERTEX AI
            </div>
            <h2 style="font-family:var(--font-display); font-size:22px; font-weight:800; color:var(--text-primary); margin:0;">
              End-to-End Supply Chain Agentic Architecture
            </h2>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button type="button" class="switch-pill" onclick="openGenarchLightbox('${GENARCH_DIAGRAMS.enterprise_sc_ref_arch.svg}', '${GENARCH_DIAGRAMS.enterprise_sc_ref_arch.title}', '${GENARCH_DIAGRAMS.enterprise_sc_ref_arch.shareUrl}')">
              🔍 Expand Fullscreen
            </button>
            <a href="${GENARCH_DIAGRAMS.enterprise_sc_ref_arch.shareUrl}" target="_blank" rel="noopener" class="switch-pill" style="text-decoration:none; background:#1a73e8; color:#ffffff; border-color:#1a73e8; font-weight:700;">
              🎨 Open / Fork in GenArch ↗
            </a>
          </div>
        </div>
        <div onclick="openGenarchLightbox('${GENARCH_DIAGRAMS.enterprise_sc_ref_arch.svg}', '${GENARCH_DIAGRAMS.enterprise_sc_ref_arch.title}', '${GENARCH_DIAGRAMS.enterprise_sc_ref_arch.shareUrl}')" style="background:#ffffff; border:1px solid rgba(15,23,42,0.1); border-radius:14px; padding:12px; cursor:zoom-in; overflow:hidden;">
          <img src="${GENARCH_DIAGRAMS.enterprise_sc_ref_arch.svg}" alt="Enterprise Supply Chain GenArch Reference Architecture" style="width:100%; height:auto; display:block;" />
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:10px; margin-top:12px;">
          ${GENARCH_DIAGRAMS.enterprise_sc_ref_arch.flowPills.map((p, idx) => `
            <div style="padding:8px 12px; border-radius:10px; background:var(--surface-elevated, #f8fafc); border:1px solid var(--border-subtle, rgba(15,23,42,0.08)); font-size:12px; font-weight:700; color:var(--text-primary);">
              ${p}
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 4-Layer Executive Operating Stack ('AI in Supply Chain Function') -->
      <div style="margin-bottom: 30px;">
        ${renderAiInSupplyChainFunctionBoard('arch')}
      </div>

      <!-- ONE Single Button to Expand All 60 Flippable Agent Architecture Cards -->
      <div class="sc-single-spec-trigger-bar" style="border-left: 5px solid #a855f7; margin-top: 8px;">
        <div>
          <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; color:#c084fc; margin-bottom:3px;">
            🤖 60-Agent Technical Catalog · Flippable Architecture Cards
          </div>
          <div style="font-family:var(--font-display); font-size:22px; font-weight:800; color:var(--text-primary);">
            Explore Individual Agent Solvers, Write-Backs &amp; A2A Swarms
          </div>
        </div>
        <button type="button" class="switch-pill" style="font-weight:800; padding:10px 18px;" onclick="const el=document.getElementById('archAll60MatrixDrawer'); if(el){const open=el.style.display==='none'; el.style.display=open?'block':'none'; this.textContent=open?'▴ Hide 60-Agent Catalog':'▾ Open 60-Agent Flippable Catalog';}">
          ${currentArchVerticalFilter !== 'all' ? '▴ Hide 60-Agent Catalog' : '▾ Open 60-Agent Flippable Catalog'}
        </button>
      </div>

      <div id="archAll60MatrixDrawer" style="display:${currentArchVerticalFilter !== 'all' ? 'block' : 'none'}; margin-top:16px;">
        <div class="dir-controls-bar" style="margin-bottom:22px;">
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button"
                    class="switch-pill ${currentArchVerticalFilter === 'all' ? 'active' : ''}"
                    style="${currentArchVerticalFilter === 'all' ? 'background:var(--g-blue); color:#ffffff; border-color:var(--g-blue); font-weight:700;' : ''}"
                    onclick="filterArchVertical('all')">
              All 60 Agents
            </button>
            ${Object.values(DEPARTMENTS).map(d => `
              <button type="button"
                      class="switch-pill ${currentArchVerticalFilter === d.id ? 'active' : ''}"
                      style="${currentArchVerticalFilter === d.id ? `background:${d.color}; color:#ffffff; border-color:${d.color}; font-weight:700;` : ''}"
                      onclick="filterArchVertical('${d.id}')">
                ${d.name} (${d.agentIds.length})
              </button>
            `).join('')}
          </div>
        </div>

        ${Object.values(DEPARTMENTS)
          .filter(dept => currentArchVerticalFilter === 'all' || dept.id === currentArchVerticalFilter)
          .map(dept => {
            const deptAgents = Object.values(AGENTS).filter(a => a.deptId === dept.id);
            return `
              <div style="margin-bottom: 28px;">
                <h3 style="font-family:var(--font-display); font-size:20px; font-weight:800; color:var(--text-primary); margin-bottom:12px;">
                  ${dept.scorBadge} · ${dept.name} (${deptAgents.length})
                </h3>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:14px;">
                  ${deptAgents.map(ag => `
                    <div class="sc-flip-card sc-flip-tall" style="--flip-accent:${dept.color};" onclick="this.classList.toggle('is-flipped')">
                      <div class="sc-flip-inner">
                        <div class="sc-flip-front">
                          <div class="sc-flip-top-row">
                            <span class="sc-flip-kicker">${ag.subPillarName || dept.name}</span>
                            <span class="sc-flip-hint">↻ Flip</span>
                          </div>
                          <div class="sc-flip-big-heading" style="font-size:19px;">
                            ${renderAgentIconBadge(ag, 40, ag.subPillarColor || dept.color)}
                            <span>${cleanAgentName(ag.name)}</span>
                          </div>
                          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                            <span class="sc-flip-pill">${ag.badge || 'High ROI'}</span>
                            <button type="button" class="switch-pill" style="padding:5px 12px; font-size:12px;" onclick="event.stopPropagation(); openAgentPage('${ag.id}', true, event)">
                              Open &rarr;
                            </button>
                          </div>
                        </div>
                        <div class="sc-flip-back">
                          <div class="sc-flip-top-row">
                            <span class="sc-flip-kicker">TECH STACK</span>
                            <span class="sc-flip-hint">↺ Back</span>
                          </div>
                          <div class="sc-flip-back-text">
                            <strong>Solver:</strong> ${toOpenTechLabel(ag.solverStack || 'Vertex AI + BigQuery ML')}
                          </div>
                          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                            <span class="sc-flip-pill">${toOpenTechLabel(ag.apiWriteback || 'MCP Write-Back').slice(0, 24)}</span>
                            <button type="button" class="switch-pill" style="padding:5px 12px; font-size:12px;" onclick="event.stopPropagation(); openAgentBlueprintPage('${ag.id}', true, event)">
                              Spec ↗
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
      </div>
    </div>
  `;

  hydrateAssets();
  showActivePage('pageArchitecture');
}
