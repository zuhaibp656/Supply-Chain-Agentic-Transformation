// Enterprise Twin Studio V2.1 Overlay, Hydration & Live SSE Generator

/* =========================================================================
   ENTERPRISE TWIN STUDIO V2.1 — IMMACULATE ZERO-BREAKAGE OVERLAY ENGINE
   ========================================================================= */
let BASELINE_DEPARTMENTS = null;
let BASELINE_PERSONAS = null;
let BASELINE_AGENTS = null;
let BASELINE_VALUE_CHAINS = null;
let ORIG_CFO_EMBLEM_HTML = null;
let CURRENT_TWIN = null;
let TWIN_SHOW_ALL_60 = false;
let STUDIO_BACKEND_AVAILABLE = false;

function escTwinHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function ensureTwinBaselines() {
  if (!BASELINE_DEPARTMENTS) BASELINE_DEPARTMENTS = JSON.parse(JSON.stringify(DEPARTMENTS));
  if (!BASELINE_PERSONAS) BASELINE_PERSONAS = JSON.parse(JSON.stringify(PERSONAS));
  if (!BASELINE_AGENTS) BASELINE_AGENTS = JSON.parse(JSON.stringify(AGENTS));
  if (!BASELINE_VALUE_CHAINS) BASELINE_VALUE_CHAINS = JSON.parse(JSON.stringify(VALUE_CHAINS));
  if (ORIG_CFO_EMBLEM_HTML === null) {
    const emb = document.querySelector('.cfo-sc-emblem');
    if (emb) ORIG_CFO_EMBLEM_HTML = emb.innerHTML;
  }
}

function restoreCanonicalBaselines() {
  ensureTwinBaselines();
  for (const k of Object.keys(DEPARTMENTS)) delete DEPARTMENTS[k];
  for (const k of Object.keys(BASELINE_DEPARTMENTS)) {
    DEPARTMENTS[k] = JSON.parse(JSON.stringify(BASELINE_DEPARTMENTS[k]));
  }
  for (const k of Object.keys(PERSONAS)) delete PERSONAS[k];
  for (const k of Object.keys(BASELINE_PERSONAS)) {
    PERSONAS[k] = JSON.parse(JSON.stringify(BASELINE_PERSONAS[k]));
  }
  for (const k of Object.keys(AGENTS)) delete AGENTS[k];
  for (const k of Object.keys(BASELINE_AGENTS)) {
    AGENTS[k] = JSON.parse(JSON.stringify(BASELINE_AGENTS[k]));
  }
  for (const k of Object.keys(VALUE_CHAINS)) delete VALUE_CHAINS[k];
  for (const k of Object.keys(BASELINE_VALUE_CHAINS)) {
    VALUE_CHAINS[k] = JSON.parse(JSON.stringify(BASELINE_VALUE_CHAINS[k]));
  }
}

function renderAdaptiveTwinLogoBadge(brand, sizeClass = '') {
  if (!brand) return '';
  const logo = brand.logo || {};
  const uri = logo.data_uri || '';
  const rawPlate = logo.plate_style || 'light_plate';
  const plateCls = rawPlate === 'dark_plate' ? 'plate-dark' : (rawPlate === 'self_plated' ? 'plate-self' : 'plate-light');
  const mono = escTwinHtml(logo.monogram || (brand.canonical_name || 'SC').slice(0, 2).toUpperCase());
  if (!uri) {
    return `<span class="sc-twin-logo-plate plate-dark ${sizeClass}" style="font-family:var(--font-display); font-weight:800; font-size:14px; color:#fff;">${mono}</span>`;
  }
  return `<span class="sc-twin-logo-plate ${plateCls} ${sizeClass}"><img src="${escTwinHtml(uri)}" alt="${escTwinHtml(brand.canonical_name || 'Company')} logo" loading="eager" /></span>`;
}

function renderAgentTwinDivisionBanner(ag) {
  return '';
}

function updateNavbarAndTabCounts() {
  const pCount = Object.keys(PERSONAS).length;
  const aCount = Object.keys(AGENTS).length;
  const pillarCount = Object.keys(DEPARTMENTS).length;

  const rowEl = document.getElementById('deptRowContainer');
  if (rowEl) rowEl.setAttribute('data-pillar-count', String(pillarCount));

  const allTabTag = document.querySelector('#verticalTabsNavBar button[data-vtab="all"] .v-tab-tag');
  let totalSp = 0;
  Object.values(DEPARTMENTS).forEach(d => {
    const spLen = (d.subPillars || []).length;
    totalSp += spLen;
    const tabTag = document.querySelector(`#verticalTabsNavBar button[data-vtab="${d.id}"] .v-tab-tag`);
    if (tabTag) tabTag.textContent = `${spLen} Sub-Pillars · ${d.personaIds.length} Personas`;
  });
  if (allTabTag) allTabTag.textContent = `${totalSp} Sub-Pillars · ${pCount} Personas`;
  return { pCount, aCount, totalSp, pillarCount };
}

function mountTwinContextBar() {
  // Customer-facing front page: NEVER render `#twinActiveContextBar` ("Switch Company / Tailored Supply Chain Twin")
  const existingBar = document.getElementById('twinActiveContextBar');
  if (existingBar) existingBar.remove();

  const modalToggleBtn = document.getElementById('modalToggleShowAllBtn');
  if (!CURRENT_TWIN) {
    const heroBanner = document.getElementById('twinHeroCoBrandBanner');
    if (heroBanner) heroBanner.remove();
    const heroLockup = document.querySelector('.hero-logo-lockup');
    if (heroLockup) heroLockup.style.display = '';
    if (modalToggleBtn) modalToggleBtn.style.display = 'none';
    return;
  }

  const hiddenCount = (CURRENT_TWIN.hidden_agent_ids || []).length;
  if (modalToggleBtn) {
    if (hiddenCount > 0) {
      modalToggleBtn.style.display = 'inline-flex';
      modalToggleBtn.textContent = TWIN_SHOW_ALL_60
        ? `🎯 Focused View (${60 - hiddenCount}/60)`
        : `👁️ Show All 60 Agents`;
    } else {
      modalToggleBtn.style.display = 'none';
    }
  }
}

