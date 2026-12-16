// Persona Page: M3 Persona Journey Canvas, Gemini Flow & Step Popup

/* === SC_V28_COBRAND_AND_STORIES_JS === */
let _personaHoverTimer = null;

function isPersonaHoverExpandOn() {
  try {
    const v = sessionStorage.getItem('SC_PERSONA_HOVER_EXPAND');
    return v === null ? true : v === '1';
  } catch (e) {
    return true;
  }
}

function isPersonaExpandAllOn() {
  try {
    return sessionStorage.getItem('SC_PERSONA_EXPAND_ALL') === '1';
  } catch (e) {
    return false;
  }
}

function handlePersonaStepHover(stepElId) {
  if (!isPersonaHoverExpandOn()) return;
  if (_personaHoverTimer) clearTimeout(_personaHoverTimer);
  _personaHoverTimer = setTimeout(() => {
    const el = document.getElementById(stepElId);
    if (el && !el.classList.contains('open')) {
      el.classList.add('open');
    }
  }, 65);
}

function cancelPersonaStepHover() {
  if (_personaHoverTimer) {
    clearTimeout(_personaHoverTimer);
    _personaHoverTimer = null;
  }
}

function togglePersonaHoverExpandMode(personaId) {
  const next = !isPersonaHoverExpandOn();
  try { sessionStorage.setItem('SC_PERSONA_HOVER_EXPAND', next ? '1' : '0'); } catch (e) {}
  const btn = document.getElementById('btnPersonaHoverMode');
  if (btn) {
    btn.classList.toggle('is-on', next);
    btn.innerHTML = next ? '✦ Hover Expand: ON' : '✦ Hover Expand: OFF';
  }
}

function toggleExpandAllPersonaSteps(personaId) {
  const items = Array.from(document.querySelectorAll('#personaPageContent .journey-accordion-item'));
  if (!items.length) return;
  const allOpen = items.every(el => el.classList.contains('open'));
  const nextExpandAll = !allOpen;
  try { sessionStorage.setItem('SC_PERSONA_EXPAND_ALL', nextExpandAll ? '1' : '0'); } catch (e) {}
  items.forEach((el, idx) => {
    if (nextExpandAll) {
      el.classList.add('open');
    } else {
      el.classList.toggle('open', idx === 0);
    }
  });
  const btn = document.getElementById('btnPersonaExpandAll');
  if (btn) {
    btn.classList.toggle('is-on', nextExpandAll);
    btn.innerHTML = nextExpandAll ? '▴ Collapse All' : '📜 Expand All';
  }
}

function getPersonaStory(p) {
  if (!p) return '';
  const s = String(p.roleOverview || p.summary || p.story || '').trim();
  if (s && !(s.startsWith('Leads ') && s.includes(' across '))) return s;
  return String(p.story || p.mandate || '').trim();
}

function getAgentStory(ag) {
  if (!ag) return '';
  if (typeof CURRENT_TWIN !== 'undefined' && CURRENT_TWIN && ag.twinDivisionContext && !String(ag.twinDivisionContext).startsWith('Operates inside ')) {
    return String(ag.twinDivisionContext).trim();
  }
  return String(ag.story || ag.shortDesc || ag.solution || '').trim();
}

function mountTwinResearchBriefDrawer(twinData, counts) {
  // Main page (#pageHome) stays 100% clean; company & pillar proof lives exclusively on #evidence/company-proof via the bottom footer link.
  const existing = document.getElementById('twinResearchBriefWrap');
  if (existing) existing.remove();
  syncFooterCompanyProofLink();
}
/* === END SC_V28_COBRAND_AND_STORIES_JS === */

function togglePersonaJourneyStep(stepElId) {
  const el = document.getElementById(stepElId);
  if (el) el.classList.toggle('open');
}

const GEMINI_STEP_PALETTE = [
  { c: '#217BFE', c2: '#078EFB', bgL: '#f0f6ff', label: '01 · SENSE & DETECT' },
  { c: '#7C3AED', c2: '#A855F7', bgL: '#f6f2ff', label: '02 · ALIGN & REASON' },
  { c: '#EE4D5D', c2: '#F97316', bgL: '#fff3f4', label: '03 · SOLVE & EXECUTE' },
  { c: '#00AF57', c2: '#10B981', bgL: '#effcf5', label: '04 · HUMAN SIGN-OFF' }
];

