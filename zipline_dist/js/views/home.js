// Home Page: Org Chart, Processes Hub, Pillar Tree Overlay & Navbar Quick Menus

/* =========================================================================
   STATE & MULTI-PAGE CONTROLLERS
   ========================================================================= */
let selectedDeptId = null;
let lastPersonaId = 'demand_planning_dir';
let stageViewMode = 'video'; // 'cad' | 'video'
const customVideos = {};
const customVcVideos = {};

function renderStageViewportHtml(item, kind, videoUrl, showVideoPlayer) {
  return renderInteractiveCadStage(item.cadType || 'demand_wave', kind + 'CadMount');
}

/* =========================================================================
   RICH TEXT, METRIC PILLS, UNDERLINES & STRUCTURED BULLET FORMATTERS
   ========================================================================= */
function shortSentence(raw, maxLen = 140) {
  if (!raw) return '';
  let s = String(raw).replace(/\s+/g, ' ').trim();
  // Remove parenthetical technical bloat for cleaner executive reading
  s = s.replace(/\s*\([^)]{18,}\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const firstSplit = s.split(/(?:\.\s+|\s+—\s+|\s+;\s+)/)[0].trim();
  let out = firstSplit || s;
  if (out.length > maxLen) {
    out = out.slice(0, maxLen - 1).replace(/[,;:\s]+$/, '') + '…';
  }
  if (!/[.!?…]$/.test(out)) out += '.';
  return out;
}

function formatRichText(raw) {
  if (!raw) return '';
  return String(raw).replace(/\s+/g, ' ').trim();
}

function formatRichBullets(raw, bulletColor = '#4285f4') {
  if (!raw) return '';
  return `<p style="margin:0;">${shortSentence(raw, 165)}</p>`;
}

/* Theme Controller (Dark Theme & Light Theme with Google Brand Colors) */
function applyPortalTheme(theme) {
  const validTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', validTheme);
  const iconEl = document.getElementById('themeToggleIcon');
  const labelEl = document.getElementById('themeToggleLabel');
  if (iconEl && labelEl) {
    if (validTheme === 'light') {
      iconEl.textContent = 'dark_mode';
      labelEl.textContent = 'Dark Theme';
    } else {
      iconEl.textContent = 'light_mode';
      labelEl.textContent = 'Light Theme';
    }
  }
  try {
    localStorage.setItem('sc_portal_theme', validTheme);
    localStorage.setItem('SC_PORTAL_THEME', validTheme);
  } catch (e) {}
}

function togglePortalTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  applyPortalTheme(cur === 'light' ? 'dark' : 'light');
}

function initPortalTheme() {
  let saved = 'light';
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('theme') === 'light' || params.get('theme') === 'dark') {
      saved = params.get('theme');
    } else {
      saved = localStorage.getItem('sc_portal_theme') || localStorage.getItem('SC_PORTAL_THEME') || 'light';
    }
  } catch (e) {}
  applyPortalTheme(saved);
}

function renderUniversalAgentsHomeBanner() {
  const container = document.getElementById('universalAgentsHomeContainer');
  if (!container) return;
  container.innerHTML = `
    <div class="universal-agents-banner">
      <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:14px;">
        <div>
          <div style="font-size:11.5px; font-weight:800; text-transform:uppercase; letter-spacing:0.12em; color:#38bdf8; margin-bottom:4px;">
            ✦ Shared Cross-Vertical Agentic Mesh · Used Across All 51 Unique Personas & 6 Supply Chain Pillars & 20 Sub-Pillars
          </div>
          <h3 style="font-family:var(--font-display); font-size:24px; font-weight:800; color:var(--text-primary);">
            4 Cross-Persona Universal Supply Chain Agents
          </h3>
          <p style="font-size:15px; color:var(--text-secondary); max-width:1160px; margin-top:6px; line-height:1.68;">
            ${formatRichText('Unlike siloed point tools, these 4 Horizontal Control Tower Agents plug into every persona’s daily workflow—connecting Demand, Sourcing, Manufacturing, Warehousing, Multi-Modal Logistics (Ocean/Air/Rail/Road), and Circular ESG on a single BigQuery & Low-Latency Transactional State DB Digital Twin.')}
          </p>
        </div>
        <button type="button" class="switch-pill" style="border-color:#38bdf888; color:#38bdf8;" onclick="openPersonasDirectoryPage('universal', '', true, 'agents')">
          Explore All 60 Agents in Directory &rarr;
        </button>
      </div>

      <div class="universal-agents-grid">
        ${UNIVERSAL_AGENT_IDS.map(uid => {
          const ag = AGENTS[uid];
          if (!ag) return '';
          return `
            <div class="universal-agent-card" onclick="openAgentPage('${ag.id}', true, event)">
              <div>
                <div class="universal-agent-badge">
                  <span>🌐 Universal · All 51 Unique Personas</span>
                </div>
                <div class="universal-agent-name">${ag.name}</div>
                <div class="universal-agent-desc">${formatRichText(ag.shortDesc)}</div>
              </div>
              <div class="universal-agent-footer">
                <span>${ag.badge}</span>
                <span>Executive Value &amp; Demo &rarr;</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}


/* 6-Pillar Interactive Master Navigation & Tab Controller */
let currentFrontPageVerticalTab = 'all';