function toggleTwinShowAllAgents() {
  if (!CURRENT_TWIN) return;
  TWIN_SHOW_ALL_60 = !TWIN_SHOW_ALL_60;
  applyBrowserTwin(CURRENT_TWIN, { preserveShowAllFlag: true });
}

function applyBrowserTwin(twinData, opts = {}) {
  if (!twinData) return;
  if (!opts.preserveShowAllFlag) TWIN_SHOW_ALL_60 = false;
  ensureTwinBaselines();
  restoreCanonicalBaselines();

  CURRENT_TWIN = twinData;
  const isV2 = twinData.schema_version === '2.0' || Boolean(twinData.brand);
  const brand = isV2 ? (twinData.brand || {}) : {
    canonical_name: twinData.canonicalName || twinData.company_name || 'Enterprise',
    division_name: twinData.division_name || '',
    brand_accent: twinData.brandAccent || '#4285f4',
    executive_title: twinData.executiveTitle || ('Chief Supply Chain Officer, ' + (twinData.canonicalName || 'Enterprise')),
    executive_thesis: twinData.executiveThesis || '',
    logo: { data_uri: '', monogram: (twinData.canonicalName || 'SC').slice(0, 2).toUpperCase(), plate_style: 'dark_plate' }
  };

  const cName = brand.canonical_name || twinData.canonical_name || twinData.canonicalName || 'Enterprise';
  const divName = brand.division_name || twinData.division_name || '';
  const dispLabel = twinData.display_label || (divName ? `${cName} — ${divName}` : cName);
  const accent = brand.brand_accent || '#4285f4';

  // 1A. Reconstruct Dynamic Organization-Specific Operating Pillars (`3` to `8` Pillars — supporting added & removed pillars!)
  const activeCustomSpIds = new Set();
  const omittedSpSet = new Set(Array.isArray(twinData.omitted_sub_pillar_ids) ? twinData.omitted_sub_pillar_ids : []);
  if (Array.isArray(twinData.custom_pillars) && twinData.custom_pillars.length >= 3) {
    const canonicalSpMap = {};
    Object.values(BASELINE_DEPARTMENTS).forEach(bd => {
      (bd.subPillars || []).forEach(sp => {
        canonicalSpMap[sp.id] = JSON.parse(JSON.stringify(sp));
      });
    });

    for (const k of Object.keys(DEPARTMENTS)) delete DEPARTMENTS[k];

    twinData.custom_pillars.forEach((cp, idx) => {
      const pid = cp.pillar_id || (`pillar_${idx + 1}`);
      const pColor = cp.color || '#2563eb';
      const vNum = String(idx + 1).padStart(2, '0');
      const builtSubPillars = (cp.sub_pillar_ids || [])
        .map(spid => canonicalSpMap[spid] ? JSON.parse(JSON.stringify(canonicalSpMap[spid])) : null)
        .filter(Boolean);

      const builtPersonaIds = [];
      const builtAgentIds = [];

      builtSubPillars.forEach(sp => {
        activeCustomSpIds.add(sp.id);
        sp.color = pColor;
        (sp.items || []).forEach(it => {
          const rPid = (typeof PERSONA_MERGE_ALIASES !== 'undefined' && PERSONA_MERGE_ALIASES[it.personaId]) ? PERSONA_MERGE_ALIASES[it.personaId] : it.personaId;
          it.personaId = rPid;
          if (rPid && PERSONAS[rPid]) {
            PERSONAS[rPid].deptId = pid;
            PERSONAS[rPid].subPillarColor = pColor;
            if (!builtPersonaIds.includes(rPid)) builtPersonaIds.push(rPid);
          }
          if (it.agentId && AGENTS[it.agentId]) {
            AGENTS[it.agentId].deptId = pid;
            if (!builtAgentIds.includes(it.agentId)) builtAgentIds.push(it.agentId);
          }
        });
      });

      DEPARTMENTS[pid] = {
        id: pid,
        vNum,
        scorBadge: cp.scor_badge || cp.badge || `${vNum} · PILLAR`,
        name: cp.name || `Pillar ${idx + 1}`,
        tagline: cp.tagline || `${dispLabel} · ${cp.name || 'Operations'}`,
        subtitle: cp.subtitle || '',
        color: pColor,
        watermarkType: cp.watermark_type || 'demand_wave',
        pillarNamingBasis: cp.pillar_naming_basis || '',
        provenanceRationale: cp.provenance_rationale || '',
        companyEvidenceSignals: Array.isArray(cp.company_evidence_signals) ? cp.company_evidence_signals : [],
        jdProofItems: Array.isArray(cp.jd_proof_items) ? cp.jd_proof_items : [],
        verificationSources: Array.isArray(cp.verification_sources) ? cp.verification_sources : [],
        subPillars: builtSubPillars,
        personaIds: builtPersonaIds,
        agentIds: builtAgentIds
      };
    });

    // Align Suman specialist extension agents to their owning persona's active custom pillar;
    // omit any agent/persona whose sub-pillar was dynamically removed rather than dumping into Pillar 01!
    const activeAgentIdsFromCustom = new Set();
    Object.values(DEPARTMENTS).forEach(d => (d.agentIds || []).forEach(a => activeAgentIdsFromCustom.add(a)));
    Object.keys(AGENTS).forEach(aid => {
      const ag = AGENTS[aid];
      if (ag && ag.isSumanExtension) {
        const ownerPid = (typeof PERSONA_MERGE_ALIASES !== 'undefined' && PERSONA_MERGE_ALIASES[ag.primaryPersonaId])
          ? PERSONA_MERGE_ALIASES[ag.primaryPersonaId]
          : ag.primaryPersonaId;
        const ownerPer = ownerPid ? PERSONAS[ownerPid] : null;
        if (ownerPer && DEPARTMENTS[ownerPer.deptId] && !omittedSpSet.has(ownerPer.subPillarId)) {
          ag.deptId = ownerPer.deptId;
          if (!DEPARTMENTS[ownerPer.deptId].agentIds.includes(aid)) {
            DEPARTMENTS[ownerPer.deptId].agentIds.push(aid);
          }
          activeAgentIdsFromCustom.add(aid);
        } else if (!TWIN_SHOW_ALL_60) {
          delete AGENTS[aid];
        }
      } else if (omittedSpSet.size > 0 && !activeAgentIdsFromCustom.has(aid) && !TWIN_SHOW_ALL_60) {
        delete AGENTS[aid];
      }
    });

    const firstPid = Object.keys(DEPARTMENTS)[0];
    Object.values(AGENTS).forEach(ag => {
      if (!DEPARTMENTS[ag.deptId] && firstPid) ag.deptId = firstPid;
    });
    Object.values(PERSONAS).forEach(p => {
      if (!DEPARTMENTS[p.deptId] && firstPid && TWIN_SHOW_ALL_60) p.deptId = firstPid;
    });
  }

  // 1B. Apply Pillar & Sub-Pillar Process Renaming
  const pOvMap = twinData.pillar_overrides || {};
  const spOvMap = twinData.sub_pillar_overrides || {};
  Object.values(DEPARTMENTS).forEach(dept => {
    const po = pOvMap[dept.id];
    if (po) {
      if (po.custom_name && (!Array.isArray(twinData.custom_pillars) || twinData.custom_pillars.length < 3)) {
        dept.name = po.custom_name;
      }
      if (po.custom_tagline) dept.tagline = po.custom_tagline;
      if (po.custom_subtitle) dept.subtitle = po.custom_subtitle;
    }
    (dept.subPillars || []).forEach(sp => {
      const spo = spOvMap[sp.id];
      if (spo && spo.custom_name) {
        sp.canonicalName = sp.name;
        sp.name = spo.custom_name;
      }
    });
  });

  // 2. Apply 60 Persona Job Titles & Daily Toils
  const perMap = twinData.persona_overrides || twinData.personaOverrides || {};
  Object.keys(perMap).forEach(pid => {
    const resolvedPid = (typeof PERSONA_MERGE_ALIASES !== 'undefined' && PERSONA_MERGE_ALIASES[pid]) ? PERSONA_MERGE_ALIASES[pid] : pid;
    const p = PERSONAS[resolvedPid];
    if (!p) return;
    const isPrimaryKey = resolvedPid === pid;
    const po = perMap[pid];
    if (isPrimaryKey && po.title) { p.name = po.title; p._twinRenamed = true; }
    if (po.role) p.role = po.role;
    if (po.summary) p.summary = po.summary;
    if (po.grounding_source) p.groundingSource = po.grounding_source;
    const beforeTxt = po.manual_toil || po.manualToil;
    const afterTxt = po.agentic_impact || po.agenticImpact;
    if (p.dayInLife && p.dayInLife.length > 0) {
      const toilSlot = p.dayInLife.find(s => s.isToil) || p.dayInLife[0];
      if (beforeTxt) toilSlot.before = beforeTxt;
      if (afterTxt) toilSlot.after = afterTxt;
    }
  });

  // 2B. Apply Optional Company-Tailored Agent Names (`custom_agent_name`) while keeping `canonicalName`
  const agRelMap = twinData.agent_relevance || {};
  Object.keys(AGENTS).forEach(aid => {
    const baseAg = BASELINE_AGENTS[aid];
    const origClean = typeof cleanAgentName === 'function' ? cleanAgentName(baseAg ? baseAg.name : AGENTS[aid].name) : AGENTS[aid].name;
    AGENTS[aid].canonicalName = origClean;
    const rel = agRelMap[aid];
    if (rel) {
      if (rel.division_context) AGENTS[aid].twinDivisionContext = rel.division_context;
      if (rel.custom_agent_name && String(rel.custom_agent_name).trim()) {
        AGENTS[aid].name = String(rel.custom_agent_name).trim();
      }
      AGENTS[aid].geLiveMatch = (rel.ge_live_match !== undefined) ? Boolean(rel.ge_live_match) : !Boolean(rel.custom_agent_name && String(rel.custom_agent_name).trim());
      if (rel.target_persona_role) AGENTS[aid].twinTargetPersona = String(rel.target_persona_role).trim();
      if (Array.isArray(rel.architecture_steps) && rel.architecture_steps.length) {
        AGENTS[aid].twinArchitectureSteps = rel.architecture_steps;
      }
    }
  });

  // Sync renamed Sub-Pillars, Persona titles, & tailored Agent names onto Sub-Pillar items
  Object.values(DEPARTMENTS).forEach(dept => {
    (dept.subPillars || []).forEach(sp => {
      (sp.items || []).forEach(it => {
        if (PERSONAS[it.personaId]) {
          PERSONAS[it.personaId].subPillarName = sp.name;
          it.personaName = PERSONAS[it.personaId].name;
        }
        if (AGENTS[it.agentId]) {
          AGENTS[it.agentId].subPillarName = sp.name;
          it.agentName = AGENTS[it.agentId].name;
          if (PERSONAS[it.personaId]) {
            AGENTS[it.agentId].primaryPersonaName = PERSONAS[it.personaId].name;
          }
        }
      });
    });
  });

  // 3. Apply Smart Division Agent & Tightly-Aligned Persona Filtering (unless TWIN_SHOW_ALL_60 is true)
  const hiddenAgents = new Set(TWIN_SHOW_ALL_60 ? [] : (twinData.hidden_agent_ids || []));

  if (hiddenAgents.size > 0 || omittedSpSet.size > 0) {
    hiddenAgents.forEach(aid => { delete AGENTS[aid]; });

    Object.values(DEPARTMENTS).forEach(dept => {
      dept.subPillars = (dept.subPillars || [])
        .map(sp => ({
          ...sp,
          items: (sp.items || []).filter(it => !hiddenAgents.has(it.agentId) && Boolean(AGENTS[it.agentId]))
        }))
        .filter(sp => sp.items.length > 0);

      dept.agentIds = (dept.agentIds || []).filter(aid => Boolean(AGENTS[aid]));
    });

    // Keep every persona that still owns >=1 active agent in an active pillar; remove personas with 0 active agents
    const activePersonaIdsSet = new Set();
    Object.values(DEPARTMENTS).forEach(dept => {
      const deptPids = [];
      (dept.subPillars || []).forEach(sp => {
        (sp.items || []).forEach(it => {
          if (it.personaId && PERSONAS[it.personaId]) {
            activePersonaIdsSet.add(it.personaId);
            if (!deptPids.includes(it.personaId)) deptPids.push(it.personaId);
          }
        });
      });
      dept.personaIds = deptPids;
    });
    Object.keys(PERSONAS).forEach(pid => {
      if (!activePersonaIdsSet.has(pid)) {
        delete PERSONAS[pid];
      }
    });
    // Prune any Suman extra agents whose owning persona was removed
    Object.keys(AGENTS).forEach(aid => {
      const ag = AGENTS[aid];
      if (ag && ag.isSumanExtension && ag.primaryPersonaId && !PERSONAS[ag.primaryPersonaId]) {
        delete AGENTS[aid];
      }
    });
    Object.values(DEPARTMENTS).forEach(dept => {
      dept.agentIds = (dept.agentIds || []).filter(aid => Boolean(AGENTS[aid]));
    });
  }

  // Dynamically recompute Cross-Pillar labels from THIS Twin's active custom pillar names (zero stale base labels!)
  Object.values(PERSONAS).forEach(p => {
    if (!p) return;
    const spannedDepts = [];
    Object.values(DEPARTMENTS).forEach(d => {
      const hasPersona = (d.personaIds || []).includes(p.id) ||
        (d.subPillars || []).some(sp => (sp.items || []).some(it => it.personaId === p.id));
      if (hasPersona && !spannedDepts.includes(d.name)) spannedDepts.push(d.name);
    });
    if (spannedDepts.length >= 2) {
      p.isCrossPillar = true;
      p.crossPillarsLabel = spannedDepts.join(' · ');
    } else if (p.isCrossPillar && DEPARTMENTS[p.deptId]) {
      p.crossPillarsLabel = DEPARTMENTS[p.deptId].name;
    }
  });

  // Reset selectedDeptId if previous pillar no longer exists in DEPARTMENTS
  if (typeof selectedDeptId !== 'undefined' && selectedDeptId && !DEPARTMENTS[selectedDeptId]) {
    selectedDeptId = null;
  }

  // 4. Update 4 Cross-Pillar Process Journeys & Guard Any Stage Referencing a Hidden Agent
  const procMap = twinData.process_overrides || {};
  Object.values(VALUE_CHAINS).forEach(vc => {
    const pr = procMap[vc.id];
    if (pr) {
      if (pr.custom_title) {
        vc.shortTitle = pr.custom_title;
        vc.title = pr.custom_title;
      }
      if (pr.custom_subtitle) vc.cardSubtitle = pr.custom_subtitle;
    }
    (vc.stages || []).forEach(st => {
      if (!AGENTS[st.agentId]) {
        const fallbackAg = Object.values(AGENTS)[0];
        if (fallbackAg) {
          st.agentId = fallbackAg.id;
          if (fallbackAg.primaryPersonaId && PERSONAS[fallbackAg.primaryPersonaId]) {
            st.ownerPersonaId = fallbackAg.primaryPersonaId;
          }
        }
      }
      if (st.ownerPersonaId && PERSONAS[st.ownerPersonaId]) {
        st.ownerLabel = PERSONAS[st.ownerPersonaId].name;
      }
    });
  });

  // 5. Update Brand Accent, 40px Navbar Logo Lockup, 70px Hero Showcase Card, & 58px CSCO Box Logo
  document.documentElement.style.setProperty('--sc-cyan', accent);
  const counts = updateNavbarAndTabCounts();

  const orgSecTitle = document.querySelector('#orgChartSection .section-title');
  if (orgSecTitle) {
    orgSecTitle.textContent = `${cName} Supply Chain — ${counts.pillarCount} Operating Pillars`;
  }

  const navDivEl = document.querySelector('.navbar .nav-divider');
  if (navDivEl) navDivEl.style.display = 'none';
  const cscoBadgeEl = document.querySelector('.nav-csco-badge');
  if (cscoBadgeEl) {
    cscoBadgeEl.innerHTML = `
      <span class="sc-twin-nav-lockup">
        <span class="sc-nav-times" aria-hidden="true">&times;</span>
        ${renderAdaptiveTwinLogoBadge(brand)}
        <span class="sc-twin-nav-co">${escTwinHtml(cName)}</span>
        ${divName ? `<span class="sc-twin-nav-div">${escTwinHtml(divName)}</span>` : ''}
        <button type="button" class="sc-twin-nav-refresh-btn" id="activeTwinNavRefreshBtn"
                title="Re-research with active & last-6-months JDs and verified articles"
                onclick="event.stopPropagation(); refreshActiveTwinLive()">
          <span>↻ Refresh</span>
        </button>
      </span>
    `;
  }

  const heroContent = document.querySelector('.hero-content');
  const heroTitleEl = document.querySelector('.hero-title');
  const heroLockup = document.querySelector('.hero-logo-lockup');
  if (heroLockup) heroLockup.style.display = 'none';
  if (heroContent && heroTitleEl) {
    let heroCobrand = document.getElementById('twinHeroCoBrandBanner');
    if (!heroCobrand) {
      heroCobrand = document.createElement('div');
      heroCobrand.id = 'twinHeroCoBrandBanner';
      heroCobrand.className = 'sc-twin-hero-cobrand';
      heroContent.insertBefore(heroCobrand, heroTitleEl);
    }
    heroCobrand.innerHTML = `
      <img data-asset="gemini_enterprise_dark.png" alt="Gemini Enterprise" class="sc-cobrand-gemini-img" />
      <span class="sc-cobrand-times" aria-hidden="true">&times;</span>
      ${renderAdaptiveTwinLogoBadge(brand, 'size-hero')}
      ${divName ? `<span class="sc-cobrand-div-pill">${escTwinHtml(divName)}</span>` : ''}
    `;
    heroTitleEl.innerHTML = `Agentic Transformation for <span class="gradient-word">${escTwinHtml(cName)} Supply Chain</span>`;
    if (typeof hydrateAssets === 'function') hydrateAssets();
  }

  const cfoEmblemEl = document.querySelector('.cfo-sc-emblem');
  if (cfoEmblemEl) {
    cfoEmblemEl.classList.add('has-twin-logo');
    cfoEmblemEl.innerHTML = renderAdaptiveTwinLogoBadge(brand, 'size-xl');
  }
  const cfoTitleEl = document.querySelector('.cfo-box-title');
  const cfoSubEl = document.querySelector('.cfo-box-sub');
  if (cfoTitleEl) cfoTitleEl.textContent = brand.executive_title || `Chief Supply Chain Officer, ${cName}`;
  if (cfoSubEl) {
    cfoSubEl.textContent = `${counts.pillarCount} Core Operating Pillars · ${counts.totalSp} Sub-Pillars · ${counts.pCount} Corporate Roles · ${counts.aCount} AI Agents`;
  }
  const footerTitleEl = document.querySelector('.global-authors-footer span');
  if (footerTitleEl) {
    footerTitleEl.innerHTML = `Gemini Enterprise &times; ${escTwinHtml(cName)} &middot; Supply Chain`;
  }
  document.title = `Gemini × ${dispLabel} — Supply Chain`;

  // 6. Re-render All Dynamic Surfaces Safely
  mountTwinContextBar();
  mountTwinResearchBriefDrawer(twinData, counts);
  renderOrgChart();
  if (typeof renderValueChainEntryCards === 'function') renderValueChainEntryCards();
  if (typeof populateNavbarQuickMenus === 'function') populateNavbarQuickMenus();

  // Refresh active subpage if open
  const activeView = document.querySelector('.page-view.active');
  const activeId = activeView ? activeView.id : 'pageHome';
  if (activeId === 'pagePersona') {
    if (typeof lastPersonaId !== 'undefined' && PERSONAS[lastPersonaId]) {
      openPersonaPage(lastPersonaId, false);
    } else {
      goHome();
    }
  } else if (activeId === 'pageAgent') {
    if (typeof lastAgentId !== 'undefined' && AGENTS[lastAgentId]) {
      openAgentPage(lastAgentId, false);
    } else {
      goHome();
    }
  } else if (activeId === 'pagePeriodic' && typeof openPeriodicTablePage === 'function') {
    openPeriodicTablePage('all', null, false);
  } else if (activeId === 'pageMindMap' && typeof openMindMapPage === 'function') {
    openMindMapPage('mindmap', null, null, false);
  } else if (activeId === 'pageDirectory' && typeof openPersonasDirectoryPage === 'function') {
    openPersonasDirectoryPage('all', '', false, currentDirMode || 'personas');
  } else if (activeId === 'pageEvidence' && typeof openEvidenceHubPage === 'function') {
    if (window.__REQUESTED_COMPANY_PROOF_TAB__) {
      currentEvidenceTab = 'company_proof';
      window.__REQUESTED_COMPANY_PROOF_TAB__ = false;
    }
    openEvidenceHubPage('all', false);
  } else if (activeId === 'pageValueChain' && typeof openProcessesHubPage === 'function') {
    openProcessesHubPage(false);
  } else if (activeId === 'pageBriefing' && typeof renderBriefingSlide === 'function') {
    briefingPillarActive = Object.keys(DEPARTMENTS || {})[0] || briefingPillarActive;
    renderBriefingSlide(currentBriefingIdx);
  }

  try {
    localStorage.setItem('ACTIVE_ENTERPRISE_TWIN_V2', JSON.stringify(twinData));
  } catch (e) {}
}

