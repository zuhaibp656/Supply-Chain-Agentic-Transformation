// Portal Bootstrap Orchestrator (DOMContentLoaded, Theme, Assets & Twin Hydration)

document.addEventListener('DOMContentLoaded', () => {
  ensureTwinBaselines();

  initPortalTheme();
  hydrateAssets();
  initHeroSupplyChainCanvas();
  renderOrgChart();
  if (typeof mountHomeAiFunctionStack === 'function') mountHomeAiFunctionStack();
  if (typeof renderValueChainEntryCards === 'function') renderValueChainEntryCards();
  if (typeof populateNavbarQuickMenus === 'function') populateNavbarQuickMenus();
  hydrateAssets();
  handleUrlHash();

  // Check backend studio availability quietly
  fetch('/api/v1/health')
    .then(r => r.ok ? r.json() : null)
    .then(d => { if (d && d.status === 'healthy') STUDIO_BACKEND_AVAILABLE = true; })
    .catch(() => {});

  const params = new URLSearchParams(window.location.search || '');
  if (params.get('reset_twin') === '1') {
    try {
      localStorage.removeItem('ACTIVE_ENTERPRISE_TWIN_V2');
      localStorage.removeItem('ACTIVE_ENTERPRISE_TWIN');
    } catch (e) {}
    return;
  }

  // Priority 1: Server-hydrated twin injected on `/t/<twin_slug>`
  if (window.__INITIAL_TWIN__) {
    applyBrowserTwin(window.__INITIAL_TWIN__);
    // Browser reload (F5 / Cmd+R) only reloads the page; live re-research runs exclusively from the Saved Portals Refresh button.
    return;
  }

  // Priority 2: URL query `?twin=<slug>`
  const urlTwin = params.get('twin');
  if (urlTwin) {
    if (EMBEDDED_TWINS_V2[urlTwin]) {
      applyBrowserTwin(EMBEDDED_TWINS_V2[urlTwin]);
    } else {
      fetch(`/api/v1/twins/${encodeURIComponent(urlTwin)}`)
        .then(r => r.ok ? r.json() : null)
        .then(d => {
          const ov = d && (d.twin || d.overlay);
          if (ov) applyBrowserTwin(ov);
        })
        .catch(() => {});
    }
    return;
  }

  // Priority 3: Restore active v2 twin from localStorage if previously selected
  try {
    const cachedStr = localStorage.getItem('ACTIVE_ENTERPRISE_TWIN_V2');
    if (cachedStr) {
      const cached = JSON.parse(cachedStr);
      if (cached && cached.schema_version === '2.0') {
        applyBrowserTwin(cached);
      }
    }
  } catch (e) {}
});