function switchVerticalTab(vId, btnEl) {
  const DEPT_ALIASES = {
    'inventory_meio': 'inventory_warehouse',
    'warehousing_qa': 'inventory_warehouse',
    'warehouse_intralogistics': 'inventory_warehouse',
    'trade_mkt_dist': 'logistics_fleet',
    'reverse_risk_esg': 'circular_enable',
    'reverse_logistics_esg': 'circular_enable',
    'sourcing_risk': 'sourcing_procurement'
  };
  const canonicalVId = DEPT_ALIASES[vId] || vId;
  currentFrontPageVerticalTab = canonicalVId;
  document.querySelectorAll('#verticalTabsNavBar .v-tab-btn').forEach(b => {
    const targetAttr = b.getAttribute('data-vtab');
    const isTarget = targetAttr === canonicalVId || targetAttr === vId;
    b.classList.toggle('active', isTarget);
  });

  if (canonicalVId === 'all') {
    selectedDeptId = null;
    document.querySelectorAll('#verticalTabsNavBar .v-tab-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-vtab') === 'all');
    });

    document.querySelectorAll('#deptRowContainer .dept-node').forEach(node => {
      node.classList.remove('active');
      node.style.display = 'flex';
    });
    renderDepartmentShowcaseBox();
    const row = document.getElementById('deptRowContainer');
    if (row) row.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    selectedDeptId = canonicalVId;
    currentSelectedSubPillarId = null;
    document.querySelectorAll('#deptRowContainer .dept-node').forEach(node => {
      const nid = node.getAttribute('data-dept-id');
      const isTarget = nid === canonicalVId;
      node.classList.toggle('active', isTarget);
      node.style.display = 'flex'; // keep visible in 3x2 grid
    });
    renderDepartmentShowcaseBox();
    hydrateAssets();
    requestAnimationFrame(() => {
      const outer = document.getElementById('deptShowcaseContainer');
      if (outer) smoothGlideToElement(outer, 92, 580);
    });
  }
}

function renderOrgChart() {
  const row = document.getElementById('deptRowContainer');
  if (!row) return;
  row.classList.toggle('has-active-pillar', Boolean(selectedDeptId && DEPARTMENTS[selectedDeptId]));
  row.innerHTML = Object.values(DEPARTMENTS).map(dept => {
    const isActive = dept.id === selectedDeptId;
    const subPillars = dept.subPillars || [];
    const defaultMeta = `${subPillars.length} Sub-Pillars · ${dept.personaIds.length} Personas →`;
    const activeMeta = `▾ ${subPillars.length} Sub-Pillars Open Below`;
    return `
      <div class="dept-node ${isActive ? 'active' : ''}"
           data-dept-id="${dept.id}"
           data-default-meta="${defaultMeta}"
           data-active-meta="${activeMeta}"
           style="--dept-accent: ${dept.color};"
           onclick="selectDepartment('${dept.id}', event)">
        <div style="position:relative; z-index:2;">
          <div style="display:inline-flex; align-items:center; gap:6px; padding:4px 11px; border-radius:999px; font-size:11px; font-weight:800; letter-spacing:0.06em; text-transform:uppercase; background:${dept.color}18; color:${dept.color}; border:1px solid ${dept.color}40; margin-bottom:10px;">
            <span>${dept.scorBadge || 'PILLAR'}</span>
          </div>
          <div class="dept-node-title">${dept.name}</div>
          <div class="dept-node-sub">${dept.subtitle}</div>
        </div>
        <div class="dept-anim-stage">
          ${renderSupplyChainWatermarkSvg(dept.watermarkType, dept.color, 'dept-stage-svg')}
          <span class="dept-anim-meta">${isActive ? activeMeta : defaultMeta}</span>
        </div>
      </div>
    `;
  }).join('');

  renderDepartmentShowcaseBox();
}

function getVcWatermarkType(vcId) {
  if (vcId === 'f2f') return 'demand_wave';
  if (vcId === 'o2d') return 'corridor_lifo';
  if (vcId === 's2p') return 'supplier_graph';
  return 'conveyor_rack';
}

function toSysArray(sysVal) {
  if (!sysVal) return [];
  if (Array.isArray(sysVal)) return sysVal;
  return String(sysVal).split('·').map(s => s.trim()).filter(Boolean);
}

function toggleScDropdown(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('open');
}

function isPillOrNavSwitch(ev) {
  if (!ev || !ev.currentTarget) return true;
  const cl = ev.currentTarget.classList;
  return !cl || cl.contains('switch-pill') || cl.contains('nav-pill') || cl.contains('nav-dropdown-item') || cl.contains('back-btn');
}

function formatShortPillarTab(d) {
  if (!d) return 'Pillar';
  const badge = (d.scorBadge || '').trim();
  const tail = badge ? badge.split('·').pop().trim() : '';
  if (tail && tail.toUpperCase() !== 'PILLAR') {
    return tail;
  }
  const numPrefix = badge.includes('·') ? badge.split('·')[0].trim() : '';
  const firstSeg = (d.name || 'Pillar').split(/[,&—]/)[0].trim();
  const concise = firstSeg.length > 22 ? firstSeg.slice(0, 21).trim() + '…' : firstSeg;
  return numPrefix ? `${numPrefix} · ${concise}` : concise;
}

function scrollToProcessJourneys(ev = null) {
  openProcessesHubPage(true, ev);
}