function switchClientTwin(clientKey) {
  if (clientKey === 'reset') {
    closeEnterpriseTwinModal();
    CURRENT_TWIN = null;
    TWIN_SHOW_ALL_60 = false;
    if (typeof selectedDeptId !== 'undefined') selectedDeptId = null;
    try {
      localStorage.removeItem('ACTIVE_ENTERPRISE_TWIN_V2');
      localStorage.removeItem('ACTIVE_ENTERPRISE_TWIN');
    } catch (e) {}

    restoreCanonicalBaselines();
    document.documentElement.style.setProperty('--sc-cyan', '#4285f4');
    updateNavbarAndTabCounts();

    const orgSecTitle = document.querySelector('#orgChartSection .section-title');
    if (orgSecTitle) orgSecTitle.textContent = 'Enterprise Supply Chain — 6 Core Operating Pillars';

    const navDivEl = document.querySelector('.navbar .nav-divider');
    if (navDivEl) navDivEl.style.display = '';
    const cscoBadgeEl = document.querySelector('.nav-csco-badge');
    if (cscoBadgeEl) cscoBadgeEl.textContent = 'Office of the CSCO · Supply Chain';

    const heroLockup = document.querySelector('.hero-logo-lockup');
    if (heroLockup) heroLockup.style.display = '';
    const heroTitleEl = document.querySelector('.hero-title');
    if (heroTitleEl) {
      heroTitleEl.innerHTML = 'Agentic Transformation for <span class="gradient-word">Supply Chain</span>';
    }

    const cfoEmblemEl = document.querySelector('.cfo-sc-emblem');
    if (cfoEmblemEl && ORIG_CFO_EMBLEM_HTML !== null) {
      cfoEmblemEl.classList.remove('has-twin-logo');
      cfoEmblemEl.innerHTML = ORIG_CFO_EMBLEM_HTML;
    }
    const briefEl = document.getElementById('twinResearchBriefWrap');
    if (briefEl) briefEl.remove();
    const cfoTitleEl = document.querySelector('.cfo-box-title');
    const cfoSubEl = document.querySelector('.cfo-box-sub');
    if (cfoTitleEl) cfoTitleEl.textContent = 'Chief Supply Chain Officer (CSCO)';
    if (cfoSubEl) cfoSubEl.textContent = '6 Core Operating Pillars · 20 Sub-Pillars · 51 Unique Personas · 60 AI Agents';
    const footerTitleEl = document.querySelector('.global-authors-footer span');
    if (footerTitleEl) {
      footerTitleEl.innerHTML = 'Gemini Enterprise &middot; Supply Chain (Office of the CSCO)';
    }
    document.title = 'Gemini Enterprise — Supply Chain (Office of the CSCO)';

    if (currentEvidenceTab === 'company_proof') currentEvidenceTab = 'benchmarks';
    syncFooterCompanyProofLink();
    mountTwinContextBar();
    renderOrgChart();
    if (typeof renderValueChainEntryCards === 'function') renderValueChainEntryCards();
    if (typeof populateNavbarQuickMenus === 'function') populateNavbarQuickMenus();

    if (window.location.pathname.startsWith('/t/')) {
      window.location.href = '/base';
      return;
    }
    goHome();
    return;
  }

  if (EMBEDDED_TWINS_V2[clientKey]) {
    closeEnterpriseTwinModal();
    applyBrowserTwin(EMBEDDED_TWINS_V2[clientKey]);
    return;
  }
  fetch(`/api/v1/twins/${encodeURIComponent(clientKey)}`)
    .then(r => r.ok ? r.json() : Promise.reject('not found'))
    .then(d => {
      const ov = d && (d.twin || d.overlay);
      if (ov) {
        closeEnterpriseTwinModal();
        applyBrowserTwin(ov);
      }
    })
    .catch(() => {});
}

