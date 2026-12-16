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
  currentSelectedElementId = agentId;
  if (currentExpandedInlineId === agentId) {
    currentExpandedInlineId = null;
  } else {
    currentExpandedInlineId = agentId;
  }
  openPeriodicTablePage(currentPeriodicFilter, currentSelectedElementId, false);
}

function openPeriodicTablePage(filterGroup = 'all', selectedAgentId = null, pushState = true) {
  currentPeriodicFilter = filterGroup || 'all';
  if (currentPeriodicFilter !== 'all' && !DEPARTMENTS[currentPeriodicFilter]) {
    currentPeriodicFilter = 'all';
  }
  if (selectedAgentId && AGENTS[selectedAgentId]) {
    currentSelectedElementId = selectedAgentId;
  }
  if (pushState) {
    history.pushState({ page: 'periodic', filter: currentPeriodicFilter, agentId: currentSelectedElementId }, '', '#periodic');
  }

  const deptList = Object.values(DEPARTMENTS);
  const dynamicGroups = deptList.map(d => {
    const spList = d.subPillars || [];
    const agCount = spList.reduce((acc, sp) => acc + ((sp.items || []).filter(it => AGENTS[it.agentId]).length), 0);
    const shortTab = formatShortPillarTab(d);
    return {
      id: d.id,
      name: d.name,
      scorBadge: d.scorBadge || '',
      shortTab,
      color: d.color || '#2563eb',
      count: agCount,
      deptObj: d
    };
  });

  const totalPillarsCount = dynamicGroups.length;
  const totalSubPillarsCount = deptList.reduce((acc, d) => acc + ((d.subPillars || []).length), 0);
  const totalAgentsCount = Object.keys(AGENTS).length;

  const selAg = AGENTS[currentSelectedElementId] || Object.values(AGENTS)[0];
  const selMeta = PERIODIC_AGENT_META[selAg.id] || {
    code: '101', sym: 'Ds', short: cleanAgentName(selAg.name), group: selAg.deptId,
    layer: 'Vertex AI ADK + A2A', layerColor: '#3b82f6', trigger: 'Event-Driven', trigIcon: '⚡'
  };
  const selDept = DEPARTMENTS[selAg.deptId] || deptList[0];
  const selGrp = dynamicGroups.find(g => g.id === selDept.id) || dynamicGroups[0];
  const selSell = getAgentSellingMeta(selAg, selDept);
  const selCls = getAgentBuildClassification(selAg);
  const selPrimaryPersona = (selAg.personaId && PERSONAS[selAg.personaId]) || selSell.usedByPersonas[0] || Object.values(PERSONAS)[0];
  const selCleanName = cleanAgentName(selAg.name);

  const renderInlineExpansionCard = (ag, meta, grpColor) => {
    const d = DEPARTMENTS[ag.deptId] || selDept;
    const cls = getAgentBuildClassification(ag);
    const pOwner = (ag.personaId && PERSONAS[ag.personaId]) || getAgentSellingMeta(ag, d).usedByPersonas[0];
    const cName = cleanAgentName(ag.name);
    return `
      <div class="pt-inline-expand" style="--exp-color:${grpColor};">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:16px; padding-bottom:14px; border-bottom:1px solid var(--border-subtle); margin-bottom:16px;">
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
              <span style="font-family:var(--font-mono); font-size:12px; font-weight:800; padding:3px 9px; border-radius:6px; background:${grpColor}22; border:1px solid ${grpColor}; color:var(--text-primary);">
                A-${meta.code} · ${meta.sym}
              </span>
              <span class="build-tier-badge ${cls.cssClass}">${cls.tier}</span>
              <span class="pt-side-tag">${meta.trigIcon} ${meta.trigger}</span>
            </div>
            <h3 style="font-family:var(--font-display); font-size:21px; font-weight:800; color:var(--text-primary); margin-bottom:2px;">
              ${cName}
            </h3>
            <div style="font-size:13.5px; color:var(--text-secondary); font-weight:600;">
              ${ag.subPillarName || meta.subPillar || d.name}
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            ${pOwner ? `
              <button type="button" class="switch-pill" style="border-color:${grpColor}; color:${grpColor}; font-weight:700;" onclick="openPersonaPage('${pOwner.id}', true, event)">
                ${renderInlinePersonaSvg(pOwner, 15, grpColor)} ${pOwner.name} &rarr;
              </button>
            ` : ''}
            <button type="button" class="agent-plug-btn" style="padding:9px 16px; font-size:13px;" onclick="openAgentPage('${ag.id}', true, event)">
              <span>Open ${cName}</span>
              <span>&rarr;</span>
            </button>
            <button type="button" class="switch-pill" onclick="currentExpandedInlineId = null; openPeriodicTablePage('${currentPeriodicFilter}', '${ag.id}', false)">
              ✕
            </button>
          </div>
        </div>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
          <div style="padding:14px 16px; border-radius:12px; background:rgba(239,68,68,0.06); border:1px solid rgba(239,68,68,0.22);">
            <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.07em; color:#ef4444; margin-bottom:4px;">
              ✕ Manual Bottleneck
            </div>
            <p style="font-size:13.5px; color:var(--text-primary); line-height:1.55; margin:0;">${shortSentence(ag.problem, 175)}</p>
          </div>
          <div style="padding:14px 16px; border-radius:12px; background:rgba(59,130,246,0.06); border:1px solid rgba(59,130,246,0.22);">
            <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.07em; color:#3b82f6; margin-bottom:4px;">
              ✦ AI Solution
            </div>
            <p style="font-size:13.5px; color:var(--text-primary); line-height:1.55; margin:0;">${shortSentence(ag.solution, 175)}</p>
          </div>
          <div style="padding:14px 16px; border-radius:12px; background:rgba(16,185,129,0.06); border:1px solid rgba(16,185,129,0.22);">
            <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.07em; color:#10b981; margin-bottom:4px;">
              ⚡ Quantified Outcome
            </div>
            <p style="font-size:13.5px; color:var(--text-primary); line-height:1.55; margin:0;">${shortSentence(ag.outcome, 175)}</p>
          </div>
        </div>
      </div>
    `;
  };

  const visibleGroups = dynamicGroups.filter(g => currentPeriodicFilter === 'all' || g.id === currentPeriodicFilter);
  const leftColumnHtml = visibleGroups.map(grp => {
    const deptObj = grp.deptObj;
    const subPillars = (deptObj && deptObj.subPillars) || [];
    const grpAgents = [];
    subPillars.forEach(sp => {
      (sp.items || []).forEach(it => {
        if (AGENTS[it.agentId]) {
          const m = PERIODIC_AGENT_META[it.agentId] || { code: '101', sym: 'Ai', short: cleanAgentName(AGENTS[it.agentId].name), layerColor: grp.color, trigIcon: '⚡', layer: 'Vertex AI ADK', trigger: 'Event-Driven' };
          grpAgents.push({ ag: AGENTS[it.agentId], m });
        }
      });
    });
    const expandedItem = grpAgents.find(x => x.ag.id === currentExpandedInlineId);
    const cleanPillarTitle = deptObj.scorBadge ? `${deptObj.scorBadge} · ${deptObj.name}` : deptObj.name;

    return `
      <div class="pt-pillar-card" style="--dom-color:${grp.color};">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:6px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="pt-domain-swatch" style="--dom-color:${grp.color}; width:12px; height:12px; border-radius:3px;"></span>
            <span style="font-family:var(--font-display); font-size:16.5px; font-weight:800; color:var(--text-primary); letter-spacing:-0.01em;">
              ${cleanPillarTitle}
            </span>
          </div>
          <span style="font-family:var(--font-mono); font-size:11.5px; font-weight:700; color:${grp.color}; padding:3px 10px; border-radius:999px; background:${grp.color}16; border:1px solid ${grp.color}38;">
            ${subPillars.length} Sub-Pillars · ${grpAgents.length} Agents
          </span>
        </div>

        <div class="pt-subpillars-grid">
          ${subPillars.map(sp => {
            const spItems = (sp.items || []).map(it => {
              const ag = AGENTS[it.agentId];
              const m = PERIODIC_AGENT_META[it.agentId] || { code: '101', sym: 'Ai', short: cleanAgentName(it.agentName), layerColor: sp.color || grp.color, trigIcon: '⚡', layer: 'Vertex AI ADK', trigger: 'Event-Driven' };
              return { ag, m, it };
            }).filter(x => x.ag);

            return `
              <div class="pt-subpillar-group" style="--sp-color:${sp.color || grp.color};">
                <div class="pt-subpillar-title">
                  <span style="display:inline-flex;align-items:center;gap:6px;">${renderSubPillarSvg(sp, 15, sp.color || grp.color)} ${sp.name}</span>
                  <span style="font-family:var(--font-mono); font-size:11px; color:${sp.color || grp.color};">${spItems.length}</span>
                </div>
                <div class="pt-subpillar-tiles">
                  ${spItems.map(({ ag, m }) => {
                    const isSel = ag.id === selAg.id;
                    const shortLabel = ((ag.canonicalName && ag.canonicalName !== cleanAgentName(ag.name)) ? cleanAgentName(ag.name) : cleanAgentName(m.short || ag.name)).replace(/\s+Agent$/i, '');
                    return `
                      <div class="pt-tile ${isSel ? 'active' : ''}"
                           style="--tile-color:${sp.color || grp.color}; --dot-color:${m.layerColor};"
                           onclick="handlePeriodicTileClick('${ag.id}')">
                        <div class="pt-tile-top">
                          <span>${m.code}</span>
                          <span class="pt-tile-trig" title="${m.trigger}">${m.trigIcon}</span>
                        </div>
                        <div class="pt-tile-sym">${m.sym}</div>
                        <div class="pt-tile-title" title="${cleanAgentName(ag.name)}">${shortLabel}</div>
                        <div class="pt-tile-dot" title="${m.layer}"></div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        ${expandedItem ? renderInlineExpansionCard(expandedItem.ag, expandedItem.m, grp.color) : ''}
      </div>
    `;
  }).join('');

  const container = document.getElementById('periodicPageContent');
  container.innerHTML = `
    <div class="subpage-top-bar">
      <button type="button" class="back-btn" onclick="goToOrgChart()">
        <span>&larr;</span>
        <span>Back to ${totalPillarsCount} Pillars</span>
      </button>
      <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-left:auto;">
        <button type="button" class="switch-pill" style="border-color:rgba(16,185,129,0.45); color:#10b981; font-weight:700;" onclick="openMindMapPage('mindmap', null, null, true)">
          🧠 Switch to Neural Mind Map &rarr;
        </button>
      </div>
    </div>

    <!-- Clean Header -->
    <div style="display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:16px; padding-bottom: 16px; border-bottom: 1px solid var(--border-subtle); margin-bottom: 18px;">
      <div>
        <h1 style="font-family:var(--font-display); font-size:clamp(28px, 3vw, 38px); font-weight:800; letter-spacing:-0.025em; color:var(--text-primary); margin-bottom:4px;">
          The Periodic Table of Supply Chain AI Agents
        </h1>
        <p style="font-size:14.5px; color:var(--text-secondary); margin:0;">
          <strong>${totalPillarsCount} Operating Pillars</strong> &rarr; <strong>${totalSubPillarsCount} Sub-Pillars</strong> &rarr; <strong>${totalAgentsCount} AI Agents</strong>. Click any tile to inspect its Persona and open the Agent Studio.
        </p>
      </div>
      <div class="pt-stat-badges">
        <div class="pt-stat-badge"><strong>${totalPillarsCount}</strong>pillars</div>
        <div class="pt-stat-badge"><strong>${totalSubPillarsCount}</strong>sub-pillars</div>
        <div class="pt-stat-badge"><strong>${totalAgentsCount}</strong>agents</div>
      </div>
    </div>

    <!-- Clean Pillar Filter Tabs -->
    <div class="pt-top-tabs" style="margin-bottom:20px;">
      <button type="button" class="pt-tab-btn ${currentPeriodicFilter === 'all' ? 'active' : ''}"
              onclick="currentExpandedInlineId = null; openPeriodicTablePage('all', '${selAg.id}', false)">
        <span>All Pillars</span>
        <span class="pt-tab-count">${totalAgentsCount}</span>
      </button>
      ${dynamicGroups.map(g => `
        <button type="button" class="pt-tab-btn ${currentPeriodicFilter === g.id ? 'active' : ''}"
                onclick="currentExpandedInlineId = null; openPeriodicTablePage('${g.id}', '${selAg.id}', false)">
          <span>${g.shortTab}</span>
          <span class="pt-tab-count">${g.count}</span>
        </button>
      `).join('')}
    </div>

    <!-- Main 2-Column Layout: Left Structured Sub-Pillar Periodic Table + Right Sticky Inspector -->
    <div class="pt-main-layout">
      <div>
        ${leftColumnHtml}
      </div>

      <aside class="pt-sidebar">
        <div class="pt-side-card" style="border-top: 4px solid ${selGrp.color};">
          <div style="display:flex; align-items:flex-start; gap:14px; margin-bottom:14px;">
            ${renderAgentIconBadge(selAg, 46, selAg.subPillarColor || selGrp.color)}
            <div>
              <div style="font-family:var(--font-mono); font-size:11.5px; font-weight:800; color:${selGrp.color};">
                A-${selMeta.code} · ${selAg.subPillarName || selMeta.subPillar || selDept.name}
              </div>
              <div style="font-family:var(--font-display); font-size:18px; font-weight:800; color:var(--text-primary); line-height:1.25; margin-top:2px;">
                ${selCleanName}
              </div>
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px;">
            <span class="build-tier-badge ${selCls.cssClass}">${selCls.tier}</span>
            <span class="pt-side-tag">${selMeta.trigIcon} ${selMeta.trigger}</span>
            <button type="button" class="sc-impact-pill-link" style="font-size:11.5px; padding:4px 10px;" onclick="openProofForAgent('${selAg.id}', event)" title="View supporting case study &amp; benchmark">✦ ${selAg.badge} <span class="sc-impact-cue">&#8599;</span></button>
          </div>

          <p style="font-size:13.5px; color:var(--text-secondary); line-height:1.58; margin-bottom:14px;">
            ${shortSentence(selAg.solution || selAg.shortDesc, 155)}
          </p>

          ${selPrimaryPersona ? `
            <div style="padding:12px 14px; border-radius:12px; background:var(--bg-elevated); border:1px solid var(--border-subtle); border-left:4px solid ${selGrp.color}; margin-bottom:14px; display:flex; align-items:center; justify-content:space-between; gap:8px; cursor:pointer;" onclick="openPersonaPage('${selPrimaryPersona.id}', true, event)">
              <div>
                <div style="display:flex; align-items:center; gap:8px; font-size:14px; font-weight:800; color:var(--text-primary);">
                  ${renderInlinePersonaSvg(selPrimaryPersona, 16, selGrp.color)}
                  <span>${selPrimaryPersona.name}</span>
                </div>
                <div style="font-size:12px; color:var(--text-secondary); margin-top:2px;">
                  ${selPrimaryPersona.subPillarName || selDept.name}
                </div>
              </div>
              <span style="font-size:12.5px; font-weight:800; color:${selGrp.color};">&rarr;</span>
            </div>
          ` : ''}

          <div style="display:flex; flex-direction:column; gap:10px; padding-top:12px; border-top:1px solid var(--border-subtle);">
            <button type="button" class="agent-plug-btn" style="width:100%; justify-content:center; padding:10px 14px; font-size:13px;" onclick="openAgentPage('${selAg.id}', true, event)">
              <span>Open ${selCleanName}</span>
              <span>&rarr;</span>
            </button>
          </div>
        </div>

        <!-- Compact Legend Box -->
        <div class="pt-legend-box">
          <div>
            <div class="pt-legend-title">BUILD TIERS &amp; STACK</div>
            <div class="pt-legend-list">
              <div class="pt-legend-row">
                <span style="display:inline-flex; align-items:center; gap:8px;"><span class="pt-tile-dot" style="--dot-color:#10b981;"></span>Low-Code · Gemini Studio</span>
              </div>
              <div class="pt-legend-row">
                <span style="display:inline-flex; align-items:center; gap:8px;"><span class="pt-tile-dot" style="--dot-color:#3b82f6;"></span>Hybrid · ADK + Cloud Run</span>
              </div>
              <div class="pt-legend-row">
                <span style="display:inline-flex; align-items:center; gap:8px;"><span class="pt-tile-dot" style="--dot-color:#f59e0b;"></span>High-Code · ADK + OR-Tools</span>
              </div>
            </div>
          </div>

          <div>
            <div class="pt-legend-title">TRIGGERS</div>
            <div class="pt-legend-list">
              <div class="pt-legend-row"><span>⚡ Event-Driven</span></div>
              <div class="pt-legend-row"><span>💬 Chat-Initiated</span></div>
              <div class="pt-legend-row"><span>🛡️ Scheduled / Guardrail</span></div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  `;

  hydrateAssets();
  showActivePage('pagePeriodic');
}