function openProcessesHubPage(pushHash = true, ev = null) {
  const transClass = getPageTransitionClass(ev, null);
  if (pushHash) {
    history.pushState({ page: 'processes' }, '', '#processes');
  }
  const vcList = Object.values(VALUE_CHAINS);
  const pillarCount = Object.keys(DEPARTMENTS).length;
  const cardsHtml = vcList.map(vc => {
    const wmType = getVcWatermarkType(vc.id);
    const miniStagesHtml = (vc.stages || []).map((st, idx) => {
      const shortName = st.name.split('&')[0].replace(/Multi-Signal |Autonomous |Multi-Echelon |Multi-Tier |3D |Factory Gate |Ocean Vessel |Air Cargo |Intermodal Rail |Google Maps |Multi-Modal /g, '').trim();
      return `
        <span class="vc-mini-stage-pill">
          <span class="st-idx">0${idx + 1}</span>
          <span>${shortName}</span>
        </span>
        ${idx < vc.stages.length - 1 ? '<span class="vc-mini-arrow">&rarr;</span>' : ''}
      `;
    }).join('');

    return `
      <div class="vc-entry-card"
           style="--vc-accent: ${vc.color}; --dept-accent: ${vc.color}; padding: 26px 28px;"
           onclick="openValueChainPage('${vc.id}', true, event)">
        <div style="position:relative; z-index:2;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <div class="vc-flow-badge" style="margin-bottom:0; background: ${vc.color}20; color: ${vc.color}; border: 1px solid ${vc.color}50;">
              <span>🔗 ${vc.flowBadge}</span>
            </div>
            <span style="font-family:var(--font-mono); font-size:12.5px; font-weight:800; padding:4px 11px; border-radius:8px; background:${vc.color}22; color:${vc.color}; border:1px solid ${vc.color}55;">
              ${vc.headlineStat}
            </span>
          </div>
          <div class="dept-node-title" style="font-size: 23px; margin-bottom: 6px;">${vc.shortTitle}</div>
          <p style="font-size: 14px; color: var(--text-secondary); line-height: 1.55; margin: 0 0 14px;">
            ${vc.cardSubtitle || vc.title}
          </p>
          <div class="vc-mini-pipeline">
            ${miniStagesHtml}
          </div>
        </div>
        <div class="dept-anim-stage" style="--dept-accent: ${vc.color}; margin-top: 16px;">
          ${renderSupplyChainWatermarkSvg(wmType, vc.color, 'dept-stage-svg')}
          <span class="dept-anim-meta">${(vc.stages || []).length} Connected Stages · Open Interactive Process Diagram &rarr;</span>
        </div>
      </div>
    `;
  }).join('');

  const container = document.getElementById('valueChainPageContent');
  if (!container) return;
  container.innerHTML = `
    <div class="${transClass}">
      <div class="back-bar" style="margin-bottom: 20px;">
        <button type="button" class="back-btn" onclick="goToOrgChart()">
          <span>&larr;</span>
          <span>Back to ${pillarCount} Operating Pillars</span>
        </button>
      </div>

      <div class="simple-arch-card" style="padding: 28px 30px; margin-bottom: 24px;">
        <div style="font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; color:var(--g-blue); margin-bottom:6px;">
          Cross-Pillar End-to-End Workflows
        </div>
        <h1 style="font-family:var(--font-display); font-size:clamp(28px, 3vw, 36px); font-weight:800; color:var(--text-primary); margin:0 0 8px;">
          End-to-End Supply Chain Processes (${vcList.length})
        </h1>
        <p style="font-size:15px; color:var(--text-secondary); max-width:920px; line-height:1.6; margin:0;">
          Select any end-to-end process below to inspect how Human Personas and AI Agents hand off signals across all ${pillarCount} Operating Pillars.
        </p>
      </div>

      <div class="vc-entry-grid" style="gap: 22px;">
        ${cardsHtml}
      </div>
    </div>
  `;
  hydrateAssets();
  showActivePage('pageValueChain');
}

function renderValueChainEntryCards() {
  const vcContainer = document.getElementById('valueChainEntryContainer');
  if (!vcContainer) return;
  vcContainer.innerHTML = Object.values(VALUE_CHAINS).map(vc => {
    const wmType = getVcWatermarkType(vc.id);
    const miniStagesHtml = (vc.stages || []).map((st, idx) => {
      const shortName = st.name.split('&')[0].replace(/Multi-Signal |Autonomous |Multi-Echelon |Multi-Tier |3D |Factory Gate |Ocean Vessel |Air Cargo |Intermodal Rail |Google Maps |Multi-Modal /g, '').trim();
      return `
        <span class="vc-mini-stage-pill">
          <span class="st-idx">0${idx + 1}</span>
          <span>${shortName}</span>
        </span>
        ${idx < vc.stages.length - 1 ? '<span class="vc-mini-arrow">&rarr;</span>' : ''}
      `;
    }).join('');

    return `
      <div class="vc-entry-card"
           style="--vc-accent: ${vc.color}; --dept-accent: ${vc.color};"
           onclick="openValueChainPage('${vc.id}', true, event)">
        <div style="position:relative; z-index:2;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <div class="vc-flow-badge" style="margin-bottom:0; background: ${vc.color}20; color: ${vc.color}; border: 1px solid ${vc.color}50;">
              <span>🔗 ${vc.flowBadge}</span>
            </div>
            <span style="font-family:var(--font-mono); font-size:12.5px; font-weight:800; padding:4px 10px; border-radius:8px; background:${vc.color}22; color:${vc.color}; border:1px solid ${vc.color}55;">
              ${vc.headlineStat}
            </span>
          </div>
          <div class="dept-node-title" style="font-size: 22px; margin-bottom: 4px;">${vc.shortTitle}</div>
          <div class="vc-mini-pipeline">
            ${miniStagesHtml}
          </div>
        </div>
        <div class="dept-anim-stage" style="--dept-accent: ${vc.color};">
          ${renderSupplyChainWatermarkSvg(wmType, vc.color, 'dept-stage-svg')}
          <span class="dept-anim-meta">${vc.cardFooterLeft} · Interactive Process Diagram &rarr;</span>
        </div>
      </div>
    `;
  }).join('');
}

/* Silky Transform-Immune Auto-Scroll Helper for Pillar -> Sub-Pillar -> Persona Progression */
let _scGlideRafId = null;

function getTrueDocumentTop(el) {
  let y = 0;
  let node = el;
  while (node) {
    y += (node.offsetTop || 0);
    node = node.offsetParent;
  }
  return y;
}

function smoothGlideToElement(el, offsetPx = 94, durationMs = 560) {
  if (!el || typeof window === 'undefined') return;
  if (_scGlideRafId) {
    cancelAnimationFrame(_scGlideRafId);
    _scGlideRafId = null;
  }
  const startY = window.scrollY || window.pageYOffset || 0;
  const rawTargetY = Math.max(0, getTrueDocumentTop(el) - offsetPx);
  const maxScrollY = Math.max(0, (document.documentElement.scrollHeight || document.body.scrollHeight || 0) - window.innerHeight);
  const targetY = Math.min(rawTargetY, maxScrollY);
  const delta = targetY - startY;
  if (Math.abs(delta) < 6) return;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    window.scrollTo(0, targetY);
    return;
  }

  const startTime = performance.now();
  const cancelOnUserInput = () => {
    if (_scGlideRafId) {
      cancelAnimationFrame(_scGlideRafId);
      _scGlideRafId = null;
    }
    window.removeEventListener('wheel', cancelOnUserInput, { passive: true });
    window.removeEventListener('touchstart', cancelOnUserInput, { passive: true });
  };
  window.addEventListener('wheel', cancelOnUserInput, { passive: true });
  window.addEventListener('touchstart', cancelOnUserInput, { passive: true });

  function step(now) {
    const t = Math.min(1, (now - startTime) / durationMs);
    // Smooth quintic ease-out
    const eased = 1 - Math.pow(1 - t, 4);
    window.scrollTo(0, Math.round(startY + delta * eased));
    if (t < 1) {
      _scGlideRafId = requestAnimationFrame(step);
    } else {
      _scGlideRafId = null;
      window.removeEventListener('wheel', cancelOnUserInput, { passive: true });
      window.removeEventListener('touchstart', cancelOnUserInput, { passive: true });
    }
  }
  _scGlideRafId = requestAnimationFrame(step);
}