function switchTwinModalTab(mode) {
  const createPane = document.getElementById('modalCreatePane');
  const savedPane = document.getElementById('modalSavedPane');
  const createBtn = document.getElementById('modalTabCreateBtn');
  const savedBtn = document.getElementById('modalTabSavedBtn');
  const isCreate = mode !== 'saved';
  if (createPane) createPane.style.display = isCreate ? 'block' : 'none';
  if (savedPane) savedPane.style.display = isCreate ? 'none' : 'block';
  if (createBtn) {
    createBtn.style.background = isCreate ? 'var(--g-blue)' : 'transparent';
    createBtn.style.color = isCreate ? '#fff' : 'var(--text-secondary)';
  }
  if (savedBtn) {
    savedBtn.style.background = !isCreate ? 'var(--g-blue)' : 'transparent';
    savedBtn.style.color = !isCreate ? '#fff' : 'var(--text-secondary)';
  }
}

function openTwinStudioEntry(ev) {
  if (ev) ev.stopPropagation();
  if (window.__ENTERPRISE_STUDIO_SERVER__ || STUDIO_BACKEND_AVAILABLE) {
    window.location.href = '/welcome';
    return;
  }
  openEnterpriseTwinModal();
}

function openEnterpriseTwinModal() {
  const m = document.getElementById('enterpriseTwinModal');
  if (m) {
    m.style.display = 'flex';
    switchTwinModalTab('create');
    populateModalSavedTwins();
  }
}

