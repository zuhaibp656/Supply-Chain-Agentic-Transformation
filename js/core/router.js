// Multi-Page Router, History & URL Hash Controller

/* =========================================================================
   MULTI-PAGE SWITCHING & HISTORY HANDLING
   ========================================================================= */
function showActivePage(pageId) {
  const target = document.getElementById(pageId);
  if (target && target.classList.contains('active')) {
    return;
  }
  document.querySelectorAll('#pageAgent video, #pageValueChain video').forEach(v => {
    try { v.pause(); } catch (e) {}
  });
  document.querySelectorAll('.page-view').forEach(el => el.classList.remove('active'));
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function goHome() {
  history.pushState({ page: 'home' }, '', '#');
  showActivePage('pageHome');
}

function goToOrgChart() {
  history.pushState({ page: 'home' }, '', '#orgChart');
  hydrateAssets();
  renderOrgChart();
  populateNavbarQuickMenus();
  hydrateAssets();
  showActivePage('pageHome');
  requestAnimationFrame(() => {
    const el = document.getElementById('orgChartSection');
    if (el) smoothGlideToElement(el, 74, 540);
  });
}

window.addEventListener('popstate', () => {
  handleUrlHash();
});


function handleUrlHash() {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'briefing' || hash.startsWith('briefing/')) {
    const sidx = parseInt(hash.split('/')[1] || '0', 10) || 0;
    openBriefingSlide(sidx, false);
    return;
  }
  if (hash === 'directory') {
    openPersonasDirectoryPage('all', '', false);
    return;
  }
  if (hash === 'architecture') {
    openArchitecturePage(false);
    return;
  }
  if (hash === 'periodic' || hash.startsWith('periodic/')) {
    const aid = hash.split('/')[1] || null;
    openPeriodicTablePage('all', aid, false);
    return;
  }
  if (hash === 'evidence' || hash.startsWith('evidence/')) {
    const parts = hash.split('/');
    if (parts[1] === 'company-proof') {
      currentEvidenceFocus = null;
      currentEvidenceSubPillar = 'all';
      window.__REQUESTED_COMPANY_PROOF_TAB__ = true;
      currentEvidenceTab = (typeof CURRENT_TWIN !== 'undefined' && CURRENT_TWIN) ? 'company_proof' : 'benchmarks';
      openEvidenceHubPage('all', false, null, null, 'all');
      return;
    }
    if (parts[1] === 'agent' && parts[2] && AGENTS[parts[2]]) {
      openProofForAgent(parts[2], null);
      return;
    }
    if (parts[1] === 'persona' && parts[2] && PERSONAS[parts[2]]) {
      openProofForPersona(parts[2], null);
      return;
    }
    if (parts[1] === 'subpillar' && parts[2]) {
      const spId = parts[2];
      const ld = resolveLiveDeptForSubPillar(spId, null);
      currentEvidenceFocus = null;
      currentEvidenceSubPillar = spId;
      openEvidenceHubPage(ld ? ld.id : 'all', false, null, null, spId);
      return;
    }
    const pId = parts[1] || 'all';
    currentEvidenceFocus = null;
    currentEvidenceSubPillar = 'all';
    openEvidenceHubPage(pId, false, null, null, 'all');
    return;
  }
  if (hash === 'mindmap' || hash.startsWith('mindmap/')) {
    const fid = hash.split('/')[1] || null;
    openMindMapPage('all', fid, false);
    return;
  }
  if (hash.startsWith('persona/')) {
    const pid = hash.split('/')[1];
    if (PERSONAS[pid]) {
      openPersonaPage(pid, false);
      return;
    }
  } else if (hash.startsWith('agent/')) {
    const aid = hash.split('/')[1];
    if (AGENTS[aid]) {
      openAgentPage(aid, false);
      return;
    }
  } else if (hash.startsWith('blueprint/')) {
    const bid = hash.split('/')[1];
    if (AGENTS[bid]) {
      openAgentBlueprintPage(bid, false);
      return;
    }
  } else if (hash === 'processes') {
    openProcessesHubPage(false);
    return;
  } else if (hash.startsWith('valuechain/')) {
    const vcid = hash.split('/')[1];
    if (VALUE_CHAINS[vcid]) {
      openValueChainPage(vcid, false);
      return;
    }
  }
  if (window.__BOOT_PAGE__ === 'periodic') {
    openPeriodicTablePage('all', null, false);
    return;
  }
  if (window.__BOOT_PAGE__ === 'mindmap') {
    openMindMapPage('mindmap', null, null, false);
    return;
  }
  showActivePage('pageHome');
  if (hash === 'orgChart') {
    setTimeout(() => {
      const el = document.getElementById('orgChartSection');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  }
}