let ptreeActiveDeptId = null;
let ptreeActiveSubId = null;

function closePillarTreeDialog() {
  const ov = document.getElementById('pillarTreeOverlay');
  if (ov) ov.classList.remove('open');
  document.body.style.overflow = '';
}

function navigateTreePillar(delta) {
  const ids = Object.keys(DEPARTMENTS);
  if (!ids.length) return;
  const curIdx = Math.max(0, ids.indexOf(ptreeActiveDeptId));
  const nextIdx = (curIdx + delta + ids.length) % ids.length;
  ptreeActiveDeptId = ids[nextIdx];
  ptreeActiveSubId = null;
  renderPillarTreeDialogContent(null);
}

function selectTreeSubPillar(subId) {
  ptreeActiveSubId = (ptreeActiveSubId === subId) ? null : subId;
  const dialog = document.getElementById('pillarTreeDialog');
  if (dialog && dialog.dataset.ptreeDeptId === String(ptreeActiveDeptId || '') && document.getElementById('ptreeBottomSlot')) {
    updatePillarTreeSubSelection();
    return;
  }
  renderPillarTreeDialogContent(null);
}

function openPersonaFromTree(pid, ev) {
  closePillarTreeDialog();
  openPersonaPage(pid, true, ev);
}

function _getPillarTreeContext(dept) {
  const subs = Array.isArray(dept.subPillars) && dept.subPillars.length
    ? dept.subPillars
    : [{ id: 'all', name: dept.name, color: dept.color, description: dept.tagline }];
  if (ptreeActiveSubId && !subs.some(sp => sp.id === ptreeActiveSubId)) {
    ptreeActiveSubId = null;
  }
  const activeSub = ptreeActiveSubId ? subs.find(sp => sp.id === ptreeActiveSubId) : null;
  const homePersonas = (dept.personaIds || []).map(pid => PERSONAS[pid]).filter(Boolean);
  const linkedCrossPersonas = Object.values(PERSONAS).filter(p =>
    p.deptId !== dept.id &&
    Array.isArray(p.crossPillarSubPillars) &&
    p.crossPillarSubPillars.some(x => x.deptId === dept.id)
  );
  const allPersonas = [...homePersonas, ...linkedCrossPersonas];
  const shownPersonas = activeSub
    ? (ptreeActiveSubId === 'all'
        ? allPersonas
        : allPersonas.filter(p =>
            p.subPillarId === ptreeActiveSubId ||
            (Array.isArray(p.crossPillarSubPillars) && p.crossPillarSubPillars.some(x => x.subPillarId === ptreeActiveSubId))
          ))
    : [];
  return { subs, activeSub, allPersonas, shownPersonas };
}

function _renderPillarTreeBottomHtml(dept, ctx) {
  const { subs, activeSub, shownPersonas } = ctx;
  const n = subs.length;
  if (!activeSub) {
    return `
      <div style="margin-top:24px; padding:14px 22px; border-radius:999px; background:rgba(148,163,184,0.12); border:1px dashed rgba(148,163,184,0.35); font-size:13.5px; font-weight:600; color:var(--text-secondary); text-align:center;">
        👆 Click any Sub-Pillar above to reveal its Supply Chain Personas
      </div>
    `;
  }
  const activeIdx = Math.max(0, subs.findIndex(sp => sp.id === activeSub.id));
  const xStart = ((activeIdx + 0.5) / n) * 1000;
  const spCol = activeSub.color || dept.color || '#38bdf8';
  const spPath = `M ${xStart} 0 C ${xStart} 28, 500 22, 500 54`;
  return `
    <div class="ptree-bottom-swap" style="width:100%;">
      <svg viewBox="0 0 1000 54" preserveAspectRatio="none" style="width:100%; height:54px; overflow:visible; display:block;">
        <path class="ptree-branch-path" d="${spPath}" stroke="${spCol}" stroke-width="3.5" />
        <circle r="5" fill="${spCol}">
          <animateMotion dur="1.1s" repeatCount="indefinite" path="${spPath}" />
        </circle>
      </svg>
      <div class="ptree-personas-panel" style="margin-top:0; border-top:3.5px solid ${spCol};">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <div style="font-family:var(--font-mono); font-size:11px; font-weight:800; color:${spCol};">
              EXPANDED SUB-PILLAR &middot; ${activeSub.name.toUpperCase()}
            </div>
            <h3 style="font-family:var(--font-display); font-size:20px; font-weight:800; color:var(--text-primary); margin:2px 0 0;">
              Select a Persona (${shownPersonas.length})
            </h3>
          </div>
          <button type="button" class="switch-pill" onclick="closePillarTreeDialog(); openPersonasDirectoryPage('${dept.id}', '', true, 'personas', event)">
            Open Persona Map &rarr;
          </button>
        </div>

        <div class="ptree-persona-grid">
          ${shownPersonas.map((p, pIdx) => {
            const col = p.subPillarColor || spCol;
            const initials = (typeof _personaInitials === 'function')
              ? _personaInitials(p.name)
              : String(p.name || 'SC').split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase();
            const subDept = p.subPillarName || p.department || activeSub.name;
            return `
              <button type="button" class="ptree-clean-pcard" style="--sp-color:${col}; animation-delay:${pIdx * 45}ms;" onclick="openPersonaFromTree('${p.id}', event)">
                <span class="ptree-clean-pavatar" style="background:${col};">${initials}</span>
                <div class="ptree-clean-pbody">
                  <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap; margin-bottom:4px;">
                    <div class="ptree-clean-pname" style="margin-bottom:0;">${p.name}</div>
                    ${p.isCrossPillar ? `<span style="font:700 9.5px var(--font-mono); letter-spacing:0.04em; text-transform:uppercase; padding:2px 7px; border-radius:999px; background:rgba(124,58,237,0.14); color:#7c3aed; border:1px solid rgba(124,58,237,0.32); white-space:nowrap;">⇄ Cross-Pillar</span>` : ''}
                  </div>
                  <div class="ptree-clean-pdept">${p.deptId !== dept.id ? activeSub.name : subDept}</div>
                  <div class="ptree-clean-ppillar">${p.isCrossPillar && p.crossPillarsLabel ? p.crossPillarsLabel : dept.name}</div>
                </div>
                <span class="ptree-clean-parrow">&rarr;</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function updatePillarTreeSubSelection() {
  const dept = DEPARTMENTS[ptreeActiveDeptId];
  if (!dept) return;
  const ctx = _getPillarTreeContext(dept);

  // 1. Keep all Sub-Pillar cards stationary in the DOM — only toggle .active
  document.querySelectorAll('#ptreeSubGrid .ptree-sub-node').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.spId === String(ptreeActiveSubId || ''));
  });

  // 2. Smoothly highlight the active top SVG branch without re-drawing it
  document.querySelectorAll('#ptreeBranchesSvg .ptree-branch-path').forEach(pathEl => {
    const isAct = pathEl.dataset.spId === String(ptreeActiveSubId || '');
    pathEl.setAttribute('stroke-width', isAct ? '4' : (!ptreeActiveSubId ? '2.6' : '1.8'));
    pathEl.setAttribute('stroke-opacity', isAct ? '1' : (!ptreeActiveSubId ? '0.78' : '0.35'));
  });
  document.querySelectorAll('#ptreeBranchesSvg circle[data-sp-id]').forEach(dotEl => {
    const isAct = dotEl.dataset.spId === String(ptreeActiveSubId || '');
    dotEl.setAttribute('r', isAct ? '5' : '3.6');
    dotEl.setAttribute('opacity', (isAct || !ptreeActiveSubId) ? '0.95' : '0.45');
  });

  // 3. Surgically update ONLY the bottom expanded sub-pillar slot
  const bottomSlot = document.getElementById('ptreeBottomSlot');
  if (bottomSlot) {
    bottomSlot.innerHTML = _renderPillarTreeBottomHtml(dept, ctx);
  }
}

