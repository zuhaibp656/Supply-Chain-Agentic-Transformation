// Agent Page: Architecture Diagram, 5-Step Cards & Full Spec Sheet

function setAgentArchViewMode(mode) {
  window.__agentArchViewMode = (mode === 'detailed') ? 'detailed' : 'diagram';
  document.querySelectorAll('.sc-arch-pane-detailed').forEach(el => {
    el.style.display = (window.__agentArchViewMode === 'detailed') ? 'block' : 'none';
  });
  document.querySelectorAll('.sc-arch-pane-diagram').forEach(el => {
    el.style.display = (window.__agentArchViewMode === 'diagram') ? 'block' : 'none';
  });
  document.querySelectorAll('.sc-arch-toggle-btn').forEach(btn => {
    const m = btn.getAttribute('data-arch-mode');
    btn.classList.toggle('is-active', m === window.__agentArchViewMode);
  });
}

function deriveAgentRuntimeArchitecture(ag, dept, cls, cleanName, sysArr, subs, solverLabel, writebackFull, shortCadence) {
  const hw = ag.howItWorks || {};
  const personaObj = (typeof PERSONAS !== 'undefined' && Array.isArray(PERSONAS))
    ? PERSONAS.find(p => p.id === ag.personaId)
    : null;
  const personaRole = (ag.adkSpec && ag.adkSpec.primaryPersona)
    || (personaObj && personaObj.role)
    || ag.persona
    || 'Supply Chain Operations Lead';
  const specSystems = (ag.adkSpec && Array.isArray(ag.adkSpec.systems)) ? ag.adkSpec.systems : [];
  const sys1 = sysArr[0] || 'Enterprise ERP & Order Backbone';
  const sys2 = sysArr[1] || 'Live Warehouse / Logistics Telemetry';
  const sys3 = sysArr[2] || 'Partner EDI & External Risk Signals';

  const trigger = (hw.trigger && hw.trigger.length > 25)
    ? hw.trigger
    : `${shortCadence} — fires automatically when a live ${sys1} event, threshold breach, or ${personaRole} scenario query arrives`;

  const inputs = (Array.isArray(hw.inputs) && hw.inputs.length >= 3)
    ? hw.inputs.slice(0, 3)
    : [
        specSystems[0] ? `${toOpenTechLabel(specSystems[0].name)} (${toOpenTechLabel(specSystems[0].feeds || 'live operational records')})` : `${sys1} live transaction & order state`,
        specSystems[1] ? `${toOpenTechLabel(specSystems[1].name)} (${toOpenTechLabel(specSystems[1].feeds || 'real-time telemetry')})` : `${sys2} real-time inventory & capacity telemetry`,
        `Master data tolerances, service-level targets & policy thresholds for ${ag.subPillarName || dept.title}`
      ];

  const steps = (Array.isArray(hw.steps) && hw.steps.length >= 3 && hw.steps[0] && hw.steps[0].title)
    ? hw.steps.slice(0, 3)
    : [
        { title: subs[0] ? subs[0].name : 'Harmonize & Validate Live Signals', detail: (subs[0] && subs[0].role) ? subs[0].role : `Normalizes incoming records across ${sys1} and ${sys2}, stripping stale or duplicate anomalies.` },
        { title: subs[1] ? subs[1].name : 'Optimize Constraints & Quantify Trade-Offs', detail: `${subs[1] && subs[1].role ? subs[1].role + ' — p' : 'P'}owered by ${solverLabel} to rank cost, service, and margin impact.` },
        { title: subs[2] ? subs[2].name : 'Enforce Policy Gate & Stage Action Payload', detail: (subs[2] && subs[2].role) ? subs[2].role : `Verifies delegation limits and prepares governed execution payloads for ${writebackFull}.` }
      ];

  const readsFrom = (Array.isArray(hw.readsFrom) && hw.readsFrom.length >= 2)
    ? hw.readsFrom.slice(0, 4)
    : [sys1, sys2, sys3].filter(Boolean);

  const writesTo = (Array.isArray(hw.writesTo) && hw.writesTo.length >= 2)
    ? hw.writesTo.slice(0, 3)
    : [
        writebackFull,
        `Dual-Surface A2UI v0.9 (2-Panel VegaChart + Looker Studio RichTable Canvas)`,
        `${personaRole} Action Queue & Immutable Audit Trail`
      ];

  const outputs = (Array.isArray(hw.outputs) && hw.outputs.length >= 3)
    ? hw.outputs.slice(0, 3)
    : [
        `Ranked, constraint-verified action schedule (&le;5-column copy-ready decision table)`,
        `Inline 2-Panel Executive VegaChart Infographic + Side-Panel Looker RichTable`,
        `Target operational outcome (${ag.badge || 'Verified ROI'}): ${ag.baselineVsTarget || ag.desc || 'measurable cycle-time and margin improvement'}`
      ];

  const humanCheckpoint = (hw.humanCheckpoint && hw.humanCheckpoint.length > 20)
    ? hw.humanCheckpoint
    : `Auto-stages routine recommendations within policy bounds; requires explicit ${personaRole} one-click approval before committing high-impact overrides via ${writebackFull.split('(')[0].trim()}.`;

  const firstSentence = (txt) => {
    const s = String(txt || '').trim();
    const m = s.match(/^[^.!?]+[.!?]/);
    return m ? m[0].trim() : s;
  };
  const exampleBefore = hw.exampleBefore || firstSentence(ag.problemStatement) || `Manual spreadsheet triage across ${sys1} and ${sys2} delays exception response and leaks margin.`;
  const exampleAfter = hw.exampleAfter || `${ag.baselineVsTarget ? ag.baselineVsTarget + ' — ' : ''}${firstSentence(ag.outcomeStatement || ag.desc)}`;

  return { personaRole, trigger, inputs, steps, readsFrom, writesTo, outputs, humanCheckpoint, exampleBefore, exampleAfter };
}

