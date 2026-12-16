// End-to-End Value Chain SVG & Page Renderer

/* =========================================================================
   PAGE 4 RENDERING: DEDICATED END-TO-END VALUE CHAIN PAGE (F2F, O2D, S2P, P2R)
   ========================================================================= */
let currentVcSelectedStageIdx = 0;

function selectVcStage(vcId, stageIdx) {
  currentVcSelectedStageIdx = stageIdx;
  openValueChainPage(vcId, false, null);
}

/* Interactive Full-Width Animated 6-Stage Process Diagram SVG */
function renderVisualValueChainDiagramSvg(vc, activeIdx) {
  const stages = vc.stages || [];
  const nodePositions = [42, 224, 406, 588, 770, 952];

  const stageIcons = {
    f2f: ['📡', '📈', '⚖️', '🌐', '🕸️', '📦'],
    o2d: ['🧭', '🚢', '✈️', '🚆', '🚚', '🛡️'],
    s2p: ['🕸️', '🧮', '🏆', '🛃', '🔬', '💳'],
    p2r: ['🛒', '🚛', '📦', '↩️', '📷', '♻️']
  };
  const icons = stageIcons[vc.id] || ['01', '02', '03', '04', '05', '06'];

  const nodesSvg = stages.map((st, idx) => {
    const x = nodePositions[idx] || (42 + idx * 182);
    const isAct = idx === activeIdx;
    const shortTitle = st.name.split('&')[0].replace(/Multi-Signal |Autonomous |Multi-Echelon |Multi-Tier |3D |Factory Gate |Ocean Vessel |Air Cargo |Intermodal Rail |Google Maps |Multi-Modal /g, '').trim();
    const titleLine1 = shortTitle.slice(0, 19);
    const titleLine2 = shortTitle.length > 19 ? shortTitle.slice(19, 36) : '';
    const sysFirst = (toSysArray(st.systems)[0] || '').trim().slice(0, 18);
    const modShort = (st.modality || '').slice(0, 18);

    return `
      <g style="cursor:pointer;" onclick="selectVcStage('${vc.id}', ${idx})">
        <!-- Active Outer Glow Ring -->
        ${isAct ? `
          <rect x="${x - 5}" y="83" width="176" height="194" rx="18"
                fill="none" stroke="${st.color}" stroke-width="2.5" stroke-dasharray="6 4" />
        ` : ''}
        <!-- Stage Node Box -->
        <rect x="${x}" y="88" width="166" height="184" rx="15"
              fill="${isAct ? 'var(--vc-node-active)' : 'var(--vc-node-fill)'}"
              stroke="${isAct ? 'var(--vc-node-active-stroke)' : st.color}"
              stroke-width="${isAct ? '2.5' : '1.6'}" />
        <!-- Top Color Header Strip -->
        <rect x="${x}" y="88" width="166" height="32" rx="15" fill="${st.color}28" />
        <text x="${x + 14}" y="109" fill="${st.color}" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="800">
          STAGE 0${idx + 1}
        </text>
        <text x="${x + 148}" y="110" text-anchor="end" font-size="15">${icons[idx] || '⚡'}</text>

        <!-- Stage Name -->
        <text x="${x + 83}" y="142" text-anchor="middle" fill="var(--svg-node-text)" font-family="'Google Sans Display', sans-serif" font-size="13" font-weight="800">
          ${titleLine1}
        </text>
        ${titleLine2 ? `
          <text x="${x + 83}" y="158" text-anchor="middle" fill="var(--svg-node-text)" font-family="'Google Sans Display', sans-serif" font-size="12.5" font-weight="800">
            ${titleLine2}
          </text>
        ` : ''}

        <!-- AI Solver Pill -->
        <rect x="${x + 12}" y="172" width="142" height="24" rx="6" fill="var(--vc-pill-bg)" stroke="${st.color}66" stroke-width="1" />
        <text x="${x + 83}" y="188" text-anchor="middle" fill="var(--vc-pill-text)" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700">
          ✦ ${modShort}
        </text>

        <!-- Enterprise System Pill -->
        <rect x="${x + 12}" y="203" width="142" height="22" rx="6" fill="var(--vc-sys-bg)" stroke="var(--vc-sys-border)" stroke-width="1" />
        <text x="${x + 83}" y="218" text-anchor="middle" fill="var(--vc-sys-text)" font-family="'Google Sans Text', sans-serif" font-size="10" font-weight="600">
          ${sysFirst}
        </text>

        <!-- Cycle Time Badge -->
        <rect x="${x + 28}" y="236" width="110" height="22" rx="11" fill="rgba(52,168,83,0.18)" stroke="#34a853" stroke-width="1" />
        <text x="${x + 83}" y="251" text-anchor="middle" fill="var(--cad-text-green)" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="800">
          ⚡ ${st.afterTime}
        </text>
      </g>
    `;
  }).join('');

  const connectorsSvg = [0, 1, 2, 3, 4].map(idx => {
    const x1 = nodePositions[idx] + 166;
    const x2 = nodePositions[idx + 1];
    const col = stages[idx] ? stages[idx].color : vc.color;
    return `
      <g>
        <path id="vcConn_${vc.id}_${idx}" d="M${x1},180 L${x2},180"
              stroke="${col}" stroke-width="2.2" stroke-dasharray="4 3" fill="none" />
        <polygon points="${x2},180 ${x2 - 6},176 ${x2 - 6},184" fill="${col}" />
        <circle r="3.5" fill="var(--svg-packet-fill)">
          <animateMotion dur="${1.4 + idx * 0.15}s" repeatCount="indefinite" path="M${x1},180 L${x2},180" />
        </circle>
      </g>
    `;
  }).join('');

  return `
    <div class="simple-arch-card" style="margin-bottom: 22px;">
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
        <div>
          <div style="font-size:11.5px; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; color:${vc.color};">
            ✦ Interactive End-to-End Process Architecture Diagram
          </div>
          <div style="font-family:var(--font-display); font-size:20px; font-weight:800; color:var(--text-primary);">
            6-Stage Connected Golden Thread Pipeline (Click Any Stage Node to Inspect)
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="pt-side-tag" style="border-color:${vc.color}66; color:${vc.color};">⚡ Cycle: ${vc.headlineStat}</span>
          <span class="pt-side-tag">6 Connected Stages</span>
        </div>
      </div>

      <div class="simple-arch-svg-wrap">
        <svg viewBox="0 0 1160 335" style="width:100%; height:auto; display:block;" role="img" aria-label="${vc.title} 6-Stage Process Diagram">
          <defs>
            <pattern id="vcGrid_${vc.id}" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--vc-grid-stroke)" stroke-width="1" />
            </pattern>
          </defs>
          <rect width="1160" height="335" rx="14" fill="url(#vcGrid_${vc.id})" />

          <!-- Top 3 Synchronized Enterprise Flow Ribbons -->
          <g>
            <rect x="42" y="18" width="340" height="26" rx="13" fill="rgba(66,133,244,0.14)" stroke="#4285f4" stroke-width="1" />
            <text x="212" y="35" text-anchor="middle" fill="var(--cad-text-blue)" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="700">
              FLOW 1 · PHYSICAL MATERIAL &amp; INVENTORY ──▶
            </text>

            <rect x="410" y="18" width="340" height="26" rx="13" fill="rgba(52,168,83,0.14)" stroke="#34a853" stroke-width="1" />
            <text x="580" y="35" text-anchor="middle" fill="var(--cad-text-green)" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="700">
              FLOW 2 · GOLDEN THREAD DATA HANDOFF ⚡ ──▶
            </text>

            <rect x="778" y="18" width="340" height="26" rx="13" fill="rgba(168,85,247,0.14)" stroke="#a855f7" stroke-width="1" />
            <text x="948" y="35" text-anchor="middle" fill="var(--sc-violet)" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="700">
              FLOW 3 · CLOSED-LOOP DIGITAL TWIN SYNC ◀──▶
            </text>
          </g>

          <!-- Stage-to-Stage Animated Connectors -->
          ${connectorsSvg}

          <!-- 6 Interactive Stage Nodes -->
          ${nodesSvg}

          <!-- Bottom Closed-Loop Digital Twin Feedback Conduit (Stage 06 -> Stage 01) -->
          <path d="M1035,272 L1035,312 L125,312 L125,272"
                stroke="${vc.color}" stroke-width="1.6" stroke-dasharray="6 4" fill="none" opacity="0.75" />
          <polygon points="125,272 121,280 129,280" fill="${vc.color}" />
          <circle r="3.5" fill="${vc.color}">
            <animateMotion dur="4.2s" repeatCount="indefinite" path="M1035,272 L1035,312 L125,312 L125,272" />
          </circle>
          <rect x="420" y="299" width="320" height="22" rx="11" fill="var(--vc-node-fill)" stroke="${vc.color}88" stroke-width="1.2" />
          <text x="580" y="314" text-anchor="middle" fill="var(--vc-sys-text)" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700">
            🔄 CLOSED-LOOP BIGQUERY &amp; SPANNER DIGITAL TWIN FEEDBACK
          </text>
        </svg>
      </div>
    </div>
  `;
}