function renderPillarTreeDialogContent(sRect) {
  const dept = DEPARTMENTS[ptreeActiveDeptId];
  const dialog = document.getElementById('pillarTreeDialog');
  if (!dept || !dialog) return;

  dialog.dataset.ptreeDeptId = dept.id;
  const ctx = _getPillarTreeContext(dept);
  const { subs, allPersonas } = ctx;

  let flyDx = '0px', flyDy = '12px';
  if (sRect) {
    const cx = sRect.left + sRect.width / 2;
    const cy = sRect.top + sRect.height / 2;
    flyDx = Math.round(cx - window.innerWidth / 2) + 'px';
    flyDy = Math.round(Math.max(60, cy - 110)) + 'px';
  }

  const n = subs.length;
  const svgBranches = subs.map((sp, i) => {
    const xEnd = ((i + 0.5) / n) * 1000;
    const isAct = sp.id === ptreeActiveSubId;
    const col = sp.color || dept.color || '#38bdf8';
    const dPath = `M 500 0 C 500 44, ${xEnd} 38, ${xEnd} 86`;
    return `
      <path class="ptree-branch-path" data-sp-id="${sp.id}" d="${dPath}"
            stroke="${col}" stroke-width="${isAct ? 4 : (!ptreeActiveSubId ? 2.6 : 1.8)}"
            stroke-opacity="${isAct ? 1 : (!ptreeActiveSubId ? 0.78 : 0.35)}"
            style="animation-delay:${i * 0.06}s;" />
      <circle data-sp-id="${sp.id}" r="${isAct ? 5 : 3.6}" fill="${col}" opacity="${isAct || !ptreeActiveSubId ? 0.95 : 0.45}">
        <animateMotion dur="${isAct ? '1.3s' : '2.2s'}" repeatCount="indefinite" path="${dPath}" />
      </circle>
    `;
  }).join('');

  const allDepts = Object.values(DEPARTMENTS);
  dialog.innerHTML = `
    <div class="ptree-topbar">
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        ${allDepts.map(d => `
          <button type="button" class="switch-pill ${d.id === dept.id ? 'active' : ''}"
                  style="font-size:11.5px; padding:5px 11px; ${d.id === dept.id ? `background:${d.color}; color:#fff; border-color:${d.color};` : ''}"
                  onclick="ptreeActiveDeptId='${d.id}'; ptreeActiveSubId=null; renderPillarTreeDialogContent(null)">
            ${d.scorBadge || d.name}
          </button>
        `).join('')}
      </div>
      <button type="button" class="back-btn" onclick="closePillarTreeDialog()">✕ Close</button>
    </div>

    <div style="display:flex; align-items:center; justify-content:center; gap:14px; flex-wrap:wrap; --pt-color:${dept.color};">
      <button type="button" class="ptree-nav-arrow" title="Previous Pillar" onclick="navigateTreePillar(-1)">&#9664;</button>
      <div class="ptree-top-pillar" style="--pt-color:${dept.color}; --fly-dx:${flyDx}; --fly-dy:${flyDy};">
        <span style="font-size:24px;">${dept.icon || '✦'}</span>
        <div>
          <div style="font-family:var(--font-mono); font-size:10.5px; font-weight:800; color:${dept.color}; letter-spacing:0.08em;">
            ${dept.scorBadge || 'OPERATING PILLAR'} &middot; ${subs.length} SUB-PILLARS &middot; ${allPersonas.length} PERSONAS
          </div>
          <div style="font-family:var(--font-display); font-size:18px; font-weight:800; color:var(--text-primary);">
            ${dept.name}
          </div>
        </div>
      </div>
      <button type="button" class="ptree-nav-arrow" title="Next Pillar" onclick="navigateTreePillar(1)">&#9654;</button>
    </div>

    <svg id="ptreeBranchesSvg" class="ptree-branches-wrap" viewBox="0 0 1000 86" preserveAspectRatio="none">
      ${svgBranches}
    </svg>

    <div id="ptreeSubGrid" class="ptree-subpillars-grid">
      ${subs.map(sp => {
        const spCount = allPersonas.filter(p => p.subPillarId === sp.id || (Array.isArray(p.crossPillarSubPillars) && p.crossPillarSubPillars.some(x => x.subPillarId === sp.id))).length || allPersonas.length;
        const isAct = sp.id === ptreeActiveSubId;
        const col = sp.color || dept.color;
        return `
          <button type="button" class="ptree-sub-node ${isAct ? 'active' : ''}" data-sp-id="${sp.id}" style="--sp-color:${col};" onclick="selectTreeSubPillar('${sp.id}')">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span style="font-family:var(--font-mono); font-size:10.5px; font-weight:800; color:${col};">SUB-PILLAR</span>
              <span style="font-family:var(--font-mono); font-size:10.5px; font-weight:800; padding:2px 8px; border-radius:999px; background:${col}22; color:${col};">${spCount} Roles</span>
            </div>
            <div style="font-family:var(--font-display); font-size:15.5px; font-weight:800; color:var(--text-primary); margin-bottom:4px;">${sp.name}</div>
            <div style="font-size:12px; color:var(--text-secondary); line-height:1.4;">${sp.description || dept.tagline || 'Click to expand personas'}</div>
          </button>
        `;
      }).join('')}
    </div>

    <div id="ptreeBottomSlot" style="width:100%; display:flex; flex-direction:column; align-items:center;">
      ${_renderPillarTreeBottomHtml(dept, ctx)}
    </div>
  `;
}

