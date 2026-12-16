// GM3E Clean 3-Column Mind Map with Live Animated SVG Flow Lines

/* =========================================================================
   PAGE 8: FULL-SCREEN NEURAL MIND MAP (HARMONIZED PALETTE + KEY ACTIONS ON TOP)
   ========================================================================= */
let currentMindMapMode = 'mindmap'; // 'mindmap' | 'flowchart'
let currentMindMapDeptId = 'demand_sop';
let currentMindMapSubPillarId = 'demand_forecasting';
let currentMindMapAgentId = 'demand_sensing_agent';
let currentMindMapPersonaId = 'demand_planner_forecaster';
let currentFlowStepIdx = 0;

function selectMindMapDept(deptId) {
  if (!DEPARTMENTS[deptId]) return;
  currentMindMapDeptId = deptId;
  const d = DEPARTMENTS[deptId];
  if (d && d.subPillars && d.subPillars.length > 0) {
    const sp = d.subPillars[0];
    currentMindMapSubPillarId = sp.id;
    currentMindMapAgentId = null;
    currentMindMapPersonaId = null;
  }
  if (document.getElementById('mmBoardRoot')) {
    _syncMindMapColumns(true);
    return;
  }
  openMindMapPage('mindmap', currentMindMapDeptId, null, false);
}

function selectMindMapSubPillar(subPillarId) {
  const prevDeptId = currentMindMapDeptId;
  currentMindMapSubPillarId = subPillarId;
  currentMindMapAgentId = null;
  currentMindMapPersonaId = null;
  for (const d of Object.values(DEPARTMENTS)) {
    const sp = (d.subPillars || []).find(s => s.id === subPillarId);
    if (sp) {
      currentMindMapDeptId = d.id;
      break;
    }
  }
  if (document.getElementById('mmBoardRoot')) {
    _syncMindMapColumns(prevDeptId !== currentMindMapDeptId);
    return;
  }
  openMindMapPage('mindmap', currentMindMapDeptId, null, false);
}

function selectMindMapPersona(personaId) {
  currentMindMapPersonaId = (currentMindMapPersonaId === personaId) ? null : personaId;
  currentMindMapAgentId = null;
  if (document.getElementById('mmColDetails')) {
    _renderMindMapDetailsOnly(false);
    return;
  }
  openMindMapPage('mindmap', currentMindMapDeptId, null, false);
}

function selectMindMapAgent(agentId) {
  currentMindMapAgentId = (currentMindMapAgentId === agentId) ? null : agentId;
  currentMindMapPersonaId = null;
  if (document.getElementById('mmColDetails')) {
    _renderMindMapDetailsOnly(false);
    return;
  }
  openMindMapPage('mindmap', currentMindMapDeptId, null, false);
}

function _drawMindMapFlowLines() {
  const board = document.getElementById('mmBoardRoot');
  const svg = document.getElementById('mmFlowSvg');
  if (!board || !svg) return;
  if (window.innerWidth <= 1080) { svg.innerHTML = ''; return; }

  const bRect = board.getBoundingClientRect();
  const actPillar = board.querySelector('.sc-mm-pillar-btn.active');
  const actSp = board.querySelector('.sc-mm-sp-btn.active');
  const col3 = document.getElementById('mmColDetails');
  if (!actPillar || !actSp || !col3) { svg.innerHTML = ''; return; }

  const pRect = actPillar.getBoundingClientRect();
  const sRect = actSp.getBoundingClientRect();
  const c3Rect = col3.getBoundingClientRect();

  // Path 1: Active Pillar right-center -> Active Sub-Pillar left-center
  const x1 = pRect.right - bRect.left;
  const y1 = pRect.top + pRect.height / 2 - bRect.top;
  const x2 = sRect.left - bRect.left;
  const y2 = sRect.top + sRect.height / 2 - bRect.top;
  const cx1 = x1 + (x2 - x1) * 0.52;
  const d1 = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx1.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;

  // Path 2: Active Sub-Pillar right-center -> Column 3 left edge (aligned near Sub-Pillar or top of Col 3)
  const x3 = sRect.right - bRect.left;
  const y3 = sRect.top + sRect.height / 2 - bRect.top;
  const x4 = c3Rect.left - bRect.left;
  const y4 = Math.min(Math.max(y3, (c3Rect.top - bRect.top) + 46), (c3Rect.bottom - bRect.top) - 46);
  const cx2 = x3 + (x4 - x3) * 0.52;
  const d2 = `M ${x3.toFixed(1)} ${y3.toFixed(1)} C ${cx2.toFixed(1)} ${y3.toFixed(1)}, ${cx2.toFixed(1)} ${y4.toFixed(1)}, ${x4.toFixed(1)} ${y4.toFixed(1)}`;

  svg.innerHTML = `
    <path class="sc-mm-flow-path" d="${d1}" stroke="#2563eb" stroke-width="2.8" stroke-opacity="0.88" />
    <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4" fill="#2563eb" />
    <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4" fill="#0891b2" />
    <circle r="4.2" fill="#2563eb">
      <animateMotion dur="1.4s" repeatCount="indefinite" path="${d1}" />
    </circle>

    <path class="sc-mm-flow-path" d="${d2}" stroke="#0891b2" stroke-width="3" stroke-opacity="0.92" />
    <circle cx="${x3.toFixed(1)}" cy="${y3.toFixed(1)}" r="4" fill="#0891b2" />
    <circle cx="${x4.toFixed(1)}" cy="${y4.toFixed(1)}" r="4.5" fill="#059669" />
    <circle r="4.5" fill="#059669">
      <animateMotion dur="1.2s" repeatCount="indefinite" path="${d2}" />
    </circle>
  `;
}

