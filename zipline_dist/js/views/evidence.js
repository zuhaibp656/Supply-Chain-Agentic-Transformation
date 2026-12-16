// Evidence & Official Google Cloud Case Studies Page (#pageEvidence)

/* =========================================================================
   VERIFIED CASE STUDIES, ANALYST BENCHMARKS & RESEARCH PROOF ENGINE
   ========================================================================= */
let currentEvidencePillar = 'all';

function resolveEntitySubPillarId(entity) {
  if (!entity) return null;
  if (entity.subPillarId && SUBPILLAR_ID_TO_CANONICAL[entity.subPillarId]) {
    return entity.subPillarId;
  }
  for (const d of Object.values(DEPARTMENTS)) {
    for (const sp of (d.subPillars || [])) {
      const hit = (sp.items || []).some(it => it.agentId === entity.id || it.personaId === entity.id);
      if (hit) return sp.id;
    }
  }
  const spName = entity.subPillarName || '';
  for (const [spId, cName] of Object.entries(SUBPILLAR_ID_TO_CANONICAL)) {
    if (cName === spName) return spId;
  }
  return null;
}

function resolveLiveDeptForSubPillar(spId, fallbackDeptId) {
  if (spId) {
    for (const d of Object.values(DEPARTMENTS)) {
      if ((d.subPillars || []).some(sp => sp.id === spId)) {
        return d;
      }
    }
  }
  if (fallbackDeptId && DEPARTMENTS[fallbackDeptId]) return DEPARTMENTS[fallbackDeptId];
  return Object.values(DEPARTMENTS)[0] || null;
}

function getCaseStudyById(csId) {
  return ENTERPRISE_CASE_STUDIES.find(c => c.id === csId) || ENTERPRISE_CASE_STUDIES[0];
}

function getProofForSubPillarId(spId, spNameFallback) {
  const canonicalName = (spId && SUBPILLAR_ID_TO_CANONICAL[spId]) || spNameFallback || '';
  const emp = (spId && SUBPILLAR_EMPIRICAL_DATA[spId]) || {
    org: 'McKinsey & ASCM SCOR Empirical Benchmark',
    report: 'Enterprise Supply Chain Cost & Distortion Study',
    costMetric: '5%–15% addressable supply chain cost leakage · 20%–35% excess buffer stock',
    finding: 'Disconnected ERP workflows drive measurable cost leakage across forecast distortion, freight overbilling, downtime, and excess working capital.',
    url: 'https://www.mckinsey.com/capabilities/operations/our-insights/risk-resilience-and-rebalancing-in-global-value-chains',
    altUrl: 'https://www.ascm.org/globalassets/documents--files/corporate-transformation/scor-ds-digital-guide_final.pdf'
  };
  const base = SUBPILLAR_PROOF_MAP[canonicalName] || {};
  const primaryCaseId = (spId && SUBPILLAR_PRIMARY_CASE_ID[spId]) || 'cs_ge_appliances';
  return Object.assign({}, base, {
    subPillarId: spId || null,
    canonicalSubPillarName: canonicalName,
    problemOrg: emp.org,
    problemReport: emp.report,
    problemCostMetric: emp.costMetric,
    problemFinding: emp.finding,
    problemUrl: emp.url,
    problemAltUrl: emp.altUrl,
    benchOrg: emp.org,
    benchStat: `${emp.costMetric} — ${emp.finding}`,
    benchUrl: emp.url,
    primaryCaseId,
    caseStudy: getCaseStudyById(primaryCaseId)
  });
}

function getProofForAgent(ag, dept) {
  const spId = resolveEntitySubPillarId(ag);
  const proof = getProofForSubPillarId(spId, ag && ag.subPillarName);
  const agData = ag && PROBLEM_PROOF_BY_AGENT[ag.id];
  if (agData) {
    Object.assign(proof, {
      dimension: agData.dimension,
      personaHeadline: agData.personaHeadline,
      beforeState: agData.beforeState,
      afterState: agData.afterState,
      agentBadge: agData.agentBadge,
      problemOrg: agData.problemOrg,
      problemReport: agData.problemReport,
      problemCostMetric: agData.problemCostMetric,
      problemFinding: agData.problemFinding,
      problemUrl: agData.problemUrl,
      problemAltUrl: agData.problemAltUrl,
      potentialMechanism: agData.potentialMechanism
    });
  }
  const overrideCsId = ag && AGENT_SPECIFIC_CASE_OVERRIDE[ag.id];
  if (overrideCsId) {
    proof.primaryCaseId = overrideCsId;
    proof.caseStudy = getCaseStudyById(overrideCsId);
  }
  return proof;
}

