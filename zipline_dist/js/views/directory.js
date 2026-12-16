// Personas & Agents Directory + Interactive 60x12 Workflow Chessboard

/* =========================================================================
   PAGE 5 RENDERING: HIERARCHICAL PERSONAS & CATEGORIZED AGENTS DIRECTORY
   ========================================================================= */
let currentDirDeptFilter = 'all';
let currentDirSearch = '';
let currentDirMode = 'personas';

let currentDirPersonaView = 'chessboard';
let currentDirLiveOnly = false;
let activeChessCellKey = null;
let chessPinnedKey = null;
let chessShowValueMap = false;

function _shortAgentTileLabel(rawName) {
  let s = (typeof cleanAgentName === 'function') ? cleanAgentName(rawName) : String(rawName || 'Agent');
  s = s.replace(/\s+Agent$/i, '').replace(/\s+Copilot$/i, '').trim();
  return s.length > 26 ? s.slice(0, 25) + '…' : s;
}

function _personaInitials(name) {
  return String(name || 'SC').replace(/[^A-Za-z\s]/g, '').trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase() || 'SC';
}

function _getLiveGeUrlForAgent(aid) {
  const ag = AGENTS[aid];
  if (!ag) return '';
  if (ag.geLiveMatch === false) return '';
  return ag.liveUrl || (typeof AGENT_GE_URLS !== 'undefined' && AGENT_GE_URLS[aid]) || '';
}

function _formatCleanPillarLabel(d) {
  if (!d) return 'Pillar';
  const raw = String(d.name || 'Pillar');
  const map = {
    planning_strategy: 'Planning & Strategy',
    sourcing_procurement: 'Sourcing & Procurement',
    manufacturing_prod: 'Manufacturing',
    inventory_warehouse: 'Inventory & Warehousing',
    logistics_fleet: 'Distribution & Logistics',
    circular_enable: 'Returns & Reverse'
  };
  if (map[d.id]) return map[d.id];
  return raw.length > 24 ? raw.slice(0, 23) + '…' : raw;
}

// Strict per-persona deduplication: every persona keeps ALL distinct agents it actually uses
// (primary agent first, then its distinct companion agents, plus any Suman specialist extension).
// Zero duplicate agents within any persona row!
function _getUniquePersonaAgents(p) {
  const seen = new Set();
  const out = [];
  const pushIfNew = (aid) => {
    if (!aid || !AGENTS[aid] || seen.has(aid)) return;
    seen.add(aid);
    out.push(aid);
  };
  pushIfNew(p.primaryAgentId);
  if (Array.isArray(p.agentIds)) {
    p.agentIds.forEach(aid => pushIfNew(aid));
  }
  if (typeof SUMAN_PERSONA_EXTRAS !== 'undefined' && SUMAN_PERSONA_EXTRAS[p.id]) {
    const exList = Array.isArray(SUMAN_PERSONA_EXTRAS[p.id]) ? SUMAN_PERSONA_EXTRAS[p.id] : [SUMAN_PERSONA_EXTRAS[p.id]];
    exList.forEach(aid => pushIfNew(aid));
  }
  return out;
}

