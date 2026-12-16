// 60fps Hero Supply Chain Canvas, Genie Helper & Interactive CAD Stage Simulators

/* =========================================================================
   60FPS HERO SUPPLY CHAIN CANVAS:
   LARGE, SEAMLESSLY CONNECTED END-TO-END SUPPLY CHAIN TAPESTRY
   (DEMAND WAVE + 3D WMS CONVEYOR & AS/RS RACK + TIER-N FACTORY + MULTI-MODAL HUB
    LINKED BY CONTINUOUS CROSS-CANVAS AMBIENT TELEMETRY STREAMS)
   ========================================================================= */
function initHeroSupplyChainCanvas() {
  const canvas = document.getElementById('heroSupplyChainCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 1440, h = 900;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = Math.max(800, rect.width || window.innerWidth);
    h = Math.max(600, rect.height || window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // Helper to draw a clean 3D isometric box at screen (cx, cy)
  function drawIsoBox(cx, cy, lx, ly, hz, topCol, leftCol, rightCol, strokeCol, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const isoX = (u, v) => cx + (u - v) * 0.866;
    const isoY = (u, v, z) => cy + (u + v) * 0.5 - z;

    // Top face
    ctx.beginPath();
    ctx.moveTo(isoX(0, 0), isoY(0, 0, hz));
    ctx.lineTo(isoX(lx, 0), isoY(lx, 0, hz));
    ctx.lineTo(isoX(lx, ly), isoY(lx, ly, hz));
    ctx.lineTo(isoX(0, ly), isoY(0, ly, hz));
    ctx.closePath();
    ctx.fillStyle = topCol;
    ctx.fill();
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Left-front face (u from 0..lx, v=ly)
    ctx.beginPath();
    ctx.moveTo(isoX(0, ly), isoY(0, ly, hz));
    ctx.lineTo(isoX(lx, ly), isoY(lx, ly, hz));
    ctx.lineTo(isoX(lx, ly), isoY(lx, ly, 0));
    ctx.lineTo(isoX(0, ly), isoY(0, ly, 0));
    ctx.closePath();
    ctx.fillStyle = leftCol;
    ctx.fill();
    ctx.stroke();

    // Right-front face (u=lx, v from 0..ly)
    ctx.beginPath();
    ctx.moveTo(isoX(lx, 0), isoY(lx, 0, hz));
    ctx.lineTo(isoX(lx, ly), isoY(lx, ly, hz));
    ctx.lineTo(isoX(lx, ly), isoY(lx, ly, 0));
    ctx.lineTo(isoX(lx, 0), isoY(lx, 0, 0));
    ctx.closePath();
    ctx.fillStyle = rightCol;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Helper to evaluate cubic Bezier point at u in [0,1]
  function bezierPt(u, x0, y0, x1, y1, x2, y2, x3, y3) {
    const inv = 1 - u;
    return {
      x: inv*inv*inv*x0 + 3*inv*inv*u*x1 + 3*inv*u*u*x2 + u*u*u*x3,
      y: inv*inv*inv*y0 + 3*inv*inv*u*y1 + 3*inv*u*u*y2 + u*u*u*y3
    };
  }

  const boxes = [
    { offset: 0.00, col: ['#38bdf8', '#0284c7', '#0369a1'], stroke: '#bae6fd', h: 32 },
    { offset: 0.14, col: ['#34d399', '#059669', '#047857'], stroke: '#a7f3d0', h: 36 },
    { offset: 0.28, col: ['#fbbf24', '#d97706', '#b45309'], stroke: '#fde68a', h: 28 },
    { offset: 0.43, col: ['#c084fc', '#9333ea', '#7e22ce'], stroke: '#e9d5ff', h: 34 },
    { offset: 0.57, col: ['#60a5fa', '#2563eb', '#1d4ed8'], stroke: '#bfdbfe', h: 30 },
    { offset: 0.72, col: ['#2dd4bf', '#e11d48', '#0f766e'], stroke: '#99f6e4', h: 35 },
    { offset: 0.86, col: ['#f472b6', '#db2777', '#be185d'], stroke: '#fbcfe8', h: 29 }
  ];

  function renderFrame(now) {
    const t = now * 0.001;
    ctx.clearRect(0, 0, w, h);
    const isLightTheme = document.documentElement.getAttribute('data-theme') === 'light';
    ctx.globalAlpha = isLightTheme ? 0.86 : 0.86;

    // 1. Continuous Isometric Supply Chain Perspective Grid (softly breathing)
    ctx.strokeStyle = 'rgba(0, 210, 255, 0.05)';
    ctx.lineWidth = 1;
    const step = 84;
    const gridShift = (t * 12) % step;
    for (let x = -h + gridShift; x < w + h; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.866, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x - h * 0.866, h);
      ctx.stroke();
    }

    // Key hub anchor coordinates forming a seamless 360-degree supply chain circuit
    const demandHubX = w * 0.205;
    const demandHubY = h * 0.24;

    const wmsHubX = w * 0.215;
    const wmsHubY = h * 0.68;

    const tierHubX = w * 0.825;
    const tierHubY = h * 0.22;

    const hubX = w * 0.835;
    const hubY = h * 0.58;
    const spanR = Math.min(210, w * 0.155);

    // 2. SEAMLESS 360° HUB-TO-HUB CROSS-CANVAS SUPPLY CHAIN STREAMS
    const ambientStreams = [
      // Top arc: Demand & S&OP Hub (Top-Left) -> Smart Plant & Tier-N Hub (Top-Right)
      {
        x0: demandHubX, y0: demandHubY,
        x1: w * 0.40, y1: h * 0.05,
        x2: w * 0.62, y2: h * 0.05,
        x3: tierHubX, y3: tierHubY + 18,
        col: 'rgba(16, 185, 129, 0.24)',
        pulseCol: '#34d399',
        speed: 0.10,
        phase: 0.0
      },
      // Upper-mid diagonal: Demand & S&OP Hub (Top-Left) -> Multi-Modal Hub (Bottom-Right)
      {
        x0: demandHubX, y0: demandHubY,
        x1: w * 0.44, y1: h * 0.17,
        x2: w * 0.64, y2: h * 0.34,
        x3: hubX, y3: hubY,
        col: 'rgba(0, 210, 255, 0.16)',
        pulseCol: '#00d2ff',
        speed: 0.085,
        phase: 0.35
      },
      // Left vertical replenishment link: Demand & S&OP Hub (Top-Left) -> 3D WMS Fulfillment Hub (Bottom-Left)
      {
        x0: demandHubX, y0: demandHubY,
        x1: w * 0.14, y1: h * 0.40,
        x2: w * 0.15, y2: h * 0.54,
        x3: wmsHubX, y3: wmsHubY,
        col: 'rgba(56, 189, 248, 0.22)',
        pulseCol: '#38bdf8',
        speed: 0.14,
        phase: 0.15
      },
      // Lower outbound arc: 3D WMS Fulfillment Hub (Bottom-Left) -> Multi-Modal Global Hub (Bottom-Right)
      {
        x0: wmsHubX, y0: wmsHubY,
        x1: w * 0.42, y1: h * 0.88,
        x2: w * 0.64, y2: h * 0.86,
        x3: hubX, y3: hubY,
        col: 'rgba(0, 210, 255, 0.25)',
        pulseCol: '#38bdf8',
        speed: 0.11,
        phase: 0.2
      },
      // Bottom reverse-logistics / circularity arc: Multi-Modal Hub (Bottom-Right) -> 3D WMS Hub (Bottom-Left)
      {
        x0: hubX, y0: hubY,
        x1: w * 0.62, y1: h * 0.95,
        x2: w * 0.40, y2: h * 0.95,
        x3: wmsHubX, y3: wmsHubY,
        col: 'rgba(161, 66, 244, 0.20)',
        pulseCol: '#c084fc',
        speed: 0.08,
        phase: 0.65
      }
    ];

    ctx.save();
    ambientStreams.forEach(s => {
      // Soft outer glow ribbon
      ctx.beginPath();
      ctx.moveTo(s.x0, s.y0);
      ctx.bezierCurveTo(s.x1, s.y1, s.x2, s.y2, s.x3, s.y3);
      ctx.strokeStyle = s.col;
      ctx.lineWidth = 4.5;
      ctx.stroke();

      // Dashed core telemetry line
      ctx.beginPath();
      ctx.moveTo(s.x0, s.y0);
      ctx.bezierCurveTo(s.x1, s.y1, s.x2, s.y2, s.x3, s.y3);
      ctx.strokeStyle = s.col;
      ctx.setLineDash([6, 8]);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      // 3 flowing telemetry packets per cross-canvas stream
      [0, 0.33, 0.66].forEach(offset => {
        const u = (t * s.speed + s.phase + offset) % 1;
        const pt = bezierPt(u, s.x0, s.y0, s.x1, s.y1, s.x2, s.y2, s.x3, s.y3);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = s.pulseCol + '28';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = s.pulseCol;
        ctx.fill();
      });
    });
    ctx.restore();

    // 3. TOP-LEFT WING: Seamlessly Tapered Demand Sensing Wave + S&OP Signals Hub (Zero Hard Vertical Edges)
    ctx.save();
    const waveStartX = -12;
    const waveEndX = demandHubX;
    const waveSpan = waveEndX - waveStartX;
    const waveSteps = 60;

    const waveCenterY = (i) => {
      const u = i / waveSteps;
      // Taper wave oscillation gently as it converges into the Demand Hub
      const amp = Math.sin(u * Math.PI);
      return demandHubY + (Math.sin(i * 0.20 - t * 2.0) * 28 + Math.cos(i * 0.11 + t) * 12) * (0.35 + 0.65 * amp);
    };

    // Tapered P10-P90 Confidence Fan (pinches to 0 at both ends so there is never a flat vertical cut)
    ctx.beginPath();
    for (let i = 0; i <= waveSteps; i++) {
      const u = i / waveSteps;
      const px = waveStartX + u * waveSpan;
      const band = Math.sin(u * Math.PI) * 34;
      const py = waveCenterY(i) - band;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    for (let i = waveSteps; i >= 0; i--) {
      const u = i / waveSteps;
      const px = waveStartX + u * waveSpan;
      const band = Math.sin(u * Math.PI) * 34;
      const py = waveCenterY(i) + band;
      ctx.lineTo(px, py);
    }
    ctx.closePath();
    const fanGrad = ctx.createLinearGradient(0, demandHubY, waveEndX, demandHubY);
    fanGrad.addColorStop(0.0, 'rgba(16, 185, 129, 0.0)');
    fanGrad.addColorStop(0.25, 'rgba(16, 185, 129, 0.14)');
    fanGrad.addColorStop(0.75, 'rgba(0, 210, 255, 0.14)');
    fanGrad.addColorStop(1.0, 'rgba(0, 210, 255, 0.0)');
    ctx.fillStyle = fanGrad;
    ctx.fill();

    // Tapered P90 Upper Bound Curve
    ctx.beginPath();
    for (let i = 0; i <= waveSteps; i++) {
      const u = i / waveSteps;
      const px = waveStartX + u * waveSpan;
      const py = waveCenterY(i) - Math.sin(u * Math.PI) * 24;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    const strokeGrad = ctx.createLinearGradient(0, demandHubY, waveEndX, demandHubY);
    strokeGrad.addColorStop(0.0, 'rgba(52, 211, 153, 0.0)');
    strokeGrad.addColorStop(0.2, 'rgba(52, 211, 153, 0.78)');
    strokeGrad.addColorStop(0.85, 'rgba(0, 210, 255, 0.82)');
    strokeGrad.addColorStop(1.0, 'rgba(0, 210, 255, 0.25)');
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.26)';
    ctx.setLineDash([4, 6]);
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.setLineDash([]);

    // Primary P50 Time-Series Forecasting Model Demand Wave (feathered gradient stroke flowing directly into Demand Hub)
    ctx.beginPath();
    for (let i = 0; i <= waveSteps; i++) {
      const u = i / waveSteps;
      const px = waveStartX + u * waveSpan;
      const py = waveCenterY(i);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = strokeGrad;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    // Moving demand sensing pulse dots along wave
    [0, 20, 40].forEach(offset => {
      const waveIdx = ((t * 10 + offset) % waveSteps);
      const u = waveIdx / waveSteps;
      const wPx = waveStartX + u * waveSpan;
      const wPy = waveCenterY(waveIdx);
      const dotAlpha = Math.sin(u * Math.PI);
      ctx.save();
      ctx.globalAlpha = dotAlpha;
      ctx.beginPath();
      ctx.arc(wPx, wPy, 10, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(52, 211, 153, 0.22)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(wPx, wPy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#34d399';
      ctx.fill();
      ctx.restore();
    });

    // Curved feeder signals into Demand & S&OP Hub
    const demandFeeders = [
      { name: 'POS & PROMO SIGNALS', col: '#34d399', sx: demandHubX - 115, sy: demandHubY - 82, cpx: demandHubX - 45, cpy: demandHubY - 64 },
      { name: 'Weather & Climate Ensemble Feed · AI', col: '#00d2ff', sx: demandHubX - 88, sy: demandHubY + 86, cpx: demandHubX - 32, cpy: demandHubY + 62 }
    ];
    demandFeeders.forEach((df, idx) => {
      ctx.beginPath();
      ctx.moveTo(df.sx, df.sy);
      ctx.quadraticCurveTo(df.cpx, df.cpy, demandHubX, demandHubY);
      ctx.strokeStyle = df.col + '55';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(df.sx, df.sy, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#070b14';
      ctx.fill();
      ctx.strokeStyle = df.col;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = df.col;
      ctx.font = '700 9.5px "Google Sans", sans-serif';
      ctx.fillText(df.name, Math.max(18, df.sx - 28), df.sy < demandHubY ? df.sy - 10 : df.sy + 18);
    });

    // Glowing Demand & S&OP Hub Node
    [42, 78].forEach(rad => {
      ctx.beginPath();
      ctx.arc(demandHubX, demandHubY, rad, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1.1;
      ctx.stroke();
    });
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(demandHubX, demandHubY, 15, 0, Math.PI * 2);
    ctx.fillStyle = '#081020';
    ctx.fill();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(demandHubX, demandHubY, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#34d399';
    ctx.fill();

    ctx.fillStyle = 'rgba(52, 211, 153, 0.90)';
    ctx.font = '700 10px "Google Sans", sans-serif';
    ctx.fillText('DEMAND & S&OP HUB', demandHubX - 52, demandHubY - 22);
    ctx.restore();

    // 4. BOTTOM-LEFT WING: Feathered 3D Isometric WMS Stream + Fulfillment Hub (Zero Hard Corners)
    ctx.save();
    // Radar rings around the 3D WMS & Fulfillment Hub so Left and Right wings are visually balanced
    [52, 98, 146].forEach((rad, rIdx) => {
      ctx.beginPath();
      ctx.arc(wmsHubX, wmsHubY, rad, 0, Math.PI * 2);
      ctx.strokeStyle = rIdx % 2 === 0 ? 'rgba(0, 210, 255, 0.08)' : 'rgba(255, 255, 255, 0.04)';
      ctx.setLineDash([5, 7]);
      ctx.lineWidth = 1.1;
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Curved warehouse automation branches around the WMS Hub
    const wmsBranches = [
      { name: 'AS/RS ROBOTICS', col: '#38bdf8', ex: wmsHubX - 95, ey: wmsHubY + 115, cpx: wmsHubX - 52, cpy: wmsHubY + 65 },
      { name: 'CROSS-DOCK SORT', col: '#10b981', ex: wmsHubX + 54, ey: wmsHubY + 125, cpx: wmsHubX + 28, cpy: wmsHubY + 68 }
    ];
    wmsBranches.forEach((wb, bIdx) => {
      ctx.beginPath();
      ctx.moveTo(wmsHubX, wmsHubY);
      ctx.quadraticCurveTo(wb.cpx, wb.cpy, wb.ex, wb.ey);
      ctx.strokeStyle = wb.col + '66';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(wb.ex, wb.ey, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#070b14';
      ctx.fill();
      ctx.strokeStyle = wb.col;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = wb.col;
      ctx.font = '700 9.5px "Google Sans", sans-serif';
      ctx.fillText(wb.name, Math.max(18, wb.ex - 36), wb.ey + 18);
    });

    // Feathered 3D Isometric Conveyor Track feeding directly into (wmsHubX, wmsHubY)
    const dirX = 0.866;
    const dirY = 0.5;
    const convLen = Math.min(310, w * 0.21);
    const perpX = -0.866 * 36;
    const perpY = 0.5 * 36;
    // Center the end of the conveyor right at (wmsHubX, wmsHubY)
    const convEndX = wmsHubX - perpX * 0.5;
    const convEndY = wmsHubY - perpY * 0.5;
    const convStartX = convEndX - convLen * dirX;
    const convStartY = convEndY - convLen * dirY;

    // Linear gradients along the conveyor so both ends fade smoothly to 0 opacity (zero hard edges!)
    const deckGrad = ctx.createLinearGradient(convStartX, convStartY, convEndX, convEndY);
    deckGrad.addColorStop(0.0, 'rgba(14, 24, 42, 0.0)');
    deckGrad.addColorStop(0.22, 'rgba(14, 24, 42, 0.78)');
    deckGrad.addColorStop(0.78, 'rgba(14, 24, 42, 0.78)');
    deckGrad.addColorStop(1.0, 'rgba(14, 24, 42, 0.0)');

    const railGrad = ctx.createLinearGradient(convStartX, convStartY, convEndX, convEndY);
    railGrad.addColorStop(0.0, 'rgba(0, 210, 255, 0.0)');
    railGrad.addColorStop(0.22, 'rgba(0, 210, 255, 0.58)');
    railGrad.addColorStop(0.78, 'rgba(0, 210, 255, 0.58)');
    railGrad.addColorStop(1.0, 'rgba(0, 210, 255, 0.0)');

    // Conveyor surface (feathered fill, no hard end-cap lines)
    ctx.beginPath();
    ctx.moveTo(convStartX, convStartY);
    ctx.lineTo(convEndX, convEndY);
    ctx.lineTo(convEndX + perpX, convEndY + perpY);
    ctx.lineTo(convStartX + perpX, convStartY + perpY);
    ctx.closePath();
    ctx.fillStyle = deckGrad;
    ctx.fill();

    // Stroke only the two long rails with feathered gradient (no sharp start/end cutoff lines!)
    ctx.strokeStyle = railGrad;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(convStartX, convStartY);
    ctx.lineTo(convEndX, convEndY);
    ctx.moveTo(convStartX + perpX, convStartY + perpY);
    ctx.lineTo(convEndX + perpX, convEndY + perpY);
    ctx.stroke();

    // Feathered animated conveyor rollers
    const rollerShift = (t * 44) % 24;
    ctx.lineWidth = 1.2;
    for (let d = rollerShift; d < convLen; d += 24) {
      const u = d / convLen;
      const rAlpha = Math.sin(u * Math.PI) * 0.28;
      ctx.strokeStyle = `rgba(0, 210, 255, ${rAlpha.toFixed(3)})`;
      const rx = convStartX + d * dirX;
      const ry = convStartY + d * dirY;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + perpX, ry + perpY);
      ctx.stroke();
    }

    // 4 well-spaced, sleek 3D cargo parcels that smoothly fade in and dissolve into the WMS Hub
    const sleekBoxes = [
      { offset: 0.00, col: ['#38bdf8', '#0284c7', '#0369a1'], stroke: '#bae6fd', h: 24 },
      { offset: 0.25, col: ['#34d399', '#059669', '#047857'], stroke: '#a7f3d0', h: 27 },
      { offset: 0.50, col: ['#60a5fa', '#2563eb', '#1d4ed8'], stroke: '#bfdbfe', h: 23 },
      { offset: 0.75, col: ['#c084fc', '#9333ea', '#7e22ce'], stroke: '#e9d5ff', h: 26 }
    ];

    const activeBoxes = sleekBoxes.map(b => {
      const prog = (b.offset + t * 0.10) % 1;
      return { ...b, prog };
    }).sort((a, b) => a.prog - b.prog);

    activeBoxes.forEach(b => {
      const dist = b.prog * (convLen - 28);
      const bx = convStartX + dist * dirX - 13;
      const by = convStartY + dist * dirY + 4;
      // Smooth sine fade at both ends so boxes never pop abruptly at the edge!
      const boxAlpha = Math.pow(Math.sin(b.prog * Math.PI), 0.75);
      drawIsoBox(bx, by, 23, 20, b.h, b.col[0], b.col[1], b.col[2], b.stroke, boxAlpha);

      if (Math.abs(b.prog - 0.52) < 0.06) {
        ctx.save();
        ctx.globalAlpha = boxAlpha;
        ctx.beginPath();
        ctx.arc(bx, by - 10, 26, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 210, 255, 0.22)';
        ctx.fill();
        ctx.restore();
      }
    });

    // Single clean 3D RFID / Vision Scanner Gate Arch over the midpoint of the conveyor
    const gateDist = convLen * 0.52;
    const gx1 = convStartX + gateDist * dirX;
    const gy1 = convStartY + gateDist * dirY;
    const gx2 = gx1 + perpX;
    const gy2 = gy1 + perpY;
    const archH = 52;
    ctx.strokeStyle = 'rgba(0, 210, 255, 0.80)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(gx1, gy1);
    ctx.lineTo(gx1, gy1 - archH);
    ctx.lineTo(gx2, gy2 - archH);
    ctx.lineTo(gx2, gy2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(0, 210, 255, 0.12)';
    ctx.beginPath();
    ctx.moveTo(gx1, gy1 - archH);
    ctx.lineTo(gx2, gy2 - archH);
    ctx.lineTo(gx2, gy2);
    ctx.lineTo(gx1, gy1);
    ctx.closePath();
    ctx.fill();

    const isLightHero = document.documentElement.getAttribute('data-theme') === 'light';
    // Glowing 3D WMS & Fulfillment Hub Node at the outbound end of the conveyor
    ctx.beginPath();
    ctx.arc(wmsHubX, wmsHubY, 24, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 210, 255, 0.14)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(wmsHubX, wmsHubY, 15, 0, Math.PI * 2);
    ctx.fillStyle = isLightHero ? '#ffffff' : '#081020';
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(wmsHubX, wmsHubY, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#00d2ff';
    ctx.fill();

    ctx.fillStyle = isLightHero ? 'rgba(15, 23, 42, 0.88)' : 'rgba(248, 249, 250, 0.88)';
    ctx.font = '700 10px "Google Sans", sans-serif';
    ctx.fillText('3D WMS & FULFILLMENT HUB', wmsHubX - 64, wmsHubY - 24);
    ctx.restore();

    // 5. TOP-RIGHT WING: Tier-N Supplier & Smart Factory OEE Constellation
    ctx.save();
    const tierNodes = [
      { x: tierHubX - 115, y: tierHubY - 42, label: 'TIER-3 RAW', col: '#a142f4', r: 7 },
      { x: tierHubX - 35,  y: tierHubY - 62, label: 'TIER-2 FAB', col: '#00d2ff', r: 8 },
      { x: tierHubX + 68,  y: tierHubY - 34, label: 'TIER-1 SUB', col: '#34d399', r: 8 },
      { x: tierHubX,       y: tierHubY + 18, label: 'SMART PLANT · OEE 94%', col: '#fbbf24', r: 12 }
    ];
    const tierLinks = [
      [0, 1], [1, 2], [0, 3], [1, 3], [2, 3]
    ];
    tierLinks.forEach(([i, j], lIdx) => {
      const n1 = tierNodes[i], n2 = tierNodes[j];
      ctx.beginPath();
      ctx.moveTo(n1.x, n1.y);
      ctx.lineTo(n2.x, n2.y);
      ctx.strokeStyle = 'rgba(0, 210, 255, 0.28)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      const u = (t * 0.28 + lIdx * 0.21) % 1;
      const px = n1.x + (n2.x - n1.x) * u;
      const py = n1.y + (n2.y - n1.y) * u;
      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = n2.col;
      ctx.fill();
    });

    // Stream connecting Smart Plant down into Multi-Modal Hub
    ctx.beginPath();
    ctx.moveTo(tierNodes[3].x, tierNodes[3].y);
    ctx.bezierCurveTo(tierHubX + 28, (tierHubY + hubY) * 0.45, hubX - 24, (tierHubY + hubY) * 0.65, hubX, hubY);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.32)';
    ctx.setLineDash([5, 6]);
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);

    tierNodes.forEach((n, idx) => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r + 8 + Math.sin(t * 2.5 + idx) * 3, 0, Math.PI * 2);
      ctx.strokeStyle = n.col + '44';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = isLightHero ? '#ffffff' : '#081020';
      ctx.fill();
      ctx.strokeStyle = n.col;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.fillStyle = n.col;
      ctx.font = '700 9.5px "Google Sans", sans-serif';
      ctx.fillText(n.label, Math.min(w - 135, n.x - 28), n.y - n.r - 8);
    });
    ctx.restore();

    // 6. MID/BOTTOM-RIGHT WING: Enlarged Multi-Modal Global Transit & Fleet Network
    const isLightCorridor = document.documentElement.getAttribute('data-theme') === 'light';
    [64, 122, 182, 240].forEach((rad, rIdx) => {
      ctx.beginPath();
      ctx.arc(hubX, hubY, rad, 0, Math.PI * 2);
      ctx.strokeStyle = isLightCorridor ? (rIdx % 2 === 0 ? 'rgba(26, 115, 232, 0.14)' : 'rgba(15, 23, 42, 0.07)') : (rIdx % 2 === 0 ? 'rgba(0, 210, 255, 0.08)' : 'rgba(255, 255, 255, 0.05)');
      ctx.setLineDash([5, 7]);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });
    ctx.setLineDash([]);

    const corridors = [
      { name: 'OCEAN AIS · FEU', col: '#00d2ff', cpx1: hubX - 48, cpy1: hubY - 95, cpx2: hubX - 115, cpy2: hubY - 175, ex: hubX - spanR * 0.95, ey: hubY - 225, speed: 0.16, phase: 0.1 },
      { name: 'AIR CARGO · 3D ULD', col: '#a142f4', cpx1: hubX + 46, cpy1: hubY - 82, cpx2: hubX + 95, cpy2: hubY - 155, ex: Math.min(w - 36, hubX + spanR * 0.85), ey: hubY - 195, speed: 0.25, phase: 0.45 },
      { name: 'RAIL COFC · RAMP', col: '#10b981', cpx1: hubX - 52, cpy1: hubY + 88, cpx2: hubX - 118, cpy2: hubY + 165, ex: hubX - spanR * 0.90, ey: hubY + 215, speed: 0.19, phase: 0.7 },
      { name: 'MAPS ROAD · 3D LIFO', col: '#ff8c00', cpx1: hubX + 48, cpy1: hubY + 78, cpx2: hubX + 98, cpy2: hubY + 148, ex: Math.min(w - 36, hubX + spanR * 0.85), ey: hubY + 190, speed: 0.22, phase: 0.3 }
    ];

    corridors.forEach(c => {
      // Soft corridor aura
      ctx.beginPath();
      ctx.moveTo(hubX, hubY);
      ctx.bezierCurveTo(c.cpx1, c.cpy1, c.cpx2, c.cpy2, c.ex, c.ey);
      ctx.strokeStyle = c.col + '33';
      ctx.lineWidth = 6.5;
      ctx.stroke();

      // Crisp corridor route line
      ctx.beginPath();
      ctx.moveTo(hubX, hubY);
      ctx.bezierCurveTo(c.cpx1, c.cpy1, c.cpx2, c.cpy2, c.ex, c.ey);
      ctx.strokeStyle = c.col;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(c.ex, c.ey, 7, 0, Math.PI * 2);
      ctx.fillStyle = isLightCorridor ? '#ffffff' : '#070b14';
      ctx.fill();
      ctx.strokeStyle = c.col;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      const labelX = Math.max(w * 0.70, Math.min(w - 138, c.ex - 44));
      const labelY = c.ey < hubY ? c.ey - 12 : c.ey + 22;
      ctx.fillStyle = c.col;
      ctx.font = '700 10.5px "Google Sans", sans-serif';
      ctx.fillText(c.name, labelX, labelY);

      // Moving Multi-Modal Carrier along Bezier curve
      const u = (t * c.speed + c.phase) % 1;
      const pt = bezierPt(u, hubX, hubY, c.cpx1, c.cpy1, c.cpx2, c.cpy2, c.ex, c.ey);

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = c.col + '33';
      ctx.fill();

      ctx.fillStyle = isLightCorridor ? '#ffffff' : '#080d18';
      ctx.strokeStyle = c.col;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.roundRect(pt.x - 13, pt.y - 8, 26, 16, 4.5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = c.col;
      ctx.fillRect(pt.x - 9, pt.y - 4.5, 12, 9);
    });

    // Central Multi-Modal Hub Node (Enlarged)
    ctx.beginPath();
    ctx.arc(hubX, hubY, 28, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 210, 255, 0.14)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(hubX, hubY, 18, 0, Math.PI * 2);
    ctx.fillStyle = isLightCorridor ? '#ffffff' : '#081020';
    ctx.fill();
    ctx.strokeStyle = '#00d2ff';
    ctx.lineWidth = 3.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(hubX, hubY, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#00d2ff';
    ctx.fill();

    ctx.fillStyle = isLightCorridor ? 'rgba(15, 23, 42, 0.88)' : 'rgba(248, 249, 250, 0.90)';
    ctx.font = '700 10.5px "Google Sans", sans-serif';
    ctx.fillText('MULTI-MODAL HUB', hubX - 52, hubY + 34);

    requestAnimationFrame(renderFrame);
  }

  requestAnimationFrame(renderFrame);
}

/* =========================================================================
   3-PART PURPOSE-BUILT ANIMATION TAXONOMY:
   1. Expanding items (Vertical card, Persona card, Agent card) -> Genie Effect
   2. Dropdowns -> Smooth Dropdown Unroll (dropdownUnroll)
   3. Switching pages / tabs / Back buttons -> Directional Horizontal Slide
   ========================================================================= */
let genieAnimId = null;

function getClickedCardRect(ev) {
  if (!ev) return null;
  const el = (ev.currentTarget && ev.currentTarget.getBoundingClientRect)
    ? ev.currentTarget
    : (ev.target && ev.target.closest ? ev.target.closest('.dept-node, .persona-link-card, .catalog-card, .vc-entry-card, .universal-agent-card, .plugin-agent-btn, .dir-agent-launch-row') : ev.target);
  if (!el || !el.getBoundingClientRect) return null;
  const r = el.getBoundingClientRect();
  return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height };
}

function getPageTransitionClass(ev, sRect) {
  if (sRect) return 'genie-enter';
  if (ev && ev.currentTarget && ev.currentTarget.classList && ev.currentTarget.classList.contains('back-btn')) {
    return 'page-slide-left';
  }
  return 'page-slide-right';
}

function animateGenieOutOfBox(sRect, targetEl, accentColor = '#00d2ff') {
  // Silky 60fps pure-GPU entrance (avoids software-repainted clipPath/blur jank)
  if (!targetEl || !targetEl.animate) return;
  targetEl.animate([
    { opacity: 0, transform: 'translate3d(0, 14px, 0) scale(0.985)' },
    { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
  ], {
    duration: 260,
    easing: 'cubic-bezier(0.2, 0, 0, 1)',
    fill: 'both'
  });
}

/* =========================================================================
   INTERACTIVE SUPPLY CHAIN CAD DRAWINGS (FOR AGENT & VALUE CHAIN STAGE)
   ========================================================================= */
let lifoStep = 16;
let lifoStopFilter = 0;
let corridorOpt = true;
let multimodalMode = 'all';
let demandSurge = 22;
let warehouseGolden = true;
let tier2Disrupted = false;
let plantFiniteOpt = true;
let controlTowerUnified = true;
let tmdStockSync = true;

function renderInteractiveCadStage(cadType, mountId) {
  if (cadType === 'tmd_retail_network') {
    return `
      <div id="${mountId}" style="width:100%;">
        <div class="cad-bar">
          <span style="color:#f59e0b;font-weight:700;">Interactive TM&amp;D Retail Planogram, FSO Beat &amp; Live DMS Inventory Twin</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="cad-pill-btn ${!tmdStockSync?'active':''}" onclick="tmdStockSync=false;refreshCadMount('${cadType}','${mountId}')">
              ✕ Blind Store Pitch (28% Out-of-Stock Cancellations)
            </button>
            <button type="button" class="cad-pill-btn ${tmdStockSync?'active':''}" onclick="tmdStockSync=true;refreshCadMount('${cadType}','${mountId}')">
              ✦ BeatSync Real-Time DMS + ShelfVision (98.4% Fill · Zero OOS)
            </button>
          </div>
        </div>
        <svg viewBox="0 0 780 350" class="cad-sim-svg" style="width:100%;height:auto;display:block;background:var(--cad-svg-bg);">
          <!-- Left side: Retail Counter & Shelf Planogram -->
          <rect x="36" y="32" width="220" height="286" rx="12" fill="var(--cad-panel-bg)" stroke="#f59e0b" stroke-width="1.8" />
          <text x="52" y="60" fill="#f59e0b" font-size="12" font-weight="700">RETAIL SHELF PLANOGRAM</text>
          <text x="52" y="78" fill="#94a3b8" font-size="10.5">GEMINI 3.8 FLASH VISION SCAN</text>

          <!-- Shelf Tier 1 -->
          <line x1="48" y1="130" x2="244" y2="130" stroke="#334155" stroke-width="2" />
          <rect x="52" y="92" width="36" height="36" rx="4" fill="${tmdStockSync ? '#10b981' : '#ea4335'}" />
          <text x="70" y="114" fill="#fff" font-size="9" font-weight="800" text-anchor="middle">SKU-A</text>
          <rect x="96" y="92" width="36" height="36" rx="4" fill="${tmdStockSync ? '#10b981' : '#ea4335'}" />
          <text x="114" y="114" fill="#fff" font-size="9" font-weight="800" text-anchor="middle">SKU-A</text>
          <rect x="140" y="94" width="32" height="34" rx="4" fill="#64748b" />
          <rect x="178" y="94" width="32" height="34" rx="4" fill="#64748b" />

          <!-- Shelf Tier 2 (Eye Level) -->
          <line x1="48" y1="190" x2="244" y2="190" stroke="#334155" stroke-width="2" />
          <rect x="52" y="146" width="42" height="42" rx="4" fill="#f59e0b" />
          <text x="73" y="171" fill="#04070f" font-size="9" font-weight="800" text-anchor="middle">FOCUS</text>
          <rect x="100" y="146" width="42" height="42" rx="4" fill="#f59e0b" />
          <text x="121" y="171" fill="#04070f" font-size="9" font-weight="800" text-anchor="middle">FOCUS</text>
          <rect x="148" y="146" width="42" height="42" rx="4" fill="#3b82f6" />
          <text x="169" y="171" fill="#fff" font-size="9" font-weight="800" text-anchor="middle">PROMO</text>

          <!-- Shelf Tier 3 -->
          <line x1="48" y1="250" x2="244" y2="250" stroke="#334155" stroke-width="2" />
          <rect x="52" y="206" width="46" height="42" rx="4" fill="#10b981" />
          <rect x="104" y="206" width="46" height="42" rx="4" fill="#10b981" />
          <rect x="156" y="206" width="46" height="42" rx="4" fill="#64748b" />

          <!-- Scanning laser line -->
          <line x1="48" y1="88" x2="244" y2="88" stroke="#38bdf8" stroke-width="2.5" opacity="0.85">
            <animate attributeName="y1" values="88;250;88" dur="3s" repeatCount="indefinite" />
            <animate attributeName="y2" values="88;250;88" dur="3s" repeatCount="indefinite" />
          </line>

          <!-- Middle: Google Maps Beat Route & Van Flow -->
          <path d="M 256 175 C 310 175, 330 110, 390 110 S 470 240, 524 240" fill="none" stroke="${tmdStockSync ? '#10b981' : '#f59e0b'}" stroke-width="2.6" stroke-dasharray="6 4" class="sc-arc-flow" />
          <circle r="6" fill="${tmdStockSync ? '#10b981' : '#f59e0b'}">
            <animateMotion dur="2.8s" repeatCount="indefinite" path="M 256 175 C 310 175, 330 110, 390 110 S 470 240, 524 240" />
          </circle>
          
          <!-- Distributor Hub Node -->
          <rect x="360" y="70" width="134" height="64" rx="8" fill="var(--cad-node-bg)" stroke="#38bdf8" stroke-width="1.8" />
          <text x="374" y="94" fill="#38bdf8" font-size="11" font-weight="700">DISTRIBUTOR DMS</text>
          <text x="374" y="114" fill="${tmdStockSync ? '#34d399' : '#f87171'}" font-size="10" font-weight="700">
            ${tmdStockSync ? '✓ LIVE STOCK SYNC' : '✕ BATCH NIGHTLY SYNC'}
          </text>

          <!-- Secondary Retail Node -->
          <rect x="360" y="210" width="134" height="64" rx="8" fill="var(--cad-node-bg)" stroke="#f59e0b" stroke-width="1.8" />
          <text x="374" y="234" fill="#f59e0b" font-size="11" font-weight="700">FSO BEAT VISIT</text>
          <text x="374" y="254" fill="${tmdStockSync ? '#34d399' : '#f87171'}" font-size="10" font-weight="700">
            ${tmdStockSync ? '✓ ZERO OOS PITCHES' : '⚠ 28% OOS CANCELLATION'}
          </text>

          <!-- Right HUD -->
          <rect x="540" y="28" width="214" height="294" rx="14" fill="var(--cad-hud-bg)" stroke="var(--cad-hud-border)" stroke-width="1.4" />
          <text x="558" y="56" fill="#f59e0b" font-size="12" font-weight="700">TM&amp;D FIELD EXECUTION HUD</text>
          <text x="558" y="96" fill="var(--cad-text-muted)" font-size="11">DISTRIBUTOR CASE FILL</text>
          <text x="558" y="122" fill="${tmdStockSync?'var(--cad-text-green)':'var(--cad-text-red)'}" font-size="22" font-weight="700">${tmdStockSync ? '98.4% (+18.4%)' : '71.2% Fill Rate'}</text>
          <text x="558" y="168" fill="var(--cad-text-muted)" font-size="11">OUT-OF-STOCK PITCHES</text>
          <text x="558" y="194" fill="${tmdStockSync?'var(--cad-text-green)':'var(--cad-text-red)'}" font-size="22" font-weight="700">${tmdStockSync ? '0% Lost Visits' : '28.4% Lines Lost'}</text>
          <text x="558" y="240" fill="var(--cad-text-muted)" font-size="11">PLANOGRAM COMPLIANCE</text>
          <text x="558" y="266" fill="var(--cad-text-blue)" font-size="20" font-weight="700">${tmdStockSync ? '98.7% Vision Audit' : '61% Sample Audit'}</text>
        </svg>
      </div>
    `;
  }
  if (cadType === 'plant_oee_twin') {
    return `
      <div id="${mountId}" style="width:100%;">
        <div class="cad-bar">
          <span style="color:#f472b6;font-weight:700;">Interactive Smart Factory Finite Scheduling, OEE &amp; Edge PdM Twin</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="cad-pill-btn ${!plantFiniteOpt?'active':''}" onclick="plantFiniteOpt=false;refreshCadMount('${cadType}','${mountId}')">
              ✕ Unsequenced Changeovers &amp; Line Stoppage (76.2% OEE)
            </button>
            <button type="button" class="cad-pill-btn ${plantFiniteOpt?'active':''}" onclick="plantFiniteOpt=true;refreshCadMount('${cadType}','${mountId}')">
              ✦ CP-SAT Sequence + Edge PdM Interlock (87.6% OEE · -41% Downtime)
            </button>
          </div>
        </div>
        <svg viewBox="0 0 780 350" class="cad-sim-svg" style="width:100%;height:auto;display:block;background:var(--cad-svg-bg);">
          <!-- 3 Parallel Production Lines -->
          ${[0, 1, 2].map(lineIdx => {
            const y = 52 + lineIdx * 88;
            const lineStatusColor = (!plantFiniteOpt && lineIdx === 1) ? '#ea4335' : '#10b981';
            return `<g>
              <rect x="44" y="${y}" width="458" height="62" rx="10" fill="var(--cad-panel-bg)" stroke="${lineStatusColor}" stroke-width="1.8" />
              <text x="62" y="${y + 24}" fill="var(--cad-text-main)" font-size="11.5" font-weight="700">LINE 0${lineIdx + 1} · ${lineIdx===0 ? 'HIGH-SPEED PACKAGING' : (lineIdx===1 ? 'CNC SPINDLE & ASSEMBLY' : 'AUTOMATED VISION QC')}</text>
              <line x1="62" y1="${y + 42}" x2="480" y2="${y + 42}" stroke="${lineStatusColor}" stroke-width="3" class="sc-arc-flow" />
              <circle r="4.5" fill="${lineStatusColor}">
                <animate attributeName="cx" from="62" to="480" dur="${(!plantFiniteOpt && lineIdx === 1) ? '99s' : (1.8 + lineIdx * 0.3) + 's'}" repeatCount="indefinite" />
                <animate attributeName="cy" values="${y + 42};${y + 42}" dur="1s" repeatCount="indefinite" />
              </circle>
              <rect x="364" y="${y + 10}" width="122" height="22" rx="6" fill="var(--cad-node-bg)" stroke="${lineStatusColor}" stroke-width="1.2" />
              <text x="425" y="${y + 25}" text-anchor="middle" fill="${lineStatusColor}" font-size="10" font-weight="700">
                ${(!plantFiniteOpt && lineIdx === 1) ? '⚠ BEARING FAULT' : '✓ NOMINAL OEE'}
              </text>
            </g>`;
          }).join('')}

          <rect x="540" y="28" width="214" height="294" rx="14" fill="var(--cad-hud-bg)" stroke="var(--cad-hud-border)" stroke-width="1.4" />
          <text x="558" y="56" fill="#f472b6" font-size="12" font-weight="700">PLANT UPTIME &amp; MES HUD</text>
          <text x="558" y="96" fill="var(--cad-text-muted)" font-size="11">UNPLANNED STOPS / UPTIME</text>
          <text x="558" y="122" fill="${plantFiniteOpt?'var(--cad-text-green)':'var(--cad-text-red)'}" font-size="20" font-weight="700">${plantFiniteOpt ? '-48% Stops (87.6% OEE)' : '76.2% (Unplanned Halt)'}</text>
          <text x="558" y="168" fill="var(--cad-text-muted)" font-size="11">CHANGEOVER LOSS</text>
          <text x="558" y="194" fill="var(--cad-text-main)" font-size="22" font-weight="700">${plantFiniteOpt ? '42 mins (-34%)' : '64 mins / shift'}</text>
          <text x="558" y="240" fill="var(--cad-text-muted)" font-size="11">EDGE VISION DEFECT ESCAPE</text>
          <text x="558" y="266" fill="var(--cad-text-blue)" font-size="20" font-weight="700">${plantFiniteOpt ? '0.02% (-52% Scrap)' : '0.84% Manual Audit'}</text>
        </svg>
      </div>
    `;
  }

  if (cadType === 'control_tower_twin') {
    return `
      <div id="${mountId}" style="width:100%;">
        <div class="cad-bar">
          <span style="color:#38bdf8;font-weight:700;">Interactive CSCO Cross-Vertical Control Tower &amp; Working Capital Twin</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="cad-pill-btn ${!controlTowerUnified?'active':''}" onclick="controlTowerUnified=false;refreshCadMount('${cadType}','${mountId}')">
              ✕ Siloed Functional Decisions (72-Hr War Room Lag)
            </button>
            <button type="button" class="cad-pill-btn ${controlTowerUnified?'active':''}" onclick="controlTowerUnified=true;refreshCadMount('${cadType}','${mountId}')">
              ✦ Unified CSCO Pareto Frontier (4-Min Resolution · -$140M Cash Freed)
            </button>
          </div>
        </div>
        <svg viewBox="0 0 780 350" class="cad-sim-svg" style="width:100%;height:auto;display:block;background:var(--cad-svg-bg);">
          <circle cx="270" cy="175" r="122" fill="none" stroke="rgba(56,189,248,0.18)" stroke-dasharray="5 5" />
          <circle cx="270" cy="175" r="46" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" stroke-width="2.4" />
          <text x="270" y="172" text-anchor="middle" fill="var(--cad-text-main)" font-size="11" font-weight="700">CSCO TWIN</text>
          <text x="270" y="187" text-anchor="middle" fill="#38bdf8" font-size="9.5">6 SCOR NODES</text>

          ${[
            { label: '01 · PLAN', x: 270, y: 44, col: '#10b981' },
            { label: '02 · SOURCE', x: 416, y: 106, col: '#a855f7' },
            { label: '03 · MAKE', x: 416, y: 244, col: '#3b82f6' },
            { label: '05 · DELIVER', x: 270, y: 306, col: '#f59e0b' },
            { label: '04 · FULFILL', x: 124, y: 244, col: '#00d2ff' },
            { label: '06 · ENABLE', x: 124, y: 106, col: '#ec4899' }
          ].map((n, idx) => `
            <g>
              <line x1="270" y1="175" x2="${n.x}" y2="${n.y}" stroke="${controlTowerUnified ? n.col : '#ea4335'}" stroke-width="2.4" class="sc-arc-flow" />
              ${controlTowerUnified ? `
                <circle r="3.5" fill="${n.col}">
                  <animateMotion dur="${1.8 + idx * 0.2}s" repeatCount="indefinite" path="M270,175 L${n.x},${n.y}" />
                </circle>
              ` : ''}
              <rect x="${n.x - 48}" y="${n.y - 15}" width="96" height="30" rx="15" fill="var(--cad-node-bg)" stroke="${n.col}" stroke-width="2" />
              <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="var(--cad-text-main)" font-size="9.5" font-weight="700">${n.label}</text>
            </g>
          `).join('')}

          <rect x="540" y="28" width="214" height="294" rx="14" fill="var(--cad-hud-bg)" stroke="var(--cad-hud-border)" stroke-width="1.4" />
          <text x="558" y="56" fill="#38bdf8" font-size="12" font-weight="700">CSCO EXECUTIVE HUD</text>
          <text x="558" y="96" fill="var(--cad-text-muted)" font-size="11">BACKORDER REDUCTION</text>
          <text x="558" y="122" fill="${controlTowerUnified?'var(--cad-text-green)':'var(--cad-text-red)'}" font-size="22" font-weight="700">${controlTowerUnified ? '-25.0% Backorders' : 'Baseline Backlogs'}</text>
          <text x="558" y="168" fill="var(--cad-text-muted)" font-size="11">WORKING CAPITAL FREED</text>
          <text x="558" y="194" fill="var(--cad-text-green)" font-size="22" font-weight="700">${controlTowerUnified ? '$140M (-8.4 DIO)' : 'Trapped Buffer Cash'}</text>
          <text x="558" y="240" fill="var(--cad-text-muted)" font-size="11">DISRUPTION WAR-ROOM SLA</text>
          <text x="558" y="266" fill="var(--cad-text-blue)" font-size="20" font-weight="700">${controlTowerUnified ? '72 Hrs → 4 Mins' : '72 Hrs Manual Sync'}</text>
        </svg>
      </div>
    `;
  }

  if (cadType === 'truck_lifo') {
    const boxes = [
      { stop: 4, x: 0, y: 0, z: 0, l: 64, w: 54, h: 42, col: '#4285f4', sku: 'PAL-401' },
      { stop: 4, x: 0, y: 58, z: 0, l: 64, w: 54, h: 42, col: '#4285f4', sku: 'PAL-402' },
      { stop: 4, x: 0, y: 0, z: 44, l: 64, w: 54, h: 36, col: '#4285f4', sku: 'CRT-403' },
      { stop: 4, x: 0, y: 58, z: 44, l: 64, w: 54, h: 36, col: '#4285f4', sku: 'CRT-404' },
      { stop: 3, x: 68, y: 0, z: 0, l: 64, w: 54, h: 42, col: '#a142f4', sku: 'PAL-301' },
      { stop: 3, x: 68, y: 58, z: 0, l: 64, w: 54, h: 42, col: '#a142f4', sku: 'PAL-302' },
      { stop: 3, x: 68, y: 0, z: 44, l: 64, w: 54, h: 36, col: '#a142f4', sku: 'CRT-303' },
      { stop: 3, x: 68, y: 58, z: 44, l: 64, w: 54, h: 36, col: '#a142f4', sku: 'CRT-304' },
      { stop: 2, x: 136, y: 0, z: 0, l: 64, w: 54, h: 42, col: '#34a853', sku: 'PAL-201' },
      { stop: 2, x: 136, y: 58, z: 0, l: 64, w: 54, h: 42, col: '#34a853', sku: 'PAL-202' },
      { stop: 2, x: 136, y: 0, z: 44, l: 64, w: 54, h: 36, col: '#34a853', sku: 'CRT-203' },
      { stop: 2, x: 136, y: 58, z: 44, l: 64, w: 54, h: 36, col: '#34a853', sku: 'CRT-204' },
      { stop: 1, x: 204, y: 0, z: 0, l: 64, w: 54, h: 40, col: '#fbbc04', sku: 'PAL-101' },
      { stop: 1, x: 204, y: 58, z: 0, l: 64, w: 54, h: 40, col: '#fbbc04', sku: 'PAL-102' },
      { stop: 1, x: 204, y: 0, z: 42, l: 64, w: 54, h: 34, col: '#fbbc04', sku: 'CRT-103' },
      { stop: 1, x: 204, y: 58, z: 42, l: 64, w: 54, h: 34, col: '#fbbc04', sku: 'CRT-104' }
    ];
    // Scaled isometric projection so 100% of trailer and labels sit cleanly within x=[48..470], y=[42..346] (never overlapping HUD at x=540)
    const iso = (x, y, z) => [ (172 + (x - y) * 1.02).toFixed(1), (156 + (x + y) * 0.44 - z * 0.96).toFixed(1) ];
    const vis = boxes.slice(0, lifoStep).filter(b => lifoStopFilter === 0 || b.stop === lifoStopFilter);
    const b000 = iso(0,0,0), bL00 = iso(274,0,0), bLL0 = iso(274,116,0), b0L0 = iso(0,116,0);
    const b00H = iso(0,0,92), bL0H = iso(274,0,92), bLLH = iso(274,116,92), b0LH = iso(0,116,92);
    const fillPct = Math.round((lifoStep / 16) * 92);

    return `
      <div id="${mountId}" style="width:100%;">
        <div class="cad-bar">
          <div style="display:flex;align-items:center;gap:12px;">
            <span style="color:var(--cad-text-blue);font-weight:700;">Interactive 3D LIFO Trailer &amp; Container Bay</span>
            <label style="display:inline-flex;align-items:center;gap:8px;color:var(--text-secondary);">
              <span>Step ${lifoStep}/16</span>
              <input type="range" min="1" max="16" value="${lifoStep}" oninput="lifoStep=parseInt(this.value,10);refreshCadMount('${cadType}','${mountId}')" />
            </label>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[0,1,2,3,4].map(s => `
              <button type="button" class="cad-pill-btn ${lifoStopFilter===s?'active':''}"
                      onclick="lifoStopFilter=${s};refreshCadMount('${cadType}','${mountId}')">
                ${s===0 ? 'All Stops' : (s===1 ? 'Stop 1 (Rear Door)' : (s===4 ? 'Stop 4 (Cab Nose)' : 'Stop '+s))}
              </button>
            `).join('')}
          </div>
        </div>
        <svg viewBox="0 0 780 360" class="cad-sim-svg" style="width:100%;height:auto;display:block;background:var(--cad-svg-bg);">
          <polygon points="${b000} ${bL00} ${bLL0} ${b0L0}" fill="rgba(22,34,64,0.85)" stroke="#4285f4" stroke-width="1.5" />
          <polygon points="${b000} ${b0L0} ${b0LH} ${b00H}" fill="rgba(30,48,88,0.45)" stroke="#4285f4" stroke-width="1.2" />
          <text x="54" y="46" fill="var(--cad-text-blue)" font-size="11" font-weight="700">◀ CAB NOSE (LOADED 1ST · STOP 4)</text>
          ${vis.map(c => {
            const x1=c.x, x2=c.x+c.l, y1=c.y, y2=c.y+c.w, z1=c.z, z2=c.z+c.h;
            const p001=iso(x1,y1,z2), p101=iso(x2,y1,z2), p111=iso(x2,y2,z2), p011=iso(x1,y2,z2);
            const p100=iso(x2,y1,z1), p110=iso(x2,y2,z1), p010=iso(x1,y2,z1);
            return `<g>
              <polygon points="${p001} ${p101} ${p111} ${p011}" fill="${c.col}" fill-opacity="0.92" stroke="#04070f" stroke-width="1.2" />
              <polygon points="${p100} ${p110} ${p111} ${p101}" fill="${c.col}" fill-opacity="0.74" stroke="#04070f" stroke-width="1.2" />
              <polygon points="${p010} ${p110} ${p111} ${p011}" fill="${c.col}" fill-opacity="0.56" stroke="#04070f" stroke-width="1.2" />
            </g>`;
          }).join('')}
          <line x1="${b00H[0]}" y1="${b00H[1]}" x2="${bL0H[0]}" y2="${bL0H[1]}" stroke="#8ab4f8" stroke-dasharray="5 4" />
          <line x1="${b0LH[0]}" y1="${b0LH[1]}" x2="${bLLH[0]}" y2="${bLLH[1]}" stroke="#8ab4f8" stroke-dasharray="5 4" />
          <text x="235" y="344" fill="var(--cad-text-amber)" font-size="11" font-weight="700">REAR DOORS (UNLOADED 1ST · STOP 1) ▶</text>

          <rect x="540" y="28" width="214" height="304" rx="14" fill="var(--cad-hud-bg)" stroke="var(--cad-hud-border)" stroke-width="1.4" />
          <text x="558" y="56" fill="var(--cad-text-blue)" font-size="12" font-weight="700">3D BAY &amp; AXLE PHYSICS</text>
          <text x="558" y="92" fill="var(--cad-text-muted)" font-size="11">3D CUBE FILL</text>
          <text x="558" y="118" fill="var(--cad-text-main)" font-size="24" font-weight="700">${fillPct}% Volume</text>
          <text x="558" y="160" fill="var(--cad-text-muted)" font-size="11">FRONT / REAR AXLE LOAD</text>
          <text x="558" y="186" fill="var(--cad-text-green)" font-size="20" font-weight="700">100% Compliant</text>
          <text x="558" y="228" fill="var(--cad-text-muted)" font-size="11">LIFO UNLOADING ORDER</text>
          <text x="558" y="254" fill="var(--cad-text-amber)" font-size="18" font-weight="700">Zero Dock Re-Handling</text>
        </svg>
      </div>
    `;
  }

  if (cadType === 'corridor_map') {
    const showOcean = (multimodalMode === 'all' || multimodalMode === 'ocean');
    const showAir   = (multimodalMode === 'all' || multimodalMode === 'air');
    const showRail  = (multimodalMode === 'all' || multimodalMode === 'rail');
    const showRoad  = (multimodalMode === 'all' || multimodalMode === 'road');

    const hudMetrics = {
      all:   { title: 'MULTI-MODAL TRANSIT HUD', m1L: 'GLOBAL TRANSIT & FLEET COST', m1V: corridorOpt ? '-24.0% Landed Cost' : 'Unoptimized Silos', m2L: '3D CUBE (ULD / FEU / TRUCK)', m2V: corridorOpt ? '92.4% Cube Fill' : '64.0% Avg Fill', m3L: 'END-TO-END OTIF SLA', m3V: corridorOpt ? '99.4% On-Time' : '81.2% On-Time' },
      ocean: { title: 'OCEAN & PORT DRAYAGE HUD', m1L: 'PORT DEMURRAGE & DETENTION', m1V: corridorOpt ? '-67% Demurrage' : '$350/day Port Hold', m2L: '40FT FEU STOWAGE CUBE', m2V: corridorOpt ? '94.1% Container' : '71.0% Container', m3L: 'AIS + Weather & Climate Ensemble Feed ETA', m3V: corridorOpt ? '5-Day Berth Lock' : 'Blind Carrier ETA' },
      air:   { title: 'AIR CARGO & 3D ULD HUD', m1L: 'AIR FREIGHT & CHARTER SPEND', m1V: corridorOpt ? '-28% Air Spend' : 'Spot Panic Rates', m2L: '3D ULD (LD3/PMC) CONTOUR', m2V: corridorOpt ? '91.8% ULD Cube' : '68% Volumetric', m3L: 'ADS-B TARMAC CONNECTION', m3V: corridorOpt ? '99.6% Cold-Chain' : 'Missed Hub Transfers' },
      rail:  { title: 'INTERMODAL RAIL & DC HUD', m1L: 'LONG-HAUL LINEHAUL COST', m1V: corridorOpt ? '-34% vs. OTR' : '100% OTR Diesel', m2L: 'CROSS-DOCK FLOW-THROUGH', m2V: corridorOpt ? '-52% DC Dwell' : 'Double Putaway', m3L: 'SCOPE-3 CORRIDOR CO2e', m3V: corridorOpt ? '-68% Rail CO2e' : 'High OTR Emissions' },
      road:  { title: 'GOOGLE MAPS ROAD FLEET HUD', m1L: 'ACTIVE ROAD FLEET COST', m1V: corridorOpt ? '6 Trucks (-19.4%)' : '9 Trucks (Spaghetti)', m2L: 'MAPS ROUTE DISTANCE', m2V: corridorOpt ? '412 km (-21.8%)' : '527 km Criss-Cross', m3L: '3D LIFO & AXLE PHYSICS', m3V: corridorOpt ? '100% LIFO & Axle' : 'Dock Re-Handling' }
    }[multimodalMode] || { title: 'MULTI-MODAL TRANSIT HUD', m1L: 'GLOBAL TRANSIT COST', m1V: '-24.0% Landed Cost', m2L: '3D CUBE', m2V: '92.4% Fill', m3L: 'OTIF SLA', m3V: '99.4% On-Time' };

    return `
      <div id="${mountId}" style="width:100%;">
        <div class="cad-bar" style="flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="color:var(--cad-text-blue);font-weight:700;">Factory → Ship / Air / Rail → Cross-Dock → Road Fleet Twin</span>
            ${[
              { id: 'all',   label: '🌐 Full Chain' },
              { id: 'ocean', label: '🚢 Ocean & Port' },
              { id: 'air',   label: '✈️ Air & 3D ULD' },
              { id: 'rail',  label: '🚆 Rail & Cross-Dock' },
              { id: 'road',  label: '🚚 Maps Road & LIFO' }
            ].map(m => `
              <button type="button" class="cad-pill-btn ${multimodalMode===m.id?'active':''}"
                      onclick="multimodalMode='${m.id}';refreshCadMount('${cadType}','${mountId}')">${m.label}</button>
            `).join('')}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="cad-pill-btn ${!corridorOpt?'active':''}" onclick="corridorOpt=false;refreshCadMount('${cadType}','${mountId}')">
              ✕ Siloed Single-Mode &amp; Spaghetti Routes
            </button>
            <button type="button" class="cad-pill-btn ${corridorOpt?'active':''}" onclick="corridorOpt=true;refreshCadMount('${cadType}','${mountId}')">
              ✦ Agentic Multi-Modal &amp; Maps Corridor Twin (-24% Cost)
            </button>
          </div>
        </div>
        <svg viewBox="0 0 780 360" class="cad-sim-svg" style="width:100%;height:auto;display:block;background:var(--cad-svg-bg);">
          <!-- Left Origin: Factory Gate -->
          <rect x="20" y="142" width="68" height="72" rx="10" fill="var(--cad-node-bg)" stroke="#4285f4" stroke-width="2.2" />
          <text x="54" y="172" text-anchor="middle" fill="var(--cad-text-main)" font-size="10" font-weight="700">FACTORY</text>
          <text x="54" y="186" text-anchor="middle" fill="var(--cad-text-blue)" font-size="8.5" font-weight="700">GATE &amp; ATP</text>
          <text x="54" y="200" text-anchor="middle" fill="#34a853" font-size="8">ModalShift</text>

          <!-- Mid-Transit Nodes: Air Hub (Top), Ocean Port (Mid), Rail Ramp (Bottom) -->
          <g opacity="${showAir ? '1' : '0.22'}">
            <rect x="166" y="34" width="102" height="46" rx="9" fill="var(--cad-node-bg)" stroke="#a142f4" stroke-width="2" />
            <text x="217" y="54" text-anchor="middle" fill="var(--cad-text-main)" font-size="9.5" font-weight="700">✈️ AIR CARGO HUB</text>
            <text x="217" y="68" text-anchor="middle" fill="#d8b4fe" font-size="8">3D ULD · ADS-B</text>
          </g>

          <g opacity="${showOcean ? '1' : '0.22'}">
            <rect x="166" y="155" width="102" height="46" rx="9" fill="var(--cad-node-bg)" stroke="#00d2ff" stroke-width="2" />
            <text x="217" y="175" text-anchor="middle" fill="var(--cad-text-main)" font-size="9.5" font-weight="700">🚢 OCEAN PORT</text>
            <text x="217" y="189" text-anchor="middle" fill="#7dd3fc" font-size="8">AIS · Drayage Gate</text>
          </g>

          <g opacity="${showRail ? '1' : '0.22'}">
            <rect x="166" y="276" width="102" height="46" rx="9" fill="var(--cad-node-bg)" stroke="#10b981" stroke-width="2" />
            <text x="217" y="296" text-anchor="middle" fill="var(--cad-text-main)" font-size="9.5" font-weight="700">🚆 RAIL COFC RAMP</text>
            <text x="217" y="310" text-anchor="middle" fill="#6ee7b7" font-size="8">EDI 404 · Consist</text>
          </g>

          <!-- Cross-Dock Warehouse & Fulfillment Hub -->
          <circle cx="348" cy="178" r="28" fill="var(--cad-node-bg)" stroke="#fbbc04" stroke-width="2.5" />
          <text x="348" y="174" text-anchor="middle" fill="var(--cad-text-main)" font-size="9.5" font-weight="700">CROSS-DOCK</text>
          <text x="348" y="187" text-anchor="middle" fill="var(--cad-text-amber)" font-size="8">DC &amp; 3D WMS</text>

          <!-- Multi-Modal Inbound Arcs (Factory -> Air / Ocean / Rail -> Cross-Dock) -->
          ${!corridorOpt ? `
            <g stroke="#ea4335" stroke-width="1.8" stroke-dasharray="5 5" opacity="0.82">
              <line x1="88" y1="165" x2="166" y2="57" />
              <line x1="88" y1="178" x2="166" y2="178" />
              <line x1="88" y1="192" x2="166" y2="299" />
              <line x1="268" y1="57" x2="324" y2="162" />
              <line x1="268" y1="178" x2="320" y2="178" />
              <line x1="268" y1="299" x2="324" y2="194" />
              <!-- Criss-crossing Road Fleet Spaghetti (Right of Cross-Dock) -->
              <line x1="376" y1="178" x2="495" y2="54" />
              <line x1="495" y1="54" x2="415" y2="298" />
              <line x1="415" y1="298" x2="502" y2="142" />
              <line x1="376" y1="178" x2="498" y2="312" />
            </g>
          ` : `
            ${showAir ? `
              <path d="M 88 162 C 118 96, 136 57, 166 57" fill="none" stroke="#a142f4" stroke-width="2.6" class="sc-arc-flow" />
              <path d="M 268 57 C 298 57, 312 118, 326 158" fill="none" stroke="#a142f4" stroke-width="2.6" class="sc-arc-flow" />
              <circle r="4" fill="#a142f4"><animateMotion dur="1.7s" repeatCount="indefinite" path="M 88 162 C 118 96, 136 57, 166 57" /></circle>
              <circle r="4" fill="#a142f4"><animateMotion dur="1.7s" repeatCount="indefinite" path="M 268 57 C 298 57, 312 118, 326 158" /></circle>
            ` : ''}
            ${showOcean ? `
              <path d="M 88 178 L 166 178" fill="none" stroke="#00d2ff" stroke-width="3" class="sc-arc-flow" />
              <path d="M 268 178 L 320 178" fill="none" stroke="#00d2ff" stroke-width="3" class="sc-arc-flow" />
              <!-- Sea-Air Dynamic Upgrade Arc (Port -> Air Hub) -->
              <path d="M 217 155 L 217 80" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3" />
              <circle r="4.5" fill="#00d2ff"><animateMotion dur="2.6s" repeatCount="indefinite" path="M 88 178 L 166 178" /></circle>
              <circle r="4.5" fill="#00d2ff"><animateMotion dur="2.2s" repeatCount="indefinite" path="M 268 178 L 320 178" /></circle>
            ` : ''}
            ${showRail ? `
              <path d="M 88 194 C 118 254, 136 299, 166 299" fill="none" stroke="#10b981" stroke-width="2.6" class="sc-arc-flow" />
              <path d="M 268 299 C 298 299, 312 238, 326 198" fill="none" stroke="#10b981" stroke-width="2.6" class="sc-arc-flow" />
              <circle r="4" fill="#10b981"><animateMotion dur="2.3s" repeatCount="indefinite" path="M 88 194 C 118 254, 136 299, 166 299" /></circle>
              <circle r="4" fill="#10b981"><animateMotion dur="2.1s" repeatCount="indefinite" path="M 268 299 C 298 299, 312 238, 326 198" /></circle>
            ` : ''}
            ${showRoad ? `
              <!-- Google Maps Road Fleet Corridors (Cross-Dock -> C1/C2/C3/C4 Stops) -->
              <path d="M 376 164 C 415 110, 452 72, 502 52" fill="none" stroke="#4285f4" stroke-width="2.8" class="sc-arc-flow" />
              <path d="M 376 173 C 422 152, 458 134, 504 122" fill="none" stroke="#fbbc04" stroke-width="2.8" class="sc-arc-flow" />
              <path d="M 376 184 C 422 206, 458 224, 504 238" fill="none" stroke="#10b981" stroke-width="2.8" class="sc-arc-flow" />
              <path d="M 376 192 C 415 248, 452 286, 502 310" fill="none" stroke="#a142f4" stroke-width="2.8" class="sc-arc-flow" />
              <circle r="4" fill="#4285f4"><animateMotion dur="1.9s" repeatCount="indefinite" path="M 376 164 C 415 110, 452 72, 502 52" /></circle>
              <circle r="4" fill="#fbbc04"><animateMotion dur="2.1s" repeatCount="indefinite" path="M 376 173 C 422 152, 458 134, 504 122" /></circle>
              <circle r="4" fill="#10b981"><animateMotion dur="2.0s" repeatCount="indefinite" path="M 376 184 C 422 206, 458 224, 504 238" /></circle>
              <circle r="4" fill="#a142f4"><animateMotion dur="1.8s" repeatCount="indefinite" path="M 376 192 C 415 248, 452 286, 502 310" /></circle>
            ` : ''}
          `}

          <!-- Right Road Fleet Customer Corridor Endpoints (Strictly <= 515 so zero overlap with HUD at x=540) -->
          <g opacity="${showRoad ? '1' : '0.25'}">
            <circle cx="502" cy="52" r="5" fill="#4285f4" />
            <text x="492" y="42" text-anchor="end" fill="var(--cad-text-blue)" font-size="8.5" font-weight="700">🚚 C1 · 24T FTL</text>
            <circle cx="504" cy="122" r="5" fill="#fbbc04" />
            <text x="494" y="112" text-anchor="end" fill="var(--cad-text-amber)" font-size="8.5" font-weight="700">🚚 C2 · 12T LIFO</text>
            <circle cx="504" cy="238" r="5" fill="#10b981" />
            <text x="494" y="254" text-anchor="end" fill="#6ee7b7" font-size="8.5" font-weight="700">🚚 C3 · 7.5T REEFER</text>
            <circle cx="502" cy="310" r="5" fill="#a142f4" />
            <text x="492" y="326" text-anchor="end" fill="#d8b4fe" font-size="8.5" font-weight="700">🚐 C4 · EV VAN</text>
          </g>

          <rect x="540" y="28" width="214" height="304" rx="14" fill="var(--cad-hud-bg)" stroke="var(--cad-hud-border)" stroke-width="1.4" />
          <text x="558" y="56" fill="var(--cad-text-blue)" font-size="11.5" font-weight="700">${hudMetrics.title}</text>
          <text x="558" y="96" fill="var(--cad-text-muted)" font-size="10.5">${hudMetrics.m1L}</text>
          <text x="558" y="122" fill="${corridorOpt?'var(--cad-text-green)':'var(--cad-text-red)'}" font-size="20" font-weight="700">${hudMetrics.m1V}</text>
          <text x="558" y="168" fill="var(--cad-text-muted)" font-size="10.5">${hudMetrics.m2L}</text>
          <text x="558" y="194" fill="var(--cad-text-main)" font-size="20" font-weight="700">${hudMetrics.m2V}</text>
          <text x="558" y="240" fill="var(--cad-text-muted)" font-size="10.5">${hudMetrics.m3L}</text>
          <text x="558" y="266" fill="var(--cad-text-blue)" font-size="19" font-weight="700">${hudMetrics.m3V}</text>
          <text x="558" y="304" fill="#34a853" font-size="10" font-weight="700">✓ Maps API + Mathematical Optimization Solver (MILP / CP-SAT) + Transactional State DB</text>
        </svg>
      </div>
    `;
  }

  if (cadType === 'warehouse_crane') {
    const cranePath = warehouseGolden
      ? 'M 60 175 L 148 68 L 148 134 L 148 200 L 148 266 L 60 295'
      : 'M 60 175 L 438 68 L 206 134 L 438 200 L 322 266 L 60 295';
    return `
      <div id="${mountId}" style="width:100%;">
        <div class="cad-bar">
          <span style="color:var(--cad-text-blue);font-weight:700;">Interactive 3D Warehouse Slotting &amp; MEIO Twin</span>
          <div style="display:flex;gap:8px;">
            <button type="button" class="cad-pill-btn ${!warehouseGolden?'active':''}" onclick="warehouseGolden=false;refreshCadMount('${cadType}','${mountId}')">
              ✕ Legacy Random Slotting
            </button>
            <button type="button" class="cad-pill-btn ${warehouseGolden?'active':''}" onclick="warehouseGolden=true;refreshCadMount('${cadType}','${mountId}')">
              ✦ Golden-Zone Affinity Slotting (-28% Travel)
            </button>
          </div>
        </div>
        <svg viewBox="0 0 780 350" class="cad-sim-svg" style="width:100%;height:auto;display:block;background:var(--cad-svg-bg);">
          <text x="90" y="34" fill="var(--cad-text-blue)" font-size="10.5" font-weight="700">GOLDEN ZONE (HIGH-VELOCITY AFFINITY BAYS)</text>
          ${[0,1,2,3].map(r => {
            const y = 48 + r * 66;
            return `<g>
              ${[0,1,2,3,4,5,6].map(b => {
                const x = 90 + b * 58;
                const fast = warehouseGolden ? (b <= 1) : ((r + b) % 3 === 0);
                return `<rect x="${x}" y="${y}" width="48" height="38" rx="6"
                              fill="${fast ? '#4285f4' : '#1e293b'}" fill-opacity="${fast ? '0.45' : '0.25'}"
                              stroke="${fast ? '#8ab4f8' : '#475569'}" stroke-width="1.4" />`;
              }).join('')}
            </g>`;
          }).join('')}
          <path d="${cranePath}"
                fill="none" stroke="${warehouseGolden ? '#34a853' : '#ea4335'}" stroke-width="3.2" class="sc-arc-flow" />
          <circle r="5" fill="${warehouseGolden ? '#34a853' : '#ea4335'}">
            <animateMotion dur="${warehouseGolden ? '2.4s' : '4.2s'}" repeatCount="indefinite" path="${cranePath}" />
          </circle>
          <rect x="540" y="28" width="214" height="294" rx="14" fill="var(--cad-hud-bg)" stroke="var(--cad-hud-border)" stroke-width="1.4" />
          <text x="558" y="56" fill="var(--cad-text-blue)" font-size="12" font-weight="700">SLOTTING &amp; MEIO HUD</text>
          <text x="558" y="96" fill="var(--cad-text-muted)" font-size="11">PICKER TRAVEL / WAVE</text>
          <text x="558" y="122" fill="${warehouseGolden?'var(--cad-text-green)':'var(--cad-text-red)'}" font-size="22" font-weight="700">${warehouseGolden ? '1.18 km (-28%)' : '1.64 km'}</text>
          <text x="558" y="168" fill="var(--cad-text-muted)" font-size="11">WORKING CAPITAL</text>
          <text x="558" y="194" fill="var(--cad-text-green)" font-size="22" font-weight="700">-18.0% Buffer Cash</text>
          <text x="558" y="240" fill="var(--cad-text-muted)" font-size="11">ORDER FILL RATE SLA</text>
          <text x="558" y="266" fill="var(--cad-text-blue)" font-size="20" font-weight="700">${warehouseGolden ? '99.4% OTIF SLA' : '94.1% Split-Ship'}</text>
        </svg>
      </div>
    `;
  }

  if (cadType === 'supplier_radar') {
    return `
      <div id="${mountId}" style="width:100%;">
        <div class="cad-bar">
          <span style="color:var(--cad-text-blue);font-weight:700;">Interactive Multi-Tier (Tier-3 → Tier-1) Supply Network Graph</span>
          <div style="display:flex;gap:8px;">
            <button type="button" class="cad-pill-btn ${!tier2Disrupted?'active':''}" onclick="tier2Disrupted=false;refreshCadMount('${cadType}','${mountId}')">
              ✓ Nominal Multi-Tier Flow
            </button>
            <button type="button" class="cad-pill-btn ${tier2Disrupted?'active':''}" onclick="tier2Disrupted=true;refreshCadMount('${cadType}','${mountId}')">
              ⚡ Simulate Tier-2 Disruption &amp; Auto-Reroute
            </button>
          </div>
        </div>
        <svg viewBox="0 0 780 350" class="cad-sim-svg" style="width:100%;height:auto;display:block;background:var(--cad-svg-bg);">
          <text x="85" y="54" text-anchor="middle" fill="#64748b" font-size="10" font-weight="700">TIER-3 RAW</text>
          <text x="235" y="54" text-anchor="middle" fill="#64748b" font-size="10" font-weight="700">TIER-2 SUB-ASSY</text>
          <text x="390" y="54" text-anchor="middle" fill="#64748b" font-size="10" font-weight="700">TIER-1 MODULE</text>
          <text x="496" y="54" text-anchor="middle" fill="#64748b" font-size="10" font-weight="700">PLANT MES</text>

          <line x1="85" y1="115" x2="235" y2="115" stroke="#4285f4" stroke-width="2.4" class="sc-arc-flow" />
          <line x1="85" y1="235" x2="235" y2="235" stroke="#34a853" stroke-width="2.4" class="sc-arc-flow" />
          <line x1="235" y1="115" x2="390" y2="175" stroke="${tier2Disrupted ? '#ea4335' : '#4285f4'}" stroke-width="2.5" stroke-dasharray="${tier2Disrupted ? '4 6' : '8 5'}" />
          <line x1="235" y1="235" x2="390" y2="175" stroke="#34a853" stroke-width="${tier2Disrupted ? '4' : '2.4'}" class="sc-arc-flow" />
          <line x1="390" y1="175" x2="495" y2="175" stroke="#34a853" stroke-width="3" class="sc-arc-flow" />

          <circle r="4" fill="#34a853">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M85,235 L235,235 L390,175 L495,175" />
          </circle>

          <circle cx="85" cy="115" r="18" fill="var(--cad-node-bg)" stroke="#4285f4" stroke-width="2" /><text x="85" y="119" text-anchor="middle" fill="var(--cad-text-main)" font-size="10" font-weight="700">T3-A</text>
          <circle cx="85" cy="235" r="18" fill="var(--cad-node-bg)" stroke="#34a853" stroke-width="2" /><text x="85" y="239" text-anchor="middle" fill="var(--cad-text-main)" font-size="10" font-weight="700">T3-B</text>
          <circle cx="235" cy="115" r="24" fill="var(--cad-node-bg)" stroke="${tier2Disrupted ? '#ea4335' : '#4285f4'}" stroke-width="2.6" />
          <text x="235" y="119" text-anchor="middle" fill="${tier2Disrupted ? 'var(--cad-text-red)' : 'var(--cad-text-main)'}" font-size="10" font-weight="700">${tier2Disrupted ? 'HALT' : 'T2-PRI'}</text>
          <circle cx="235" cy="235" r="24" fill="var(--cad-node-bg)" stroke="#34a853" stroke-width="2.6" /><text x="235" y="239" text-anchor="middle" fill="var(--cad-text-green)" font-size="10" font-weight="700">T2-ALT</text>
          <circle cx="390" cy="175" r="25" fill="var(--cad-node-bg)" stroke="#4285f4" stroke-width="2.5" /><text x="390" y="179" text-anchor="middle" fill="var(--cad-text-main)" font-size="10" font-weight="700">TIER-1</text>
          <rect x="468" y="148" width="56" height="54" rx="10" fill="rgba(52,168,83,0.2)" stroke="#34a853" stroke-width="2.2" /><text x="496" y="179" text-anchor="middle" fill="var(--cad-text-main)" font-size="10" font-weight="700">PLANT</text>

          <rect x="540" y="28" width="214" height="294" rx="14" fill="var(--cad-hud-bg)" stroke="var(--cad-hud-border)" stroke-width="1.4" />
          <text x="558" y="56" fill="var(--cad-text-green)" font-size="12" font-weight="700">SOURCING &amp; RISK HUD</text>
          <text x="558" y="96" fill="var(--cad-text-muted)" font-size="11">CONTINUITY STATUS</text>
          <text x="558" y="122" fill="var(--cad-text-green)" font-size="18" font-weight="700">${tier2Disrupted ? 'Auto-Rerouted to T2-ALT' : 'All Tiers Nominal'}</text>
          <text x="558" y="168" fill="var(--cad-text-muted)" font-size="11">SHOULD-COST SAVINGS</text>
          <text x="558" y="194" fill="var(--cad-text-green)" font-size="22" font-weight="700">-6.8% Direct Spend</text>
          <text x="558" y="240" fill="var(--cad-text-muted)" font-size="11">EARLY DETECTION LEAD</text>
          <text x="558" y="266" fill="var(--cad-text-blue)" font-size="20" font-weight="700">+11 Days Ahead</text>
        </svg>
      </div>
    `;
  }

  // Default: Demand Sensing & S&OP Wave Simulator
  let p50 = [], p90 = [], p10 = [], lag = [];
  for (let i = 0; i <= 28; i++) {
    const x = 45 + i * 16;
    const y = 185 - Math.sin(i * 0.32) * 34 - (i > 14 ? demandSurge * 1.15 : 0);
    p50.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    p90.push(`${x.toFixed(1)},${(y - 24).toFixed(1)}`);
    p10.push(`${x.toFixed(1)},${(y + 24).toFixed(1)}`);
    lag.push(`${x.toFixed(1)},${(185 - Math.sin((i - 3.5) * 0.32) * 34 + 16).toFixed(1)}`);
  }
  const fan = [...p90, ...p10.reverse()].join(' ');
  return `
    <div id="${mountId}" style="width:100%;">
      <div class="cad-bar">
        <span style="color:var(--cad-text-blue);font-weight:700;">Interactive Probabilistic Demand Sensing &amp; S&amp;OP Wave</span>
        <label style="display:inline-flex;align-items:center;gap:10px;color:var(--text-secondary);">
          <span>Simulate Demand Surge: <strong style="color:var(--cad-text-green)">+${demandSurge}%</strong></span>
          <input type="range" min="0" max="45" value="${demandSurge}" oninput="demandSurge=parseInt(this.value,10);refreshCadMount('${cadType}','${mountId}')" />
        </label>
      </div>
      <svg viewBox="0 0 780 350" class="cad-sim-svg" style="width:100%;height:auto;display:block;background:var(--cad-svg-bg);">
        <line x1="45" y1="95" x2="500" y2="95" stroke="rgba(148,163,184,0.12)" stroke-dasharray="3 4" />
        <line x1="45" y1="185" x2="500" y2="185" stroke="rgba(148,163,184,0.12)" stroke-dasharray="3 4" />
        <line x1="45" y1="275" x2="500" y2="275" stroke="rgba(148,163,184,0.12)" stroke-dasharray="3 4" />
        <text x="48" y="44" fill="var(--cad-text-blue)" font-size="10.5" font-weight="700">● P50 AI Consensus   ▒ P10–P90 Confidence Band   --- Legacy Lagged ERP</text>
        <polygon points="${fan}" fill="rgba(66,133,244,0.16)" />
        <polyline fill="none" stroke="#ea4335" stroke-width="2" stroke-dasharray="5 5" points="${lag.join(' ')}" />
        <polyline fill="none" stroke="#4285f4" stroke-width="3" points="${p50.join(' ')}" />
        <rect x="540" y="28" width="214" height="294" rx="14" fill="var(--cad-hud-bg)" stroke="var(--cad-hud-border)" stroke-width="1.4" />
        <text x="558" y="56" fill="var(--cad-text-blue)" font-size="12" font-weight="700">DEMAND &amp; S&amp;OP HUD</text>
        <text x="558" y="96" fill="var(--cad-text-muted)" font-size="11">FORECAST ACCURACY (VS. WAPE)</text>
        <text x="558" y="122" fill="var(--cad-text-green)" font-size="20" font-weight="700">+24% ($14M+ Saved)</text>
        <text x="558" y="168" fill="var(--cad-text-muted)" font-size="11">S&amp;OP CYCLE TIME</text>
        <text x="558" y="194" fill="var(--cad-text-blue)" font-size="22" font-weight="700">21 Days → 45 Mins</text>
        <text x="558" y="240" fill="var(--cad-text-muted)" font-size="11">NET PROMO ROI</text>
        <text x="558" y="266" fill="var(--cad-text-amber)" font-size="20" font-weight="700">+22% Trade Spend</text>
      </svg>
    </div>
  `;
}

function refreshCadMount(cadType, mountId) {
  const el = document.getElementById(mountId);
  if (el) {
    el.outerHTML = renderInteractiveCadStage(cadType, mountId);
    const nextEl = document.getElementById(mountId);
    if (nextEl) nextEl.classList.add('cad-stage-anim');
  }
}