function closeEnterpriseTwinModal() {
  const m = document.getElementById('enterpriseTwinModal');
  if (m) m.style.display = 'none';
}

function populateModalSavedTwins() {
  const grid = document.getElementById('modalSavedTwinsGrid');
  if (!grid) return;
  const renderItems = (items) => {
    grid.innerHTML = items.map(it => {
      const fakeBrand = {
        canonical_name: it.company_name,
        logo: { data_uri: it.logo_data_uri || '', plate_style: it.logo_plate_style || 'light_plate', monogram: it.logo_monogram || 'SC' }
      };
      const pCnt = it.active_pillars_count || 6;
      return `
        <div style="background:var(--bg-surface); border:1.5px solid var(--border-strong); border-radius:16px; padding:12px 14px; display:flex; align-items:center; gap:12px; color:var(--text-primary);">
          <button type="button" onclick="switchClientTwin('${escTwinHtml(it.twin_slug)}')" style="text-align:left; background:transparent; border:none; padding:0; cursor:pointer; display:flex; align-items:center; gap:12px; color:var(--text-primary); flex:1; min-width:0;">
            ${renderAdaptiveTwinLogoBadge(fakeBrand, 'size-lg')}
            <div style="min-width:0; flex:1;">
              <div style="font-size:14.5px; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escTwinHtml(it.company_name)}</div>
              <div style="font-size:12px; color:var(--text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escTwinHtml(it.division_name || it.industry_sector || 'Enterprise')} · ${pCnt} Pillars · ${it.active_agents_count || 60}/60 Agents</div>
            </div>
          </button>
          <button type="button" class="switch-pill" style="font-size:11px; padding:5px 10px; flex-shrink:0;" title="Re-research active & last-6-months JDs and verified articles in-place" onclick="refreshModalSavedTwin('${escTwinHtml(it.company_name)}', '${escTwinHtml(it.division_name || '')}', '${escTwinHtml(it.twin_slug)}', this)">↻ Refresh</button>
        </div>
      `;
    }).join('');
  };

  const localItems = Object.values(EMBEDDED_TWINS_V2).map(ov => ({
    twin_slug: ov.twin_slug,
    company_name: ov.canonical_name,
    division_name: ov.division_name,
    industry_sector: (ov.brand || {}).industry_sector,
    logo_data_uri: ((ov.brand || {}).logo || {}).data_uri,
    logo_plate_style: ((ov.brand || {}).logo || {}).plate_style,
    logo_monogram: ((ov.brand || {}).logo || {}).monogram,
    active_pillars_count: ov.active_pillars_count || (ov.custom_pillars || []).length || 6,
    active_agents_count: ov.active_agents_count || 60
  }));
  renderItems(localItems);

  fetch('/api/v1/twins')
    .then(r => r.ok ? r.json() : null)
    .then(d => {
      if (d && Array.isArray(d.twins) && d.twins.length > 0) {
        STUDIO_BACKEND_AVAILABLE = true;
        const link = document.getElementById('openFullWelcomeStudioLink');
        if (link) link.style.display = 'inline-flex';
        renderItems(d.twins);
      }
    })
    .catch(() => {});
}

