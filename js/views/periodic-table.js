// Periodic Table of Agents Page

/* =========================================================================
   EXECUTIVE SELLING METADATA HELPER FOR ALL 60 AGENTS
   ========================================================================= */
function getAgentSellingMeta(ag, dept) {
  const d = dept || (ag && DEPARTMENTS[ag.deptId]) || Object.values(DEPARTMENTS)[0] || { id: 'demand_sop', name: 'Planning & Strategy', color: '#2563eb' };
  const isHighCodeSolver = /OR-Tools|MILP|CP-SAT|3D|LIFO|ULD|CVRPTW|Finite|Kalman|Isolation|Vision|Spanner/i.test((ag && ag.solverStack) || '');
  const buildType = (ag && ag.buildType) || (isHighCodeSolver
    ? 'High-Code ADK + OR-Tools + Spanner/BigQuery'
    : 'Gemini Enterprise + Vertex AI + BigQuery');

  let usedByPersonas = [];
  if (ag) {
    const direct = Object.values(PERSONAS).filter(p => (p.agentIds || []).includes(ag.id));
    const primary = ag.personaId && PERSONAS[ag.personaId] ? [PERSONAS[ag.personaId]] : [];
    const sameSubPillar = Object.values(PERSONAS).filter(p => ag.subPillarId && p.subPillarId === ag.subPillarId);
    const seen = new Set();
    [...primary, ...direct, ...sameSubPillar].forEach(p => {
      if (p && !seen.has(p.id)) {
        seen.add(p.id);
        usedByPersonas.push(p);
      }
    });
  }
  if (usedByPersonas.length === 0 && d && d.personaIds) {
    usedByPersonas = d.personaIds.slice(0, 3).map(pid => PERSONAS[pid]).filter(Boolean);
  }

  const primaryPersona = usedByPersonas[0];
  const roiMetrics = (ag && ag.roiMetrics) || [
    {
      val: (ag && ag.badge) || '+24% Lift',
      label: 'Quantifiable KPI Improvement',
      sub: `Verified across ${d.name} workflows`,
      color: d.color || '#2563eb'
    },
    {
      val: primaryPersona ? (primaryPersona.headlineStat || '-25% Cost') : ((ag && ag.badge) || '-25% Cost'),
      label: (primaryPersona && primaryPersona.impactDimension) ? `${primaryPersona.impactDimension} Shift` : 'Operational Baseline → Target',
      sub: primaryPersona ? `${primaryPersona.toilHoursBefore} → ${primaryPersona.toilHoursAfter}` : 'Backed industry baseline vs. modeled agentic target',
      color: '#10b981'
    },
    {
      val: '$15M+ Value',
      label: 'Annual Working Capital & Cost Impact',
      sub: 'Replaces manual spreadsheet handoffs with autonomous execution',
      color: '#38bdf8'
    },
    {
      val: 'Days → 90s',
      label: 'Decision & Execution Speed',
      sub: 'Real-time BigQuery + Cloud Spanner twin to 1-click ERP write-back',
      color: '#f59e0b'
    }
  ];

  const gcpStack = [
    { name: 'BigQuery & BigQuery ML / GIS', role: 'Canonical Supply Chain Digital Twin, spatiotemporal GIS & bayesian ML' },
    { name: 'Cloud Spanner & Spanner Graph', role: 'Multi-tier BOM graph, global ATP inventory ledger & multi-modal network state' },
    { name: 'AlloyDB for PostgreSQL + pgvector', role: 'Sub-millisecond operational state store, contract/tariff vector RAG & agent memory' },
    { name: 'Vertex AI Agent Engine (ADK & A2A)', role: 'Managed runtime orchestrating root supervisor & 3 collaborating A2A sub-agents' },
    { name: 'Gemini 3.1 Pro & Gemini 3.8 Flash', role: 'Multimodal reasoning, COA/contract vision parsing & conversational analytics' },
    { name: 'Google OR-Tools (CP-SAT / CVRPTW / MILP)', role: '100% deterministic finite scheduling, multi-modal routing & 3D LIFO/ULD bin-packing' }
  ];

  return {
    roiMetrics,
    customerProof: (ag && ag.customerProof) || `Verified across global ${d.name} deployments on Vertex AI Agent Engine & BigQuery.`,
    buildType,
    gcpStack,
    enterpriseConnectors: toSysArray(ag ? ag.systems : []),
    dataSegments: {
      privateData: 'SAP S/4HANA, SAP IBP, Oracle ERP, Manhattan Active WMS, Blue Yonder TMS in BigQuery & Spanner',
      communityData: 'Supplier & Carrier Portals, EDI 850/856/214/315, Spire AIS, FlightAware ADS-B, Project44',
      publicData: 'Google DeepMind WeatherNext 3, Google Maps Live Traffic, Global Commodity & Tariff Indices'
    },
    usedByPersonas
  };
}

