// GM3E Scroll Progress Bar, Nav Pill Sync & L0->L5 Maturity Studio

/* GM3E Scroll Progress Bar + Active Pill Sync + Interactive Supply Chain Maturity Studio (L0 -> L5) */
(function initGm3eEnhancements() {
  // 1. Scroll progress bar
  window.addEventListener('scroll', () => {
    const bar = document.getElementById('scScrollProgressBar');
    if (!bar) return;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
    bar.style.width = Math.min(100, Math.round((window.scrollY / max) * 100)) + '%';
  }, { passive: true });

  // 2. Sync active pill in GM3E Top Bar when showActivePage runs
  function syncM3Nav(pageId) {
    let targetKey = pageId;
    if (pageId === 'pageDirectory') {
      targetKey = (typeof currentDirMode !== 'undefined' && currentDirMode === 'agents')
        ? 'pageDirectoryAgents'
        : 'pageDirectoryPersonas';
    }
    document.querySelectorAll('#m3PrimaryNav .nav-pill-btn').forEach(btn => {
      btn.classList.toggle('m3-active', btn.dataset.m3Page === targetKey);
    });
  }
  if (typeof window.showActivePage === 'function' && !window.__m3NavWrapped) {
    window.__m3NavWrapped = true;
    const origShow = window.showActivePage;
    window.showActivePage = function(pageId) {
      const res = origShow.apply(this, arguments);
      syncM3Nav(pageId);
      return res;
    };
  }

  // 3. Interactive 6-Stage Supply Chain Maturity Studio (L0 -> L5)
  const SC_MATURITY_STAGES = [
    {
      lv: 'L0',
      stage: 'Manual Silos',
      mantra: 'Firefight It',
      autonomy: 'Spreadsheets & Email',
      bg: '#ebedfb', bdr: '#c2c6d6', fg: '#343846', darkBg: '#1c1f29', darkBdr: '#3a3e4d', darkFg: '#cbd5e1',
      era: 'Legacy ERP Batch Era',
      planner: 'Planners spend 60%+ of their week exporting CSVs from SAP, WMS, and TMS to reconcile demand variances, safety stocks, and open purchase orders by hand.',
      ops: 'Plants, warehouses, and dispatchers react only after a stockout, line-stop, or dock bottleneck has already occurred.',
      ecosystem: 'Suppliers and carriers communicate via static emails, PDFs, and delayed EDI 850/210 batches with multi-day blind spots.',
      stack: 'Fragmented on-premise ERP/WMS/TMS silos with static weekly reporting and zero real-time cross-system reasoning.'
    },
    {
      lv: 'L1',
      stage: 'Visibility',
      mantra: 'Show Me',
      autonomy: 'Descriptive Dashboards',
      bg: '#eef7ff', bdr: '#bae0ff', fg: '#0369a1', darkBg: '#102536', darkBdr: '#1d4968', darkFg: '#7dd3fc',
      era: 'Cloud Data Warehouse Era',
      planner: 'Planners view unified KPIs (OTIF, Inventory Turns, Forecast Accuracy) in BI dashboards, but still diagnose root causes and execute fixes manually.',
      ops: 'Control towers display late shipments and line downtime in real time, generating alert fatigue without recommending fixes.',
      ecosystem: 'Tier-1 supplier scorecards and carrier GPS feeds are visible in dashboards, while Tier-2/3 risks remain hidden.',
      stack: 'BigQuery + Google Cloud Cortex Framework v7 unifying SAP, WMS, and TMS data products into a single real-time semantic layer.'
    },
    {
      lv: 'L2',
      stage: 'Copilot Assist',
      mantra: 'Advise Me',
      autonomy: 'Human-Prompted AI',
      bg: '#e8f0fe', bdr: '#b8d2ff', fg: '#004396', darkBg: '#122442', darkBdr: '#254b87', darkFg: '#aec6ff',
      era: 'Generative AI Copilot Era',
      planner: 'Planners ask natural-language questions to summarize forecast drift, compare vendor quotes, and draft executive S&OP memos in seconds.',
      ops: 'Shift leads use multimodal vision & chat copilots to inspect defect logs, summarize dock delays, and draft dispatch adjustments.',
      ecosystem: 'Procurement & logistics teams auto-audit carrier freight invoices and summarize supplier contract clauses with Document AI.',
      stack: 'Gemini Enterprise + Vertex AI Search + BigQuery ML + TimesFM probabilistic forecasting grounded in enterprise data.'
    },
    {
      lv: 'L3',
      stage: 'Governed Autonomy',
      mantra: 'Stage It For Me',
      autonomy: '1-Click Human Sign-Off',
      sweet: true,
      bg: '#dffaf4', bdr: '#99e9db', fg: '#00574c', darkBg: '#0f2c28', darkBdr: '#1b574f', darkFg: '#5eead4',
      era: '2026 Enterprise Sweet Spot',
      planner: 'Agents continuously sense POS, weather, and lead-time drift, run deterministic OR-Tools / TimesFM math, and stage 1-click ERP approvals.',
      ops: 'Finite production re-sequencing, 3D LIFO truck load plans, and MEIO safety-stock shifts are pre-computed with full financial impact & guardrails.',
      ecosystem: 'Tier-N risk sentinels detect port or supplier disruptions early, pre-qualify alternate vendors, and draft governed PO reallocations.',
      stack: '60 Live Vertex AI ADK Agents + Google OR-Tools + Apigee MCP write-back gates + Model Armor safety guardrails.'
    },
    {
      lv: 'L4',
      stage: 'Cross-Pillar Mesh',
      mantra: 'Coordinate Across Teams',
      autonomy: 'Multi-Agent A2A Handoffs',
      bg: '#f0edff', bdr: '#d4cbff', fg: '#4a3f6f', darkBg: '#231e38', darkBdr: '#463b6e', darkFg: '#ccbff7',
      era: 'Agent-to-Agent (A2A) Era',
      planner: 'Demand Sensing automatically hands off surge signals to MEIO Inventory, Finite Production Scheduling, and FleetFlow Dispatch via A2A protocols.',
      ops: 'Plant changeover delays dynamically trigger warehouse wave re-slotting, carrier appointment shifts, and customer ATP promise updates.',
      ecosystem: 'Approved policy thresholds allow bounded autonomous execution for low-risk expedites, mode shifts, and freight audit disputes.',
      stack: 'Agent2Agent (A2A) Orchestration + Cloud Spanner Supply Graph + Vertex AI Agent Engine + Eventarc real-time triggers.'
    },
    {
      lv: 'L5',
      stage: 'Self-Healing Network',
      mantra: 'Run & Optimize',
      autonomy: 'Autonomous Closed Loop',
      bg: '#1473f2', bdr: '#1473f2', fg: '#ffffff', darkBg: '#1473f2', darkBdr: '#aec6ff', darkFg: '#ffffff',
      era: 'Autonomous Value Chain',
      planner: 'The Office of the CSCO sets strategic margin, service-level, and Scope 3 ESG guardrails while the agent mesh continuously balances the network.',
      ops: 'Factories, automated warehouses, and multi-modal fleets self-rebalance in real time against weather, tariff, and demand shocks.',
      ecosystem: 'Multi-enterprise agent networks negotiate capacity, dynamic pricing, and circular returnable packaging loops automatically.',
      stack: 'Full-Stack Autonomous Supply Chain Digital Twin on Google Cloud with continuous reinforcement optimization and auditable governance.'
    }
  ];

  let activeMatIdx = 3; // Default: L3 Governed Autonomy (2026 Sweet Spot)

  function buildMaturityCurveSvg(selIdx) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const pts = [
      { x: 75, y: 158 },
      { x: 245, y: 136 },
      { x: 415, y: 108 },
      { x: 585, y: 74 },
      { x: 755, y: 46 },
      { x: 925, y: 24 }
    ];
    const pathD = 'M 75 158 C 190 148, 300 125, 415 108 C 520 92, 635 58, 755 46 C 835 36, 885 28, 925 24';
    const areaD = pathD + ' L 925 182 L 75 182 Z';
    const gridStroke = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)';
    const labelColor = isDark ? '#94a3b8' : '#64748b';
    const activeText = isDark ? '#ffffff' : '#0f172a';

    const nodesHtml = pts.map((pt, i) => {
      const st = SC_MATURITY_STAGES[i];
      const isSel = i === selIdx;
      const fill = isSel ? '#1473f2' : (st.sweet ? '#059669' : (isDark ? '#1e293b' : '#ffffff'));
      const stroke = isSel ? '#1473f2' : (st.sweet ? '#059669' : '#64748b');
      return `
        <g class="sc-mat-node" data-mat-idx="${i}" style="cursor:pointer;">
          ${isSel ? `<circle cx="${pt.x}" cy="${pt.y}" r="18" fill="rgba(20,115,242,0.18)"/>` : ''}
          <circle cx="${pt.x}" cy="${pt.y}" r="${isSel ? 10 : 7}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
          <text x="${pt.x}" y="${pt.y + 28}" text-anchor="middle" font-family="Google Sans Flex, Inter, sans-serif" font-size="11.5" font-weight="${isSel ? 800 : 600}" fill="${isSel ? activeText : labelColor}">${st.lv} · ${st.stage}</text>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 1000 202" width="100%" style="display:block; min-width:680px; height:auto;">
        <defs>
          <linearGradient id="scMatAreaGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#64748b" stop-opacity="0.08"/>
            <stop offset="55%" stop-color="#059669" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#1473f2" stop-opacity="0.24"/>
          </linearGradient>
          <linearGradient id="scMatLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#64748b"/>
            <stop offset="55%" stop-color="#059669"/>
            <stop offset="100%" stop-color="#1473f2"/>
          </linearGradient>
        </defs>
        <line x1="40" y1="45" x2="960" y2="45" stroke="${gridStroke}" stroke-dasharray="4 4"/>
        <line x1="40" y1="100" x2="960" y2="100" stroke="${gridStroke}" stroke-dasharray="4 4"/>
        <line x1="40" y1="155" x2="960" y2="155" stroke="${gridStroke}" stroke-dasharray="4 4"/>
        <path d="${areaD}" fill="url(#scMatAreaGrad)"/>
        <path d="${pathD}" fill="none" stroke="url(#scMatLineGrad)" stroke-width="3.5" stroke-linecap="round"/>
        ${nodesHtml}
      </svg>
    `;
  }

  function renderSupplyChainMaturityStudio() {
    const slot = document.getElementById('scMaturitySection');
    if (!slot) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const cur = SC_MATURITY_STAGES[activeMatIdx] || SC_MATURITY_STAGES[3];

    slot.innerHTML = `
      <div class="sc-mat-head">
        <div>
          <div class="sc-mat-eyebrow">AGENTIC MATURITY CURVE · CLICK ANY STAGE OR CURVE NODE</div>
          <h2 class="sc-mat-title">Supply Chain Maturity in the Age of Agentic AI</h2>
          <p class="sc-mat-sub">Explore how enterprise supply chains evolve from manual ERP spreadsheets (<strong>L0</strong>) to governed 1-click autonomy (<strong>L3–L4</strong>) across planning, manufacturing, warehousing, and logistics.</p>
        </div>
        <span class="sc-mat-sweet-chip">
          <span class="material-symbols-rounded" style="font-size:16px; font-variation-settings:'FILL' 1;">star</span>
          2026 Enterprise Sweet Spot: L3–L4
        </span>
      </div>

      <div class="sc-mat-rail" role="tablist" aria-label="Supply Chain Maturity Levels L0 to L5">
        ${SC_MATURITY_STAGES.map((st, idx) => `
          <button type="button" role="tab" aria-selected="${idx === activeMatIdx}"
            class="sc-mat-pill ${idx === activeMatIdx ? 'selected' : ''}"
            data-mat-idx="${idx}"
            style="--mat-bg:${isDark ? st.darkBg : st.bg}; --mat-bdr:${isDark ? st.darkBdr : st.bdr}; --mat-fg:${isDark ? st.darkFg : st.fg};">
            <div class="sc-mat-lv">
              <span>${st.lv} · ${st.stage}</span>
              ${st.sweet ? '<span class="material-symbols-rounded" style="font-size:14px; font-variation-settings:\'FILL\' 1;">star</span>' : ''}
            </div>
            <div class="sc-mat-mantra">“${st.mantra}”</div>
            <div class="sc-mat-autonomy">${st.autonomy}</div>
          </button>
        `).join('')}
      </div>

      <div class="sc-mat-svg-wrap">
        ${buildMaturityCurveSvg(activeMatIdx)}
      </div>

      <div class="sc-mat-detail-grid">
        <div class="sc-mat-card" style="--card-top:#2563eb;">
          <div class="sc-mat-card-kicker">Planner &amp; Control Tower · ${cur.lv}</div>
          <p>${cur.planner}</p>
        </div>
        <div class="sc-mat-card" style="--card-top:#059669;">
          <div class="sc-mat-card-kicker">Plant, Warehouse &amp; Fleet · ${cur.lv}</div>
          <p>${cur.ops}</p>
        </div>
        <div class="sc-mat-card" style="--card-top:#d97706;">
          <div class="sc-mat-card-kicker">Supplier &amp; Carrier Network · ${cur.lv}</div>
          <p>${cur.ecosystem}</p>
        </div>
        <div class="sc-mat-card" style="--card-top:#7c3aed;">
          <div class="sc-mat-card-kicker">Google Cloud &amp; Gemini · ${cur.era}</div>
          <p>${cur.stack}</p>
        </div>
      </div>
    `;

    slot.querySelectorAll('[data-mat-idx]').forEach(el => {
      el.addEventListener('click', () => {
        activeMatIdx = Number(el.dataset.matIdx);
        renderSupplyChainMaturityStudio();
      });
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    renderSupplyChainMaturityStudio();
    // Re-render maturity chart when theme toggles
    const obs = new MutationObserver(() => renderSupplyChainMaturityStudio());
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  });
})();
