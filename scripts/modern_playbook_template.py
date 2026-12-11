#!/usr/bin/env python3
"""Minimalist, Modern HTML Playbook Template Module for rebuild_simplified_playbook.py.

Design language: Apple / Linear / Google Material 3 calm minimalism:
- Soft neutral canvas, crisp white cards, hairline borders, generous whitespace
- Single-row top bar with 1-click Download Standalone HTML Pack + Dark/Light toggle
- Clean single-row Pillar tabs + Live/Not-Live filter + Instant Search
- Airy left roster (Agent Name + crisp green LIVE pill + Sub-Pillar)
- Focused, uncluttered reading canvas: Hero -> 3-card Summary -> Industry Prompt Tabs -> Collapsible Architecture
"""
from __future__ import annotations

import json
from typing import Any, Dict, List


def build_modern_playbook_html(agents_data: List[Dict[str, Any]]) -> str:
    agents_json = json.dumps(agents_data, ensure_ascii=False).replace("</", "<\\/")
    deployed_count = sum(1 for a in agents_data if a["is_deployed"])
    total_count = len(agents_data)
    catalog_only_count = total_count - deployed_count

    template = r"""<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Supply Chain AI Agents — Interactive Playbook</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
  <style>
    :root, html[data-theme="light"] {
      --bg: #f8f9fb;
      --surface: #ffffff;
      --surface-subtle: #f3f5f8;
      --surface-hover: #f1f5f9;
      --surface-active: #eef4ff;
      --text: #0f172a;
      --text-2: #475569;
      --text-3: #94a3b8;
      --border: rgba(15, 23, 42, 0.08);
      --border-strong: rgba(15, 23, 42, 0.14);
      --blue: #2563eb;
      --blue-hover: #1d4ed8;
      --green: #059669;
      --green-bg: #ecfdf5;
      --green-border: rgba(5, 150, 105, 0.28);
      --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.04);
      --shadow-md: 0 4px 16px rgba(15, 23, 42, 0.05);
      --font: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      --display: 'Plus Jakarta Sans', 'Inter', sans-serif;
      --mono: 'JetBrains Mono', monospace;
    }

    html[data-theme="dark"] {
      --bg: #090c12;
      --surface: #111622;
      --surface-subtle: #161d2c;
      --surface-hover: #1b2436;
      --surface-active: #1a2740;
      --text: #f8fafc;
      --text-2: #cbd5e1;
      --text-3: #64748b;
      --border: rgba(255, 255, 255, 0.08);
      --border-strong: rgba(255, 255, 255, 0.16);
      --blue: #60a5fa;
      --blue-hover: #3b82f6;
      --green: #34d399;
      --green-bg: rgba(16, 185, 129, 0.14);
      --green-border: rgba(52, 211, 153, 0.35);
      --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3);
      --shadow-md: 0 8px 24px rgba(0, 0, 0, 0.35);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--font);
      font-size: 15px;
      line-height: 1.6;
      height: 100vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      -webkit-font-smoothing: antialiased;
    }

    /* Minimal Top Header */
    .topbar {
      height: 58px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 0 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-shrink: 0;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: var(--display);
      font-size: 16.5px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: var(--text);
    }
    .brand-dot {
      width: 10px;
      height: 10px;
      border-radius: 3px;
      background: linear-gradient(135deg, #2563eb, #059669);
    }
    .topbar-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* Clean Pill Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 13px;
      border-radius: 8px;
      font-family: var(--font);
      font-size: 13px;
      font-weight: 600;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text);
      cursor: pointer;
      text-decoration: none;
      transition: all 0.15s ease;
      white-space: nowrap;
    }
    .btn:hover { background: var(--surface-hover); border-color: var(--blue); color: var(--blue); }
    .btn-primary {
      background: var(--blue);
      color: #ffffff;
      border-color: var(--blue);
      box-shadow: 0 2px 8px rgba(37, 99, 235, 0.24);
    }
    .btn-primary:hover { background: var(--blue-hover); color: #ffffff; border-color: var(--blue-hover); transform: translateY(-1px); }
    .btn-live {
      background: #059669;
      color: #ffffff;
      border-color: #047857;
      box-shadow: 0 2px 10px rgba(5, 150, 105, 0.26);
    }
    .btn-live:hover { background: #047857; color: #ffffff; border-color: #065f46; transform: translateY(-1px); }

    /* Unmistakable Crisp Green LIVE Badge */
    .live-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 8px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      background: #059669;
      color: #ffffff;
      flex-shrink: 0;
    }
    .live-pill::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #86efac;
      box-shadow: 0 0 6px #86efac;
    }
    .draft-pill {
      display: inline-flex;
      align-items: center;
      padding: 3px 8px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 600;
      background: var(--surface-subtle);
      color: var(--text-3);
      border: 1px solid var(--border);
      flex-shrink: 0;
    }

    /* Clean Single-Row Nav Strip */
    .navstrip {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 10px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      flex-shrink: 0;
    }
    .nav-group {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-wrap: wrap;
    }
    .nav-divider {
      width: 1px;
      height: 18px;
      background: var(--border-strong);
      margin: 0 8px;
    }
    .tab-btn {
      padding: 6px 11px;
      border-radius: 7px;
      font-family: var(--font);
      font-size: 13px;
      font-weight: 500;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-2);
      cursor: pointer;
      transition: all 0.14s ease;
    }
    .tab-btn:hover { background: var(--surface-hover); color: var(--text); }
    .tab-btn.active {
      background: var(--surface-active);
      color: var(--blue);
      font-weight: 600;
      border-color: rgba(37, 99, 235, 0.20);
    }
    .search-wrap {
      position: relative;
      width: 280px;
      max-width: 100%;
    }
    .search-input {
      width: 100%;
      padding: 7px 12px 7px 34px;
      border-radius: 8px;
      border: 1px solid var(--border-strong);
      background: var(--surface-subtle);
      color: var(--text);
      font-family: var(--font);
      font-size: 13.5px;
      outline: none;
      transition: all 0.15s ease;
    }
    .search-input:focus {
      background: var(--surface);
      border-color: var(--blue);
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.10);
    }
    .search-icon {
      position: absolute;
      left: 11px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 13px;
      color: var(--text-3);
      pointer-events: none;
    }

    /* Main Split Workspace */
    .workspace {
      display: flex;
      flex: 1;
      min-height: 0;
      overflow: hidden;
    }

    /* Serene Left Roster */
    .roster {
      width: 328px;
      flex-shrink: 0;
      background: var(--surface);
      border-right: 1px solid var(--border);
      overflow-y: auto;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .roster-item {
      padding: 11px 13px;
      border-radius: 10px;
      cursor: pointer;
      border: 1px solid transparent;
      transition: all 0.14s ease;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .roster-item:hover { background: var(--surface-hover); }
    .roster-item.selected {
      background: var(--surface-active);
      border-color: rgba(37, 99, 235, 0.24);
    }
    .roster-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .roster-name {
      font-size: 13.8px;
      font-weight: 600;
      color: var(--text);
      line-height: 1.3;
    }
    .roster-sub {
      font-size: 12px;
      color: var(--text-2);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Focused, Calm Detail Reading Canvas */
    .stage {
      flex: 1;
      overflow-y: auto;
      padding: 36px 44px 72px;
    }
    .stage-inner {
      max-width: 900px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    /* Hero Section */
    .hero {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding-bottom: 22px;
      border-bottom: 1px solid var(--border);
    }
    .hero-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--text-2);
    }
    .hero-title {
      font-family: var(--display);
      font-size: 28px;
      font-weight: 800;
      letter-spacing: -0.025em;
      color: var(--text);
      line-height: 1.2;
    }
    .hero-sub {
      font-size: 14.5px;
      color: var(--text-2);
    }
    .hero-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 4px;
    }

    /* Calm 3-Column Summary */
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
    }
    .summary-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 18px;
      box-shadow: var(--shadow-sm);
    }
    .summary-label {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-3);
      margin-bottom: 7px;
    }
    .summary-text {
      font-size: 13.8px;
      color: var(--text);
      line-height: 1.55;
    }

    /* Clean Prompts Card */
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 24px;
      box-shadow: var(--shadow-sm);
    }
    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 16px;
    }
    .card-title {
      font-family: var(--display);
      font-size: 16px;
      font-weight: 700;
      color: var(--text);
    }
    .ind-pills {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      margin-bottom: 18px;
    }
    .ind-pill {
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 600;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text-2);
      cursor: pointer;
      transition: all 0.14s ease;
    }
    .ind-pill:hover { border-color: var(--blue); color: var(--blue); }
    .ind-pill.active { background: var(--text); color: var(--surface); border-color: var(--text); }

    .prompt-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .prompt-item {
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: 11px;
      padding: 15px 17px;
      transition: border-color 0.14s ease;
    }
    .prompt-item:hover { border-color: var(--border-strong); }
    .prompt-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 8px;
    }
    .prompt-tag {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-2);
    }
    .prompt-body {
      font-size: 14.5px;
      color: var(--text);
      line-height: 1.58;
      user-select: text;
    }
    .copy-btn {
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text-2);
      cursor: pointer;
      transition: all 0.14s ease;
    }
    .copy-btn:hover { border-color: var(--blue); color: var(--blue); }
    .copy-btn.copied { background: var(--green-bg); color: var(--green); border-color: var(--green-border); }

    /* Clean Collapsible Architecture Details */
    details.arch-box {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 18px 22px;
      box-shadow: var(--shadow-sm);
    }
    details.arch-box summary {
      cursor: pointer;
      font-family: var(--display);
      font-size: 14.5px;
      font-weight: 700;
      color: var(--text-2);
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    details.arch-box summary::-webkit-details-marker { display: none; }
    details.arch-box[open] summary { margin-bottom: 16px; color: var(--text); }
    .arch-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }
    .arch-item {
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 13px 15px;
      font-size: 13px;
      color: var(--text-2);
    }
    .arch-item strong { color: var(--text); display: block; margin-bottom: 3px; font-size: 13.5px; }

    @media (max-width: 960px) {
      body { height: auto; overflow: auto; }
      .workspace { flex-direction: column; overflow: visible; }
      .roster { width: 100%; max-height: 300px; border-right: none; border-bottom: 1px solid var(--border); }
      .stage { padding: 24px 18px; }
      .summary-grid, .arch-grid { grid-template-columns: 1fr; }
    }

    @media print {
      body { height: auto !important; overflow: visible !important; background: #fff !important; }
      .topbar, .navstrip, .roster, .hero-actions, .copy-btn, .ind-pills { display: none !important; }
      .workspace { display: block !important; }
      .stage { padding: 0 !important; }
      .card, .summary-card { box-shadow: none !important; break-inside: avoid; }
    }
  </style>
</head>
<body>

  <header class="topbar">
    <div class="brand">
      <span class="brand-dot"></span>
      <span>Supply Chain AI Playbook</span>
      <span class="live-pill">__DEPLOYED_COUNT__ Live</span>
    </div>
    <div class="search-wrap" style="flex:0 1 320px;">
      <span class="search-icon">🔍</span>
      <input type="text" class="search-input" id="searchInput" placeholder="Search any agent, persona, or industry..." oninput="onSearch(this.value)">
    </div>
    <div class="topbar-right">
      <button type="button" class="btn btn-primary" onclick="downloadStandalonePlaybook(this)" title="Download this entire interactive playbook as a single offline-ready HTML file to share">
        ⬇️ Download HTML
      </button>
      <a href="index.html" class="btn">Portal ↗</a>
      <button type="button" class="btn" id="themeBtn" onclick="toggleTheme()">🌙 Dark</button>
    </div>
  </header>

  <nav class="navstrip">
    <div class="nav-group">
      <button class="tab-btn active" data-pillar="all" onclick="setPillar('all', this)">All (__TOTAL_COUNT__)</button>
      <button class="tab-btn" data-pillar="demand_sop" onclick="setPillar('demand_sop', this)">01 Plan</button>
      <button class="tab-btn" data-pillar="sourcing_procurement" onclick="setPillar('sourcing_procurement', this)">02 Source</button>
      <button class="tab-btn" data-pillar="manufacturing_prod" onclick="setPillar('manufacturing_prod', this)">03 Make</button>
      <button class="tab-btn" data-pillar="inventory_warehouse" onclick="setPillar('inventory_warehouse', this)">04 Inventory</button>
      <button class="tab-btn" data-pillar="logistics_fleet" onclick="setPillar('logistics_fleet', this)">05 Logistics</button>
      <button class="tab-btn" data-pillar="circular_enable" onclick="setPillar('circular_enable', this)">06 Returns &amp; ESG</button>
    </div>
    <div class="nav-group" id="statusFilterWrap">
      <button class="tab-btn active" data-status="all" onclick="setStatus('all', this)">All</button>
      <button class="tab-btn" data-status="deployed" onclick="setStatus('deployed', this)">● Live (__DEPLOYED_COUNT__)</button>
      <button class="tab-btn" data-status="catalog" onclick="setStatus('catalog', this)" style="__HIDE_CATALOG_FILTER__">Not Live (__CATALOG_ONLY_COUNT__)</button>
    </div>
  </nav>

  <div class="workspace">
    <aside class="roster" id="rosterEl"></aside>
    <main class="stage" id="stageEl"></main>
  </div>

  <script>
    const AGENTS = __AGENTS_JSON__;
    const INDUSTRIES = [
      { key: 'core', label: 'Core Flow' },
      { key: 'retail_cpg', label: 'Retail & CPG' },
      { key: 'automotive', label: 'Automotive' },
      { key: 'industrial_mfg', label: 'Industrial Mfg' },
      { key: 'pharma', label: 'Pharma' },
      { key: 'hightech_logistics', label: 'High-Tech & Logistics' }
    ];

    let state = {
      status: 'all',
      pillar: 'all',
      query: '',
      selectedId: AGENTS.length ? AGENTS[0].id : null,
      indTab: 'core'
    };

    function esc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
    }

    function applyTheme(t) {
      const mode = t === 'dark' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', mode);
      const btn = document.getElementById('themeBtn');
      if (btn) btn.textContent = mode === 'dark' ? '☀️ Light' : '🌙 Dark';
    }

    function toggleTheme() {
      const next = (document.documentElement.getAttribute('data-theme') || 'light') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('sc_playbook_theme', next); } catch (e) {}
      applyTheme(next);
    }

    function flashBtn(btn, label) {
      if (!btn) return;
      const orig = btn.dataset.orig || btn.innerHTML;
      btn.dataset.orig = orig;
      btn.innerHTML = label || '✓ Copied';
      btn.classList.add('copied');
      setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('copied'); }, 1600);
    }

    function copyText(text, btn) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => flashBtn(btn, '✓ Copied'));
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        flashBtn(btn, '✓ Copied');
      }
    }

    function downloadStandalonePlaybook(btn) {
      const docHtml = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
      const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Supply_Chain_AI_Agents_Playbook.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      flashBtn(btn, '✓ Downloaded!');
    }

    function copyPrompt(agId, tabKey, idx, btn) {
      const ag = AGENTS.find(a => a.id === agId);
      if (!ag) return;
      const list = tabKey === 'core' ? (ag.prompts || []) : ((ag.industry_prompts || {})[tabKey] || []);
      if (list[idx]) copyText(list[idx].text, btn);
    }

    function copyOnePager(agId, btn) {
      const ag = AGENTS.find(a => a.id === agId);
      if (!ag) return;
      const lines = [
        '# ' + ag.name + ' — Agent One-Pager',
        '',
        '- **Pillar**: ' + ag.pillar_title + ' · ' + ag.sub_pillar,
        '- **Persona**: ' + ag.persona,
        '- **Impact**: ' + ag.roi_badge,
        ag.ge_url ? '- **Live Gemini Enterprise Link**: ' + ag.ge_url : '- **Status**: Catalog / Local ADK',
        '',
        '## What It Does',
        '- **Problem**: ' + ag.problem,
        '- **Solution**: ' + ag.solution,
        '- **Outcome**: ' + ag.outcome,
        '',
        '## Test Prompts by Industry'
      ];
      INDUSTRIES.forEach(ind => {
        const list = ind.key === 'core' ? (ag.prompts || []) : ((ag.industry_prompts || {})[ind.key] || []);
        if (!list.length) return;
        lines.push('', '### ' + ind.label);
        list.forEach((p, i) => lines.push((i + 1) + '. ' + p.text));
      });
      copyText(lines.join('\n'), btn);
    }

    function setStatus(st, btn) {
      state.status = st;
      document.querySelectorAll('[data-status]').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      render();
    }

    function setPillar(p, btn) {
      state.pillar = p;
      document.querySelectorAll('[data-pillar]').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      render();
    }

    function onSearch(val) {
      state.query = (val || '').trim().toLowerCase();
      render();
    }

    function selectAgent(id) {
      state.selectedId = id;
      if (history.replaceState) history.replaceState(null, '', '#' + id);
      render();
    }

    function setIndTab(key) {
      state.indTab = key;
      renderDetail();
    }

    function getFiltered() {
      return AGENTS.filter(ag => {
        if (state.status === 'deployed' && !ag.is_deployed) return false;
        if (state.status === 'catalog' && ag.is_deployed) return false;
        if (state.pillar !== 'all' && ag.dept_id !== state.pillar) return false;
        if (state.query) {
          const hay = [ag.name, ag.id, ag.persona, ag.sub_pillar, ag.pillar_title, ag.problem, ag.solution].join(' ').toLowerCase();
          if (!hay.includes(state.query)) return false;
        }
        return true;
      });
    }

    function render() {
      const roster = document.getElementById('rosterEl');
      const list = getFiltered();
      if (!list.length) {
        roster.innerHTML = '<div style="padding:28px 16px; text-align:center; color:var(--text-3); font-size:13.5px;">No matching agents.</div>';
        document.getElementById('stageEl').innerHTML = '<div class="stage-inner" style="color:var(--text-3); padding-top:40px;">Try clearing your search or switching pillar tabs.</div>';
        return;
      }
      if (!list.some(a => a.id === state.selectedId)) {
        state.selectedId = list[0].id;
      }
      roster.innerHTML = list.map(ag => `
        <div class="roster-item ${ag.id === state.selectedId ? 'selected' : ''}" onclick="selectAgent('${esc(ag.id)}')">
          <div class="roster-top">
            <span class="roster-name">${esc(ag.name)}</span>
            ${ag.is_deployed ? '<span class="live-pill">Live</span>' : '<span class="draft-pill">Catalog</span>'}
          </div>
          <div class="roster-sub">${esc(ag.sub_pillar)} · ${esc(ag.persona)}</div>
        </div>
      `).join('');
      renderDetail();
    }

    function renderDetail() {
      const stage = document.getElementById('stageEl');
      const ag = AGENTS.find(a => a.id === state.selectedId);
      if (!ag) return;

      const prompts = state.indTab === 'core'
        ? (ag.prompts || [])
        : ((ag.industry_prompts || {})[state.indTab] || []);

      const pillsHtml = INDUSTRIES.map(ind => `
        <button type="button" class="ind-pill ${state.indTab === ind.key ? 'active' : ''}" onclick="setIndTab('${ind.key}')">
          ${esc(ind.label)}
        </button>
      `).join('');

      const promptsHtml = prompts.map((p, i) => `
        <div class="prompt-item">
          <div class="prompt-top">
            <span class="prompt-tag">${i + 1}. ${esc(p.tag)}</span>
            <button type="button" class="copy-btn" onclick="copyPrompt('${esc(ag.id)}', '${esc(state.indTab)}', ${i}, this)">Copy</button>
          </div>
          <div class="prompt-body">${esc(p.text)}</div>
        </div>
      `).join('');

      const connectorsHtml = (ag.connectors || []).map(c => `
        <div class="arch-item">
          <strong>${esc(c[0])}</strong>
          ${esc(c[1])}
        </div>
      `).join('');

      stage.innerHTML = `
        <div class="stage-inner">
          <section class="hero">
            <div class="hero-meta">
              <span>${esc(ag.pillar_title)}</span>
              <span>·</span>
              <span>${esc(ag.sub_pillar)}</span>
              ${ag.is_deployed ? '<span class="live-pill">Live on Gemini Enterprise</span>' : '<span class="draft-pill">Not Live Yet</span>'}
            </div>
            <h1 class="hero-title">${esc(ag.name)}</h1>
            <p class="hero-sub">Built for <strong>${esc(ag.persona)}</strong> · Benchmark: <strong>${esc(ag.roi_badge)}</strong></p>
            <div class="hero-actions">
              ${ag.ge_url ? `<a href="${esc(ag.ge_url)}" target="_blank" rel="noopener" class="btn btn-live">✨ Open Live Agent in Gemini Enterprise ↗</a>` : ''}
              <button type="button" class="btn" onclick="copyOnePager('${esc(ag.id)}', this)">📄 Copy One-Pager</button>
              <button type="button" class="btn" onclick="window.print()">🖨️ Print / PDF</button>
              <a href="index.html#agent/${esc(ag.id)}" target="_blank" rel="noopener" class="btn">Portal View ↗</a>
            </div>
          </section>

          <section class="summary-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
            <div class="summary-card">
              <div class="summary-label">What It Solves</div>
              <div class="summary-text">${esc(ag.solution)}</div>
            </div>
            <div class="summary-card">
              <div class="summary-label">Expected Outcome</div>
              <div class="summary-text">${esc(ag.outcome)}</div>
            </div>
          </section>

          <section class="card">
            <div class="card-head">
              <div class="card-title">Prompts by Industry</div>
              <span style="font-size:12.5px; color:var(--text-3);">Click Copy and paste into Gemini Enterprise</span>
            </div>
            <div class="ind-pills">${pillsHtml}</div>
            <div class="prompt-list">${promptsHtml}</div>
          </section>

          <details class="arch-box">
            <summary>
              <span>How It Works, Connected Systems &amp; BigQuery Data (4.96M+ Lakehouse Rows)</span>
              <span style="font-size:12px; color:var(--text-3);">Expand ▾</span>
            </summary>
            <div class="arch-grid">
              <div class="arch-item">
                <strong>Reasoning &amp; Optimization Engine</strong>
                ${esc(ag.solver_stack)}
              </div>
              <div class="arch-item">
                <strong>Governed Enterprise Write-Back</strong>
                ${esc(ag.api_writeback)}
              </div>
              ${connectorsHtml}
            </div>
          </details>
        </div>
      `;
    }

    window.addEventListener('DOMContentLoaded', () => {
      let saved = 'light';
      try {
        const s = localStorage.getItem('sc_playbook_theme');
        if (s === 'dark' || s === 'light') saved = s;
      } catch (e) {}
      applyTheme(saved);
      const hashId = (window.location.hash || '').replace(/^#(?:agent-)?/, '').trim();
      if (hashId && AGENTS.some(a => a.id === hashId)) {
        state.selectedId = hashId;
      }
      render();
    });
  </script>
</body>
</html>"""

    return (
        template.replace("__AGENTS_JSON__", agents_json)
        .replace("__DEPLOYED_COUNT__", str(deployed_count))
        .replace("__TOTAL_COUNT__", str(total_count))
        .replace("__CATALOG_ONLY_COUNT__", str(catalog_only_count))
        .replace("__HIDE_CATALOG_FILTER__", "display:none;" if catalog_only_count == 0 else "")
    )