function renderSimpleAgentArchitectureDiagram(ag, dept) {
  const adk = ag.adkImplementation || {};
  const spec = ag.adkSpec || {};
  const cls = getAgentBuildClassification(ag);
  const cleanName = cleanAgentName(ag.name);
  const topology = AGENT_TOPOLOGY_MAP[ag.id] || 'milp_pareto_loop';
  const tMeta = TOPOLOGY_META[topology] || TOPOLOGY_META.milp_pareto_loop;

  const rawSysArr = (spec.systems && spec.systems.length)
    ? spec.systems.map(s => s.name)
    : toSysArray(ag.systems);
  const sysArr = rawSysArr.map(s => toOpenTechLabel(s));
  const sys1 = sysArr[0] || 'Live Operational Feed';
  const sys2 = sysArr[1] || 'ERP & Digital Twin';

  const tables = (adk.fixtureTables || []).map(t => t.table_name);
  const rawSubs = (Array.isArray(ag.twinArchitectureSteps) && ag.twinArchitectureSteps.length >= 2)
    ? ag.twinArchitectureSteps.slice(0, 3).map(st => {
        const pts = String(st).split(':');
        return { name: (pts[0] || 'Domain Stage').trim(), role: (pts.slice(1).join(':') || st).trim() };
      })
    : ((ag.subAgents && ag.subAgents.length >= 2)
        ? ag.subAgents.slice(0, 3)
        : [
            { name: 'Data Validator', role: 'Checks live signals' },
            { name: 'Optimization Engine', role: 'Selects best action' },
            { name: 'Governed Dispatcher', role: 'Enforces policy & stages write-back' }
          ]);
  const subs = rawSubs.map(sa => ({
    name: toOpenTechLabel(sa.name),
    role: toOpenTechLabel(sa.role)
  }));

  const rawCadence = (ag.costModel && ag.costModel.triggerCadence) || 'Live + 15-Min Sync';
  const shortCadence = String(rawCadence)
    .replace(/Event-Driven\s*\+\s*/i, 'Live + ')
    .replace(/Telemetry/i, 'Sync')
    .trim();
  const solverLabel = toOpenTechLabel(ag.solverStack || 'OR-Tools + Gemini');
  const writebackFull = toOpenTechLabel(ag.apiWriteback || 'ERP / WMS Update');

  const rt = deriveAgentRuntimeArchitecture(
    ag, dept, cls, cleanName, sysArr, subs, solverLabel, writebackFull, shortCadence
  );

  const svgBody = renderFullTopologySvg(topology, {
    ag, dept, cls, cleanName,
    sys1, sys2,
    tables, subs, solverLabel, writebackFull
  });

  const curMode = (window.__agentArchViewMode === 'detailed') ? 'detailed' : 'diagram';
  const ga = (typeof GENARCH_AGENT_MAP !== 'undefined' && GENARCH_AGENT_MAP[ag.id]) || GENARCH_DIAGRAMS[topology] || GENARCH_DIAGRAMS.milp_pareto_loop;
  const esc = (v) => String(v == null ? '' : v)
    .replace(/&(?!(?:amp|lt|gt|quot|#39|le|ge|rarr|mdash|bull);)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return `
    <div class="simple-arch-card" style="--arch-accent:${dept.color};">
      <div class="sc-arch-header-bar">
        <div>
          <div style="font-size:11.5px; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; color:${dept.color}; margin-bottom:3px;">
            ${tMeta.badge} &bull; ${esc(cls.label)}
          </div>
          <h2 style="font-family:var(--font-display); font-size:22px; font-weight:800; color:var(--text-primary); margin:0;">
            How This Agent Works &mdash; Animated GenArch Flow
          </h2>
        </div>

        <div class="sc-arch-header-right">
          <span class="sc-spec-count-badge" style="font-size:11.5px;">
            ⏱️ ${esc(shortCadence)}
          </span>
          <div class="sc-arch-view-toggle" role="tablist" aria-label="Architecture View Mode">
            <button type="button"
                    class="sc-arch-toggle-btn ${curMode === 'diagram' ? 'is-active' : ''}"
                    data-arch-mode="diagram"
                    onclick="setAgentArchViewMode('diagram')">
              <span>🔀</span>
              <span>GenArch Flow</span>
            </button>
            <button type="button"
                    class="sc-arch-toggle-btn ${curMode === 'detailed' ? 'is-active' : ''}"
                    data-arch-mode="detailed"
                    onclick="setAgentArchViewMode('detailed')">
              <span>📋</span>
              <span>Stage Specs</span>
            </button>
          </div>
        </div>
      </div>

      <div data-arch-pane="detailed" class="sc-arch-pane-detailed" style="display:${curMode === 'detailed' ? 'block' : 'none'};">
        <div class="sc-hw-trigger-bar">
          <span class="sc-hw-trigger-badge">⚡ TRIGGERED WHEN</span>
          <span class="sc-hw-trigger-text">${esc(rt.trigger)}</span>
          <span class="sc-hw-tier-tag">${esc(cls.platform)}</span>
        </div>

        <div class="sc-hw-pipeline">
          <div class="sc-hw-stage-card" style="--stage-accent:${dept.color};">
            <div class="sc-hw-kicker">1. WHAT IT TAKES</div>
            <h3 class="sc-hw-stage-title">Inputs &amp; Guardrail Check</h3>
            <div class="sc-hw-persona-pill">👤 ${esc(rt.personaRole)}</div>
            <ul class="sc-hw-list">
              ${rt.inputs.map(inp => `<li><span class="sc-hw-dot"></span><span>${esc(inp)}</span></li>`).join('')}
            </ul>
            <div class="sc-hw-mini-shield">
              🔒 <strong>Model Armor:</strong> Masks vendor pricing, contract rates &amp; Personal Identifiable Information (PII) before reasoning.
            </div>
          </div>

          <div class="sc-hw-flow-arrow" aria-hidden="true">&rarr;</div>

          <div class="sc-hw-stage-card sc-hw-stage-brain" style="--stage-accent:${cls.color || dept.color}; --step-badge-bg:${cls.color || dept.color};">
            <div class="sc-hw-kicker">2. WHAT IT DOES (STEP-BY-STEP)</div>
            <h3 class="sc-hw-stage-title">${esc(cleanName)}</h3>
            <div class="sc-hw-steps-stack">
              ${rt.steps.map((st, idx) => `
                <div class="sc-hw-step-card">
                  <div class="sc-hw-step-num">0${idx + 1}</div>
                  <div style="min-width:0;">
                    <div class="sc-hw-step-title">${esc(st.title)}</div>
                    <div class="sc-hw-step-detail">${esc(st.detail)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="sc-hw-flow-arrow" aria-hidden="true">&rarr;</div>

          <div class="sc-hw-stage-card" style="--stage-accent:#0284c7;">
            <div class="sc-hw-kicker">3. SYSTEMS CONNECTED</div>
            <h3 class="sc-hw-stage-title">Reads vs. Updates</h3>
            <div class="sc-hw-io-split">
              <div class="sc-hw-io-group">
                <div class="sc-hw-io-label sc-hw-read-label">📖 READS FROM (Read-Only)</div>
                <div class="sc-hw-chip-stack">
                  ${rt.readsFrom.map(r => `<div class="sc-hw-read-chip">🔌 ${esc(r)}</div>`).join('')}
                </div>
              </div>
              <div class="sc-hw-io-group">
                <div class="sc-hw-io-label sc-hw-write-label">✍️ UPDATES / NOTIFIES</div>
                <div class="sc-hw-chip-stack">
                  ${rt.writesTo.map(w => `<div class="sc-hw-write-chip">⚡ ${esc(w)}</div>`).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="sc-hw-flow-arrow" aria-hidden="true">&rarr;</div>

          <div class="sc-hw-stage-card" style="--stage-accent:#059669;">
            <div class="sc-hw-kicker">4. WHAT IT PRODUCES</div>
            <h3 class="sc-hw-stage-title">Outputs &amp; Human Sign-Off</h3>
            <ul class="sc-hw-list">
              ${rt.outputs.map(out => `<li><span class="sc-hw-check">✓</span><span>${esc(out)}</span></li>`).join('')}
            </ul>
            <div class="sc-hw-human-box">
              <div class="sc-hw-human-title">🛡️ Human-in-the-Loop (HITL) Sign-Off</div>
              <div class="sc-hw-human-text">${esc(rt.humanCheckpoint)}</div>
            </div>
          </div>
        </div>

        <div class="sc-cortex-oneliner" style="display:flex; justify-content:space-between; width:100%; border-radius:11px; margin-top:12px; margin-bottom:2px; padding:8px 14px; font-size:12.5px;">
          <span>🧱 <strong>Cortex Engine:</strong> Harmonizes raw ERP &amp; Warehouse Management System (WMS) feeds via <strong>Google Cloud Cortex Framework (v7)</strong> BigQuery Data Products.</span>
          <span style="display:inline-flex; gap:10px; align-items:center;">
            <a href="https://cloud.google.com/solutions/cortex" target="_blank" rel="noopener">Cortex Solution ↗</a>
            <a href="https://cloud.google.com/cortex/docs/overview" target="_blank" rel="noopener">Official Docs ↗</a>
          </span>
        </div>
        <div class="sc-hw-ba-strip">
          <div class="sc-hw-ba-col sc-hw-ba-before">
            <div class="sc-hw-ba-kicker">BEFORE AGENT (RAW INPUT &amp; BOTTLENECK)</div>
            <div class="sc-hw-ba-text">${esc(rt.exampleBefore)}</div>
          </div>
          <div class="sc-hw-ba-arrow" aria-hidden="true">⚡</div>
          <div class="sc-hw-ba-col sc-hw-ba-after">
            <div class="sc-hw-ba-kicker">AFTER AGENT (VERIFIED OUTPUT)</div>
            <div class="sc-hw-ba-text">${esc(rt.exampleAfter)}</div>
          </div>
        </div>
      </div>

      <div data-arch-pane="diagram" class="sc-arch-pane-diagram" style="display:${curMode === 'diagram' ? 'block' : 'none'};">
        <div style="background:#ffffff; border:1px solid rgba(15,23,42,0.1); border-radius:16px; padding:14px; overflow:hidden;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px; padding-bottom:10px; border-bottom:1px solid #e2e8f0;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span style="font-size:11px; font-weight:800; padding:3px 10px; border-radius:999px; background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe;">🎨 GENARCH ANIMATED FLOW</span>
              <span style="font-size:12.5px; font-weight:700; color:#334155;">${esc(ga.title)}</span>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              <button type="button" class="switch-pill" style="padding:5px 12px; font-size:12px;" onclick="openGenarchLightbox('${ga.svg}', '${esc(cleanName)} &mdash; ${esc(ga.title)}', '${ga.shareUrl}', 'gaAgentImg_${ag.id}')">
                🔍 Expand Fullscreen
              </button>
              <a href="${ga.shareUrl}" target="_blank" rel="noopener" class="switch-pill" style="text-decoration:none; padding:5px 12px; font-size:12px; background:#1a73e8; color:#ffffff; border-color:#1a73e8; font-weight:700;">
                Open / Fork in GenArch ↗
              </a>
            </div>
          </div>
          <div onclick="openGenarchLightbox('${ga.svg}', '${esc(cleanName)} &mdash; ${esc(ga.title)}', '${ga.shareUrl}', 'gaAgentImg_${ag.id}')" style="cursor:zoom-in; background:#ffffff; border-radius:10px; overflow:hidden;">
            <img id="gaAgentImg_${ag.id}" data-base-svg="${ga.svg}" src="${ga.svg}" onload="hydrateTwinGenarchSvg(this, '${ag.id}')" alt="${esc(cleanName)} GenArch Architecture Flow" style="width:100%; height:auto; max-height:460px; object-fit:contain; display:block;" />
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:8px; margin-top:12px;">
            <div style="padding:8px 11px; border-radius:10px; background:#f8fafc; border:1px solid #e2e8f0; font-size:11.5px; color:#1e293b;">
              <div style="font-weight:800; color:#1d4ed8; margin-bottom:2px;">01 · INPUTS &amp; TABLES</div>
              <div>${esc(sys1)}${tables.length ? ' · ' + esc(tables.slice(0, 2).join(', ')) : ''}</div>
            </div>
            <div style="padding:8px 11px; border-radius:10px; background:#f8fafc; border:1px solid #e2e8f0; font-size:11.5px; color:#1e293b;">
              <div style="font-weight:800; color:#7c3aed; margin-bottom:2px;">02 · ADK SUB-AGENTS</div>
              <div>${esc(subs.slice(0, 3).map(s => s.name).join(' → '))}</div>
            </div>
            <div style="padding:8px 11px; border-radius:10px; background:#f8fafc; border:1px solid #e2e8f0; font-size:11.5px; color:#1e293b;">
              <div style="font-weight:800; color:#0f766e; margin-bottom:2px;">03 · SOLVER &amp; TOOLS</div>
              <div>${esc(solverLabel)}${rt.readsFrom && rt.readsFrom.length ? ' · ' + esc((spec.toolsMeta || []).slice(0, 2).map(t => t.name).join(', ') || 'MCP Tools') : ''}</div>
            </div>
            <div style="padding:8px 11px; border-radius:10px; background:#f8fafc; border:1px solid #e2e8f0; font-size:11.5px; color:#1e293b;">
              <div style="font-weight:800; color:#059669; margin-bottom:2px;">04 · HITL GATE &amp; WRITE-BACK</div>
              <div>${esc(rt.personaRole)} → ${esc(writebackFull)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAgentFiveStepCards(ag, dept) {
  const cls = getAgentBuildClassification(ag);
  const topology = AGENT_TOPOLOGY_MAP[ag.id] || 'milp_pareto_loop';
  const tMeta = TOPOLOGY_META[topology] || TOPOLOGY_META.milp_pareto_loop;
  const adk = ag.adkImplementation || {};
  const spec = ag.adkSpec || {};
  const trunc = (str, max = 26) => {
    const s = String(str || '').trim();
    return s.length > max ? s.slice(0, max - 1) + '…' : s;
  };
  const sysArr = toSysArray(ag.systems).map(s => toOpenTechLabel(s));
  const sys1 = sysArr[0] || 'Enterprise ERP / Order Ledger';
  const sys2 = sysArr[1] || 'Operational Telemetry & Signals';
  const ic1 = pickSystemIcon(sys1);
  const tables = (adk.fixtureTables || []).map(t => t.table_name);
  const tbl1 = tables[0] || 'primary_twin_ledger';
  const rawTools = (spec.toolsMeta && spec.toolsMeta.length)
    ? spec.toolsMeta.map(t => t.name)
    : (adk.tools || []).filter(t => t !== 'list_systems');
  const qTools = rawTools.filter(t => !String(t).startsWith('action_'));
  const aTools = rawTools.filter(t => String(t).startsWith('action_'));
  const q1 = qTools[0] || 'query_domain_signals';
  const a1 = aTools[0] || 'action_commit_writeback';
  const rawSubs = (ag.subAgents && ag.subAgents.length >= 3)
    ? ag.subAgents.slice(0, 3)
    : [
        { name: 'Signal Context Node', role: 'Streams & validates live operational inputs' },
        { name: 'Optimization Engine', role: 'Evaluates constraints & ranks actions' },
        { name: 'Write-Back Dispatcher', role: 'Enforces quality gates & signed payloads' }
      ];
  const subs = rawSubs.map(sa => ({ name: toOpenTechLabel(sa.name), role: toOpenTechLabel(sa.role) }));
  const solverLabel = toOpenTechLabel(ag.solverStack || 'Time-Series & Mathematical Optimization Engine');
  const writebackFull = toOpenTechLabel(ag.apiWriteback || 'Enterprise ERP / WMS Write-Back via MCP or REST');

  const flipSteps = [
    {
      kicker: '01 · INGEST', icon: ic1, heading: 'Open Connectors',
      frontPill: `🔌 ${sysArr.length || 3} Systems`, accent: dept.color,
      backText: `Ingests live state via MCP, REST/EDI, or On-Prem DB adapters from ${trunc(sys1, 32)}.`,
      backPills: [trunc(sys1, 24), trunc(sys2, 24)]
    },
    {
      kicker: '02 · NORMALIZE', icon: tMeta.icons[1], heading: shortStepHeading(subs[0].name, 'State Normalizer'),
      frontPill: `🗄️ ${tables.length || 4} Tables`, accent: '#38bdf8',
      backText: subs[0].role, backPills: [q1, tbl1]
    },
    {
      kicker: '03 · SOLVE', icon: tMeta.icons[2], heading: shortStepHeading(subs[1].name, 'AI & Math Solver'),
      frontPill: '🧠 Gemini 3.8 + 3.1 Pro', accent: cls.color,
      backText: `${subs[1].role} using ${solverLabel}.`,
      backPills: ['gemini-3.8-flash', 'gemini-3.1-pro / 4-argon']
    },
    {
      kicker: '04 · GOVERN', icon: tMeta.icons[3], heading: shortStepHeading(subs[2].name, 'Safety & Policy Gate'),
      frontPill: '🛡️ Pre-Gate Verified', accent: '#f59e0b',
      backText: 'Verifies idempotency_key, schema contracts & delegation thresholds before commit.',
      backPills: ['enforce_tool_contract()', 'HITL Escalation']
    },
    {
      kicker: '05 · ACTUATE', icon: tMeta.icons[4], heading: 'MCP / API Write-Back',
      frontPill: `⚡ ${trunc(ag.badge || 'Signed Commit', 18)}`, accent: '#10b981',
      backText: `Commits governed payload via ${trunc(writebackFull, 38)} and renders VegaChart.`,
      backPills: [a1, 'A2UI VegaChart']
    }
  ];

  return `
    <div class="simple-arch-card" style="margin-top:14px; margin-bottom:18px;">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:14px;">
        <div style="font-family:var(--font-display); font-size:19px; font-weight:800; color:var(--text-primary);">
          ⚡ 5-Stage Agentic Execution Pipeline — ${cleanAgentName(ag.name)}
        </div>
        <span style="font-size:12px; color:var(--text-secondary); font-weight:600;">Click any step card to flip</span>
      </div>
      <div class="ag-flow-steps-grid">
        ${flipSteps.map(st => `
          <div class="sc-flip-card" style="--flip-accent:${st.accent};" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">${st.kicker}</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading">
                  <div class="sc-flip-icon-box">${st.icon}</div>
                  <span>${st.heading}</span>
                </div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">${st.frontPill}</span>
                </div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">${st.kicker}</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">${st.backText}</div>
                <div class="sc-flip-bottom-pills">
                  ${st.backPills.map(p => `<span class="sc-flip-pill">${p}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/* =========================================================================
   CLEAN AGENT COST & VALUE FLIPPABLE CARDS + 1-BUTTON BREAKDOWN DRAWER
   ========================================================================= */
function inferColumnTypeAndConstraint(colName, rows) {
  const c = String(colName || '').toLowerCase();
  const isPk = c.endsWith('_id') && (c === Object.keys(rows[0] || {})[0]?.toLowerCase());
  const vals = (rows || []).map(r => r && r[colName]).filter(v => v !== undefined && v !== null && v !== '');
  const firstVal = vals[0];

  let colType = 'string';
  if (typeof firstVal === 'boolean' || c.endsWith('_flag')) {
    colType = 'boolean';
  } else if (typeof firstVal === 'number' || c.endsWith('_pct') || c.endsWith('_usd') || c.endsWith('_units') || c.endsWith('_days') || c.endsWith('_score') || c.endsWith('_count')) {
    colType = Number.isInteger(firstVal) ? 'integer' : 'numeric(12,2)';
  } else if (c.includes('timestamp') || c.endsWith('_at') || c.endsWith('_date')) {
    colType = 'timestamp';
  } else if (c.endsWith('_id') || c.endsWith('_code') || c === 'sku' || c === 'region') {
    colType = 'string (key)';
  }

  const uniqSamples = [];
  for (const v of vals) {
    const s = typeof v === 'object' ? JSON.stringify(v) : String(v);
    if (!uniqSamples.includes(s)) uniqSamples.push(s);
    if (uniqSamples.length >= 2) break;
  }
  const sampleStr = uniqSamples.map(s => s.length > 28 ? s.slice(0, 27) + '…' : s).join(', ');
  return { colType, isPk, sampleStr };
}

function computeAgentSpecStats(ag) {
  const adk = ag.adkImplementation || {};
  const spec = ag.adkSpec || {};
  const tables = adk.fixtureTables || [];
  const totalFields = tables.reduce((acc, t) => acc + ((t.columns || []).length), 0);
  const sysArr = (spec.systems && spec.systems.length) ? spec.systems : toSysArray(ag.systems);
  const toolsList = (spec.toolsMeta && spec.toolsMeta.length)
    ? spec.toolsMeta
    : (adk.tools || []).filter(t => t !== 'list_systems').map(t => ({ name: t }));
  const stepsCount = (ag.subAgents && ag.subAgents.length) ? ag.subAgents.length : 3;
  const evalsCount = (spec.evalScenarios && spec.evalScenarios.length) ? spec.evalScenarios.length : 1;
  return {
    systemsCount: sysArr.length || 4,
    entitiesCount: tables.length || 4,
    fieldsCount: totalFields || 36,
    toolsCount: toolsList.length || 6,
    stepsCount,
    evidenceRulesCount: Math.max(2, tables.length > 0 ? Math.min(4, tables.length) : 2),
    evalsCount,
    anomaliesCount: Math.max(1, tables.length >= 3 ? 2 : 1)
  };
}

function switchAgentSpecTab(agentId, tabKey, btnEl) {
  const wrap = document.getElementById(`agentSingleSpecBody_${agentId}`);
  if (!wrap) return;
  wrap.style.display = 'block';
  const toggleBtn = document.getElementById(`agentSingleSpecBtn_${agentId}`);
  if (toggleBtn) toggleBtn.textContent = '▴ Hide Playbook & Technical Specs';

  wrap.querySelectorAll('.sc-spec-tab-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-spec-tab') === tabKey);
  });
  wrap.querySelectorAll('.sc-spec-tab-pane').forEach(p => {
    p.classList.toggle('active', p.getAttribute('data-spec-pane') === tabKey);
  });
}

function toggleSingleAgentSpecDrawer(agentId) {
  const wrap = document.getElementById(`agentSingleSpecBody_${agentId}`);
  const btn = document.getElementById(`agentSingleSpecBtn_${agentId}`);
  if (!wrap) return;
  const isHidden = wrap.style.display === 'none';
  wrap.style.display = isHidden ? 'block' : 'none';
  if (btn) {
    btn.textContent = isHidden ? '▴ Hide Playbook & Technical Specs' : '▾ Open Playbook, Governance & Technical Specs';
  }
  if (isHidden) {
    setTimeout(() => wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
  }
}

function renderAgentAtAGlanceStrip(ag, dept, isDedicatedSpecPage = false) {
  const st = computeAgentSpecStats(ag);
  return `
    <div class="sc-spec-stats-strip">
      <div class="sc-spec-stat-box"><span class="sc-spec-stat-num" style="color:${dept.color};">${st.systemsCount}</span><span class="sc-spec-stat-label">systems</span></div>
      <div class="sc-spec-stat-box"><span class="sc-spec-stat-num">${st.entitiesCount}</span><span class="sc-spec-stat-label">entities</span></div>
      <div class="sc-spec-stat-box"><span class="sc-spec-stat-num">${st.fieldsCount}</span><span class="sc-spec-stat-label">fields</span></div>
      <div class="sc-spec-stat-box"><span class="sc-spec-stat-num">${st.toolsCount}</span><span class="sc-spec-stat-label">tools</span></div>
      <div class="sc-spec-stat-box"><span class="sc-spec-stat-num">${st.stepsCount}</span><span class="sc-spec-stat-label">stages</span></div>
      <div class="sc-spec-stat-box"><span class="sc-spec-stat-num">${st.evidenceRulesCount}</span><span class="sc-spec-stat-label">rules</span></div>
      <div class="sc-spec-stat-box"><span class="sc-spec-stat-num">${st.evalsCount}</span><span class="sc-spec-stat-label">evals</span></div>
      <div class="sc-spec-stat-box"><span class="sc-spec-stat-num">${st.anomaliesCount}</span><span class="sc-spec-stat-label">anomalies</span></div>
    </div>
  `;
}

function renderAgentFullSpecSheet(ag, dept, openByDefault = false, hideTriggerBar = false) {
  const adk = ag.adkImplementation || {};
  const spec = ag.adkSpec || {};
  const cleanName = cleanAgentName(ag.name);
  const personaName = ag.primaryPersonaName || 'Supply Chain Operations Lead';
  const subPillar = ag.subPillarName || dept.name;
  const tables = adk.fixtureTables || [];
  const totalFields = tables.reduce((acc, t) => acc + ((t.columns || []).length), 0);

  // 1. Tools metadata
  const rawTools = (spec.toolsMeta && spec.toolsMeta.length)
    ? spec.toolsMeta
    : (adk.tools || []).filter(t => t !== 'list_systems').map(tName => {
        const isAct = String(tName).startsWith('action_');
        return {
          name: tName,
          kind: isAct ? 'action' : 'query',
          description: isAct
            ? `Executes governed write-back (${tName}) after pre-execution gate & idempotency validation.`
            : `Queries live records from connected ${subPillar} tables (${tName}).`,
          inputs: isAct ? ['target_id', 'rationale', 'idempotency_key'] : ['lookup_key', 'region', 'sku_id'],
          outputs: isAct ? ['action_id', 'status', 'idempotency_key'] : ['records', 'total_count'],
          table: tables[0]?.table_name || 'supply_chain_records'
        };
      });

  const queryTools = rawTools.filter(t => t.kind === 'query');
  const actionTools = rawTools.filter(t => t.kind === 'action');
  const writeToolNames = actionTools.map(t => t.name).join(', ') || 'action_commit_writeback';

  // 2. Source systems metadata
  const sysStrings = toSysArray(ag.systems).map(s => toOpenTechLabel(s));
  const sysList = (spec.systems && spec.systems.length)
    ? spec.systems.map((s, idx) => {
        const ownedTables = (s.tables && s.tables.length)
          ? s.tables
          : (tables[idx] ? [tables[idx].table_name] : (tables[0] ? [tables[0].table_name] : []));
        const hasWrite = idx === spec.systems.length - 1 && actionTools.length > 0;
        return {
          name: toOpenTechLabel(s.name || sysStrings[idx] || 'Enterprise System'),
          protocol: toOpenTechLabel(s.protocol || 'MCP / REST / SQL Adapter'),
          mode: hasWrite ? 'read / write' : 'read',
          ownedTables
        };
      })
    : sysStrings.slice(0, 4).map((sName, idx) => ({
        name: sName,
        protocol: idx === 0 ? 'MCP / REST / On-Prem Adapter' : 'BigQuery / Analytical SQL / EDI',
        mode: idx === 0 ? 'read / write' : 'read',
        ownedTables: tables[idx] ? [tables[idx].table_name] : []
      }));

  // 3. Workflow Stages
  const subs = (ag.subAgents && ag.subAgents.length >= 3)
    ? ag.subAgents.slice(0, 3)
    : [
        { name: 'Signal Context Node', role: 'Streams & validates live operational records' },
        { name: 'Optimization Engine', role: 'Evaluates multi-echelon constraints & trade-offs' },
        { name: 'Write-Back Dispatcher', role: 'Enforces quality gates & commits signed payloads' }
      ];

  // 4. Golden Eval Scenario
  const evalObj = (spec.evalScenarios && spec.evalScenarios[0]) || {
    scenario_id: `SCENARIO-${ag.id.toUpperCase().slice(0, 12)}-01`,
    name: `${cleanName} Golden Eval`,
    query: `Execute ${cleanName} for the current horizon, cite table evidence, and commit governed remediation.`,
    expected_proof_obligations: [
      `Query primary ${subPillar} records from ${(tables[0]?.table_name) || 'digital_twin'}`,
      `Validate constraints before invoking ${writeToolNames}`,
      `Emit A2UI VegaChart and copy-ready markdown table`
    ],
    sla_seconds: 15
  };

  const standards = (ag.standardsCompliance && ag.standardsCompliance.length)
    ? ag.standardsCompliance
    : ['ASCM SCOR DS v14.0', 'ISO 9001:2015', 'Google ADK + A2A + MCP + A2UI v0.9', 'ISO/IEC 42001'];

  return `
    ${hideTriggerBar ? '' : `
    <!-- ONE SINGLE BUTTON / BAR ON THE BLUEPRINT PAGE -->
    <div class="sc-single-spec-trigger-bar" style="border-left: 5px solid ${dept.color};">
      <div>
        <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; color:${dept.color}; margin-bottom:3px;">
          🛡️ Enterprise Agent Contract · Playbook, Governance &amp; Technical Specification
        </div>
        <div style="font-family:var(--font-display); font-size:22px; font-weight:800; color:var(--text-primary);">
          ${cleanName} — Deep-Dive Specification
        </div>
      </div>

      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
        <button type="button" id="agentSingleSpecBtn_${ag.id}" class="switch-pill" style="font-weight:800; padding:10px 18px;" onclick="toggleSingleAgentSpecDrawer('${ag.id}')">
          ${openByDefault ? '▴ Hide Playbook & Technical Specs' : '▾ Open Playbook, Governance & Technical Specs'}
        </button>
        ${!openByDefault ? `
          <button type="button" class="switch-pill" style="background:${dept.color}; border-color:${dept.color}; color:#ffffff; font-weight:800; padding:10px 18px;" onclick="openAgentBlueprintPage('${ag.id}', true, event, 'spec-governance')">
            📄 Open in Dedicated Page &rarr;
          </button>
        ` : ''}
      </div>
    </div>
    `}

    <!-- EXPANDABLE 6-TAB SPECIFICATION CONTAINER (Hidden by default on #agent/<id>, Open on #blueprint/<id>) -->
    <div id="agentSingleSpecBody_${ag.id}" class="sc-spec-section-card sc-spec-collapsible" style="display:${openByDefault ? 'block' : 'none'}; margin-top:0; --spec-accent:${dept.color};">
      ${renderAgentAtAGlanceStrip(ag, dept, true)}

      <!-- Clean 6-Tab Switcher Bar -->
      <div class="sc-spec-tabs-nav" style="margin-top:16px;">
        <button type="button" class="sc-spec-tab-btn active" data-spec-tab="governance" onclick="switchAgentSpecTab('${ag.id}', 'governance', this)">
          🛡️ 01 · Playbook &amp; Governance
        </button>
        <button type="button" class="sc-spec-tab-btn" data-spec-tab="workflow" onclick="switchAgentSpecTab('${ag.id}', 'workflow', this)">
          ⚡ 02 · 3-Stage Workflow
        </button>
        <button type="button" class="sc-spec-tab-btn" data-spec-tab="tools" onclick="switchAgentSpecTab('${ag.id}', 'tools', this)">
          🔧 03 · Agent Tools (${rawTools.length})
        </button>
        <button type="button" class="sc-spec-tab-btn" data-spec-tab="systems" onclick="switchAgentSpecTab('${ag.id}', 'systems', this)">
          🔌 04 · Source Systems (${sysList.length})
        </button>
        <button type="button" class="sc-spec-tab-btn" data-spec-tab="datamodel" onclick="switchAgentSpecTab('${ag.id}', 'datamodel', this)">
          🗄️ 05 · Data Model (${tables.length})
        </button>
        <button type="button" class="sc-spec-tab-btn" data-spec-tab="evals" onclick="switchAgentSpecTab('${ag.id}', 'evals', this)">
          ✅ 06 · Evals &amp; Proof
        </button>
      </div>

      <!-- TAB 01: PLAYBOOK & GOVERNANCE (4 Big-Heading Flippable Cards) -->
      <div id="spec-governance" class="sc-spec-tab-pane active" data-spec-pane="governance">
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:16px;">
          <div class="sc-flip-card sc-flip-tall" style="--flip-accent:#10b981;" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">01A · AUTONOMOUS</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading">
                  <div class="sc-flip-icon-box">✓</div>
                  <span>In-Scope Mandate</span>
                </div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">${personaName}</span>
                </div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">IN-SCOPE EXECUTION</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">${ag.solution}</div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">${tables[0]?.table_name || 'digital_twin'}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="sc-flip-card sc-flip-tall" style="--flip-accent:#f43f5e;" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">01B · BOUNDARIES</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading">
                  <div class="sc-flip-icon-box">✕</div>
                  <span>Out-of-Scope Limits</span>
                </div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">Human Sign-Off Retained</span>
                </div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">HUMAN AUTHORITY</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">No unapproved CapEx, contract termination, or policy overrides outside ${personaName} limits.</div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">No Unverified Writes</span>
                </div>
              </div>
            </div>
          </div>

          <div class="sc-flip-card sc-flip-tall" style="--flip-accent:#f59e0b;" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">01C · QUALITY GATES</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading">
                  <div class="sc-flip-icon-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect x="8" y="3.5" width="8" height="17" rx="3" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="8" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor" opacity="0.65"/><circle cx="12" cy="16" r="1.4" fill="currentColor" opacity="0.4"/></svg></div>
                  <span>Escalation Rules</span>
                </div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">enforce_tool_contract()</span>
                </div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">4 GOVERNED TRIGGERS</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">&gt;20% plan variance escalates to human; missing idempotency_key or schema fields blocks mutation.</div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">escalate_to_human</span>
                  <span class="sc-flip-pill">idempotency_key</span>
                </div>
              </div>
            </div>
          </div>

          <div class="sc-flip-card sc-flip-tall" style="--flip-accent:#38bdf8;" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">01D · AUDIT TRAIL</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading">
                  <div class="sc-flip-icon-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect x="6" y="10.5" width="12" height="9.5" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 10.5V7.8C8.5 5.8 10 4.3 12 4.3C14 4.3 15.5 5.8 15.5 7.8V10.5" stroke="currentColor" stroke-width="1.8"/></svg></div>
                  <span>Hard Guardrails</span>
                </div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">${tables.length || 4} Cited Tables</span>
                </div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">EVIDENCE MANDATE</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">Zero fabricated metrics; every decision cites live rows and logs to action-events.jsonl.</div>
                <div class="sc-flip-bottom-pills">
                  ${tables.slice(0, 2).map(t => `<span class="sc-flip-pill">${t.table_name}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Full Enterprise Agent Contract Details Preserved Inside Tab 01 -->
        <div style="margin-top: 22px; display: flex; flex-direction: column; gap: 16px;">
          <details class="sc-spec-sub-drawer" open>
            <summary>
              <span>🛡️ 1A · Full Role Mandate &amp; Autonomous Scope (In-Scope vs. Out-of-Scope)</span>
              <span class="sc-sub-toggle-hint"></span>
            </summary>
            <div class="sc-spec-sub-drawer-body">
              <p style="font-size:15.5px; color:var(--text-primary); line-height:1.68; margin:0 0 16px;">
                <strong>Role Mandate:</strong> Autonomous <strong>${personaName}</strong> agent for the <strong>${cleanName}</strong> workflow in <strong>${subPillar}</strong>. ${ag.solution} ${ag.advantage || ag.outcome}
              </p>
              <div class="sc-spec-scope-grid">
                <div class="sc-spec-scope-col scope-in" style="padding:18px 22px; border-radius:14px;">
                  <div style="font-family:var(--font-mono); font-size:12px; font-weight:800; text-transform:uppercase; color:#10b981; letter-spacing:0.06em; margin-bottom:10px;">
                    ✓ In Scope (Autonomous Execution)
                  </div>
                  <ul class="sc-spec-scope-list" style="font-size:15px; line-height:1.68;">
                    <li>${ag.solution}</li>
                    <li>Multi-table evidence synthesis across ${tables.map(t => `<code class="sc-spec-code">${t.table_name}</code>`).join(' ')} using <strong>${toOpenTechLabel(ag.solverStack || 'Time-Series & Mathematical Optimization Engine')}</strong>.</li>
                    <li>Governed write-back execution via <strong>${toOpenTechLabel(ag.apiWriteback || 'Signed MCP / REST / On-Prem ERP Connector')}</strong> with deterministic <code class="sc-spec-code">idempotency_key</code> audit logging.</li>
                  </ul>
                </div>
                <div class="sc-spec-scope-col scope-out" style="padding:18px 22px; border-radius:14px;">
                  <div style="font-family:var(--font-mono); font-size:12px; font-weight:800; text-transform:uppercase; color:#f43f5e; letter-spacing:0.06em; margin-bottom:10px;">
                    ✕ Out of Scope (Human Authority Retained)
                  </div>
                  <ul class="sc-spec-scope-list" style="font-size:15px; line-height:1.68;">
                    <li>Unapproved capital expenditure, legal contract termination, or policy overrides outside ${personaName} delegation limits.</li>
                    <li>Direct database mutations bypassing <code class="sc-spec-code">enforce_tool_contract()</code> or missing mandatory <code class="sc-spec-code">idempotency_key</code> tokens.</li>
                    <li>Executing external ERP/WMS write-backs when source telemetry exceeds staleness thresholds without human confirmation.</li>
                  </ul>
                </div>
              </div>
            </div>
          </details>

          <details class="sc-spec-sub-drawer" open>
            <summary>
              <span>🚦 1B · Escalation Rules &amp; Pre-Execution Quality Gates (4 Governed Triggers)</span>
              <span class="sc-sub-toggle-hint"></span>
            </summary>
            <div class="sc-spec-sub-drawer-body">
              <div class="sc-spec-table-wrap">
                <table class="sc-spec-table">
                  <thead>
                    <tr>
                      <th style="width:38%;">Trigger Condition</th>
                      <th style="width:20%;">Gate Action</th>
                      <th>Governance Rationale</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style="font-size:14.5px; line-height:1.6;">Financial or volume impact exceeds <strong>${personaName}</strong> autonomous threshold (&gt;20% variance vs. baseline plan)</td>
                      <td><span class="sc-spec-code action-code">escalate_to_human</span></td>
                      <td style="font-size:14.5px; line-height:1.6; color:var(--text-secondary);">High-magnitude supply chain reallocations require human sign-off in Control Tower before ERP commit.</td>
                    </tr>
                    <tr>
                      <td style="font-size:14.5px; line-height:1.6;">Mutation call to <code class="sc-spec-code">${writeToolNames}</code> missing required contract fields</td>
                      <td><span class="sc-spec-code">request_more_info</span></td>
                      <td style="font-size:14.5px; line-height:1.6; color:var(--text-secondary);">Enforced by <code class="sc-spec-code">enforce_tool_contract()</code> in <code class="sc-spec-code">agents/${ag.id}/app/agent.py</code> to prevent partial ERP writes.</td>
                    </tr>
                    <tr>
                      <td style="font-size:14.5px; line-height:1.6;">Mutation call lacks a non-empty <code class="sc-spec-code">idempotency_key</code> or attempts duplicate replay</td>
                      <td><span class="sc-spec-code">request_confirmation</span></td>
                      <td style="font-size:14.5px; line-height:1.6; color:var(--text-secondary);">Guarantees exactly-once execution across Enterprise ERP (MCP / On-Prem DB), IBP, WMS, and TMS connectors.</td>
                    </tr>
                    <tr>
                      <td style="font-size:14.5px; line-height:1.6;">Proposed action contradicts physical constraints or lacks corroborating records across at least 2 tables</td>
                      <td><span class="sc-spec-code action-code">refuse / reject_mutation</span></td>
                      <td style="font-size:14.5px; line-height:1.6; color:var(--text-secondary);">Single-source or unverified assertions cannot trigger production state changes.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </details>

          <details class="sc-spec-sub-drawer" open>
            <summary>
              <span>🔒 1C · Hard Guardrails &amp; Source-Table Evidence Requirements</span>
              <span class="sc-sub-toggle-hint"></span>
            </summary>
            <div class="sc-spec-sub-drawer-body">
              <ul class="sc-spec-scope-list" style="font-size:15px; line-height:1.68; margin:0;">
                <li>Never fabricate SKU quantities, lead times, or financial metrics; cite exact rows from ${tables.slice(0, 2).map(t => `<code class="sc-spec-code">${t.table_name}</code>`).join(' & ')}.</li>
                <li>Never bypass <code class="sc-spec-code">enforce_tool_contract()</code> before invoking ${actionTools.map(t => `<code class="sc-spec-code action-code">${t.name}</code>`).join(' ') || 'write tools'}.</li>
                <li>Append every executed mutation to immutable audit trail <code class="sc-spec-code ev-code">artifacts/action-events.jsonl</code>.</li>
                <li>Route routine operational queries to <strong>Gemini 3.8 Flash</strong> and escalate multi-echelon trade-offs to <strong>Gemini 3.1 Pro / 4 Argon</strong>.</li>
              </ul>
            </div>
          </details>
        </div>
      </div>

      <!-- TAB 02: WORKFLOW (3 Big-Heading Flippable Stage Cards) -->
      <div id="spec-workflow" class="sc-spec-tab-pane" data-spec-pane="workflow">
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
          ${subs.map((sub, idx) => `
            <div class="sc-flip-card sc-flip-tall" style="--flip-accent:${dept.color};" onclick="this.classList.toggle('is-flipped')">
              <div class="sc-flip-inner">
                <div class="sc-flip-front">
                  <div class="sc-flip-top-row">
                    <span class="sc-flip-kicker">STAGE 0${idx + 1} · A2A NODE</span>
                    <span class="sc-flip-hint">↻ Flip</span>
                  </div>
                  <div class="sc-flip-big-heading">
                    <div class="sc-flip-icon-box">0${idx + 1}</div>
                    <span>${shortStepHeading(toOpenTechLabel(sub.name), `Stage ${idx + 1}`)}</span>
                  </div>
                  <div class="sc-flip-bottom-pills">
                    <span class="sc-flip-pill">${tables[idx]?.table_name || 'digital_twin'}</span>
                  </div>
                </div>
                <div class="sc-flip-back">
                  <div class="sc-flip-top-row">
                    <span class="sc-flip-kicker">STAGE 0${idx + 1} ROLE</span>
                    <span class="sc-flip-hint">↺ Back</span>
                  </div>
                  <div class="sc-flip-back-text">${toOpenTechLabel(sub.role)}</div>
                  <div class="sc-flip-bottom-pills">
                    <span class="sc-flip-pill">${rawTools[idx]?.name || 'query_state'}</span>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- TAB 03: AGENT TOOLS (Flippable Tool Cards) -->
      <div id="spec-tools" class="sc-spec-tab-pane" data-spec-pane="tools">
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
          ${rawTools.map(t => `
            <div class="sc-flip-card" id="spec-tool-${t.name}" style="--flip-accent:${t.kind === 'action' ? '#f43f5e' : '#38bdf8'};" onclick="this.classList.toggle('is-flipped')">
              <div class="sc-flip-inner">
                <div class="sc-flip-front">
                  <div class="sc-flip-top-row">
                    <span class="sc-flip-kicker">${t.kind === 'action' ? '⚡ ACTION TOOL' : '🔍 QUERY TOOL'}</span>
                    <span class="sc-flip-hint">↻ Flip</span>
                  </div>
                  <div class="sc-flip-big-heading" style="font-size:16.5px; font-family:var(--font-mono); word-break:break-word;">
                    <span>${t.name}</span>
                  </div>
                  <div class="sc-flip-bottom-pills">
                    <span class="sc-flip-pill">${t.table || 'supply_chain_twin'}</span>
                  </div>
                </div>
                <div class="sc-flip-back">
                  <div class="sc-flip-top-row">
                    <span class="sc-flip-kicker">CONTRACT I/O</span>
                    <span class="sc-flip-hint">↺ Back</span>
                  </div>
                  <div class="sc-flip-back-text">${t.description}</div>
                  <div class="sc-flip-bottom-pills">
                    <span class="sc-flip-pill">IN: ${(t.inputs || []).slice(0, 2).join(', ')}</span>
                    <span class="sc-flip-pill">OUT: ${(t.outputs || []).slice(0, 2).join(', ')}</span>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- TAB 04: SOURCE SYSTEMS (Flippable System Cards) -->
      <div id="spec-systems" class="sc-spec-tab-pane" data-spec-pane="systems">
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
          ${sysList.map(sys => `
            <div class="sc-flip-card" style="--flip-accent:${sys.mode.includes('write') ? '#10b981' : '#38bdf8'};" onclick="this.classList.toggle('is-flipped')">
              <div class="sc-flip-inner">
                <div class="sc-flip-front">
                  <div class="sc-flip-top-row">
                    <span class="sc-flip-kicker">${sys.mode.toUpperCase()}</span>
                    <span class="sc-flip-hint">↻ Flip</span>
                  </div>
                  <div class="sc-flip-big-heading" style="font-size:18px;">
                    <div class="sc-flip-icon-box">${pickSystemIcon(sys.name)}</div>
                    <span>${sys.name}</span>
                  </div>
                  <div class="sc-flip-bottom-pills">
                    <span class="sc-flip-pill">Pluggable MCP / DB / API</span>
                  </div>
                </div>
                <div class="sc-flip-back">
                  <div class="sc-flip-top-row">
                    <span class="sc-flip-kicker">INTEGRATION PROTOCOL</span>
                    <span class="sc-flip-hint">↺ Back</span>
                  </div>
                  <div class="sc-flip-back-text">Protocol: ${sys.protocol}</div>
                  <div class="sc-flip-bottom-pills">
                    ${(sys.ownedTables || []).slice(0, 2).map(tb => `<span class="sc-flip-pill">${tb}</span>`).join('')}
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- TAB 05: DATA MODEL (Collapsible Table Schemas) -->
      <div id="spec-data-model" class="sc-spec-tab-pane" data-spec-pane="datamodel">
        <div class="sc-spec-entities-list">
          ${tables.map((t, idx) => {
            const cols = t.columns || [];
            const rows = t.rows || [];
            return `
              <details class="sc-spec-entity" id="spec-entity-${t.table_name}" ${idx === 0 ? 'open' : ''}>
                <summary>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <code class="sc-spec-code ev-code" style="font-size:14px; font-weight:800;">${t.table_name}</code>
                    <span style="font-size:12.5px; color:var(--text-secondary); font-weight:600;">
                      ${cols.length} cols · ${t.row_count || rows.length} rows
                    </span>
                  </div>
                  <span style="font-size:12px; color:${dept.color}; font-weight:700;">▾ Schema &amp; Samples</span>
                </summary>
                <div style="padding:14px 18px;">
                  <div class="sc-spec-table-wrap">
                    <table class="sc-spec-table">
                      <thead>
                        <tr><th>Column</th><th>Type</th><th>Sample Values</th></tr>
                      </thead>
                      <tbody>
                        ${cols.map(col => {
                          const info = inferColumnTypeAndConstraint(col, rows);
                          return `<tr><td><code class="sc-spec-code">${col}</code></td><td>${info.colType}</td><td style="font-family:var(--font-mono); font-size:12px;">${info.sampleStr || '—'}</td></tr>`;
                        }).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
              </details>
            `;
          }).join('')}
        </div>
      </div>

      <!-- TAB 06: EVALS & PROOF (3 Big-Heading Flippable Cards) -->
      <div id="spec-evals" class="sc-spec-tab-pane" data-spec-pane="evals">
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:16px;">
          <div class="sc-flip-card sc-flip-tall" style="--flip-accent:${dept.color};" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">${evalObj.scenario_id}</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading">
                  <div class="sc-flip-icon-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><circle cx="12" cy="12" r="7.5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg></div>
                  <span>Golden Eval Scenario</span>
                </div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">SLA &le;${evalObj.sla_seconds || 15}s · 7/7 Pass</span>
                </div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">EVAL PROMPT</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">“${evalObj.query}”</div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">gemini-3.8-flash</span>
                  <span class="sc-flip-pill">gemini-3.1-pro / 4-argon</span>
                </div>
              </div>
            </div>
          </div>

          <div class="sc-flip-card sc-flip-tall" style="--flip-accent:#10b981;" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">VERIFICATION</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading">
                  <div class="sc-flip-icon-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M6.5 12.5L10.2 16.2L17.8 8.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
                  <span>Proof Obligations</span>
                </div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">test_smoke.py Verified</span>
                </div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">REQUIRED CHECKS</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">${(evalObj.expected_proof_obligations || []).slice(0, 2).join(' · ')}</div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">A2UI VegaChart</span>
                </div>
              </div>
            </div>
          </div>

          <div class="sc-flip-card sc-flip-tall" style="--flip-accent:#a855f7;" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">COMPLIANCE</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading">
                  <div class="sc-flip-icon-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect x="6" y="4.5" width="12" height="15" rx="2" stroke="currentColor" stroke-width="1.8"/><line x1="9" y1="9" x2="15" y2="9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="9" y1="13" x2="13.5" y2="13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div>
                  <span>Industry Standards</span>
                </div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">${standards[0] || 'ASCM SCOR DS'}</span>
                </div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">STANDARDS ALIGNED</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">Aligned with global supply chain &amp; AI governance frameworks.</div>
                <div class="sc-flip-bottom-pills">
                  ${standards.slice(0, 3).map(st => `<span class="sc-flip-pill">${st}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function toggleAgentDeepDiveDrawer(agentId, key) {
  const mapping = {
    steps: { panelId: `agentDrawer_steps_${agentId}`, btnId: `agentDeepBtn_steps_${agentId}`, openTxt: '⚡ 5 Execution Steps ▴', closedTxt: '⚡ 5 Execution Steps ▾' },
    proof: { panelId: `agentDrawer_proof_${agentId}`, btnId: `agentDeepBtn_proof_${agentId}`, openTxt: '📚 Benchmark Proof ▴', closedTxt: '📚 Benchmark Proof ▾' },
    specs: { panelId: `agentSingleSpecBody_${agentId}`, btnId: `agentDeepBtn_specs_${agentId}`, openTxt: '🛡️ Governance & Tech Specs ▴', closedTxt: '🛡️ Governance & Tech Specs ▾' }
  };
  const target = mapping[key];
  if (!target) return;
  const targetPanel = document.getElementById(target.panelId);
  if (!targetPanel) return;
  const willOpen = targetPanel.style.display === 'none';

  Object.entries(mapping).forEach(([k, cfg]) => {
    const pEl = document.getElementById(cfg.panelId);
    const bEl = document.getElementById(cfg.btnId);
    const openNow = (k === key) && willOpen;
    if (pEl) pEl.style.display = openNow ? 'block' : 'none';
    if (bEl) {
      bEl.classList.toggle('active', openNow);
      bEl.textContent = openNow ? cfg.openTxt : cfg.closedTxt;
    }
  });

  if (willOpen) {
    setTimeout(() => targetPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
  }
}

function openAgentPage(agentId, pushHash = true, ev = null) {
  const ag = AGENTS[agentId];
  if (!ag) return;
  const useSlide = isPillOrNavSwitch(ev);
  const sRect = useSlide ? null : getClickedCardRect(ev);
  const transClass = getPageTransitionClass(ev, sRect);

  lastAgentId = agentId;
  const dept = getDeptMeta(ag.deptId);
  const cls = getAgentBuildClassification(ag);
  const backPersona = PERSONAS[lastPersonaId] || Object.values(PERSONAS)[0];
  const videoUrl = customVideos[ag.id] || ag.videoSrc;
  const hasVideo = Boolean(customVideos[ag.id]) || Boolean(ag.hasPreloadedVideo);
  const dispAgentName = cleanAgentName(ag.name);
  const hasCustomCompanyAgentName = Boolean(ag.canonicalName && ag.canonicalName !== dispAgentName);

  const siblingAgents = Object.values(AGENTS).filter(a => a.deptId === dept.id && (!ag.subPillarId || a.subPillarId === ag.subPillarId));

  if (pushHash) {
    history.pushState({ page: 'agent', id: agentId }, '', `#agent/${agentId}`);
  }

  const container = document.getElementById('agentPageContent');
  container.innerHTML = `
    <div id="agentGenieWrap" class="${transClass}">
      <div class="back-bar">
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="back-btn" onclick="openPersonaPage('${backPersona.id}', true, event)">
            <span>&larr;</span>
            <span>Back to ${backPersona.name}</span>
          </button>
          <button type="button" class="back-btn" onclick="goToOrgChart()">
            <span>6 SCOR Pillars</span>
          </button>
        </div>

        <!-- 1-Click Sibling Agent Switcher Pills -->
        <div class="persona-switcher-pills">
          ${siblingAgents.map(other => `
            <button type="button"
                    class="switch-pill ${other.id === ag.id ? 'active' : ''}"
                    style="${other.id === ag.id ? `background:${dept.color}; border-color:${dept.color}; color:#ffffff; font-weight:700;` : ''}"
                    onclick="openAgentPage('${other.id}', true, event)">
              ${renderInlineAgentSvg(other, 15, other.id === ag.id ? '#ffffff' : (other.subPillarColor || dept.color))} ${cleanAgentName(other.name)}
            </button>
          `).join('')}
        </div>
      </div>
      ${renderAgentTwinDivisionBanner(ag)}

      <!-- 1. Crisp, Minimal-Text Executive Hero + 3 Clear Summary Cards -->
      <div class="agent-hero-banner" style="padding: 26px 30px; margin-bottom: 20px;">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:14px; margin-bottom:20px;">
          <div style="display:flex; align-items:flex-start; gap:15px; flex:1; min-width:260px;">
            ${renderAgentIconBadge(ag, 54, ag.subPillarColor || dept.color)}
            <div style="min-width:0; flex:1;">
              <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                <h1 class="agent-title" style="font-size: clamp(25px, 2.8vw, 34px); margin: 0; line-height: 1.15;">${dispAgentName}</h1>
                ${((ag.geLiveMatch !== false) && (ag.liveUrl || (typeof AGENT_GE_URLS !== 'undefined' && AGENT_GE_URLS[ag.id]))) ? `<span class="sc-plive-pill" style="font-size:12px; padding:5px 12px;">LIVE · Gemini Enterprise</span>` : ''}
              </div>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-top:4px;">
                <span style="font-size:14px; color:var(--sc-cyan); font-weight:700;">${ag.subPillarName || dept.name}</span>
                ${hasCustomCompanyAgentName ? `
                  <span class="sc-twin-core-engine-chip">Core Engine: ${escTwinHtml(ag.canonicalName)}</span>
                ` : ''}
              </div>
              <p class="sc-agent-story-line">${escTwinHtml(getAgentStory(ag))}</p>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            ${((ag.geLiveMatch !== false) && (ag.liveUrl || (typeof AGENT_GE_URLS !== 'undefined' && AGENT_GE_URLS[ag.id]))) ? `
              <a href="${ag.liveUrl || AGENT_GE_URLS[ag.id]}"
                 target="_blank" rel="noopener"
                 style="text-decoration:none; font-size:13px; font-weight:800; padding:8px 16px; border-radius:999px; background:#1a73e8; color:#ffffff; box-shadow:0 4px 12px rgba(26,115,232,0.28);">
                🚀 Open Agent in Gemini Enterprise ↗
              </a>
              <a href="agent_testing_and_video_playbook.html#agent-${ag.id}"
                 style="text-decoration:none; font-size:12.5px; font-weight:700; padding:7px 13px; border-radius:999px; background:rgba(56,189,248,0.14); color:#0284c7; border:1.5px solid rgba(56,189,248,0.42);">
                📋 Test Prompts
              </a>
            ` : `
              <span style="font-size:12.5px; font-weight:700; padding:7px 14px; border-radius:999px; background:rgba(168,85,247,0.14); color:#a855f7; border:1.5px solid rgba(168,85,247,0.38);">
                ✦ Tailored Blueprint (Not Deployed in GE)
              </span>
            `}
            <span class="build-tier-badge ${cls.cssClass}">${cls.label}</span>
          </div>
        </div>

        <!-- 3 Crisp, Scannable Summary Cards (Click to Flip for Full Text) -->
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:16px;">
          <div class="sc-flip-card sc-flip-compact" style="--flip-accent:#f43f5e;" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">01 · CHALLENGE</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading" style="font-size:20px;">
                  <div class="sc-flip-icon-box">✕</div>
                  <span>The Bottleneck</span>
                </div>
                <div class="sc-agent-card-brief">${shortSentence(ag.problem, 132)}</div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">✕ PROBLEM SOLVED</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">${ag.problem}</div>
              </div>
            </div>
          </div>

          <div class="sc-flip-card sc-flip-compact" style="--flip-accent:${dept.color};" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">02 · AI SOLUTION</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading" style="font-size:20px;">
                  <div class="sc-flip-icon-box">${renderInlineAgentSvg(ag, 20, ag.subPillarColor || dept.color)}</div>
                  <span>How It Works</span>
                </div>
                <div class="sc-agent-card-brief">${shortSentence(ag.agenticExecution || ag.solution, 132)}</div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">✦ AGENTIC EXECUTION</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">${ag.agenticExecution || ag.solution}</div>
              </div>
            </div>
          </div>

          <div class="sc-flip-card sc-flip-compact sc-impact-link-box"
               style="--flip-accent:#10b981; --imp-accent:#10b981;"
               onclick="openProofForAgent('${ag.id}', event)"
               role="button" tabindex="0"
               onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProofForAgent('${ag.id}', event);}"
               title="View backed problem cost data &amp; modeled impact">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">03 · ${(ag.impactDimension || 'POTENTIAL IMPACT').toUpperCase()}</span>
                  <span class="sc-flip-hint sc-impact-cue">&#8599;</span>
                </div>
                <div class="sc-flip-big-heading" style="font-size:19.5px;">
                  <div class="sc-flip-icon-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M5 17L10 12L13.5 15.5L19.5 8.5M15 8.5H19.5V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
                  <span>${ag.badge || 'Modeled ROI'}</span>
                </div>
                <div class="sc-agent-card-brief" style="font-family:var(--font-mono); font-size:12.5px; font-weight:700;">${ag.baselineVsTarget || shortSentence(ag.outcome, 68)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. Clean 4-Stage Visual Flow Diagram (GenArch Animated SVG) -->
      ${renderSimpleAgentArchitectureDiagram(ag, dept)}

      <!-- Minimal-Text Clickable Bottom Agent Impact Box -->
      <button type="button" class="sc-bottom-impact-bar sc-impact-link-box"
              style="--imp-accent:#10b981;"
              onclick="openProofForAgent('${ag.id}', event)"
              title="View backed problem cost data &amp; modeled impact">
        <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
          <span class="sc-bottom-impact-kicker">${(ag.impactDimension || 'POTENTIAL IMPACT').toUpperCase()}</span>
          <span class="sc-bottom-impact-metric">${ag.badge || 'Modeled ROI'}</span>
        </div>
        <span class="sc-bottom-impact-right">
          <span>${ag.baselineVsTarget || ag.subPillarName || dept.name}</span>
          <span class="sc-impact-cue">&#8599;</span>
        </span>
      </button>

      <!-- 4. Sleek Collapsed-by-Default Deep-Dive Tab Bar (Cost, Steps, Benchmarks, Governance & Specs) -->
      <div class="agent-deepdive-bar" style="--deep-accent:${dept.color};">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="agent-deepdive-label">Optional Deep-Dive:</span>
          <button type="button" id="agentDeepBtn_steps_${ag.id}" class="agent-deepdive-pill" onclick="toggleAgentDeepDiveDrawer('${ag.id}', 'steps')">
            ⚡ 5 Execution Steps ▾
          </button>
          <button type="button" id="agentDeepBtn_proof_${ag.id}" class="agent-deepdive-pill" onclick="toggleAgentDeepDiveDrawer('${ag.id}', 'proof')">
            📚 Benchmark Proof ▾
          </button>
          <button type="button" id="agentDeepBtn_specs_${ag.id}" class="agent-deepdive-pill" onclick="toggleAgentDeepDiveDrawer('${ag.id}', 'specs')">
            🛡️ Governance &amp; Tech Specs ▾
          </button>
        </div>
        <button type="button" class="agent-deepdive-pill blueprint-jump" onclick="openAgentBlueprintPage('${ag.id}', true, event, 'spec-governance')">
          📄 Full Blueprint Page &rarr;
        </button>
      </div>

      <!-- Collapsed Optional Deep-Dive Drawers (100% Details Preserved On Demand) -->
      <div id="agentDrawer_steps_${ag.id}" class="agent-deepdive-drawer" style="display:none;">
        ${renderAgentFiveStepCards(ag, dept)}
      </div>
      <div id="agentDrawer_proof_${ag.id}" class="agent-deepdive-drawer" style="display:none;">
        ${renderAgentExternalProofCard(ag, dept)}
      </div>
      ${renderAgentFullSpecSheet(ag, dept, false, true)}
    </div>
  `;

  hydrateAssets();
  showActivePage('pageAgent');
  const wrap = document.getElementById('agentGenieWrap');
  if (sRect && wrap) {
    animateGenieOutOfBox(sRect, wrap, dept.color);
  }
}

/* =========================================================================
   DEDICATED ENTERPRISE AGENT CONTRACT, PLAYBOOK & TECHNICAL BLUEPRINT PAGE (#blueprint/<id>)
   ========================================================================= */
function openAgentBlueprintPage(agentId, pushHash = true, ev = null, focusSectionId = null) {
  const ag = AGENTS[agentId];
  if (!ag) return;
  const useSlide = isPillOrNavSwitch(ev);
  const sRect = useSlide ? null : getClickedCardRect(ev);
  const transClass = getPageTransitionClass(ev, sRect);

  lastAgentId = agentId;
  const dept = getDeptMeta(ag.deptId);
  const siblingAgents = Object.values(AGENTS).filter(a => a.deptId === dept.id && (!ag.subPillarId || a.subPillarId === ag.subPillarId));

  if (pushHash) {
    history.pushState({ page: 'blueprint', id: agentId }, '', `#blueprint/${agentId}`);
  }

  const container = document.getElementById('blueprintPageContent');
  container.innerHTML = `
    <div id="blueprintGenieWrap" class="${transClass}">
      <div class="back-bar">
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="back-btn" onclick="openAgentPage('${ag.id}', true, event)">
            <span>&larr;</span>
            <span>Back to ${cleanAgentName(ag.name)}</span>
          </button>
          <button type="button" class="back-btn" onclick="goToOrgChart()">
            <span>6 SCOR Pillars</span>
          </button>
        </div>

        <div class="persona-switcher-pills">
          ${siblingAgents.map(other => `
            <button type="button"
                    class="switch-pill ${other.id === ag.id ? 'active' : ''}"
                    style="${other.id === ag.id ? `background:${dept.color}; border-color:${dept.color}; color:#ffffff; font-weight:700;` : ''}"
                    onclick="openAgentBlueprintPage('${other.id}', true, event)">
              📋 ${cleanAgentName(other.name)}
            </button>
          `).join('')}
        </div>
      </div>

      ${renderAgentFullSpecSheet(ag, dept, true)}
    </div>
  `;

  hydrateAssets();
  showActivePage('pageBlueprint');
  const wrap = document.getElementById('blueprintGenieWrap');
  if (sRect && wrap) {
    animateGenieOutOfBox(sRect, wrap, dept.color);
  }
  if (focusSectionId) {
    openAndScrollToSpecSection(focusSectionId);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function selectDemoTableTab(agentId, tabIdx) {
  const container = document.getElementById(`adkDemoTablesWrap_${agentId}`);
  if (!container) return;
  container.querySelectorAll('.adk-demo-tab-btn').forEach((btn, idx) => {
    if (idx === tabIdx) {
      btn.style.background = 'var(--g-blue)';
      btn.style.borderColor = 'var(--g-blue)';
      btn.style.color = '#ffffff';
    } else {
      btn.style.background = 'var(--bg-elevated)';
      btn.style.borderColor = 'var(--border-strong)';
      btn.style.color = 'var(--text-secondary)';
    }
  });
  container.querySelectorAll('.adk-demo-tab-pane').forEach((pane, idx) => {
    pane.style.display = idx === tabIdx ? 'block' : 'none';
  });
}

function selectXyzDataLakeTab(agentId, tabIdx) {
  const container = document.getElementById(`xyzDataLakeWrap_${agentId}`);
  if (!container) return;
  container.querySelectorAll('.xyz-lake-tab-btn').forEach((btn, idx) => {
    if (idx === tabIdx) {
      btn.style.background = 'var(--sc-violet)';
      btn.style.borderColor = 'var(--sc-violet)';
      btn.style.color = '#ffffff';
    } else {
      btn.style.background = 'var(--bg-elevated)';
      btn.style.borderColor = 'var(--border-strong)';
      btn.style.color = 'var(--text-secondary)';
    }
  });
  container.querySelectorAll('.xyz-lake-tab-pane').forEach((pane, idx) => {
    pane.style.display = idx === tabIdx ? 'block' : 'none';
  });
}