let _activeTwinRefreshAbort = null;

async function refreshActiveTwinLive(opts = {}) {
  if (!CURRENT_TWIN) return;
  const slug = CURRENT_TWIN.twin_slug;
  const cName = (CURRENT_TWIN.brand && CURRENT_TWIN.brand.canonical_name) || CURRENT_TWIN.canonical_name || CURRENT_TWIN.company_name || slug;
  if (!slug) return;

  const apiBase = await resolveTwinStudioApiBase();
  if (apiBase === null) {
    if (!opts.fromBrowserReload) {
      alert('Live Twin Research Server is not running on this static host. Open the Enterprise Twin Studio / Cloud Run URL to refresh with latest 6-month JDs.');
    }
    return;
  }

  if (_activeTwinRefreshAbort) {
    try { _activeTwinRefreshAbort.abort(); } catch (e) {}
  }
  _activeTwinRefreshAbort = new AbortController();

  let overlayEl = document.getElementById('scTwinLiveRefreshOverlay');
  if (!overlayEl) {
    overlayEl = document.createElement('div');
    overlayEl.id = 'scTwinLiveRefreshOverlay';
    overlayEl.className = 'sc-twin-refresh-toast-overlay';
    document.body.appendChild(overlayEl);
  }
  overlayEl.style.display = 'flex';
  overlayEl.innerHTML = `
    <div class="sc-twin-refresh-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:12px;">
        <div>
          <div style="font:700 11px var(--font-mono); text-transform:uppercase; letter-spacing:0.08em; color:var(--g-blue); margin-bottom:4px;">
            LIVE RE-RESEARCH · ACTIVE &amp; LAST 6 MONTHS JDs + VERIFIED ARTICLES
          </div>
          <h3 style="font:800 19px var(--font-display); margin:0; color:var(--text-primary);">
            Rebuilding ${escTwinHtml(cName)} Supply Chain Twin
          </h3>
        </div>
        <button type="button" class="back-btn" style="padding:5px 11px; font-size:12px;" onclick="cancelActiveTwinRefresh()">✕ Cancel</button>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:7px;">
        <span id="scLiveRefHeadline" style="font-size:13.5px; font-weight:700; color:var(--text-primary);">Connecting to Enterprise Twin Research Engine...</span>
        <span id="scLiveRefPct" style="font:700 12.5px var(--font-mono); color:var(--g-blue);">5%</span>
      </div>
      <div style="width:100%; height:8px; border-radius:999px; background:rgba(148,163,184,0.22); overflow:hidden; margin-bottom:14px;">
        <div id="scLiveRefBar" style="height:100%; width:6%; border-radius:999px; background:linear-gradient(90deg, #2563eb, #059669); transition:width 0.35s ease;"></div>
      </div>
      <div id="scLiveRefLog" style="max-height:190px; overflow-y:auto; display:grid; gap:6px; font-size:12.5px; color:var(--text-secondary); line-height:1.48;"></div>
    </div>
  `;

  const navBtn = document.getElementById('activeTwinNavRefreshBtn');
  if (navBtn) { navBtn.disabled = true; navBtn.innerHTML = '<span>↻ 5%</span>'; }

  const appendRefLog = (pct, msg, detail, isErr = false) => {
    const hl = document.getElementById('scLiveRefHeadline');
    const pEl = document.getElementById('scLiveRefPct');
    const barEl = document.getElementById('scLiveRefBar');
    const logEl = document.getElementById('scLiveRefLog');
    if (hl) { hl.textContent = msg; hl.style.color = isErr ? '#dc2626' : 'var(--text-primary)'; }
    if (pEl) pEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${Math.min(100, Math.max(6, pct))}%`;
    if (navBtn && !isErr) navBtn.innerHTML = `<span>↻ ${pct}%</span>`;
    if (logEl) {
      const row = document.createElement('div');
      row.innerHTML = `<span style="color:${isErr ? '#dc2626' : '#059669'}; font-weight:700;">[${pct}%]</span> <strong style="color:var(--text-primary);">${escTwinHtml(msg)}</strong>${detail ? ` <span style="color:var(--text-muted);">— ${escTwinHtml(detail)}</span>` : ''}`;
      logEl.appendChild(row);
      logEl.scrollTop = logEl.scrollHeight;
    }
  };

  try {
    const resp = await fetch(`${apiBase}/api/v1/twins/${encodeURIComponent(slug)}/refresh-stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: _activeTwinRefreshAbort.signal
    });
    if (!resp.ok || !resp.body) throw new Error('HTTP ' + resp.status);

    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let buf = '';
    let rebuiltOverlay = null;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const blocks = buf.split('\n\n');
      buf = blocks.pop() || '';
      for (const block of blocks) {
        const dataLine = block.split('\n').find(l => l.startsWith('data:'));
        if (!dataLine) continue;
        const ev = JSON.parse(dataLine.slice(5).trim());
        if (ev.error) throw new Error(ev.error);
        if (ev.message) appendRefLog(Number(ev.pct || 10), ev.message, ev.detail || '');
        if (ev.stage === 'done' && ev.overlay) rebuiltOverlay = ev.overlay;
      }
    }
    if (rebuiltOverlay) {
      EMBEDDED_TWINS_V2[rebuiltOverlay.twin_slug] = rebuiltOverlay;
      window.__INITIAL_TWIN__ = rebuiltOverlay;
      try {
        sessionStorage.setItem(`SC_TWIN_LAST_REFRESH_${slug}`, String(Date.now()));
      } catch (e) {}
      applyBrowserTwin(rebuiltOverlay);
      appendRefLog(100, `Updated ${cName} in-place (${rebuiltOverlay.active_pillars_count} Pillars · ${rebuiltOverlay.active_agents_count} Aligned Agents).`, '');
      setTimeout(() => {
        if (overlayEl) overlayEl.style.display = 'none';
      }, 950);
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    appendRefLog(0, `Refresh error: ${err.message || err}`, 'Click Cancel or try again.', true);
  } finally {
    const btn2 = document.getElementById('activeTwinNavRefreshBtn');
    if (btn2) { btn2.disabled = false; btn2.innerHTML = '<span>↻ Refresh</span>'; }
  }
}