function getProofForPersona(p, dept) {
  const spId = resolveEntitySubPillarId(p);
  const proof = getProofForSubPillarId(spId, p && p.subPillarName);
  const primaryAid = p && (p.primaryAgentId || (p.agentIds && p.agentIds[0]));
  const agData = primaryAid && PROBLEM_PROOF_BY_AGENT[primaryAid];
  if (agData) {
    Object.assign(proof, {
      dimension: agData.dimension,
      personaHeadline: agData.personaHeadline,
      beforeState: agData.beforeState,
      afterState: agData.afterState,
      agentBadge: agData.agentBadge,
      problemOrg: agData.problemOrg,
      problemReport: agData.problemReport,
      problemCostMetric: agData.problemCostMetric,
      problemFinding: agData.problemFinding,
      problemUrl: agData.problemUrl,
      problemAltUrl: agData.problemAltUrl,
      potentialMechanism: agData.potentialMechanism
    });
  }
  if (primaryAid && AGENT_SPECIFIC_CASE_OVERRIDE[primaryAid]) {
    proof.primaryCaseId = AGENT_SPECIFIC_CASE_OVERRIDE[primaryAid];
    proof.caseStudy = getCaseStudyById(proof.primaryCaseId);
  }
  return proof;
}

let currentEvidenceSubPillar = 'all';
let currentEvidenceFocus = null; // { kind: 'agent' | 'persona', id: string }

function openProofForAgent(agentId, ev) {
  if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
  const ag = AGENTS[agentId];
  if (!ag) return;
  const spId = resolveEntitySubPillarId(ag);
  const liveDept = resolveLiveDeptForSubPillar(spId, ag.deptId);
  currentEvidenceTab = 'benchmarks';
  currentEvidenceSubPillar = spId || 'all';
  currentEvidenceFocus = { kind: 'agent', id: ag.id };
  openEvidenceHubPage(liveDept ? liveDept.id : 'all', true, ev, currentEvidenceFocus, currentEvidenceSubPillar);
}

function openProofForPersona(personaId, ev) {
  if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
  const p = PERSONAS[personaId];
  if (!p) return;
  const spId = resolveEntitySubPillarId(p);
  const liveDept = resolveLiveDeptForSubPillar(spId, p.deptId);
  currentEvidenceTab = 'benchmarks';
  currentEvidenceSubPillar = spId || 'all';
  currentEvidenceFocus = { kind: 'persona', id: p.id };
  openEvidenceHubPage(liveDept ? liveDept.id : 'all', true, ev, currentEvidenceFocus, currentEvidenceSubPillar);
}