let currentPeriodicFilter = 'all'; // 'all' | group.id
let currentSelectedElementId = 'demand_sensing_agent';
let currentExpandedInlineId = null;

function cleanAgentName(rawName) {
  if (!rawName) return '';
  return String(rawName).replace(/^\[[^\]]+\]\s*/, '').trim();
}

function handlePeriodicTileClick(agentId) {
  if (!AGENTS[agentId]) return;
  currentSelectedElementId = agentId;
  const inspector = document.getElementById('ptInspectorSlot');
  if (inspector) {
    document.querySelectorAll('#periodicPageContent .sc-pt-tile').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.agentId === agentId);
    });
    inspector.innerHTML = _renderPeriodicInspectorHtml(agentId);
    return;
  }
  openPeriodicTablePage(currentPeriodicFilter, currentSelectedElementId, false);
}

function setPeriodicFilter(filterGroup) {
  currentPeriodicFilter = (filterGroup && DEPARTMENTS[filterGroup]) ? filterGroup : 'all';
  document.querySelectorAll('#periodicPageContent .sc-pt-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filterId === currentPeriodicFilter);
  });
  const gridCol = document.getElementById('ptGridCol');
  if (gridCol) {
    gridCol.innerHTML = _renderPeriodicGridHtml();
    return;
  }
  openPeriodicTablePage(currentPeriodicFilter, currentSelectedElementId, false);
}

function _getPeriodicMeta(ag, fallbackColor) {
  return PERIODIC_AGENT_META[ag.id] || {
    code: '101',
    sym: cleanAgentName(ag.name).slice(0, 2),
    short: cleanAgentName(ag.name),
    group: ag.deptId,
    layer: 'Vertex AI ADK + A2A',
    layerColor: fallbackColor || '#2563eb',
    trigger: 'Event-Driven',
    trigIcon: '⚡'
  };
}

function _renderPeriodicInspectorHtml(agentId) {
  const deptList = Object.values(DEPARTMENTS);
  const ag = AGENTS[agentId] || Object.values(AGENTS)[0];
  if (!ag) return '';
  const dept = DEPARTMENTS[ag.deptId] || deptList[0];
  const meta = _getPeriodicMeta(ag, dept && dept.color);
  const sell = getAgentSellingMeta(ag, dept);
  const cls = getAgentBuildClassification(ag);
  const primaryPersona = (ag.personaId && PERSONAS[ag.personaId]) || sell.usedByPersonas[0] || null;
  const cleanName = cleanAgentName(ag.name);
  const liveUrl = _getLiveGeUrlForAgent(ag.id);
  const accent = ag.subPillarColor || (dept && dept.color) || '#059669';

  return `
    <div class="sc-mm-pane-anim">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:14px;">
        <span style="font-family:var(--font-mono); font-size:11.5px; font-weight:800; color:#047857; letter-spacing:0.06em;">
          A-${meta.code} · ${meta.sym}
        </span>
        ${liveUrl ? '<span class="sc-plive-pill" style="padding:3px 9px; font-size:10px;">LIVE</span>' : ''}
      </div>

      <div style="display:flex; align-items:flex-start; gap:14px; margin-bottom:16px;">
        ${renderAgentIconBadge(ag, 50, accent)}
        <div style="min-width:0;">
          <h2 style="font-family:'Google Sans Flex', var(--font-display); font-size:21px; font-weight:800; line-height:1.2; color:var(--text-primary); margin:0 0 4px;">
            ${cleanName}
          </h2>
          <div style="font-size:13px; font-weight:600; color:#0e7490;">
            ${ag.subPillarName || meta.subPillar || (dept && dept.name) || ''}
          </div>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:7px; margin-bottom:16px;">
        <span class="build-tier-badge ${cls.cssClass}">${cls.tier}</span>
        <span class="pt-side-tag">${meta.trigIcon} ${meta.trigger}</span>
        ${ag.badge ? `<span class="sc-assigned-kpi">✦ ${ag.badge}</span>` : ''}
      </div>

      <p style="font-size:14px; color:var(--text-secondary); line-height:1.6; margin:0 0 18px;">
        ${shortSentence(ag.solution || ag.shortDesc || getAgentStory(ag), 210)}
      </p>

      ${primaryPersona ? `
        <div style="margin-bottom:18px;">
          <div class="sc-mm-group-label" style="color:#b45309; margin-bottom:8px;">
            <span class="material-symbols-rounded" style="font-size:16px;">person</span>
            <span>Primary Human Persona</span>
          </div>
          <div class="sc-mm-persona-card" style="padding:14px 16px;" onclick="openPersonaPage('${primaryPersona.id}', true, event)">
            <div style="min-width:0;">
              <div style="font-family:'Google Sans Flex', var(--font-display); font-size:15px; font-weight:700; line-height:1.25;">${primaryPersona.name}</div>
              <div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px;">${primaryPersona.subPillarName || (dept && dept.name) || ''}</div>
            </div>
            <span style="color:#d97706; font-weight:800; font-size:16px;">&rarr;</span>
          </div>
        </div>
      ` : ''}

      <div style="display:flex; flex-direction:column; gap:10px; padding-top:16px; border-top:1px solid var(--border-subtle);">
        <button type="button" class="agent-plug-btn" style="width:100%; justify-content:center; padding:12px 16px; font-size:14px; border-radius:12px;" onclick="openAgentPage('${ag.id}', true, event)">
          <span>Open Agent Details</span>
          <span>&rarr;</span>
        </button>
        ${liveUrl ? `
          <a href="${liveUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; width:100%; text-decoration:none; padding:11px 16px; border-radius:12px; background:#059669; color:#ffffff; font:700 13.5px 'Google Sans Flex', var(--font-display);">
            <span>Open in Gemini Enterprise &#8599;</span>
          </a>
        ` : ''}
      </div>
    </div>
  `;
}