let _gjModalPersonaId = null;
let _gjModalStepIdx = 0;

function _cleanTimelineSentence(txt, maxLen = 230) {
  const s = String(txt || '').replace(/\s+/g, ' ').trim();
  if (!s) return '';
  const cleaned = s
    .replace(/\s*Planners spend hours exporting multi-system spreadsheets,.*$/i, '')
    .replace(/\s*The [A-Za-z0-9\s]+ continuously ingests real-time enterprise feeds, executes deterministic mathematical models, and publishes verified exception recommendations.*$/i, '')
    .trim();
  const base = cleaned.length >= 28 ? cleaned : s;
  if (base.length <= maxLen) return base;
  const cut = base.slice(0, maxLen);
  const lastDot = cut.lastIndexOf('.');
  if (lastDot > maxLen * 0.55) return cut.slice(0, lastDot + 1);
  return cut.replace(/\s+\S*$/, '') + '…';
}

function _ensureJourneyModalHost() {
  let ov = document.getElementById('geminiJourneyModalOverlay');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'geminiJourneyModalOverlay';
    ov.className = 'gj-modal-overlay';
    ov.onclick = (e) => { if (e.target === ov) closeJourneyStepPopup(); };
    document.body.appendChild(ov);
    document.addEventListener('keydown', (e) => {
      const el = document.getElementById('geminiJourneyModalOverlay');
      if (!el || !el.classList.contains('open')) return;
      if (e.key === 'Escape') closeJourneyStepPopup();
      else if (e.key === 'ArrowRight') stepJourneyPopup(1);
      else if (e.key === 'ArrowLeft') stepJourneyPopup(-1);
    });
  }
  return ov;
}

function closeJourneyStepPopup() {
  const ov = document.getElementById('geminiJourneyModalOverlay');
  if (ov) ov.classList.remove('open');
  document.body.style.overflow = '';
}

function stepJourneyPopup(delta) {
  if (!_gjModalPersonaId) return;
  const p = PERSONAS[_gjModalPersonaId];
  if (!p || !Array.isArray(p.dayInLife) || !p.dayInLife.length) return;
  const n = p.dayInLife.length;
  openJourneyStepPopup(_gjModalPersonaId, (_gjModalStepIdx + delta + n) % n);
}