function cancelActiveTwinRefresh() {
  if (_activeTwinRefreshAbort) {
    try { _activeTwinRefreshAbort.abort(); } catch (e) {}
    _activeTwinRefreshAbort = null;
  }
  const ov = document.getElementById('scTwinLiveRefreshOverlay');
  if (ov) ov.style.display = 'none';
  const btn2 = document.getElementById('activeTwinNavRefreshBtn');
  if (btn2) { btn2.disabled = false; btn2.innerHTML = '<span>↻ Refresh</span>'; }
}

async function refreshModalSavedTwin(companyName, divisionName, slug, btnEl) {
  if (!slug || btnEl.dataset.busy === '1') return;
  btnEl.dataset.busy = '1';
  const orig = btnEl.textContent;
  btnEl.textContent = '↻ 5%...';
  try {
    const apiBase = await resolveTwinStudioApiBase();
    if (apiBase === null) throw new Error('Studio API offline');
    const r = await fetch(`${apiBase}/api/v1/twins/${encodeURIComponent(slug)}/refresh-stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!r.ok || !r.body) throw new Error('HTTP ' + r.status);
    const reader = r.body.getReader();
    const decoder = new TextDecoder();
    let buf = '';
    let freshOv = null;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const blocks = buf.split('\n\n');
      buf = blocks.pop() || '';
      for (const block of blocks) {
        const dataLine = block.split('\n').find(l => l.startsWith('data:'));
        if (!dataLine) continue;
        const ev = JSON.parse(dataLine.slice(5).trim());
        if (ev.error) throw new Error(ev.error);
        if (ev.pct) btnEl.textContent = `↻ ${ev.pct}%`;
        if (ev.stage === 'done' && ev.overlay) freshOv = ev.overlay;
      }
    }
    if (freshOv) {
      EMBEDDED_TWINS_V2[freshOv.twin_slug] = freshOv;
      if (CURRENT_TWIN && CURRENT_TWIN.twin_slug === freshOv.twin_slug) {
        applyBrowserTwin(freshOv);
      }
    }
    btnEl.textContent = '✓ Updated';
    populateModalSavedTwins();
    setTimeout(() => { btnEl.textContent = orig; btnEl.dataset.busy = ''; }, 2000);
  } catch (e) {
    btnEl.textContent = '⚠ Retry';
    btnEl.dataset.busy = '';
    setTimeout(() => { btnEl.textContent = orig; }, 2200);
  }
}

async function resolveTwinStudioApiBase() {
  try {
    const r0 = await fetch('/api/v1/health');
    if (r0.ok) {
      const d0 = await r0.json();
      if (d0 && d0.status === 'healthy') return '';
    }
  } catch (e) {}
  try {
    const r1 = await fetch('http://localhost:8095/api/v1/health');
    if (r1.ok) {
      const d1 = await r1.json();
      if (d1 && d1.status === 'healthy') return 'http://localhost:8095';
    }
  } catch (e) {}
  return null;
}

async function executeTwinGeneration() {
  const coEl = document.getElementById('twinCompanyInput');
  const divEl = document.getElementById('twinDivisionInput');
  const geoEl = document.getElementById('twinGeoInput');
  const focusEl = document.getElementById('twinFocusInput');
  const logoEl = document.getElementById('twinLogoUrlInput');
  const refreshEl = document.getElementById('twinForceRefreshCheckbox');

  const company = (coEl ? coEl.value : '').trim();
  if (!company) {
    if (coEl) coEl.focus();
    return;
  }
  const division = (divEl ? divEl.value : '').trim();
  const geography = (geoEl ? geoEl.value : '').trim() || 'Global';
  const notes = (focusEl ? focusEl.value : '').trim();
  const logoUrl = (logoEl ? logoEl.value : '').trim();
  const forceRefresh = refreshEl ? Boolean(refreshEl.checked) : true;

  const hud = document.getElementById('twinProgressHud');
  const hudStatus = document.getElementById('hudStatusText');
  const hudPct = document.getElementById('hudPercentText');
  const hudBar = document.getElementById('hudProgressBar');
  const hudLog = document.getElementById('hudStepLog');
  if (hud) hud.style.display = 'block';
  if (hudLog) hudLog.innerHTML = '';

  const appendStep = (pct, msg, detail, isErr = false) => {
    if (hudStatus) {
      hudStatus.textContent = msg;
      hudStatus.style.color = isErr ? 'var(--g-red)' : 'var(--g-blue)';
    }
    if (hudPct) hudPct.textContent = pct + '%';
    if (hudBar) hudBar.style.width = pct + '%';
    if (hudLog) {
      const row = document.createElement('div');
      row.innerHTML = `<span style="color:${isErr ? 'var(--g-red)' : 'var(--g-green)'}; font-weight:700;">[${pct}%]</span> ${escTwinHtml(msg)} ${detail ? `<span style="color:var(--text-muted);">— ${escTwinHtml(detail)}</span>` : ''}`;
      hudLog.appendChild(row);
    }
  };

  appendStep(5, `Connecting to Enterprise Twin Research Engine for ${company}...`, 'Gemini 3.1 Pro + Google Search Grounding');
  const apiBase = await resolveTwinStudioApiBase();
  if (apiBase === null) {
    appendStep(0, 'Live Research Server unreachable on this static host.', 'Open Enterprise Twin Studio (port 8095 / Cloud Run) to synthesize new companies in real time.', true);
    return;
  }

  try {
    const response = await fetch(`${apiBase}/api/v1/twins/generate-stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        company_name: company,
        division_name: division,
        geography: geography,
        focus: notes,
        custom_logo_input: logoUrl,
        force_refresh: forceRefresh
      })
    });

    if (!response.ok || !response.body) {
      throw new Error(`HTTP ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buf = '';
    let finalPayload = null;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const blocks = buf.split('\n\n');
      buf = blocks.pop() || '';
      for (const block of blocks) {
        const dataLine = block.split('\n').find(l => l.startsWith('data:'));
        if (!dataLine) continue;
        const ev = JSON.parse(dataLine.slice(5).trim());
        if (ev.error) throw new Error(ev.error);
        const pct = Number(ev.pct || 10);
        if (ev.message) appendStep(pct, ev.message, ev.detail || '');
        if (ev.stage === 'done') finalPayload = ev;
      }
    }

    if (finalPayload && finalPayload.overlay) {
      if (apiBase === '' && finalPayload.redirect_url) {
        setTimeout(() => { window.location.href = finalPayload.redirect_url; }, 400);
      } else {
        applyBrowserTwin(finalPayload.overlay);
        setTimeout(() => closeEnterpriseTwinModal(), 500);
      }
    }
  } catch (err) {
    appendStep(0, `Synthesis failed: ${err.message || err}`, 'Please retry.', true);
  }
}