function renderAgentExternalProofCard(ag, dept) {
  const proof = getProofForAgent(ag, dept);
  const accent = (dept && dept.color) || '#2563eb';
  const cs = proof.caseStudy;
  return `
    <div class="sc-proof-strip" style="--proof-accent:${accent};">
      <div class="sc-proof-strip-head">
        <div>
          <div style="font-size:11.5px; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; color:${accent};">
            📊 Backed Problem Cost Data &amp; Modeled Agentic Potential · ${proof.dimension || 'Impact'}
          </div>
          <div style="font-family:var(--font-display); font-size:19px; font-weight:800; color:var(--text-primary); margin-top:2px;">
            Why This Bottleneck Costs Money Today &amp; What ${cleanAgentName(ag.name)} Can Unlock
          </div>
        </div>
        <button type="button" class="switch-pill" onclick="openProofForAgent('${ag.id}', event)" style="font-size:12.5px; padding:7px 14px; cursor:pointer; font-weight:700;">
          📊 Open Full Problem Data &amp; Proof Hub &rarr;
        </button>
      </div>

      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
        <div class="sc-proof-box" style="border-left: 4px solid #f43f5e;">
          <div>
            <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:#f43f5e; margin-bottom:4px;">
              📊 01 · Backed Industry Problem &amp; Cost Data
            </div>
            <div style="font-weight:800; font-size:14.5px; color:var(--text-primary); margin-bottom:5px;">
              ${proof.problemCostMetric}
            </div>
            <div style="font-size:13px; color:var(--text-secondary); line-height:1.55;">
              ${proof.problemFinding}
            </div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;">
            <a href="${proof.problemUrl}" target="_blank" rel="noopener noreferrer" class="sc-ext-link-pill">
              <span>${proof.problemOrg}</span>
              <span>&#8599;</span>
            </a>
          </div>
        </div>

        <div class="sc-proof-box" style="border-left: 4px solid #10b981;">
          <div>
            <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:#10b981; margin-bottom:4px;">
              🚀 02 · Potential Impact With Our Agent (Modeled Target)
            </div>
            <div style="font-weight:800; font-size:15px; color:var(--text-primary); margin-bottom:5px;">
              ${proof.agentBadge || ag.badge} <span style="font-family:var(--font-mono); font-size:12px; color:#10b981;">(${proof.beforeState || ''} &rarr; ${proof.afterState || ''})</span>
            </div>
            <div style="font-size:13px; color:var(--text-secondary); line-height:1.55;">
              ${proof.potentialMechanism || ag.outcome}
            </div>
          </div>
          <span style="font-family:var(--font-mono); font-size:11px; font-weight:700; color:var(--text-secondary); margin-top:6px;">
            Dimension: ${proof.dimension || 'Operational ROI'} · Configurable to client baseline
          </span>
        </div>

        <div class="sc-proof-box" style="border-left: 4px solid ${accent};">
          <div>
            <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:${accent}; margin-bottom:4px;">
              🏢 03 · Directional Production Reference
            </div>
            <div style="font-weight:800; font-size:14.5px; color:var(--text-primary); margin-bottom:5px;">
              ${cs.company} (${cs.headlineMetric})
            </div>
            <div style="font-size:13px; color:var(--text-secondary); line-height:1.55;">
              ${shortSentence(cs.outcome, 130)}
            </div>
          </div>
          <a href="${cs.url}" target="_blank" rel="noopener noreferrer" class="sc-ext-link-pill">
            <span>${cs.sourceLabel}</span>
            <span>&#8599;</span>
          </a>
        </div>
      </div>
    </div>
  `;
}

function syncFooterCompanyProofLink() {
  const btn = document.getElementById('footerCompanyProofBtn');
  if (!btn) return;
  if (typeof CURRENT_TWIN !== 'undefined' && CURRENT_TWIN) {
    const brand = CURRENT_TWIN.brand || {};
    const cName = brand.canonical_name || CURRENT_TWIN.canonical_name || CURRENT_TWIN.company_name || 'Enterprise';
    const pCnt = Object.keys(DEPARTMENTS || {}).length || CURRENT_TWIN.active_pillars_count || 6;
    btn.innerHTML = `🛡️ ${escTwinHtml(cName)} Pillar &amp; Backup Proof (${pCnt})`;
    btn.title = `Inspect how ${cName}'s ${pCnt} operating pillars, facilities, and role mappings were verified`;
    btn.style.borderColor = 'rgba(16,185,129,0.65)';
    btn.style.background = 'rgba(16,185,129,0.13)';
    btn.style.color = '#059669';
  } else {
    btn.innerHTML = '🛡️ Benchmarks &amp; Backup Proof';
    btn.title = 'Inspect anonymized peer case studies, analyst benchmarks, and primary sources';
    btn.style.borderColor = 'rgba(16,185,129,0.45)';
    btn.style.background = 'rgba(16,185,129,0.08)';
    btn.style.color = '#059669';
  }
}