function selectDepartment(deptId, ev) {
  const sRect = getClickedCardRect(ev);
  if (deptId && DEPARTMENTS[deptId]) {
    ptreeActiveDeptId = deptId;
    ptreeActiveSubId = null;
    const ov = document.getElementById('pillarTreeOverlay');
    if (ov) {
      renderPillarTreeDialogContent(sRect);
      ov.classList.add('open');
      document.body.style.overflow = 'hidden';
      return;
    }
  }
  selectedDeptId = (selectedDeptId === deptId) ? null : deptId;
  currentSelectedSubPillarId = null;

  const row = document.getElementById('deptRowContainer');
  if (row) row.classList.toggle('has-active-pillar', Boolean(selectedDeptId && DEPARTMENTS[selectedDeptId]));

  // Update active state & meta label on the Pillar cards in-place without re-creating DOM nodes
  document.querySelectorAll('#deptRowContainer .dept-node').forEach(node => {
    const nid = node.getAttribute('data-dept-id');
    const active = nid === selectedDeptId;
    node.classList.toggle('active', active);
    const metaEl = node.querySelector('.dept-anim-meta');
    if (metaEl) {
      const defTxt = node.getAttribute('data-default-meta');
      const actTxt = node.getAttribute('data-active-meta');
      if (defTxt && actTxt) metaEl.textContent = active ? actTxt : defTxt;
    }
  });

  // Synchronize front-page master tab bar
  const activeTabId = selectedDeptId || 'all';
  document.querySelectorAll('#verticalTabsNavBar .v-tab-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-vtab') === activeTabId);
  });

  renderDepartmentShowcaseBox();
  hydrateAssets();

  if (selectedDeptId && DEPARTMENTS[selectedDeptId]) {
    const dept = DEPARTMENTS[selectedDeptId];
    const showcaseEl = document.getElementById('deptShowcaseBoxEl');
    if (sRect && showcaseEl) {
      animateGenieOutOfBox(sRect, showcaseEl, dept.color);
    }
    requestAnimationFrame(() => {
      const outer = document.getElementById('deptShowcaseContainer');
      if (outer) smoothGlideToElement(outer, 92, 580);
    });
  } else if (row) {
    requestAnimationFrame(() => {
      smoothGlideToElement(row, 110, 480);
    });
  }
}

/* Low-Code vs. Hybrid vs. High-Code Classification Helper */
function getAgentBuildClassification(ag) {
  const lowCodeIds = new Set(["cpfr_sync_agent", "field_beat_distributor_sync_agent", "trade_scheme_claims_reconciler", "csco_control_tower_copilot", "working_capital_cash_bridge", "supplier_quality_sentinel", "carbon_scope3_ledger", "tariff_esg_agent", "master_data_leadtime_steward", "three_way_match_dispute", "batch_record_auditor", "otif_penalty_shield", "freight_control_tower", "freight_bill_audit_agent", "osd_freight_claims_agent", "food_waste_esg_copilot", "rti_balance_reconciler"]);
  const hybridIds = new Set(["demand_sensing_agent", "npi_demand_profiler", "promo_lift_simulator", "disruption_war_room_orchestrator", "tier_n_risk_sentinel", "commodity_index_advisor", "sustainable_packaging_agent", "predictive_oee_sentinel", "inline_yield_guardian", "scrap_defect_root_cause_agent", "slob_disposition_agent", "dock_to_stock_agent", "planogram_merchandising_vision_auditor", "atp_order_promising_agent", "returns_triage_agent", "yard_dock_sequencer", "cold_chain_auditor", "port_drayage_orchestrator", "geocoding_intelligence_agent", "reverse_rma_optimizer", "dynamic_markdown_agent", "sanitation_health_agent"]);

  const id = (ag && ag.id) ? ag.id : '';
  if (lowCodeIds.has(id)) {
    return {
      tier: 'Low-Code',
      label: '🟢 Low-Code · Conversational Agent + BigQuery / MCP RAG',
      shortLabel: '🟢 Low-Code Agent',
      platform: 'Gemini Enterprise No/Low-Code Builder + Grounded BigQuery RAG',
      engineTitle: 'Gemini Enterprise Studio',
      engineSub: 'Low-Code Prompt & Grounding',
      cssClass: 'build-tier-lowcode',
      color: '#34a853'
    };
  }
  if (hybridIds.has(id)) {
    return {
      tier: 'Hybrid',
      label: '🔵 Hybrid · Conversational Agent + Serverless API / MCP Tool',
      shortLabel: '🔵 Low-Code + Cloud Run',
      platform: 'Gemini Enterprise Conversational Flow + Cloud Run / Vision / Maps API Tool',
      engineTitle: 'Gemini Studio + Cloud Run',
      engineSub: 'Low-Code Flow + API Function',
      cssClass: 'build-tier-hybrid',
      color: '#4285f4'
    };
  }
  return {
    tier: 'High-Code',
    label: '🟣 High-Code · Vertex ADK + Mathematical Optimization Solver (MILP / CP-SAT) Solver',
    shortLabel: '🟣 High-Code ADK + Solver',
    platform: 'Vertex AI ADK Multi-Agent + Mathematical Optimization Solver (MILP / CP-SAT) Deterministic Math Solver',
    engineTitle: 'Vertex ADK + Mathematical Optimization Solver (MILP / CP-SAT)',
    engineSub: 'High-Code Multi-Agent Solver',
    cssClass: 'build-tier-highcode',
    color: '#a142f4'
  };
}