function openJourneyStepPopup(personaId, idx) {
  const p = PERSONAS[personaId];
  if (!p || !Array.isArray(p.dayInLife) || !p.dayInLife.length) return;
  _gjModalPersonaId = personaId;
  _gjModalStepIdx = Math.min(Math.max(0, idx), p.dayInLife.length - 1);

  const dept = getDeptMeta(p.deptId);
  const steps = p.dayInLife;
  const st = steps[_gjModalStepIdx];
  const pal = GEMINI_STEP_PALETTE[_gjModalStepIdx % GEMINI_STEP_PALETTE.length];
  const linkedAg = st.agentId && AGENTS[st.agentId] ? AGENTS[st.agentId] : null;
  const liveUrl = linkedAg && typeof _getLiveGeUrlForAgent === 'function' ? _getLiveGeUrlForAgent(linkedAg.id) : '';
  const beforeClean = _cleanTimelineSentence(st.before, 280);
  const afterClean = _cleanTimelineSentence(st.after, 280);
  const stepTitle = String(st.task || `Milestone ${_gjModalStepIdx + 1}`).replace(/^[^:]+:\s*/, '');

  const ov = _ensureJourneyModalHost();
  ov.innerHTML = `
    <div class="gj-modal-card" style="--gj-c:${pal.c}; --gj-c2:${pal.c2};">
      <div class="gj-m-head">
        <div style="min-width:0; flex:1;">
          <div style="display:flex; align-items:center; gap:9px; flex-wrap:wrap; margin-bottom:7px;">
            <span class="gj-step-orb" style="--gj-c:${pal.c}; --gj-c2:${pal.c2};">${st.time || `STEP 0${_gjModalStepIdx + 1}`}</span>
            <span style="font:700 11px var(--font-mono); color:${pal.c}; letter-spacing:0.08em;">${pal.label}</span>
            <span style="font:600 11px var(--font-mono); color:var(--text-muted);">(${_gjModalStepIdx + 1} of ${steps.length})</span>
          </div>
          <h3 style="font:800 22px/1.22 var(--font-display); color:var(--text-primary); margin:0 0 4px;">${stepTitle}</h3>
          <div style="font:500 13px var(--font-body); color:var(--text-secondary);">
            <strong>${p.name}</strong> &middot; ${p.subPillarName || dept.name} &middot; ${dept.name}
          </div>
        </div>
        <button type="button" class="back-btn" style="padding:6px 12px;" onclick="closeJourneyStepPopup()">✕ Close</button>
      </div>

      <div class="gj-m-body">
        ${st.isToil !== false && (beforeClean || afterClean) ? `
          <div class="gj-m-flow">
            <div class="gj-m-box before">
              <div class="gj-m-tag">
                <span>✕ Before &middot; Manual Bottleneck</span>
                ${st.toilTime ? `<span style="padding:2px 8px; border-radius:999px; background:rgba(239,68,68,0.16);">${st.toilTime}</span>` : ''}
              </div>
              <p class="gj-m-text">${escTwinHtml(beforeClean)}</p>
            </div>

            <div class="gj-spark-bridge" aria-hidden="true">
              <div class="gj-spark-orb">✦</div>
              <span style="font:800 10px var(--font-mono); letter-spacing:0.08em; color:${pal.c};">GEMINI</span>
            </div>

            <div class="gj-m-box after">
              <div class="gj-m-tag">
                <span>✦ After &middot; With Gemini AI</span>
                ${st.afterTime ? `<span style="padding:2px 8px; border-radius:999px; background:rgba(16,185,129,0.16);">${st.afterTime}</span>` : ''}
              </div>
              <p class="gj-m-text">${escTwinHtml(afterClean)}</p>
            </div>
          </div>
        ` : `
          <div class="gj-m-box gov">
            <div class="gj-m-tag" style="color:${pal.c};">
              <span>✦ Human Accountability &amp; Executive Sign-Off</span>
              <span>${st.tag || p.subPillarName || dept.name}</span>
            </div>
            <p class="gj-m-text" style="font-size:15.5px;">
              ${escTwinHtml(st.activity || afterClean || 'Reviews exception-only scorecards and locks final decisions with 1-click executive sign-off.')}
            </p>
          </div>
        `}
      </div>

      <div class="gj-m-foot">
        <div style="display:flex; align-items:center; gap:9px; flex-wrap:wrap;">
          ${linkedAg ? `
            <button type="button" class="switch-pill" style="padding:7px 14px; font-weight:700; border-color:${pal.c}55;"
                    onclick="closeJourneyStepPopup(); openAgentPage('${linkedAg.id}', true, event)">
              ✦ ${cleanAgentName(linkedAg.name)} Blueprint &rarr;
            </button>
          ` : ''}
          ${liveUrl ? `
            <a href="${liveUrl}" target="_blank" rel="noopener noreferrer"
               style="display:inline-flex; align-items:center; gap:6px; text-decoration:none; padding:8px 15px; border-radius:999px; background:linear-gradient(135deg,#217BFE,#4F46E5); color:#fff; font:700 12.5px var(--font-display); box-shadow:0 6px 16px rgba(33,123,254,0.28);">
              <span>Open in Gemini Enterprise &#8599;</span>
            </a>
          ` : ''}
        </div>

        <div style="display:flex; align-items:center; gap:12px;">
          <div class="gj-dots">
            ${steps.map((_, i) => `
              <button type="button" class="gj-dot-btn ${i === _gjModalStepIdx ? 'active' : ''}"
                      onclick="openJourneyStepPopup('${p.id}', ${i})" title="Milestone ${i + 1}"></button>
            `).join('')}
          </div>
          <div style="display:inline-flex; gap:6px;">
            <button type="button" class="back-btn" style="padding:6px 13px;" onclick="stepJourneyPopup(-1)">&larr; Prev</button>
            <button type="button" class="gj-play-btn" style="padding:7px 15px;" onclick="stepJourneyPopup(1)">Next &rarr;</button>
          </div>
        </div>
      </div>
    </div>
  `;
  ov.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderGeminiJourneyFlowHtml(p, dept) {
  const steps = (Array.isArray(p.dayInLife) ? p.dayInLife : []).slice(0, 5);
  if (!steps.length) return '';

  const chevGrads = [
    'linear-gradient(135deg, #0ea5e9, #0284c7)',
    'linear-gradient(135deg, #2563eb, #1d4ed8)',
    'linear-gradient(135deg, #4f46e5, #4338ca)',
    'linear-gradient(135deg, #7c3aed, #6d28d9)',
    'linear-gradient(135deg, #9333ea, #7e22ce)'
  ];
  const statusMeta = [
    { label: 'Triaged', c: '#d97706', bg: 'rgba(217,119,6,0.12)', icon: 'search' },
    { label: 'AI Verified', c: '#2563eb', bg: 'rgba(37,99,235,0.12)', icon: 'fact_check' },
    { label: 'Auto-Routed', c: '#4f46e5', bg: 'rgba(79,70,229,0.12)', icon: 'route' },
    { label: 'Live Tracked', c: '#059669', bg: 'rgba(5,150,105,0.12)', icon: 'bolt' },
    { label: 'Resolved ✓', c: '#059669', bg: 'rgba(5,150,105,0.15)', icon: 'verified' }
  ];
  const emojis = ['😟', '😐', '🙂', '😊', '😄'];
  const n = steps.length;
  const agentIds = _getUniquePersonaAgents(p).filter(aid => AGENTS[aid]);
  const goals = [
    p.headlineStat ? `Achieve ${p.headlineStat} operational impact` : 'Eliminate spreadsheet firefighting',
    (p.toilHoursBefore && p.toilHoursAfter) ? `Cut manual shift toil (${p.toilHoursBefore} → ${p.toilHoursAfter})` : 'Automate routine triage & variance checks',
    'Enforce 1-click governed ERP sign-off'
  ];
  const frustrations = steps.slice(0, 3).map(st => String(st.task || '').replace(/^[^:]+:\s*/, ''));

  // Build smooth rising Experience (Emotion) Curve SVG
  const curvePts = steps.map((_, i) => {
    const x = n === 1 ? 450 : Math.round(70 + (i / (n - 1)) * 760);
    const y = Math.round(52 - (i / Math.max(1, n - 1)) * 34);
    return { x, y };
  });
  const polyPts = curvePts.map(pt => `${pt.x},${pt.y}`).join(' ');

  return `
    <section class="sc-pj-shell" style="--pj-cols:${n};" aria-label="Persona Transformation Journey Canvas">
      <!-- Left Persona Profile Sidebar -->
      <aside class="sc-pj-profile">
        <div class="sc-pj-prof-head">
          ${renderPersonaIconBadge(p, 46, p.subPillarColor || dept.color)}
          <div style="min-width:0;">
            <div style="font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:${dept.color};">Persona · ${dept.vNum || 'SCOR'}</div>
            <div style="font-family:var(--font-display); font-size:15.5px; font-weight:800; color:var(--text-primary); line-height:1.2;">${p.name}</div>
            <div style="font-size:12px; color:var(--text-secondary); margin-top:2px;">${p.subPillarName || dept.name}</div>
          </div>
        </div>

        <div class="sc-pj-prof-blk">
          <h4><span class="material-symbols-rounded" style="font-size:16px; color:#5b4cc4;">badge</span> Profile</h4>
          <p>${escTwinHtml(getPersonaStory(p))}</p>
        </div>

        <div class="sc-pj-prof-blk">
          <h4><span class="material-symbols-rounded" style="font-size:16px; color:#059669;">track_changes</span> Goals</h4>
          <ul>${goals.map(g => `<li>${escTwinHtml(g)}</li>`).join('')}</ul>
        </div>

        <div class="sc-pj-prof-blk">
          <h4><span class="material-symbols-rounded" style="font-size:16px; color:#dc2626;">warning</span> Frustrations</h4>
          <ul>${frustrations.map(f => `<li>${escTwinHtml(f)}</li>`).join('')}</ul>
        </div>
      </aside>

      <!-- Right 5-Stage Chevron Ribbon + Cards + Emotion Curve + AI Enablers -->
      <div class="sc-pj-main">
        <!-- Gradient Chevron Steps -->
        <div class="sc-pj-chevrons">
          ${steps.map((st, idx) => {
            const sm = statusMeta[idx % statusMeta.length];
            const label = String(st.time || `Stage ${idx + 1}`);
            return `
              <button type="button" class="sc-pj-chev" style="--chev-grad:${chevGrads[idx % chevGrads.length]};" onclick="openJourneyStepPopup('${p.id}', ${idx})">
                <span class="material-symbols-rounded" style="font-size:16px;">${sm.icon}</span>
                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${idx + 1} · ${escTwinHtml(label)}</span>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Interactive Stage Cards -->
        <div class="sc-pj-cards">
          ${steps.map((st, idx) => {
            const sm = statusMeta[idx % statusMeta.length];
            const shortTitle = String(st.task || `Step ${idx + 1}`).replace(/^[^:]+:\s*/, '');
            const shiftTxt = (st.toilTime && st.afterTime) ? `${st.toilTime} → ${st.afterTime}` : '1-Click Governance';
            return `
              <button type="button" class="sc-pj-card" style="--st-c:${sm.c}; --st-bg:${sm.bg};" onclick="openJourneyStepPopup('${p.id}', ${idx})">
                <div style="display:flex; flex-direction:column; gap:8px;">
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
                    <span class="sc-pj-status">${sm.label}</span>
                    <span style="font-family:var(--font-mono); font-size:10.5px; color:var(--text-muted);">#S0${idx + 1}</span>
                  </div>
                  <div class="sc-pj-card-title">${escTwinHtml(shortTitle)}</div>
                </div>
                <div class="sc-pj-card-foot">
                  <span>${escTwinHtml(shiftTxt)}</span>
                  <span style="color:${sm.c}; font-weight:800;">↗</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Experience (Emotion) Progression Curve -->
        <div class="sc-pj-curve-box">
          <div style="font-size:12px; font-weight:700; color:var(--text-secondary); line-height:1.25;">
            Experience<br><span style="font-weight:500; opacity:0.75;">(Shift Relief)</span>
          </div>
          <svg viewBox="0 0 900 72" width="100%" style="display:block; height:64px; overflow:visible;">
            <defs>
              <linearGradient id="scEmoLine_${p.id}" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#9333ea"/>
                <stop offset="50%" stop-color="#2563eb"/>
                <stop offset="100%" stop-color="#059669"/>
              </linearGradient>
            </defs>
            <polyline points="${polyPts}" fill="none" stroke="url(#scEmoLine_${p.id})" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            ${curvePts.map((pt, i) => `
              <g style="cursor:pointer;" onclick="openJourneyStepPopup('${p.id}', ${i})">
                <circle cx="${pt.x}" cy="${pt.y}" r="14" fill="var(--bg-surface, #ffffff)" stroke="${i === n - 1 ? '#059669' : '#4f46e5'}" stroke-width="2"/>
                <text x="${pt.x}" y="${pt.y + 5}" text-anchor="middle" font-size="14">${emojis[Math.min(emojis.length - 1, Math.round((i / Math.max(1, n - 1)) * 4))]}</text>
              </g>
            `).join('')}
          </svg>
        </div>

        <!-- Bottom AI / Digital Enablers Strip -->
        <div class="sc-pj-enablers">
          <div style="display:flex; align-items:center; gap:6px; font-size:12px; font-weight:800; color:#4f46e5; margin-right:6px;">
            <span class="material-symbols-rounded" style="font-size:17px;">auto_awesome</span>
            <span>AI Enablers:</span>
          </div>
          ${agentIds.map(aid => {
            const ag = AGENTS[aid];
            const isLive = Boolean(_getLiveGeUrlForAgent(aid));
            return `
              <button type="button" class="sc-pj-enabler-pill" onclick="openAgentPage('${aid}', true, event)">
                ${isLive ? '<span style="width:7px; height:7px; border-radius:50%; background:#059669; box-shadow:0 0 6px #10b981;"></span>' : ''}
                <span>${cleanAgentName(ag.name)}</span>
                <span style="opacity:0.55;">↗</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

function openPersonaPage(personaId, pushHash = true, ev = null) {
  if (typeof PERSONA_MERGE_ALIASES !== 'undefined' && PERSONA_MERGE_ALIASES[personaId]) {
    personaId = PERSONA_MERGE_ALIASES[personaId];
  }
  const p = PERSONAS[personaId];
  if (!p) return;
  const useSlide = isPillOrNavSwitch(ev);
  const sRect = useSlide ? null : getClickedCardRect(ev);
  const transClass = getPageTransitionClass(ev, sRect);

  lastPersonaId = personaId;
  selectedDeptId = p.deptId;
  currentSelectedSubPillarId = p.subPillarId || null;
  const dept = getDeptMeta(p.deptId);
  const subDeptLabel = p.subPillarName || p.department || dept.name;

  if (pushHash) {
    history.pushState({ page: 'persona', id: personaId }, '', `#persona/${personaId}`);
  }

  const container = document.getElementById('personaPageContent');
  container.innerHTML = `
    <div id="personaGenieWrap" class="${transClass}">
      <!-- Top Back & Switcher Bar -->
      <div class="back-bar">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="back-btn" onclick="selectDepartment('${p.deptId}', event)">
            <span>&larr;</span>
            <span>Back to ${dept.name}</span>
          </button>
          <button type="button" class="back-btn" onclick="openPersonasDirectoryPage('${p.deptId}', '', true, 'personas', event)">
            <span>Persona Map</span>
          </button>
        </div>

        <div class="persona-switcher-pills">
          ${(dept.personaIds || []).filter(pid => PERSONAS[pid] && PERSONAS[pid].subPillarId === p.subPillarId).map(pid => {
            const other = PERSONAS[pid];
            return `
              <button type="button"
                      class="switch-pill ${pid === p.id ? 'active' : ''}"
                      style="${pid === p.id ? `background:${p.subPillarColor || dept.color}; border-color:${p.subPillarColor || dept.color}; color:#ffffff; font-weight:700;` : ''}"
                      onclick="openPersonaPage('${pid}', true, event)">
                ${other.name}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Clean, Compact Persona Header -->
      <div class="persona-header-card" style="padding: 24px 30px; margin-bottom: 22px;">
        ${renderSupplyChainWatermarkSvg(dept.watermarkType, dept.color, 'persona-header-sc-watermark')}

        <div style="position:relative; z-index:2; display:flex; align-items:flex-start; gap:18px; flex-wrap:wrap; flex:1; min-width:260px;">
          ${renderPersonaIconBadge(p, 56, p.subPillarColor || dept.color)}
          <div style="min-width:0; flex:1;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:5px;">
              <span style="font:700 10.5px var(--font-mono); letter-spacing:0.08em; text-transform:uppercase; padding:3px 9px; border-radius:999px; background:${dept.color}18; color:${dept.color}; border:1px solid ${dept.color}38;">
                ${dept.name}
              </span>
              <span style="font:600 12.5px var(--font-body); color:var(--text-secondary);">
                ${subDeptLabel}
              </span>
              ${p.isCrossPillar && p.crossPillarsLabel ? `
                <span style="font:700 10.5px var(--font-mono); letter-spacing:0.04em; padding:3px 10px; border-radius:999px; background:rgba(124,58,237,0.13); color:#7c3aed; border:1px solid rgba(124,58,237,0.32);">
                  ⇄ Works Across: ${p.crossPillarsLabel}
                </span>
              ` : ''}
            </div>
            <h1 class="persona-page-title" style="margin-bottom:4px;">${p.name}</h1>
            <p class="sc-role-story-line">${escTwinHtml(getPersonaStory(p))}</p>
          </div>
        </div>

        <button type="button" class="persona-stat-highlight sc-impact-link-box"
                style="--imp-accent: ${dept.color}; border-color: ${dept.color}55;"
                onclick="openProofForPersona('${p.id}', event)"
                title="View backed problem cost data &amp; modeled impact">
          <div style="font-family:var(--font-mono); font-size:10px; font-weight:800; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-secondary); margin-bottom:2px;">${p.impactDimension || 'Role Impact'}</div>
          <div class="persona-stat-value" style="color: ${dept.color};">${p.headlineStat} <span class="sc-impact-cue">&#8599;</span></div>
          <div class="persona-stat-label">${p.toilHoursBefore} &rarr; ${p.toilHoursAfter}</div>
        </button>
      </div>

      <!-- Gemini-Style Animated Day-in-the-Life Flow (Click Any Stop for Interactive Before -> After Popup) -->
      ${renderGeminiJourneyFlowHtml(p, dept)}

      <!-- Clean Assigned AI Agents Grid -->
      <div class="ai-agent-dock-box">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
          <h2 style="font-family:var(--font-display); font-size:21px; font-weight:800; color:var(--text-primary); margin:0;">
            Assigned AI Agents
          </h2>
        </div>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap:16px;">
          ${_getUniquePersonaAgents(p).map(aid => {
            const ag = AGENTS[aid];
            if (!ag) return '';
            return `
              <div class="sc-flip-card sc-flip-tall" style="--flip-accent:${dept.color};" onclick="this.classList.toggle('is-flipped')">
                <div class="sc-flip-inner">
                  <div class="sc-flip-front">
                    <div class="sc-flip-top-row">
                      <span class="sc-flip-kicker">${ag.subPillarName || dept.name}</span>
                      <span class="sc-flip-hint">↻ Flip for Info</span>
                    </div>
                    <div class="sc-flip-big-heading" style="font-size:21px;">
                      ${renderAgentIconBadge(ag, 44, ag.subPillarColor || dept.color)}
                      <span>${cleanAgentName(ag.name)}</span>
                    </div>
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                      <button type="button" class="sc-impact-pill-link"
                              onclick="event.stopPropagation(); openProofForAgent('${ag.id}', event)"
                              title="View supporting case study &amp; benchmark">
                        ✦ ${ag.badge || 'High ROI'} <span class="sc-impact-cue">&#8599;</span>
                      </button>
                      <div style="display:flex; align-items:center; gap:7px;">
                        ${_getLiveGeUrlForAgent(ag.id) ? `<a href="${_getLiveGeUrlForAgent(ag.id)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();" style="text-decoration:none; padding:6px 12px; border-radius:999px; background:#1a73e8; color:#fff; font:700 12px var(--font-display);">Open in GE &#8599;</a>` : ''}
                        <button type="button" class="agent-plug-btn" style="padding:7px 14px; font-size:12.5px;" onclick="event.stopPropagation(); openAgentPage('${ag.id}', true, event)">
                          <span>Blueprint &rarr;</span>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div class="sc-flip-back">
                    <div class="sc-flip-top-row">
                      <span class="sc-flip-kicker">AGENT SUMMARY</span>
                      <span class="sc-flip-hint">↺ Back</span>
                    </div>
                    <div class="sc-flip-back-text">${escTwinHtml(getAgentStory(ag))}</div>
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                      <span class="sc-flip-pill">${getAgentBuildClassification(ag).label}</span>
                      <button type="button" class="agent-plug-btn" style="padding:7px 14px; font-size:12.5px;" onclick="event.stopPropagation(); openAgentPage('${ag.id}', true, event)">
                        <span>Open Studio &rarr;</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Minimal-Text Clickable Bottom Persona Impact Box -->
      <button type="button" class="sc-bottom-impact-bar sc-impact-link-box"
              style="--imp-accent: ${dept.color};"
              onclick="openProofForPersona('${p.id}', event)"
              title="View backed problem cost data &amp; modeled impact">
        <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
          <span class="sc-bottom-impact-kicker">${(p.impactDimension || 'ROLE IMPACT').toUpperCase()}</span>
          <span class="sc-bottom-impact-metric">${p.headlineStat}</span>
        </div>
        <span class="sc-bottom-impact-right">
          <span>${p.toilHoursBefore} &rarr; ${p.toilHoursAfter}</span>
          <span class="sc-impact-cue">&#8599;</span>
        </span>
      </button>
    </div>
  `;

  hydrateAssets();
  showActivePage('pagePersona');
  const wrap = document.getElementById('personaGenieWrap');
  if (sRect && wrap) {
    animateGenieOutOfBox(sRect, wrap, dept.color);
  }
}