function _renderMindMapDetailsOnly(animatePane = true) {
  const col3 = document.getElementById('mmColDetails');
  const activeDept = DEPARTMENTS[currentMindMapDeptId];
  if (!col3 || !activeDept) return;
  const deptSubPillars = activeDept.subPillars || [];
  const activeSubPillar = deptSubPillars.find(s => s.id === currentMindMapSubPillarId) || deptSubPillars[0] || null;
  if (activeSubPillar) currentMindMapSubPillarId = activeSubPillar.id;

  const spItems = (activeSubPillar && Array.isArray(activeSubPillar.items)) ? activeSubPillar.items : [];
  const uniquePersonas = [];
  const seenP = new Set();
  const uniqueAgents = [];
  const seenA = new Set();
  spItems.forEach(it => {
    if (it.personaId && PERSONAS[it.personaId] && !seenP.has(it.personaId)) {
      seenP.add(it.personaId);
      uniquePersonas.push(PERSONAS[it.personaId]);
    }
    if (it.agentId && AGENTS[it.agentId] && !seenA.has(it.agentId)) {
      seenA.add(it.agentId);
      uniqueAgents.push(AGENTS[it.agentId]);
    }
  });
  if (!uniquePersonas.length) {
    Object.values(PERSONAS).filter(p => p.deptId === activeDept.id).slice(0, 4).forEach(p => uniquePersonas.push(p));
  }
  if (!uniqueAgents.length) {
    Object.values(AGENTS).filter(a => a.deptId === activeDept.id).slice(0, 6).forEach(a => uniqueAgents.push(a));
  }

  col3.innerHTML = `
    <div class="${animatePane ? 'sc-mm-pane-anim' : ''}">
      <div class="sc-mm-col-head">
        <span class="sc-mm-col-kicker" style="color:var(--text-primary);">
          3 · ${activeSubPillar ? activeSubPillar.name : _formatCleanPillarLabel(activeDept)}
        </span>
        <span style="font-size:11.5px; font-weight:600; color:var(--text-muted);">
          ${uniquePersonas.length} Personas · ${uniqueAgents.length} Agents
        </span>
      </div>

      <div class="sc-mm-group-label" style="color:#b45309;">
        <span class="material-symbols-rounded" style="font-size:16px;">person</span>
        <span>Human Personas (${uniquePersonas.length})</span>
      </div>
      <div class="sc-mm-personas-row">
        ${uniquePersonas.map(p => {
          const isFocused = currentMindMapPersonaId === p.id;
          const summary = (typeof getPersonaStory === 'function' ? getPersonaStory(p) : (p.roleOverview || p.summary || '')).slice(0, 170);
          return `
            <div class="sc-mm-persona-card ${isFocused ? 'is-focused' : ''}" style="flex-direction:column; align-items:stretch;" onclick="selectMindMapPersona('${p.id}')">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
                <div style="min-width:0;">
                  <div style="font-family:var(--font-mono); font-size:11px; font-weight:800; color:#b45309; letter-spacing:0.05em;">HUMAN ROLE</div>
                  <div style="font-family:'Google Sans Flex', var(--font-display); font-size:16px; font-weight:700; line-height:1.28; margin-top:3px;">${p.name}</div>
                </div>
                <span style="color:#d97706; font-weight:800; font-size:14px;">${isFocused ? '▾' : '▸'}</span>
              </div>
              ${isFocused ? `
                <div class="sc-mm-inline-detail">
                  <div>${summary || 'Supply Chain decision owner operating with Gemini Enterprise AI agents.'}</div>
                  <div style="margin-top:8px;">
                    <button type="button" class="switch-pill" style="padding:4px 11px; font-size:11.5px; background:#d97706; color:#fff; border-color:#d97706;" onclick="event.stopPropagation(); openPersonaPage('${p.id}', true, event)">
                      Open Persona Journey &rarr;
                    </button>
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div class="sc-mm-group-label" style="color:#047857;">
        <span class="material-symbols-rounded" style="font-size:16px;">smart_toy</span>
        <span>AI Agents (${uniqueAgents.length})</span>
      </div>
      <div class="sc-mm-agents-grid">
        ${uniqueAgents.map(ag => {
          const liveUrl = _getLiveGeUrlForAgent(ag.id);
          const isFocused = currentMindMapAgentId === ag.id;
          const agStory = (typeof getAgentStory === 'function' ? getAgentStory(ag) : (ag.shortDesc || ag.solution || '')).slice(0, 210);
          return `
            <div class="sc-mm-agent-card ${isFocused ? 'is-focused' : ''}" onclick="selectMindMapAgent('${ag.id}')">
              <div>
                <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:6px;">
                  <span style="font-family:var(--font-mono); font-size:11px; font-weight:800; color:#047857; letter-spacing:0.05em;">AI AGENT</span>
                  ${liveUrl ? '<span class="sc-plive-pill" style="padding:3px 9px; font-size:10.5px;">LIVE</span>' : ''}
                </div>
                <div style="font-family:'Google Sans Flex', var(--font-display); font-size:17.5px; font-weight:800; line-height:1.28;">${cleanAgentName(ag.name)}</div>
                ${ag.badge ? `<div style="font-size:13px; color:var(--text-secondary); margin-top:5px;">${ag.badge}</div>` : ''}
                ${isFocused ? `
                  <div class="sc-mm-inline-detail">
                    <div>${agStory || 'Autonomous Gemini Enterprise agent grounded in live supply chain telemetry.'}</div>
                  </div>
                ` : ''}
              </div>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <button type="button" style="background:none; border:none; padding:0; cursor:pointer; font-size:13.5px; font-weight:700; color:#047857;" onclick="event.stopPropagation(); openAgentPage('${ag.id}', true, event)">
                  ${isFocused ? 'Open Agent Page &rarr;' : 'Open Agent &rarr;'}
                </button>
                ${liveUrl ? `<a href="${liveUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();" style="margin-left:auto; text-decoration:none; font-size:12.5px; font-weight:700; padding:6px 13px; border-radius:999px; background:#059669; color:#ffffff;">Open in GE ↗</a>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  requestAnimationFrame(_drawMindMapFlowLines);
}

function _syncMindMapColumns(rebuildSubPillars) {
  const board = document.getElementById('mmBoardRoot');
  const activeDept = DEPARTMENTS[currentMindMapDeptId];
  if (!board || !activeDept) return;
  const deptSubPillars = activeDept.subPillars || [];
  const activeSubPillar = deptSubPillars.find(s => s.id === currentMindMapSubPillarId) || deptSubPillars[0] || null;
  if (activeSubPillar) currentMindMapSubPillarId = activeSubPillar.id;

  // 1. Column 1 (Pillars) stays completely stationary — just toggle .active
  board.querySelectorAll('.sc-mm-pillar-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.deptId === activeDept.id);
  });

  // 2. Column 2 (Sub-Pillars) — only re-render if Pillar changed; otherwise just toggle .active!
  const spCol = document.getElementById('mmColSubPillars');
  if (spCol) {
    if (rebuildSubPillars) {
      spCol.innerHTML = `
        <div class="sc-mm-pane-anim" style="display:flex; flex-direction:column; gap:8px;">
          <div class="sc-mm-col-head">
            <span class="sc-mm-col-kicker" style="color:#0891b2;">
              <span class="material-symbols-rounded" style="font-size:16px;">account_tree</span> 2 · Sub-Pillars (${deptSubPillars.length})
            </span>
          </div>
          ${deptSubPillars.map(sp => `
            <button type="button" class="sc-mm-sp-btn ${activeSubPillar && sp.id === activeSubPillar.id ? 'active' : ''}" data-sp-id="${sp.id}" onclick="selectMindMapSubPillar('${sp.id}')">
              <div style="font-family:'Google Sans Flex', var(--font-display); font-size:15.5px; font-weight:700; line-height:1.3;">${sp.name}</div>
              <span style="font-family:var(--font-mono); font-size:12px; font-weight:700; opacity:0.8;">${(sp.items || []).length}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else {
      spCol.querySelectorAll('.sc-mm-sp-btn').forEach(btn => {
        btn.classList.toggle('active', activeSubPillar && btn.dataset.spId === activeSubPillar.id);
      });
    }
  }

  // 3. Column 3 (Personas & Agents) — smooth in-place cross-fade
  _renderMindMapDetailsOnly(true);
}

if (!window._mmResizeBound) {
  window._mmResizeBound = true;
  window.addEventListener('resize', () => {
    if (document.getElementById('mmBoardRoot')) _drawMindMapFlowLines();
  });
}

function openMindMapPage(mode = 'mindmap', deptId = null, subPillarOrPersonaId = null, pushState = true) {
  if (typeof subPillarOrPersonaId === 'boolean') {
    pushState = subPillarOrPersonaId;
    subPillarOrPersonaId = null;
  }
  const deptList = Object.values(DEPARTMENTS);
  if (!deptList.length) return;
  if (!DEPARTMENTS[currentMindMapDeptId]) currentMindMapDeptId = deptList[0].id;
  if (deptId && DEPARTMENTS[deptId]) currentMindMapDeptId = deptId;

  const activeDept = DEPARTMENTS[currentMindMapDeptId] || deptList[0];
  const deptSubPillars = activeDept.subPillars || [];
  if (subPillarOrPersonaId) {
    if (PERSONAS[subPillarOrPersonaId]) {
      currentMindMapDeptId = PERSONAS[subPillarOrPersonaId].deptId || currentMindMapDeptId;
      currentMindMapSubPillarId = PERSONAS[subPillarOrPersonaId].subPillarId || currentMindMapSubPillarId;
    } else if (deptSubPillars.some(s => s.id === subPillarOrPersonaId)) {
      currentMindMapSubPillarId = subPillarOrPersonaId;
    }
  }
  const activeSubPillar = deptSubPillars.find(s => s.id === currentMindMapSubPillarId) || deptSubPillars[0] || null;
  if (activeSubPillar) currentMindMapSubPillarId = activeSubPillar.id;
  currentMindMapAgentId = null;
  currentMindMapPersonaId = null;

  if (pushState) {
    history.pushState({ page: 'mindmap', dept: currentMindMapDeptId, sp: currentMindMapSubPillarId }, '', '#mindmap');
  }

  const container = document.getElementById('mindMapPageContent');
  if (!container) return;

  const twinSig = deptList.map(d => d.id).join('|');
  const existingBoard = document.getElementById('mmBoardRoot');
  if (existingBoard && existingBoard.dataset.twinSig === twinSig) {
    showActivePage('pageMindMap');
    _syncMindMapColumns(true);
    return;
  }

  container.innerHTML = `
    <div class="sc-mm-wrap">
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:18px;">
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
        </div>
      </div>

      <div class="sc-mm-header">
        <div>
          <h1 style="font-family:'Google Sans Flex', var(--font-display); font-size:clamp(28px, 3vw, 38px); font-weight:800; letter-spacing:-0.025em; margin:0 0 6px;">
            Supply Chain Mind Map
          </h1>
          <p style="font-size:15.5px; color:var(--text-secondary); margin:0;">
            Click any <strong>Pillar</strong> &rarr; <strong>Sub-Pillar</strong> &rarr; <strong>Persona / AI Agent</strong> to expand in place.
          </p>
        </div>
      </div>

      <div id="mmBoardRoot" class="sc-mm-board" data-twin-sig="${twinSig}">
        <svg id="mmFlowSvg" class="sc-mm-flow-svg" aria-hidden="true"></svg>

        <!-- Column 1: Operating Pillars (Stationary) -->
        <div class="sc-mm-col">
          <div class="sc-mm-col-head">
            <span class="sc-mm-col-kicker" style="color:#2563eb;">
              <span class="material-symbols-rounded" style="font-size:16px;">layers</span> 1 · Pillars (${deptList.length})
            </span>
          </div>
          ${deptList.map((d, idx) => `
            <button type="button" class="sc-mm-pillar-btn ${d.id === activeDept.id ? 'active' : ''}" data-dept-id="${d.id}" onclick="selectMindMapDept('${d.id}')">
              <div style="min-width:0;">
                <div style="font-family:var(--font-mono); font-size:11px; font-weight:700; opacity:0.75;">0${idx + 1}</div>
                <div style="font-family:'Google Sans Flex', var(--font-display); font-size:15.5px; font-weight:700; line-height:1.28;">${_formatCleanPillarLabel(d)}</div>
              </div>
              <span style="font-family:var(--font-mono); font-size:12px; font-weight:700; opacity:0.8;">${(d.subPillars || []).length}</span>
            </button>
          `).join('')}
        </div>

        <div class="sc-mm-spacer"></div>

        <!-- Column 2: Sub-Pillars -->
        <div id="mmColSubPillars" class="sc-mm-col"></div>

        <div class="sc-mm-spacer"></div>

        <!-- Column 3: Human Personas (Amber) & Live AI Agents (Emerald) -->
        <div id="mmColDetails" class="sc-mm-col"></div>
      </div>
    </div>
  `;

  hydrateAssets();
  showActivePage('pageMindMap');
  _syncMindMapColumns(true);
}