function populateNavbarQuickMenus() {
  const pillarsMenu = document.getElementById('navPillarsQuickMenu');
  const processesMenu = document.getElementById('navProcessesQuickMenu');
  const personasMenu = document.getElementById('navPersonasQuickMenu');
  const agentsMenu = document.getElementById('navAgentsQuickMenu');

  if (pillarsMenu) {
    pillarsMenu.innerHTML = Object.values(DEPARTMENTS).map(d => {
      const spCount = (d.subPillars || []).length;
      return `
        <button type="button" class="nav-quick-item" onclick="goHome(); setTimeout(() => switchVerticalTab('${d.id}'), 40);">
          <span style="display:flex; align-items:center; gap:8px;">
            <span style="width:8px; height:8px; border-radius:50%; background:${d.color};"></span>
            <span>${d.vNum} · ${d.name}</span>
          </span>
          <span style="font-size:11px; color:var(--text-secondary);">${spCount} Sub-Pillars · ${d.agentIds.length}A</span>
        </button>
      `;
    }).join('');
  }

  if (processesMenu) {
    processesMenu.innerHTML = `
      <button type="button" class="nav-quick-item" style="color:var(--g-blue); font-weight:800;" onclick="scrollToProcessJourneys()">
        <span>🔗 Open End-to-End Process Journeys (4)</span>
        <span>&rarr;</span>
      </button>
      <div class="nav-quick-group-title" style="color:#34a853;">Cross-Pillar End-to-End Value Streams (6 Stages Each)</div>
      ${Object.values(VALUE_CHAINS).map(vc => `
        <button type="button" class="nav-quick-item" onclick="openValueChainPage('${vc.id}', true, event)">
          <span style="display:flex; align-items:center; gap:8px;">
            <span style="width:8px; height:8px; border-radius:50%; background:${vc.color};"></span>
            <span>${vc.shortTitle}</span>
          </span>
          <span style="font-family:var(--font-mono); font-size:11px; color:${vc.color}; font-weight:700;">${vc.headlineStat}</span>
        </button>
      `).join('')}
    `;
  }

  if (personasMenu) {
    let html = `
      <button type="button" class="nav-quick-item" style="color:var(--g-blue); font-weight:800;" onclick="openPersonasDirectoryPage('all', '', true, 'personas')">
        <span style="display:inline-flex;align-items:center;gap:7px;">Open Full Personas Directory (60)</span>
        <span>&rarr;</span>
      </button>
    `;
    Object.values(DEPARTMENTS).forEach(d => {
      html += `<div class="nav-quick-group-title" style="color:${d.color};">${d.vNum} · ${d.name} (${d.personaIds.length})</div>`;
      (d.personaIds || []).forEach(pid => {
        const p = PERSONAS[pid];
        if (!p) return;
        html += `
          <button type="button" class="nav-quick-item" onclick="openPersonaPage('${p.id}', true, event)">
            <span style="display:inline-flex;align-items:center;gap:8px;">${renderInlinePersonaSvg(p, 15, p.subPillarColor || d.color)} ${p.name}</span>
            <span style="font-size:10.5px; color:${p.subPillarColor || d.color};">${p.subPillarName || ''} &rarr;</span>
          </button>
        `;
      });
    });
    personasMenu.innerHTML = html;
  }

  if (agentsMenu) {
    let html = `
      <button type="button" class="nav-quick-item" style="color:var(--g-blue); font-weight:800;" onclick="openPersonasDirectoryPage('all', '', true, 'agents')">
        <span style="display:inline-flex;align-items:center;gap:7px;">Open Full AI Agents Directory (60)</span>
        <span>&rarr;</span>
      </button>
    `;
    Object.values(DEPARTMENTS).forEach(d => {
      html += `<div class="nav-quick-group-title" style="color:${d.color};">${d.vNum} · ${d.name} (${d.agentIds.length})</div>`;
      (d.agentIds || []).forEach(aid => {
        const ag = AGENTS[aid];
        if (!ag) return;
        const cls = getAgentBuildClassification(ag);
        html += `
          <button type="button" class="nav-quick-item" onclick="openAgentPage('${ag.id}', true, event)">
            <span style="display:inline-flex;align-items:center;gap:8px;">${renderInlineAgentSvg(ag, 15, ag.subPillarColor || d.color)} ${cleanAgentName(ag.name)}</span>
            <span style="font-size:10.5px; color:${cls.color};">${ag.subPillarName || cls.tier}</span>
          </button>
        `;
      });
    });
    agentsMenu.innerHTML = html;
  }
}

let currentSelectedSubPillarId = null;