function _renderPeriodicGridHtml() {
  const deptList = Object.values(DEPARTMENTS);
  const visible = deptList.filter(d => currentPeriodicFilter === 'all' || d.id === currentPeriodicFilter);
  return visible.map((deptObj) => {
    const pIdx = deptList.findIndex(d => d.id === deptObj.id);
    const subPillars = deptObj.subPillars || [];
    const seen = new Set();
    let agCount = 0;
    subPillars.forEach(sp => (sp.items || []).forEach(it => {
      if (it.agentId && AGENTS[it.agentId] && !seen.has(it.agentId)) {
        seen.add(it.agentId);
        agCount++;
      }
    }));
    const col = deptObj.color || '#2563eb';
    const cleanPillarTitle = `0${pIdx + 1} · ${_formatCleanPillarLabel(deptObj)}`;
    return `
      <div class="sc-pt-pillar-card sc-mm-pane-anim" style="--pt-dom:${col};">
        <div class="sc-pt-pillar-head">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="width:12px; height:12px; border-radius:4px; background:${col}; flex-shrink:0;"></span>
            <h3 style="font-family:'Google Sans Flex', var(--font-display); font-size:18.5px; font-weight:800; color:var(--text-primary); margin:0;">
              ${cleanPillarTitle}
            </h3>
          </div>
          <span style="font-family:var(--font-mono); font-size:12px; font-weight:700; color:${col}; padding:4px 12px; border-radius:999px; background:${col}14; border:1px solid ${col}33;">
            ${subPillars.length} Sub-Pillars · ${agCount} Agents
          </span>
        </div>

        <div class="sc-pt-subs-grid">
          ${subPillars.map(sp => {
            const spSeen = new Set();
            const spItems = (sp.items || []).map(it => {
              const ag = it.agentId && AGENTS[it.agentId];
              if (!ag || spSeen.has(ag.id)) return null;
              spSeen.add(ag.id);
              return { ag, m: _getPeriodicMeta(ag, sp.color || col) };
            }).filter(Boolean);

            return `
              <div class="sc-pt-sub-box">
                <div class="sc-pt-sub-head">
                  <span style="display:inline-flex; align-items:center; gap:6px;">
                    <span class="material-symbols-rounded" style="font-size:16px;">account_tree</span>
                    <span>${sp.name}</span>
                  </span>
                  <span>${spItems.length}</span>
                </div>
                <div class="sc-pt-tiles">
                  ${spItems.map(({ ag, m }) => {
                    const isSel = ag.id === currentSelectedElementId;
                    const shortLabel = ((ag.canonicalName && ag.canonicalName !== cleanAgentName(ag.name)) ? cleanAgentName(ag.name) : cleanAgentName(m.short || ag.name)).replace(/\s+Agent$/i, '');
                    const isLive = Boolean(_getLiveGeUrlForAgent(ag.id));
                    return `
                      <button type="button" class="sc-pt-tile ${isSel ? 'active' : ''}" data-agent-id="${ag.id}" onclick="handlePeriodicTileClick('${ag.id}')" title="${cleanAgentName(ag.name)}">
                        <div class="sc-pt-tile-code">
                          <span>${m.code}</span>
                          <span style="display:inline-flex; align-items:center; gap:4px;">
                            ${isLive ? '<span style="width:6px; height:6px; border-radius:50%; background:#10b981; display:inline-block;"></span>' : ''}
                            <span>${m.trigIcon}</span>
                          </span>
                        </div>
                        <div class="sc-pt-tile-sym">${m.sym}</div>
                        <div class="sc-pt-tile-name">${shortLabel}</div>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function openPeriodicTablePage(filterGroup = 'all', selectedAgentId = null, pushState = true) {
  currentPeriodicFilter = filterGroup || 'all';
  if (currentPeriodicFilter !== 'all' && !DEPARTMENTS[currentPeriodicFilter]) {
    currentPeriodicFilter = 'all';
  }
  if (selectedAgentId && AGENTS[selectedAgentId]) {
    currentSelectedElementId = selectedAgentId;
  } else if (!AGENTS[currentSelectedElementId]) {
    const first = Object.values(AGENTS)[0];
    if (first) currentSelectedElementId = first.id;
  }
  if (pushState) {
    history.pushState({ page: 'periodic', filter: currentPeriodicFilter, agentId: currentSelectedElementId }, '', '#periodic');
  }

  const deptList = Object.values(DEPARTMENTS);
  const totalPillarsCount = deptList.length;
  const totalSubPillarsCount = deptList.reduce((acc, d) => acc + ((d.subPillars || []).length), 0);
  const totalAgentsCount = Object.keys(AGENTS).length;

  const container = document.getElementById('periodicPageContent');
  if (!container) return;

  container.innerHTML = `
    <div class="sc-pt-wrap">
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
        <button type="button" class="back-btn" onclick="goHome()">&larr; Back to Portal</button>
        <div class="sc-mm-legend">
          <span class="sc-mm-leg-chip" style="--leg-bg:#eff6ff; --leg-bdr:rgba(37,99,235,0.28); --leg-fg:#1d4ed8;">
            <span class="material-symbols-rounded" style="font-size:15px;">layers</span> Pillar
          </span>
          <span class="sc-mm-leg-chip" style="--leg-bg:#ecfeff; --leg-bdr:rgba(8,145,178,0.28); --leg-fg:#0e7490;">
            <span class="material-symbols-rounded" style="font-size:15px;">account_tree</span> Sub-Pillar
          </span>
          <span class="sc-mm-leg-chip" style="--leg-bg:#fffbeb; --leg-bdr:rgba(217,119,6,0.34); --leg-fg:#b45309;">
            <span class="material-symbols-rounded" style="font-size:15px;">person</span> Human Persona
          </span>
          <span class="sc-mm-leg-chip" style="--leg-bg:#ecfdf5; --leg-bdr:rgba(5,150,105,0.34); --leg-fg:#047857;">
            <span class="material-symbols-rounded" style="font-size:15px;">smart_toy</span> Live AI Agent
          </span>
          <button type="button" class="switch-pill" style="font-weight:700; border-color:rgba(37,99,235,0.35); color:#2563eb;" onclick="openMindMapPage('mindmap', null, null, true)">
            Mind Map &rarr;
          </button>
        </div>
      </div>

      <div class="sc-mm-header">
        <div>
          <h1 style="font-family:'Google Sans Flex', var(--font-display); font-size:clamp(28px, 3vw, 38px); font-weight:800; letter-spacing:-0.025em; margin:0 0 6px;">
            Periodic Table of Supply Chain AI Agents
          </h1>
          <p style="font-size:15.5px; color:var(--text-secondary); margin:0;">
            <strong>${totalPillarsCount} Pillars</strong> &rarr; <strong>${totalSubPillarsCount} Sub-Pillars</strong> &rarr; <strong>${totalAgentsCount} AI Agents</strong>. Select any tile to inspect in place, or open the full Agent page.
          </p>
        </div>
      </div>

      <div class="sc-pt-tabs">
        <button type="button" class="sc-pt-tab ${currentPeriodicFilter === 'all' ? 'active' : ''}" data-filter-id="all" onclick="setPeriodicFilter('all')">
          <span>All Pillars</span>
          <span class="sc-pt-tab-cnt">${totalAgentsCount}</span>
        </button>
        ${deptList.map(d => {
          const seen = new Set();
          (d.subPillars || []).forEach(sp => (sp.items || []).forEach(it => {
            if (it.agentId && AGENTS[it.agentId]) seen.add(it.agentId);
          }));
          return `
            <button type="button" class="sc-pt-tab ${currentPeriodicFilter === d.id ? 'active' : ''}" data-filter-id="${d.id}" onclick="setPeriodicFilter('${d.id}')">
              <span>${formatShortPillarTab(d)}</span>
              <span class="sc-pt-tab-cnt">${seen.size}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="sc-pt-layout">
        <div id="ptGridCol" class="sc-pt-grid-col">
          ${_renderPeriodicGridHtml()}
        </div>
        <aside id="ptInspectorSlot" class="sc-pt-inspector">
          ${_renderPeriodicInspectorHtml(currentSelectedElementId)}
        </aside>
      </div>
    </div>
  `;

  hydrateAssets();
  showActivePage('pagePeriodic');
}