function openProofForValueChain(vcId, ev) {
  if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
  const vc = VALUE_CHAINS[vcId];
  if (!vc) return;

  const existingModal = document.getElementById('vcProofModal');
  if (existingModal) existingModal.remove();

  const modal = document.createElement('div');
  modal.id = 'vcProofModal';
  modal.className = 'sc-modal-backdrop';
  modal.style.display = 'flex';
  modal.style.position = 'fixed';
  modal.style.inset = '0';
  modal.style.backgroundColor = 'rgba(0, 0, 0, 0.78)';
  modal.style.backdropFilter = 'blur(6px)';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.zIndex = '999999';
  modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

  modal.innerHTML = `
    <div class="sc-modal-card" style="max-width: 840px; width: 92vw; max-height: 90vh; overflow-y: auto; background: var(--bg-card); border: 1px solid var(--border-subtle); border-top: 5px solid ${vc.color}; border-radius: 18px; padding: 28px 32px; box-shadow: 0 25px 60px rgba(0,0,0,0.5);" onclick="event.stopPropagation()">
      <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:16px; margin-bottom: 18px;">
        <div>
          <span style="padding:4px 10px; border-radius:6px; background:${vc.color}22; color:${vc.color}; font-family:var(--font-mono); font-size:11px; font-weight:800; text-transform:uppercase;">
            Empirical Benchmark &amp; Case Study Proof
          </span>
          <h2 style="font-family:var(--font-display); font-size:23px; font-weight:800; color:var(--text-primary); margin:6px 0 3px 0;">
            ${vc.proofTitle || vc.title}
          </h2>
          <div style="font-size:14.5px; color:${vc.color}; font-weight:700;">
            ${vc.headlineStat} · ${vc.headlineLabel}
          </div>
        </div>
        <button type="button" class="back-btn" style="padding:6px 12px; font-size:20px; line-height:1;" onclick="document.getElementById('vcProofModal').remove()">
          &times;
        </button>
      </div>

      <div style="display:flex; flex-direction:column; gap:16px; margin-bottom: 24px;">
        <!-- 01: Backed Industry Benchmark -->
        <div class="sc-proof-box" style="border-left: 4px solid #f43f5e; padding: 16px 20px; background: rgba(244,63,94,0.06); border-radius: 10px;">
          <div style="font-family:var(--font-mono); font-size:11px; font-weight:800; text-transform:uppercase; color:#f43f5e; margin-bottom:6px;">
            📊 01 · Published Industry Problem Benchmark &amp; Citations
          </div>
          <p style="font-size:14px; line-height:1.68; color:var(--text-primary); margin:0;">
            ${vc.proofBenchmark || vc.problem || ''}
          </p>
        </div>

        <!-- 02: Where We Are Coming From -->
        <div class="sc-proof-box" style="border-left: 4px solid #eab308; padding: 16px 20px; background: rgba(234,179,8,0.06); border-radius: 10px;">
          <div style="font-family:var(--font-mono); font-size:11px; font-weight:800; text-transform:uppercase; color:#eab308; margin-bottom:6px;">
            🏗️ 02 · Where We Are Coming From (The Legacy Architecture Flaw)
          </div>
          <p style="font-size:14px; line-height:1.68; color:var(--text-secondary); margin:0;">
            ${vc.proofRootCause || vc.toilHoursBefore || ''}
          </p>
        </div>

        <!-- 03: What Has Helped & What We Have Done for Others -->
        <div class="sc-proof-box" style="border-left: 4px solid #10b981; padding: 16px 20px; background: rgba(16,185,129,0.06); border-radius: 10px;">
          <div style="font-family:var(--font-mono); font-size:11px; font-weight:800; text-transform:uppercase; color:#10b981; margin-bottom:6px;">
            🚀 03 · What Has Helped &amp; Documented Enterprise Outcomes
          </div>
          <p style="font-size:14px; line-height:1.68; color:var(--text-primary); margin:0 0 8px 0;">
            ${vc.proofSolutionOutcomes || vc.solution || ''}
          </p>
          <div style="font-size:13px; font-weight:700; color:var(--text-secondary);">
            <strong>Verified Deployments:</strong> ${vc.proofDeployments || 'Consumer goods leaders, Fortune 500 manufacturers, and omnichannel logistics fleets.'}
          </div>
        </div>
      </div>

      <div style="display:flex; justify-content:flex-end;">
        <button type="button" class="launch-btn" style="padding:10px 24px; font-size:14px; font-weight:700;" onclick="document.getElementById('vcProofModal').remove()">
          Close Benchmark Brief
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function openValueChainPage(vcId, pushHash = true, ev = null) {
  const vc = VALUE_CHAINS[vcId];
  if (!vc) return;
  const useSlide = isPillOrNavSwitch(ev);
  const sRect = useSlide ? null : getClickedCardRect(ev);
  const transClass = getPageTransitionClass(ev, sRect);

  const videoUrl = customVcVideos[vc.id] || vc.videoSrc;
  const showVideoPlayer = vc.hasPreloadedVideo || Boolean(customVcVideos[vc.id]);
  const wmType = getVcWatermarkType(vc.id);

  if (pushHash) {
    currentVcSelectedStageIdx = 0;
    history.pushState({ page: 'valuechain', id: vcId }, '', `#valuechain/${vcId}`);
  }

  const stages = vc.stages || [];
  if (currentVcSelectedStageIdx >= stages.length) currentVcSelectedStageIdx = 0;
  const activeStage = stages[currentVcSelectedStageIdx] || stages[0];
  const ownerPersona = PERSONAS[activeStage.ownerId];
  const ownerDept = ownerPersona ? (DEPARTMENTS[ownerPersona.deptId] || { color: vc.color }) : { color: vc.color };
  const stageAgentId = (ownerPersona && ownerPersona.agentIds && ownerPersona.agentIds[0]) ? ownerPersona.agentIds[0] : 'demand_sensing_agent';
  const stageAgent = AGENTS[stageAgentId] || Object.values(AGENTS)[0];
  const stageAgentCls = getAgentBuildClassification(stageAgent);

  const container = document.getElementById('valueChainPageContent');
  container.innerHTML = `
    <div id="vcGenieWrap" class="${transClass}">
      <div class="back-bar">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="back-btn" onclick="openProcessesHubPage(true, event)">
            <span>&larr;</span>
            <span>All Processes</span>
          </button>
          <button type="button" class="back-btn" onclick="goToOrgChart()">
            <span>Operating Pillars</span>
          </button>
        </div>

        <div class="persona-switcher-pills">
          ${Object.values(VALUE_CHAINS).map(other => `
            <button type="button"
                    class="switch-pill ${other.id === vc.id ? 'active' : ''}"
                    style="${other.id === vc.id ? `background:${other.color}; border-color:${other.color}; color:#ffffff; font-weight:700;` : ''}"
                    onclick="openValueChainPage('${other.id}', true, event)">
              ${other.shortTitle}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Compact Visual Process Header -->
      <div class="persona-header-card" style="border-color: ${vc.color}44; padding: 24px 28px; margin-bottom: 22px;">
        ${renderSupplyChainWatermarkSvg(wmType, vc.color, 'persona-header-sc-watermark')}

        <div style="position:relative; z-index:2;">
          <div class="persona-badge" style="background: ${vc.color}22; color: ${vc.color}; border: 1px solid ${vc.color}55;">
            <span>🔗 ${vc.flowBadge}</span>
          </div>
          <h1 class="persona-page-title" style="font-size:clamp(24px, 2.8vw, 34px); margin-bottom:6px;">${vc.title}</h1>
          <div class="persona-focus-pills" style="margin-top:8px;">
            ${vc.focusAreas.map(f => `<span class="focus-pill">${f}</span>`).join('')}
          </div>
        </div>

        <button type="button" class="persona-stat-highlight sc-impact-link-box"
                style="--imp-accent: ${vc.color}; border-color: ${vc.color}55; cursor:pointer; text-align:right;"
                onclick="openProofForValueChain('${vc.id}', event)"
                title="View backed industry problem cost data &amp; benchmark research">
          <div style="font-family:var(--font-mono); font-size:10px; font-weight:800; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-secondary); margin-bottom:2px;">Value Stream Benchmark</div>
          <div class="persona-stat-value" style="color: ${vc.color};">${vc.headlineStat} <span class="sc-impact-cue">&#8599;</span></div>
          <div class="persona-stat-label">${vc.headlineLabel}</div>
          <div style="font-family:var(--font-mono); font-size:11px; font-weight:700; color:var(--sc-cyan); margin-top:4px;">
            📊 View Backed Proof &amp; Research &rarr;
          </div>
        </button>
      </div>

      
      <!-- The End-to-End Process Story: Legacy Siloed Operations vs. Connected Agentic Transformation -->
      <div class="sc-process-story-container" style="margin-bottom: 24px;">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom: 12px;">
          <h3 style="font-family:var(--font-display); font-size:18px; font-weight:800; color:var(--text-primary); margin:0;">
            The Process Story · Legacy Siloed Operations vs. Connected Agentic Transformation
          </h3>
          <button type="button" class="switch-pill" style="font-size:12px; padding:4px 12px; font-weight:700;" onclick="openProofForValueChain('${vc.id}', event)">
            📊 View Benchmark Proof &amp; Research &rarr;
          </button>
        </div>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap:16px;">
          <div class="toil-highlight-box" style="padding: 18px 22px; border-left: 4px solid #f43f5e;">
            <div class="toil-top-bar" style="margin-bottom: 10px;">
              <span class="toil-badge" style="background:rgba(244,63,94,0.18); color:#f43f5e; border-color:rgba(244,63,94,0.4);">
                ✕ What Traditional Teams Did (The Legacy Siloed Breakdown)
              </span>
            </div>
            <p style="font-size:14px; line-height:1.7; color:var(--text-secondary); margin:0;">
              ${vc.legacyStory || vc.problem || ''}
            </p>
          </div>

          <div class="gemini-improve-box" style="padding: 18px 22px; border-left: 4px solid ${vc.color};">
            <div class="improve-top-bar" style="margin-bottom: 10px;">
              <span class="improve-badge" style="background:${vc.color}22; color:${vc.color}; border-color:${vc.color}55;">
                ✦ How Our Agentic System Solves It (The Connected Golden Thread Flow)
              </span>
            </div>
            <p style="font-size:14px; line-height:1.7; color:var(--text-primary); margin:0;">
              ${vc.agenticStory || vc.solution || ''}
            </p>
          </div>
        </div>
      </div>

      <!-- 1. FULL-WIDTH INTERACTIVE 6-STAGE ANIMATED PROCESS ARCHITECTURE DIAGRAM -->
      ${renderVisualValueChainDiagramSvg(vc, currentVcSelectedStageIdx)}

      <!-- 2. INTERACTIVE STAGE SPOTLIGHT SCHEMATIC (3-Node Visual Flow + Distinct Persona & Agent Cards) -->
      <div class="vc-spotlight-card" style="--vc-accent: ${activeStage.color || vc.color};">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="padding:4px 12px; border-radius:8px; background:${activeStage.color || vc.color}; color:#ffffff; font-family:var(--font-mono); font-size:12px; font-weight:800;">
              ${activeStage.num.toUpperCase()} SPOTLIGHT
            </span>
            <h2 style="font-family:var(--font-display); font-size:21px; font-weight:800; color:var(--text-primary); margin:0;">
              ${activeStage.name}
            </h2>
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            ${stages.map((st, idx) => `
              <button type="button"
                      class="switch-pill"
                      style="padding:5px 11px; font-size:11.5px; ${idx === currentVcSelectedStageIdx ? `background:${st.color}; color:#ffffff; font-weight:800; border-color:${st.color};` : ''}"
                      onclick="selectVcStage('${vc.id}', ${idx})">
                0${idx + 1}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- 3 Big-Heading Flippable Stage Cards -->
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:14px; margin: 16px 0;">
          <div class="sc-flip-card sc-flip-compact" style="--flip-accent:#38bdf8;" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">01 · STAGE INPUT</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading">
                  <div class="sc-flip-icon-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 4.5V14.5M8.5 11.2L12 14.8L15.5 11.2M5 17.5V19.5H19V17.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
                  <span>Source Systems</span>
                </div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">${toSysArray(activeStage.systems).length} Connected Feeds</span>
                </div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">CONNECTED SYSTEMS</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">Live operational state &amp; telemetry ingested into the Digital Twin.</div>
                <div class="sc-flip-bottom-pills">
                  ${toSysArray(activeStage.systems).slice(0, 3).map(s => `<span class="sc-flip-pill">${toOpenTechLabel(s)}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="sc-flip-card sc-flip-compact" style="--flip-accent:${activeStage.color || vc.color};" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">02 · AI ENGINE (${activeStage.modality})</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading">
                  <div class="sc-flip-icon-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><polygon points="13,3.8 6.5,13 11.8,13 11,20.2 17.5,11 12.2,11" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></div>
                  <span>${activeStage.toilTime} &rarr; ${activeStage.afterTime}</span>
                </div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">Click for AI Action</span>
                </div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">AUTONOMOUS EXECUTION</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">${activeStage.after}</div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">${activeStage.modality}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="sc-flip-card sc-flip-compact" style="--flip-accent:#10b981;" onclick="this.classList.toggle('is-flipped')">
            <div class="sc-flip-inner">
              <div class="sc-flip-front">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">03 · GOLDEN THREAD</span>
                  <span class="sc-flip-hint">↻ Flip</span>
                </div>
                <div class="sc-flip-big-heading">
                  <div class="sc-flip-icon-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M10 14L14 10M8.5 16.5L7 18C5.6 19.4 5.6 21.6 7 23M8.5 11.5L6.8 13.2C5.2 14.8 5.2 17.3 6.8 18.9C8.4 20.5 10.9 20.5 12.5 18.9L14.2 17.2M15.5 12.5L17.2 10.8C18.8 9.2 18.8 6.7 17.2 5.1C15.6 3.5 13.1 3.5 11.5 5.1L9.8 6.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></div>
                  <span>Downstream Handoff</span>
                </div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">Click for Handoff</span>
                </div>
              </div>
              <div class="sc-flip-back">
                <div class="sc-flip-top-row">
                  <span class="sc-flip-kicker">GOLDEN THREAD OUTPUT</span>
                  <span class="sc-flip-hint">↺ Back</span>
                </div>
                <div class="sc-flip-back-text">${activeStage.goldenThread}</div>
                <div class="sc-flip-bottom-pills">
                  <span class="sc-flip-pill">Signed State Commit</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Distinct Human Persona Owner Card vs. AI Agent Card for This Stage -->
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:16px; padding-top:14px; border-top:1px solid var(--border-subtle);">
          ${ownerPersona ? `
            <div class="human-persona-card"
                 style="--dept-accent: ${ownerDept.color}; padding: 14px 18px;"
                 onclick="openPersonaPage('${ownerPersona.id}', true, event)">
              <div style="display:flex; align-items:center; gap:12px;">
                ${renderPersonaIconBadge(ownerPersona, 44, ownerPersona.subPillarColor || ownerDept.color)}
                <div>
                  <div class="human-persona-title" style="font-size:16px;">${ownerPersona.name}</div>
                  <div class="human-persona-sub" style="font-size:12px;">${ownerPersona.subPillarName || ownerDept.name}</div>
                </div>
              </div>
              <span style="color:${ownerDept.color}; font-weight:800; font-size:13px;">Persona &rarr;</span>
            </div>
          ` : ''}

          ${stageAgent ? `
            <div class="ai-agent-chip-card"
                 style="padding: 14px 18px; --ag-accent:${stageAgent.subPillarColor || ownerDept.color};"
                 onclick="openAgentPage('${stageAgent.id}', true, event)">
              <div style="display:flex; align-items:center; gap:12px;">
                ${renderAgentIconBadge(stageAgent, 42, stageAgent.subPillarColor || ownerDept.color)}
                <div>
                  <div class="ai-agent-chip-title" style="font-size:16px;">${cleanAgentName(stageAgent.name)}</div>
                  <div style="font-size:12px; color:var(--text-secondary); margin-top:2px;">${stageAgent.subPillarName || ownerDept.name}</div>
                </div>
              </div>
              <span style="color:#818cf8; font-weight:800; font-size:13px;">Agent Studio &rarr;</span>
            </div>
          ` : ''}
        </div>
      </div>

      <!-- 3. ALL 6 STAGES AT-A-GLANCE VISUAL PIPELINE STRIP -->
      <div style="margin-bottom: 10px; display:flex; align-items:center; justify-content:space-between;">
        <h3 style="font-family:var(--font-display); font-size:17px; font-weight:800; color:var(--text-primary);">
          All 6 Process Stages (Click Any Card to Focus Diagram)
        </h3>
      </div>
      <div class="vc-pipeline-strip-grid">
        ${stages.map((st, idx) => {
          const isAct = idx === currentVcSelectedStageIdx;
          return `
            <div class="vc-pipe-step-card ${isAct ? 'active' : ''}"
                 style="--st-color: ${st.color};"
                 onclick="selectVcStage('${vc.id}', ${idx})">
              <div>
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:6px;">
                  <span style="font-family:var(--font-mono); font-size:11px; font-weight:800; color:${st.color};">${st.num}</span>
                  <span style="font-family:var(--font-mono); font-size:10.5px; color:#34a853; font-weight:700;">⚡ ${st.afterTime}</span>
                </div>
                <div style="font-family:var(--font-display); font-size:14.5px; font-weight:800; color:var(--text-primary); line-height:1.25; margin-bottom:8px;">
                  ${st.name}
                </div>
              </div>
              <div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pt-side-tag" style="font-size:10.5px; justify-content:center;">✦ ${st.modality}</span>
                <span style="font-size:11.5px; font-weight:700; color:${st.color}; text-align:center;">
                  👤 ${st.ownerLabel}
                </span>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- 4. INTERACTIVE PROCESS SIMULATION -->
      <h2 class="block-title" style="font-size:20px; margin-bottom: 10px;">Interactive Process Simulation</h2>
      <div class="video-stage-box">
        <div class="video-viewport">
          ${renderStageViewportHtml(vc, 'vc', videoUrl, false)}
        </div>

        <div class="video-toolbar">
          <span>Interactive Vector CAD Studio: ${vc.title}</span>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button type="button" class="upload-video-btn active"
                    onclick="stageViewMode='cad';openValueChainPage('${vc.id}', false)">
              <span>✦ Interactive CAD Simulator</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  hydrateAssets();
  showActivePage('pageValueChain');
  const wrap = document.getElementById('vcGenieWrap');
  if (sRect && wrap) {
    animateGenieOutOfBox(sRect, wrap, vc.color);
  }
}