function openCompanyTwinProofPage(ev) {
  if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
  currentEvidenceFocus = null;
  currentEvidenceSubPillar = 'all';
  currentEvidenceTab = (typeof CURRENT_TWIN !== 'undefined' && CURRENT_TWIN) ? 'company_proof' : 'benchmarks';
  openEvidenceHubPage('all', true, ev, null, 'all');
}

function openEvidenceHubPage(pillarFilter = 'all', pushState = true, ev = null, focusCtx = undefined, subPillarFilter = undefined) {
  currentEvidencePillar = pillarFilter || 'all';
  if (pushState) {
    history.pushState({ page: 'evidence', pillar: currentEvidencePillar }, '', currentEvidencePillar === 'all' ? '#evidence' : `#evidence/${currentEvidencePillar}`);
  }
  const container = document.getElementById('evidenceHubContent');
  if (!container) return;

  const pills = [
    { id: 'all', label: 'All Stories (8)' },
    { id: 'demand_sop', label: '01 Plan' },
    { id: 'sourcing_procurement', label: '02 Source' },
    { id: 'manufacturing_prod', label: '03 Make' },
    { id: 'inventory_warehouse', label: '04 Inventory' },
    { id: 'logistics_fleet', label: '05 Logistics' }
  ];

  const visible = OFFICIAL_SUPPLY_CHAIN_CASE_STUDIES.filter(
    c => currentEvidencePillar === 'all' || c.pillar === currentEvidencePillar
  );

  container.innerHTML = `
    <div style="max-width:1120px; margin:0 auto; padding:12px 4px 48px;">
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom:24px;">
        <button type="button" class="back-btn" onclick="goHome()">&larr; Back to Portal</button>
        <span style="font-size:12.5px; font-weight:600; color:var(--text-muted);">Official Google Cloud Customer Stories</span>
      </div>

      <div style="margin-bottom:28px;">
        <h1 style="font-family:var(--font-display); font-size:clamp(26px, 3vw, 36px); font-weight:800; letter-spacing:-0.025em; margin:0 0 8px;">
          Supply Chain Case Studies
        </h1>
        <p style="font-size:15.5px; color:var(--text-secondary); max-width:680px; margin:0;">
          Verified Google Cloud supply chain deployments across planning, manufacturing, warehousing, and global logistics. Every card links directly to the original customer story.
        </p>
      </div>

      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:24px;">
        ${pills.map(p => `
          <button type="button"
            class="switch-pill ${currentEvidencePillar === p.id ? 'active' : ''}"
            style="${currentEvidencePillar === p.id ? 'background:#1a73e8; color:#fff; border-color:#1a73e8; font-weight:700;' : ''}"
            onclick="openEvidenceHubPage('${p.id}', true, event)">
            ${p.label}
          </button>
        `).join('')}
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:18px;">
        ${visible.map(cs => `
          <a href="${cs.url}" target="_blank" rel="noopener noreferrer"
             style="text-decoration:none; color:inherit; display:flex; flex-direction:column; gap:10px; padding:22px 24px; border-radius:14px; background:var(--card-bg, var(--bg-surface, #ffffff)); border:1px solid var(--border-subtle, rgba(15,23,42,0.10)); border-top:3px solid ${cs.accent}; box-shadow:0 2px 10px rgba(15,23,42,0.04);">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <span style="font-size:11.5px; font-weight:700; color:${cs.accent}; text-transform:uppercase; letter-spacing:0.05em;">${cs.pillarLabel}</span>
              <span style="font-size:12px; font-weight:700; color:#1a73e8;">Read Story ↗</span>
            </div>
            <div style="font-family:var(--font-display); font-size:20px; font-weight:800; line-height:1.2;">${cs.company}</div>
            <div style="font-size:14px; font-weight:600; color:var(--text-primary); line-height:1.35;">${cs.headline}</div>
            <p style="font-size:13.8px; color:var(--text-secondary); line-height:1.55; margin:0;">${cs.summary}</p>
            <div style="margin-top:auto; padding-top:8px; font-family:var(--font-mono); font-size:11.5px; color:var(--text-muted);">${cs.url.replace('https://', '')}</div>
          </a>
        `).join('')}
      </div>
    </div>
  `;
  showActivePage('pageEvidence');
}