function selectSubPillarFilter(spId, ev) {
  const sRect = ev ? getClickedCardRect(ev) : null;
  currentSelectedSubPillarId = (currentSelectedSubPillarId === spId) ? null : spId;
  renderDepartmentShowcaseBox();
  if (currentSelectedSubPillarId) {
    const drawerEl = document.getElementById('subPillarPersonasDrawerEl');
    const anchorEl = document.getElementById('subPillarPersonasAnchorEl') || drawerEl;
    if (sRect && drawerEl && typeof animateGenieOutOfBox === 'function') {
      const dept = DEPARTMENTS[selectedDeptId];
      const sp = (dept && dept.subPillars || []).find(s => s.id === currentSelectedSubPillarId);
      animateGenieOutOfBox(sRect, drawerEl, (sp && sp.color) || (dept && dept.color) || '#2563eb');
    }
    requestAnimationFrame(() => {
      if (anchorEl) smoothGlideToElement(anchorEl, 118, 540);
    });
  } else {
    requestAnimationFrame(() => {
      const outer = document.getElementById('deptShowcaseContainer');
      if (outer) smoothGlideToElement(outer, 92, 460);
    });
  }
}

function renderDepartmentShowcaseBox() {
  const container = document.getElementById('deptShowcaseContainer');
  if (!container) return;
  if (!selectedDeptId || !DEPARTMENTS[selectedDeptId]) {
    container.innerHTML = '';
    return;
  }
  const dept = DEPARTMENTS[selectedDeptId];
  const subPillars = dept.subPillars || [];
  if (currentSelectedSubPillarId && !subPillars.some(sp => sp.id === currentSelectedSubPillarId)) {
    currentSelectedSubPillarId = null;
  }
  const activeSubPillar = subPillars.find(sp => sp.id === currentSelectedSubPillarId) || null;

  container.innerHTML = `
    <div class="sc-stage-flow-stem" style="--stem-color: ${dept.color};" aria-hidden="true">
      <div class="sc-stage-flow-line"></div>
      <div class="sc-stage-flow-dot"></div>
    </div>
    <div id="deptShowcaseBoxEl" class="dept-showcase-box sc-stage-unfold" style="--dept-accent: ${dept.color}; padding: 28px 30px;">
      <!-- Clean, Minimal Pillar Header -->
      <div class="showcase-header" style="margin-bottom: 18px;">
        <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
          <span style="padding:5px 12px; border-radius:999px; background:${dept.color}20; color:${dept.color}; border:1px solid ${dept.color}45; font-family:var(--font-mono); font-size:11.5px; font-weight:800; letter-spacing:0.06em;">
            PILLAR ${dept.vNum} · ${subPillars.length} SUB-PILLARS
          </span>
          <div class="showcase-dept-name" style="font-size:clamp(22px, 2.3vw, 28px); margin:0;">
            <span>${dept.name}</span>
          </div>
        </div>

        <button type="button" class="switch-pill" onclick="selectDepartment('${dept.id}')">
          ✕ Close
        </button>
      </div>

      <!-- ONLY the 3 or 4 Clean Sub-Pillar Boxes -->
      <div class="subpillar-boxes-row" style="--sp-count: ${subPillars.length};">
        ${subPillars.map((sp, idx) => {
          const isAct = activeSubPillar && activeSubPillar.id === sp.id;
          return `
            <button type="button"
                    class="subpillar-box-card ${isAct ? 'active' : ''}"
                    style="--sp-color: ${sp.color}; --stagger-idx: ${idx};"
                    onclick="selectSubPillarFilter('${sp.id}', event)">
              <div>
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:16px;">
                  <span class="subpillar-step-num" style="--sp-color: ${sp.color};">
                    0${idx + 1} · SUB-PILLAR
                  </span>
                  <div class="subpillar-box-icon" style="--sp-color:${sp.color};">${renderSubPillarSvg(sp, 20, sp.color)}</div>
                </div>
                <div class="subpillar-box-title">${sp.name}</div>
              </div>

              <div class="subpillar-box-cta" style="--sp-color: ${sp.color};">
                <span>${(sp.items || []).length} Personas</span>
                <span>${isAct ? '▴ Hide' : '▾ Expand'}</span>
              </div>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Step 2: Smooth Animated Dropdown Drawer Showing ONLY the Personas of the Clicked Sub-Pillar -->
      ${activeSubPillar ? `
        <div id="subPillarPersonasAnchorEl" style="height:1px; width:100%;"></div>
        <div class="sc-stage-flow-stem" style="--stem-color: ${activeSubPillar.color}; margin: 16px auto 6px;" aria-hidden="true">
          <div class="sc-stage-flow-line" style="height: 22px;"></div>
          <div class="sc-stage-flow-dot"></div>
        </div>
        <div id="subPillarPersonasDrawerEl" class="subpillar-personas-drawer" style="--sp-color: ${activeSubPillar.color}; margin-top: 8px;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <span style="display:inline-flex; align-items:center; gap:7px; padding:5px 12px; border-radius:8px; background:${activeSubPillar.color}; color:#ffffff; font-size:11.5px; font-weight:800; letter-spacing:0.05em; text-transform:uppercase;">
              ${renderSubPillarSvg(activeSubPillar, 15, '#ffffff')} ${activeSubPillar.name}
            </span>
            <button type="button" class="switch-pill" style="padding:4px 12px; font-size:12px;" onclick="selectSubPillarFilter('${activeSubPillar.id}')">
              ✕ Close
            </button>
          </div>

          <div class="persona-cards-grid">
            ${(activeSubPillar.items || []).map((item, pIdx) => {
              const p = PERSONAS[item.personaId];
              if (!p) return '';
              return `
                <div class="human-persona-card"
                     style="--dept-accent: ${activeSubPillar.color}; --stagger-idx: ${pIdx}; padding: 18px 20px;"
                     onclick="openPersonaPage('${p.id}', true, event)">
                  <div style="display:flex; align-items:center; gap:14px; min-width:0;">
                    ${renderPersonaIconBadge(p, 46, activeSubPillar.color)}
                    <div class="human-persona-title" style="font-size:16.5px; line-height:1.28;">${p.name}</div>
                  </div>
                  <span class="persona-open-arrow" style="color:${activeSubPillar.color}; font-weight:800; font-size:16px; flex-shrink:0;">&rarr;</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}