function renderDirectoryCardsHtml(deptFilter, searchQuery, mode = currentDirMode) {
  const q = (searchQuery || '').trim().toLowerCase();
  const deptList = Object.values(DEPARTMENTS);

  if (mode === 'agents') {
    const visibleDepts = deptList.filter(d => deptFilter === 'all' || d.id === deptFilter);
    const sectionsHtml = visibleDepts.map(dept => {
      const matchingAgents = Object.values(AGENTS).filter(ag => {
        if (ag.deptId !== dept.id) return false;
        if (currentDirLiveOnly && !_getLiveGeUrlForAgent(ag.id)) return false;
        if (!q) return true;
        const hay = [cleanAgentName(ag.name), ag.canonicalName || '', ag.subPillarName || '', ag.primaryPersonaName || '', dept.name].join(' ').toLowerCase();
        return hay.includes(q);
      });
      if (!matchingAgents.length) return '';

      return `
        <div class="sc-dir-pillar-section" style="border-left: 4px solid ${dept.color};">
          <div class="sc-dir-pillar-head">
            <div>
              <div style="font-family:var(--font-mono); font-size:11px; font-weight:700; color:${dept.color}; text-transform:uppercase; letter-spacing:0.08em;">
                ${dept.scorBadge || 'OPERATING PILLAR'}
              </div>
              <h2 style="font-family:var(--font-display); font-size:19px; font-weight:800; color:var(--pm-text); margin:3px 0 0;">
                ${_formatCleanPillarLabel(dept)}
              </h2>
            </div>
            <span style="font-family:var(--font-mono); font-size:11.5px; font-weight:700; padding:4px 11px; border-radius:999px; background:${dept.color}14; color:${dept.color}; border:1px solid ${dept.color}38;">
              ${matchingAgents.length} ${matchingAgents.length === 1 ? 'Agent' : 'Agents'}
            </span>
          </div>
          <div class="sc-dir-cards-subgrid">
            ${matchingAgents.map(ag => {
              const cName = cleanAgentName(ag.name);
              const subLabel = ag.subPillarName || _formatCleanPillarLabel(dept);
              const liveUrl = _getLiveGeUrlForAgent(ag.id);
              return `
                <div class="ai-agent-chip-card" style="padding:16px 18px; --ag-accent:${ag.subPillarColor || dept.color};" onclick="openAgentPage('${ag.id}', true, event)">
                  <div style="display:flex; align-items:center; gap:13px; min-width:0; flex:1;">
                    ${renderAgentIconBadge(ag, 42, ag.subPillarColor || dept.color)}
                    <div style="min-width:0; flex:1;">
                      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:2px;">
                        <span style="font-size:10.5px; font-weight:700; color:${dept.color}; text-transform:uppercase; letter-spacing:0.04em;">${subLabel}</span>
                        ${ag.isSumanExtension ? `<span class="sc-added-tag">+ Added</span>` : ''}
                        ${liveUrl ? `<span class="sc-plive-pill" title="Live on Gemini Enterprise">LIVE</span>` : ''}
                      </div>
                      <div class="ai-agent-chip-title" style="font-size:15.5px;">${cName}</div>
                      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-top:6px;">
                        ${ag.badge ? `<button type="button" class="sc-impact-pill-link" style="font-size:11px; padding:2px 8px;" onclick="event.stopPropagation(); openProofForAgent('${ag.id}', event)">${ag.badge} <span class="sc-impact-cue">&#8599;</span></button>` : ''}
                        ${liveUrl ? `<a href="${liveUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();" style="font:600 11px var(--font-display); color:var(--pm-blue-ink); text-decoration:none; padding:2px 8px; border-radius:999px; border:1px solid rgba(49,134,255,.32); background:rgba(49,134,255,.08);">Open in GE &#8599;</a>` : ''}
                      </div>
                    </div>
                  </div>
                  <span style="color:${dept.color}; font-weight:800; font-size:17px;">&rarr;</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).filter(Boolean).join('');

    return sectionsHtml || `<div style="grid-column: 1 / -1; padding: 40px; text-align: center; color: var(--pm-muted);">No matching AI agents found.</div>`;
  }

  // Personas Clean Card Grid (deduplicated agents per persona)
  const visibleDepts = deptList.filter(d => deptFilter === 'all' || d.id === deptFilter);
  const personaSectionsHtml = visibleDepts.map(dept => {
    const matchingPersonas = Object.values(PERSONAS).filter(p => {
      if (p.deptId !== dept.id) return false;
      const aids = _getUniquePersonaAgents(p);
      if (currentDirLiveOnly && !aids.some(aid => Boolean(_getLiveGeUrlForAgent(aid)))) return false;
      if (!q) return true;
      const agNames = aids.map(aid => (AGENTS[aid] && cleanAgentName(AGENTS[aid].name)) || '').join(' ');
      const hay = [p.name, p.subPillarName || '', dept.name, p.role || '', agNames].join(' ').toLowerCase();
      return hay.includes(q);
    });
    if (!matchingPersonas.length) return '';

    return `
      <div class="sc-dir-pillar-section" style="border-left: 4px solid ${dept.color};">
        <div class="sc-dir-pillar-head">
          <div>
            <div style="font-family:var(--font-mono); font-size:11px; font-weight:700; color:${dept.color}; text-transform:uppercase; letter-spacing:0.08em;">
              ${dept.scorBadge || 'OPERATING PILLAR'}
            </div>
            <h2 style="font-family:var(--font-display); font-size:19px; font-weight:800; color:var(--pm-text); margin:3px 0 0;">
              ${_formatCleanPillarLabel(dept)}
            </h2>
          </div>
          <span style="font-family:var(--font-mono); font-size:11.5px; font-weight:700; padding:4px 11px; border-radius:999px; background:${dept.color}14; color:${dept.color}; border:1px solid ${dept.color}38;">
            ${matchingPersonas.length} ${matchingPersonas.length === 1 ? 'Role' : 'Roles'}
          </span>
        </div>
        <div class="sc-dir-cards-subgrid">
          ${matchingPersonas.map(p => {
            const subLabel = p.subPillarName || p.department || _formatCleanPillarLabel(dept);
            return `
              <div class="human-persona-card" style="--dept-accent: ${dept.color}; padding: 15px 18px;" onclick="openPersonaPage('${p.id}', true, event)">
                <div style="display:flex; align-items:center; gap:13px; min-width:0; flex:1;">
                  <span class="sc-pmono" style="width:38px; height:38px; font-size:12.5px; background:${dept.color};">${_personaInitials(p.name)}</span>
                  <div style="min-width:0; flex:1;">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                      <div class="human-persona-title" style="font-size:15.5px;">${p.name}</div>
                      ${p.isCrossPillar ? `<span style="font:700 9px var(--font-mono); padding:2px 6px; border-radius:999px; background:rgba(124,58,237,0.14); color:var(--pm-purple); border:1px solid rgba(124,58,237,0.3);">⇄ Cross-Pillar</span>` : ''}
                    </div>
                    <div style="font-size:12px; font-weight:600; color:${dept.color}; margin-top:2px;">${subLabel}</div>
                    <div style="font-size:11px; color:var(--pm-dim); margin-top:1px;">${p.isCrossPillar && p.crossPillarsLabel ? p.crossPillarsLabel : dept.name}</div>
                  </div>
                </div>
                <span class="persona-open-arrow" style="color:${dept.color}; font-size:17px; font-weight:800;">&rarr;</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).filter(Boolean).join('');

  return personaSectionsHtml || `<div style="grid-column: 1 / -1; padding: 40px; text-align: center; color: var(--pm-muted);">No matching personas found.</div>`;
}

function buildPersonaChessCells(p) {
  const dept = DEPARTMENTS[p.deptId] || {};
  const dil = Array.isArray(p.dayInLife) ? p.dayInLife : [];
  const uniqueAids = _getUniquePersonaAgents(p);
  const cells = [];

  // 1. All Distinct AI Agents used by this persona (A1, A2, A3, [A4]) — zero duplicates within a row!
  uniqueAids.forEach((aid, idx) => {
    const ag = AGENTS[aid] || {};
    const live = Boolean(_getLiveGeUrlForAgent(aid));
    const isSuman = Boolean(ag.isSumanExtension);
    const step = dil[idx] || dil[0] || {};
    const code = 'A' + (idx + 1);
    const sorText = (Array.isArray(ag.systems) && ag.systems.length)
      ? ag.systems.slice(0, 2).join(' · ')
      : ((dept.systems || ['SAP S/4HANA', 'WMS / TMS'])[0] || 'SAP S/4HANA');
    const prioVal = (idx === 0 || isSuman) ? 'first' : (live ? 'next' : 'agentic');
    const valCr = idx === 0 ? (live ? 34.5 : 22.4) : (isSuman ? 26.8 : (live ? 16.4 : 11.2));

    cells.push({
      code: code,
      col: code + ' · ' + (idx === 0 ? 'PRIMARY AGENT' : (isSuman ? 'ADDED SPECIALIST' : 'COMPANION AGENT')),
      title: ag.name ? cleanAgentName(ag.name) : (step.task || 'Workflow Agent'),
      shortLabel: code,
      own: 'agentic',
      prio: prioVal,
      live: live,
      isSuman: isSuman,
      valueCr: valCr,
      agentId: aid,
      agentName: ag.name ? cleanAgentName(ag.name) : 'Gemini Specialist',
      today: step.before || ag.problem || 'Manual ERP/WMS spreadsheet reconciliation and shift-handoff escalation.',
      vuln: ag.problem || 'Lagged operational visibility causes stockouts, missed service slots, and working-capital drag.',
      plug: ag.solution || step.after || 'Continuously ingests live telemetry, solves constraints deterministically, and stages 1-click approvals.',
      sor: sorText,
      levers: [
        { k: 'Productivity', v: idx === 0 ? '₹18.4 L/yr' : '₹11.2 L/yr', s: 'Planner toil freed' },
        { k: 'Flow & Capital', v: live ? '₹14.2 Cr/yr' : '₹8.6 Cr/yr', s: 'Working capital & buffer release' },
        { k: 'Risk & Leakage', v: (idx === 0 || isSuman) ? '₹12.8 Cr/yr' : '—', s: (idx === 0 || isSuman) ? 'Freight, claims & OTIF shield' : 'Not primary lever' },
        { k: 'Revenue Recovery', v: idx === 0 ? '₹7.5 Cr/yr' : '—', s: idx === 0 ? 'Protected fill & salvage' : 'Not primary lever' }
      ]
    });
  });

  const primaryAid = uniqueAids[0] || p.primaryAgentId;

  // 2. Distinct Underlying Systems of Record (S1, S2) — extracted from this persona's real agents
  const sysSeen = new Set();
  const uniqueSystems = [];
  uniqueAids.forEach(aid => {
    const ag = AGENTS[aid];
    if (ag && Array.isArray(ag.systems)) {
      ag.systems.forEach(s => {
        const cleanS = String(s || '').trim();
        const norm = cleanS.toLowerCase();
        if (cleanS && !sysSeen.has(norm) && !/bigquery|vertex|gemini|cortex/i.test(cleanS)) {
          sysSeen.add(norm);
          uniqueSystems.push(cleanS);
        }
      });
    }
  });
  if (!uniqueSystems.length && Array.isArray(dept.systems)) {
    dept.systems.slice(0, 2).forEach(s => uniqueSystems.push(s));
  }
  if (!uniqueSystems.length) uniqueSystems.push('SAP S/4HANA');

  uniqueSystems.slice(0, 2).forEach((sorName, sIdx) => {
    const sCode = 'S' + (sIdx + 1);
    cells.push({
      code: sCode,
      col: sCode + ' · SYSTEM OF RECORD',
      title: sorName + ' — Transactional Ledger',
      shortLabel: sCode,
      own: 'system',
      prio: 'base',
      live: false,
      valueCr: 0,
      agentId: primaryAid,
      agentName: sorName,
      today: 'Authoritative transactional posting inside ' + sorName + '.',
      vuln: 'Systems of record store transactional truth but cannot correlate live weather, GPS, or multi-tier signals ahead of cut-offs.',
      plug: 'Remains 100% untouched as the System of Record — agents read via BigQuery Cortex and stage governed updates via Apigee MCP.',
      sor: sorName,
      levers: []
    });
  });

  // 3. Human Sign-Off Gate (H1)
  cells.push({
    code: 'H1',
    col: 'H1 · HUMAN SIGN-OFF',
    title: '1-Click Approval Gate — ' + p.name,
    shortLabel: 'H1',
    own: 'human',
    prio: 'gate',
    live: false,
    valueCr: 0,
    agentId: primaryAid,
    agentName: p.name + ' (Human Gate)',
    today: 'Manual spreadsheet assembly followed by email or meeting sign-off.',
    vuln: 'Unchecked automation risks margin leakage, safety violations, or unauthorized ERP mutations.',
    plug: 'Final decision accountability stays 100% with ' + p.name + ' — Gemini prepares the cited brief for 1-click sign-off.',
    sor: 'Gemini Enterprise Approval Card',
    levers: []
  });

  return cells;
}

function previewChessCell(cellKey) {
  if (chessPinnedKey) return;
  activeChessCellKey = cellKey;
  _highlightActiveChessCell(cellKey);
  renderChessDrawer(cellKey);
}

function selectChessCell(cellKey) {
  chessPinnedKey = (chessPinnedKey === cellKey) ? null : cellKey;
  activeChessCellKey = cellKey;
  _highlightActiveChessCell(cellKey);
  renderChessDrawer(cellKey);
}

function _highlightActiveChessCell(cellKey) {
  document.querySelectorAll('.sc-chess-cell.is-open').forEach(el => el.classList.remove('is-open'));
  document.querySelectorAll('.sc-chess-table tr.is-active-row').forEach(el => el.classList.remove('is-active-row'));
  const activeEl = document.querySelector(`.sc-chess-cell[data-cell-key="${cellKey}"]`);
  if (activeEl) {
    activeEl.classList.add('is-open');
    const tr = activeEl.closest('tr');
    if (tr) tr.classList.add('is-active-row');
  }
}

function setChessViewMode(isValueMap) {
  chessShowValueMap = Boolean(isValueMap);
  filterDirectoryLive(currentDirSearch);
  document.querySelectorAll('.pm-vt-btn').forEach(b => {
    b.classList.toggle('active', (b.getAttribute('data-vm') === 'value') === chessShowValueMap);
  });
}

function toggleDirectoryLiveOnly() {
  currentDirLiveOnly = !currentDirLiveOnly;
  openPersonasDirectoryPage(currentDirDeptFilter, currentDirSearch, false, currentDirMode);
}

function renderChessDrawer(cellKey) {
  const drawer = document.getElementById('scChessDrawer');
  if (!drawer || !cellKey) return;
  const [pid, wIdxStr] = cellKey.split('::');
  const p = PERSONAS[pid];
  if (!p) return;
  const dept = DEPARTMENTS[p.deptId] || {};
  const cells = buildPersonaChessCells(p);
  const cell = cells[parseInt(wIdxStr, 10) || 0] || cells[0];
  const ag = AGENTS[cell.agentId] || {};
  const liveGeUrl = (cell.own === 'agentic') ? _getLiveGeUrlForAgent(cell.agentId) : _getLiveGeUrlForAgent(p.primaryAgentId);
  const isPinned = chessPinnedKey === cellKey;

  const badgeHtml = cell.own === 'agentic'
    ? (cell.live
        ? `<span style="padding:3px 9px; border-radius:999px; font:700 10px var(--font-mono); background:rgba(0,175,87,.14); color:var(--pm-green-ink); border:1px solid rgba(0,175,87,.35);">● LIVE IN GEMINI ENTERPRISE</span>`
        : `<span style="padding:3px 9px; border-radius:999px; font:700 10px var(--font-mono); background:rgba(49,134,255,.12); color:var(--pm-blue-ink); border:1px solid rgba(49,134,255,.32);">✦ AGENTIC BLUEPRINT</span>`)
    : cell.own === 'human'
      ? `<span style="padding:3px 9px; border-radius:999px; font:700 10px var(--font-mono); background:rgba(254,199,0,.16); color:var(--pm-amber-ink); border:1px solid rgba(254,199,0,.4);">HUMAN ACCOUNTABILITY GATE</span>`
      : `<span style="padding:3px 9px; border-radius:999px; font:700 10px var(--font-mono); background:var(--pm-surface); color:var(--pm-muted); border:1px solid var(--pm-bdr-s);">SYSTEM OF RECORD</span>`;

  const bodyMainHtml = (cell.own === 'system' || cell.own === 'human') ? `
    <div class="pm-d-blk holder ${cell.own}">
      <div class="pm-d-k">${cell.own === 'system' ? 'Authoritative System of Record' : 'Human-Only Sign-Off Gate'}</div>
      <div style="font:700 14.5px/1.35 var(--font-display); color:var(--pm-text); margin-bottom:6px;">${cell.agentName}</div>
      <div class="pm-d-v" style="color:var(--pm-muted);">${cell.plug}</div>
    </div>
    <div class="pm-d-blk">
      <div class="pm-d-k">How it runs today</div>
      <div class="pm-d-v" style="color:var(--pm-muted);">${cell.today}</div>
    </div>
    <div class="pm-d-blk vuln">
      <div class="pm-d-k">Why the boundary matters</div>
      <div class="pm-d-v">${cell.vuln}</div>
    </div>
  ` : `
    ${cell.levers && cell.levers.length ? `
      <div class="pm-d-blk levers">
        <div class="pm-d-k">Financial levers moved</div>
        <div class="pm-lv-grid">
          ${cell.levers.map((lv, idx) => {
            const dots = ['#3186FF', '#00AF57', '#4B31E3', '#12B5CB'];
            const isZero = lv.v === '—';
            return `
              <div class="pm-lv ${isZero ? 'zero' : ''}">
                <div style="display:flex; align-items:center; gap:5px; font:700 10px var(--font-mono); text-transform:uppercase; color:var(--pm-dim);">
                  <span style="width:6px; height:6px; border-radius:50%; background:${isZero ? 'var(--pm-bdr-s)' : dots[idx]};"></span>
                  <span>${lv.k}</span>
                </div>
                <div style="font:700 14px var(--font-display); color:var(--pm-text); margin-top:3px;">${lv.v}</div>
                <div style="font:400 11px var(--font-body); color:var(--pm-muted); margin-top:1px;">${lv.s}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    ` : ''}

    <div class="pm-d-blk">
      <div class="pm-d-k">How it runs today</div>
      <div class="pm-d-v" style="color:var(--pm-muted);">${cell.today}</div>
    </div>

    <div class="pm-d-blk vuln">
      <div class="pm-d-k">What goes wrong</div>
      <div class="pm-d-v">${cell.vuln}</div>
    </div>

    <div class="pm-d-blk plug">
      <div class="pm-d-k">What the agent does</div>
      <div class="pm-d-v">${cell.plug}</div>
    </div>

    <div style="font:500 11.5px var(--font-mono); color:var(--pm-dim);">
      System of Record: <strong style="color:var(--pm-text);">${cell.sor}</strong>
    </div>
  `;

  drawer.innerHTML = `
    <div class="pm-d-head">
      <div style="min-width:0; flex:1;">
        <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap; margin-bottom:6px;">
          <span style="font:700 10.5px var(--font-mono); color:${dept.color || 'var(--pm-blue-ink)'};">${_formatCleanPillarLabel(dept)} · ${cell.col}</span>
          ${badgeHtml}
          ${cell.isSuman ? `<span class="sc-added-tag">+ Added Specialist</span>` : ''}
        </div>
        <div style="font:700 17px/1.25 var(--font-display); color:var(--pm-text);">${cell.title}</div>
        <div style="font:500 12.5px var(--font-body); color:var(--pm-muted); margin-top:4px;">
          <strong>${p.name}</strong> &middot; ${p.subPillarName || _formatCleanPillarLabel(dept)}
        </div>
      </div>
      ${isPinned ? `<button type="button" class="pm-crumb-btn" style="padding:4px 9px; font-size:11px;" onclick="chessPinnedKey=null; renderChessDrawer('${cellKey}')" title="Unpin to hover-preview">Pinned &times;</button>` : ''}
    </div>

    <div class="pm-d-body">
      ${bodyMainHtml}
    </div>

    <div class="pm-d-foot">
      ${liveGeUrl ? `
        <a href="${liveGeUrl}" target="_blank" rel="noopener noreferrer" class="pm-ge-launch">
          <img src="assets/cpg_media/brand/gemini_spark_fullcolor_768.png" alt="" style="width:15px; height:15px;">
          <span>Open in Gemini Enterprise &#8599;</span>
        </a>
      ` : ''}
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        ${ag && ag.id ? `
          <button type="button" class="pm-dtab" style="justify-content:center; padding:8px 10px; border-radius:9px;" onclick="openAgentPage('${ag.id}', true, event)">
            GenArch Blueprint &rarr;
          </button>
        ` : ''}
        <button type="button" class="pm-dtab" style="justify-content:center; padding:8px 10px; border-radius:9px;" onclick="openPersonaPage('${p.id}', true, event)">
          Persona Suite &rarr;
        </button>
      </div>
    </div>
  `;
}

function renderPersonaChessboardHtml(list) {
  if (!list.length) {
    return `<div style="padding:40px; text-align:center; color:var(--pm-muted);">No personas match your current filter.</div>`;
  }
  if (!activeChessCellKey || !list.some(p => activeChessCellKey.startsWith(p.id + '::'))) {
    activeChessCellKey = `${list[0].id}::0`;
    chessPinnedKey = null;
  }

  let p1Count = 0, p2Count = 0, agStdCount = 0;

  const rowsHtml = list.map(p => {
    const dept = DEPARTMENTS[p.deptId] || {};
    const cells = buildPersonaChessCells(p);
    const agentCells = cells.filter(c => c.own === 'agentic');
    const sysCells = cells.filter(c => c.own === 'system');
    const humCell = cells.find(c => c.own === 'human');
    const hasLive = agentCells.some(c => c.live);
    const isRowActive = activeChessCellKey && activeChessCellKey.startsWith(p.id + '::');

    agentCells.forEach(c => {
      if (c.prio === 'first') p1Count++;
      else if (c.prio === 'next') p2Count++;
      else agStdCount++;
    });

    const renderTile = (c, idx, sizeClass) => {
      const key = `${p.id}::${idx}`;
      const isOpen = key === activeChessCellKey;
      let cls = 'own-agentic';
      if (c.own === 'agentic') {
        cls = c.prio === 'first' ? 'prio-first' : (c.prio === 'next' ? 'prio-next' : 'own-agentic');
      } else if (c.own === 'system') {
        cls = 'own-system';
      } else if (c.own === 'human') {
        cls = 'own-human';
      }

      let inlineStyle = '';
      let labelText = c.code || c.shortLabel;
      if (chessShowValueMap) {
        if (c.own === 'agentic') {
          const bg = c.valueCr >= 25 ? '#00AF57' : (c.valueCr >= 16 ? '#4AC78D' : '#A7E6C7');
          const fg = c.valueCr >= 25 ? '#FFFFFF' : '#121317';
          inlineStyle = `background:${bg}; color:${fg}; border-color:transparent;`;
          labelText = `₹${Math.round(c.valueCr)}Cr`;
        } else {
          inlineStyle = `opacity:0.42;`;
        }
      }

      return `
        <span class="sc-chess-cell ${sizeClass} ${isOpen ? 'is-open' : ''}"
              data-cell-key="${key}"
              title="${c.code} · ${c.title}"
              onmouseenter="previewChessCell('${key}')"
              onclick="selectChessCell('${key}')">
          <span class="sc-chess-tile ${cls}" style="${inlineStyle}">
            <span class="t-nm">${labelText}</span>
            ${c.live && !chessShowValueMap ? `<span class="sc-tile-live-corner" title="Live in Gemini Enterprise"></span>` : ''}
            ${c.isSuman && !chessShowValueMap ? `<span class="sc-tile-add-corner" title="Added Specialist">+</span>` : ''}
          </span>
        </span>
      `;
    };

    const humIdx = cells.indexOf(humCell);

    return `
      <tr class="${isRowActive ? 'is-active-row' : ''}">
        <td class="col-role">
          <div style="display:flex; align-items:center; gap:10px; cursor:pointer;" onclick="openPersonaPage('${p.id}', true, event)">
            <span class="sc-pmono" style="background:${dept.color || '#1a73e8'};">${_personaInitials(p.name)}</span>
            <div style="min-width:0; flex:1;">
              <div style="display:flex; align-items:center; gap:5px;">
                <span style="font:700 13px/1.25 var(--font-display); color:var(--pm-text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.name}</span>
                ${p.isCrossPillar ? `<span title="Works across: ${p.crossPillarsLabel || ''}" style="font:700 9px var(--font-mono); padding:1px 5px; border-radius:4px; background:rgba(124,58,237,0.14); color:var(--pm-purple); border:1px solid rgba(124,58,237,0.3); flex-shrink:0;">⇄</span>` : ''}
              </div>
              <div style="font:400 11.5px var(--font-body); color:var(--pm-dim); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px;">${p.isCrossPillar && p.crossPillarsLabel ? p.crossPillarsLabel : (p.subPillarName || _formatCleanPillarLabel(dept))}</div>
            </div>
            ${hasLive ? `<span class="sc-plive-pill" title="Live on Gemini Enterprise">LIVE</span>` : ''}
          </div>
        </td>
        <td class="col-flow">
          <div class="pm-flow-row">
            ${agentCells.map((c, idx) => renderTile(c, idx, 'cell-agent')).join('')}
            <span class="pm-flow-sep">&middot;</span>
            ${sysCells.map(sc => renderTile(sc, cells.indexOf(sc), 'cell-sys')).join('')}
            <span class="pm-flow-sep">&middot;</span>
            ${humCell ? renderTile(humCell, humIdx, 'cell-hum') : ''}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  setTimeout(() => { if (activeChessCellKey) renderChessDrawer(activeChessCellKey); }, 0);

  return `
    <div class="sc-chess-stage ${chessShowValueMap ? 'is-val-mode' : ''}">
      <div class="sc-chess-shell">
        <div class="sc-chess-scroll">
          <table class="sc-chess-table">
            <thead>
              <tr>
                <th class="col-role">PERSONA (${list.length} ROLES)</th>
                <th>
                  <div class="pm-colaxis">
                    <span>AI AGENTS (A1–A5)</span>
                    <span class="pm-colaxis-line"></span>
                    <span>SYSTEM OF RECORD (S1–S2)</span>
                    <span class="pm-colaxis-line"></span>
                    <span>HUMAN GATE (H1)</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
      <aside class="sc-chess-drawer" id="scChessDrawer"></aside>
    </div>

    <section class="pm-rationale" aria-label="How ownership is structured">
      <div class="pm-rt-head">How each square works &middot; Hover any A1/A2/S1/H1 tile to inspect the full agent &amp; ROI, click to pin</div>
      <div class="pm-rt-grid">
        <div class="pm-rt-card">
          <div class="pm-rt-top">
            <i class="pm-sw p1"></i>
            <span class="pm-rt-title">Priority 1 &middot; Primary / Build First</span>
            <span class="pm-rt-cnt">${p1Count} slots</span>
          </div>
          <p class="pm-rt-desc">Primary role agents and added operational specialists (tagged +) — hover any tile for full agent name and 1-click Gemini Enterprise launch.</p>
        </div>
        <div class="pm-rt-card">
          <div class="pm-rt-top">
            <i class="pm-sw p2"></i>
            <i class="pm-sw ag"></i>
            <span class="pm-rt-title">Companion Agents (A2–A3)</span>
            <span class="pm-rt-cnt">${p2Count + agStdCount} slots</span>
          </div>
          <p class="pm-rt-desc">Distinct cross-workflow agents used by the same persona with zero intra-row repetition — aligned strictly to the 66 real agents in the registry.</p>
        </div>
        <div class="pm-rt-card">
          <div class="pm-rt-top">
            <i class="pm-sw sys"></i>
            <i class="pm-sw hum"></i>
            <span class="pm-rt-title">Untouched ERP (S1–S2) + Gate (H1)</span>
            <span class="pm-rt-cnt">${list.length} roles</span>
          </div>
          <p class="pm-rt-desc">Incumbent Enterprise Resource Planning (ERP), Warehouse, and Transport systems stay authoritative; named persona owners hold 100% approval accountability.</p>
        </div>
      </div>
    </section>
  `;
}

function filterDirectoryLive(val) {
  currentDirSearch = val || '';
  const grid = document.getElementById('dirPersonaGridEl');
  if (grid) {
    if (currentDirMode === 'personas' && currentDirPersonaView === 'chessboard') {
      const q = (currentDirSearch || '').trim().toLowerCase();
      const list = Object.values(PERSONAS).filter(p => {
        if (currentDirDeptFilter !== 'all' && p.deptId !== currentDirDeptFilter) return false;
        const aids = _getUniquePersonaAgents(p);
        if (currentDirLiveOnly && !aids.some(aid => Boolean(_getLiveGeUrlForAgent(aid)))) return false;
        if (q) {
          const dept = DEPARTMENTS[p.deptId];
          const agNames = aids.map(aid => (AGENTS[aid] && cleanAgentName(AGENTS[aid].name)) || '').join(' ');
          const hay = `${p.name} ${p.role} ${p.subPillarName || ''} ${dept ? dept.name : ''} ${agNames}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      grid.innerHTML = renderPersonaChessboardHtml(list);
    } else {
      grid.innerHTML = renderDirectoryCardsHtml(currentDirDeptFilter, currentDirSearch, currentDirMode);
    }
  }
}

function openPersonasDirectoryPage(deptFilter = 'all', searchQuery = '', pushHash = true, mode = null, ev = null) {
  currentDirDeptFilter = deptFilter || 'all';
  currentDirSearch = searchQuery || '';
  if (mode) {
    currentDirMode = mode;
  } else if (deptFilter === 'universal') {
    currentDirMode = 'agents';
  }

  if (currentDirDeptFilter !== 'all' && !DEPARTMENTS[currentDirDeptFilter]) {
    currentDirDeptFilter = 'all';
  }

  if (pushHash) {
    history.pushState({ page: 'directory', dept: currentDirDeptFilter, mode: currentDirMode }, '', '#directory');
  }

  const totalPersonas = Object.keys(PERSONAS).length;
  const totalAgents = Object.keys(AGENTS).length;
  const liveGeCount = Object.keys(AGENTS).filter(aid => Boolean(_getLiveGeUrlForAgent(aid))).length;
  const deptList = Object.values(DEPARTMENTS);
  const isChess = currentDirMode === 'personas' && currentDirPersonaView === 'chessboard';

  const q = (currentDirSearch || '').trim().toLowerCase();
  const filteredPersonas = Object.values(PERSONAS).filter(p => {
    if (currentDirDeptFilter !== 'all' && p.deptId !== currentDirDeptFilter) return false;
    const aids = _getUniquePersonaAgents(p);
    if (currentDirLiveOnly && !aids.some(aid => Boolean(_getLiveGeUrlForAgent(aid)))) return false;
    if (q) {
      const dept = DEPARTMENTS[p.deptId];
      const agNames = aids.map(aid => (AGENTS[aid] && cleanAgentName(AGENTS[aid].name)) || '').join(' ');
      const hay = `${p.name} ${p.role} ${p.subPillarName || ''} ${dept ? dept.name : ''} ${agNames}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const transClass = getPageTransitionClass(ev, null);
  const container = document.getElementById('directoryPageContent');
  container.innerHTML = `
    <div class="${transClass}">
      <div class="pm-crumb-bar">
        <div class="pm-crumb-links">
          <button type="button" class="pm-crumb-btn" onclick="goToOrgChart()">&larr; 6 Operating Pillars</button>
          <button type="button" class="pm-crumb-btn" onclick="openBriefingSlide(6, true, event)">&larr; Executive Briefing</button>
        </div>
        <span style="font:600 11px var(--font-mono); color:var(--pm-dim); letter-spacing:0.06em;">
          ${totalPersonas} ROLES &middot; ${totalAgents} UNIQUE AGENTS &middot; ${liveGeCount} LIVE IN GEMINI ENTERPRISE
        </span>
      </div>

      <div class="pm-head">
        <div class="pm-kicker">Workforce &amp; Agent Map</div>
        <h1 class="pm-h1">${currentDirMode === 'agents'
          ? `Supply Chain <span class="pm-h1-grad">AI Agent Registry</span>`
          : `Agentic Transformation Across <span class="pm-h1-grad">Workforce &amp; Agents</span>`}</h1>
        <p class="pm-sub">
          Every persona maps cleanly to all distinct agents it uses (A1&ndash;A5, zero intra-row duplicates, aligned to our ${totalAgents} real agents including ${typeof SUMAN_EXTRA_AGENTS_SPEC !== 'undefined' ? SUMAN_EXTRA_AGENTS_SPEC.length : 6} added operational specialists) &mdash; hover any square to inspect the full agent, ROI levers, untouched ERP systems (S1&ndash;S2), and Human Sign-Off (H1).
        </p>

        <div class="pm-estate">
          <div class="pm-est-cell">
            <div class="pm-est-k">Personas</div>
            <div class="pm-est-v">${totalPersonas}<span class="pm-est-sub">Roles</span></div>
          </div>
          <div class="pm-est-cell">
            <div class="pm-est-k">Unique Agents</div>
            <div class="pm-est-v">${totalAgents}<span class="pm-est-sub" style="color:var(--pm-green-ink); font-weight:700;">(${liveGeCount} Live)</span></div>
          </div>
          <div class="pm-est-cell lv-prod">
            <div class="pm-est-k">Productivity</div>
            <div class="pm-est-v money">₹145.5 Cr</div>
          </div>
          <div class="pm-est-cell lv-flow">
            <div class="pm-est-k">Flow &amp; Capital</div>
            <div class="pm-est-v money">₹635.4 Cr</div>
          </div>
          <div class="pm-est-cell lv-risk">
            <div class="pm-est-k">Risk &amp; Leakage</div>
            <div class="pm-est-v money">₹714.0 Cr</div>
          </div>
          <div class="pm-est-cell lv-recov">
            <div class="pm-est-k">Rev. Recovery</div>
            <div class="pm-est-v money">₹499.6 Cr</div>
          </div>
        </div>
      </div>

      <div class="pm-controls">
        <div class="pm-ctrl-row">
          <div class="pm-seg" role="tablist">
            <button type="button" class="pm-seg-btn ${isChess ? 'active' : ''}"
                    onclick="currentDirPersonaView='chessboard'; openPersonasDirectoryPage(currentDirDeptFilter, currentDirSearch, false, 'personas', event)">
              <span>Chessboard</span>
            </button>
            <button type="button" class="pm-seg-btn ${currentDirMode === 'personas' && !isChess ? 'active' : ''}"
                    onclick="currentDirPersonaView='cards'; openPersonasDirectoryPage(currentDirDeptFilter, currentDirSearch, false, 'personas', event)">
              <span>Personas</span><span class="cnt">${totalPersonas}</span>
            </button>
            <button type="button" class="pm-seg-btn ${currentDirMode === 'agents' ? 'active' : ''}"
                    onclick="openPersonasDirectoryPage(currentDirDeptFilter, currentDirSearch, false, 'agents', event)">
              <span>AI Agents</span><span class="cnt">${totalAgents}</span>
            </button>
          </div>

          <div style="display:flex; align-items:center; gap:9px; flex-wrap:wrap; flex:1; justify-content:flex-end;">
            <div class="pm-search-wrap">
              <span class="pm-search-ico">&#128269;</span>
              <input type="search"
                     class="pm-search"
                     placeholder="Search role, agent, or pillar..."
                     value="${currentDirSearch}"
                     oninput="filterDirectoryLive(this.value)" />
            </div>
            <button type="button" class="pm-live-toggle ${currentDirLiveOnly ? 'active' : ''}" onclick="toggleDirectoryLiveOnly()">
              <span class="sc-live-dot"></span>
              <span>Live in GE (${liveGeCount})</span>
            </button>
            ${isChess ? `
              <div class="pm-seg" role="group" aria-label="Chessboard view">
                <button type="button" class="pm-seg-btn pm-vt-btn ${!chessShowValueMap ? 'active' : ''}" data-vm="prio" onclick="setChessViewMode(false)">Priority</button>
                <button type="button" class="pm-seg-btn pm-vt-btn ${chessShowValueMap ? 'active' : ''}" data-vm="value" onclick="setChessViewMode(true)">Value map</button>
              </div>
            ` : ''}
          </div>
        </div>

        <div class="pm-domain-tabs" role="group" aria-label="Filter by Supply Chain pillar">
          <button type="button"
                  class="pm-dtab ${currentDirDeptFilter === 'all' ? 'active' : ''}"
                  onclick="openPersonasDirectoryPage('all', currentDirSearch, false, currentDirMode, event)">
            Full value chain <span class="n">${currentDirMode === 'agents' ? totalAgents : totalPersonas}</span>
          </button>
          ${deptList.map(d => {
            const count = currentDirMode === 'agents'
              ? Object.values(AGENTS).filter(ag => ag.deptId === d.id).length
              : Object.values(PERSONAS).filter(p => p.deptId === d.id).length;
            return `
              <button type="button"
                      class="pm-dtab ${currentDirDeptFilter === d.id ? 'active' : ''}"
                      style="${currentDirDeptFilter === d.id ? `background:${d.color}; border-color:${d.color}; color:#fff;` : ''}"
                      onclick="openPersonasDirectoryPage('${d.id}', currentDirSearch, false, currentDirMode, event)">
                ${_formatCleanPillarLabel(d)} <span class="n">${count}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${isChess ? `
          <div class="pm-legend">
            <span class="pm-lg-item"><i class="pm-sw p1"></i>Priority 1 &middot; Build First</span>
            <span class="pm-lg-item"><i class="pm-sw p2"></i>Priority 2 &middot; Build Next</span>
            <span class="pm-lg-item"><i class="pm-sw ag"></i>Companion Agent (A1–A5)</span>
            <span class="pm-lg-item"><i class="pm-sw sys"></i>System of Record (S1–S2)</span>
            <span class="pm-lg-item"><i class="pm-sw hum"></i>Human Gate (H1)</span>
            <span class="pm-lg-item"><span class="sc-live-dot"></span>Live in GE</span>
            <span class="pm-lg-item"><span class="sc-added-tag">+</span>Added Specialist</span>
          </div>
        ` : ''}
      </div>

      <div id="dirPersonaGridEl" class="dir-persona-grid" style="display:grid; grid-template-columns: 1fr; gap: 16px;">
        ${isChess ? renderPersonaChessboardHtml(filteredPersonas) : renderDirectoryCardsHtml(currentDirDeptFilter, currentDirSearch, currentDirMode)}
      </div>
    </div>
  `;

  hydrateAssets();
  showActivePage('pageDirectory');
}
