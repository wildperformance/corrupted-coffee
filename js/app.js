import {
  PROCESSES,
  ROAST_MODIFIERS,
  BEAN_STATE_MODIFIERS,
  DRIPPER_MODIFIERS
} from './data/processes.js';
import { WIKI_CARDS } from './data/wiki.js';

const state = {
  coffeeIndex: 0,
  roast: 'light',
  dripper: 'neo',     // Default calibrated for Hario V60 Neo
  beanState: 'frozen', // Default calibrated for frozen beans (-18 °C)
  plan: 'a',
  testClickInt: 51,
  procFilter: 'all',
  wikiFilter: 'all',
  timerSeconds: 0,
  timerRunning: false,
  timerInterval: null
};

function computeSetup(procObj, planKey, roastKey, dripperKey, beanStateKey) {
  const base = planKey === 'a' ? procObj.planA : procObj.planB;
  const rMod = ROAST_MODIFIERS[roastKey];
  const dMod = DRIPPER_MODIFIERS[dripperKey];
  const bMod = BEAN_STATE_MODIFIERS[beanStateKey];

  const totalClickDelta = rMod.clickDelta + dMod.clickDelta + bMod.clickDelta;
  const centerClick = Math.max(22, Math.min(90, base.baseClick + totalClickDelta));
  const minClick = Math.max(22, centerClick - base.spread);
  const maxClick = Math.min(90, centerClick + base.spread);

  const tempCenter = Math.max(78, Math.min(96, base.baseTemp + rMod.tempDelta));
  const tempMin = tempCenter - 1;
  const tempMax = tempCenter + 1;

  let pourBadge = base.isTwoPour ? "2-Pour" : "3-Pour";
  let isTwoPour = base.isTwoPour;
  let ratio = base.ratio;
  let targetWater = base.targetWater || 225;
  let bypassWater = base.bypassWater || 0;

  if (roastKey === 'dark') {
    pourBadge = "2-Pour";
    isTwoPour = true;
    if (ratio.startsWith("1:15")) {
      ratio = "1:14 (210g)";
      targetWater = 210;
    }
  }

  const baseMin = (base.baseClick + rMod.clickDelta - base.spread) / 10;
  const baseMax = (base.baseClick + rMod.clickDelta + base.spread) / 10;
  const hardwareOffset = dMod.clickDelta + bMod.clickDelta;

  return {
    ...base,
    centerClick,
    clicksStr: `${(minClick / 10).toFixed(1)} – ${(maxClick / 10).toFixed(1)}`,
    micronsStr: `${(minClick * 22).toLocaleString('de-DE')} – ${(maxClick * 22).toLocaleString('de-DE')} µm`,
    baseRefStr: `Basis-V60: ${baseMin.toFixed(1)}–${baseMax.toFixed(1)} (${hardwareOffset >= 0 ? '+' : ''}${(hardwareOffset / 10).toFixed(1)} Korrektur)`,
    tempStr: `${tempMin}–${tempMax} °C`,
    pourBadge,
    isTwoPour,
    ratio,
    targetWater,
    bypassWater
  };
}

function renderDecider() {
  const proc = PROCESSES[state.coffeeIndex];
  const data = computeSetup(proc, state.plan, state.roast, state.dripper, state.beanState);

  const selectEl = document.getElementById('bean-select');
  if (selectEl.value !== String(state.coffeeIndex)) {
    selectEl.value = String(state.coffeeIndex);
  }
  document.getElementById('coffee-counter').textContent = `${state.coffeeIndex + 1} / ${PROCESSES.length}`;

  // Sync segmented control states cleanly
  ['ultralight', 'light', 'medium', 'dark'].forEach(r => {
    document.getElementById(`roast-${r}`).classList.toggle('active', r === state.roast);
  });
  ['neo', 'classic'].forEach(d => {
    document.getElementById(`dripper-${d}`).classList.toggle('active', d === state.dripper);
  });
  ['frozen', 'fresh'].forEach(b => {
    document.getElementById(`beanstate-${b}`).classList.toggle('active', b === state.beanState);
  });

  document.getElementById('btn-plan-a').className = 'plan-btn' + (state.plan === 'a' ? ' active-a' : '');
  document.getElementById('btn-plan-b').className = 'plan-btn' + (state.plan === 'b' ? ' active-b' : '');

  const card = document.getElementById('hero-card');
  const rescueBanner = document.getElementById('rescue-banner');
  if (state.plan === 'b') {
    card.classList.add('is-plan-b');
    rescueBanner.style.display = 'flex';
    rescueBanner.innerHTML = `<span>⚡</span><span>${data.trigger}</span>`;
  } else {
    card.classList.remove('is-plan-b');
    rescueBanner.style.display = 'none';
  }

  document.getElementById('hero-origin-bar').innerHTML = `
    <span class="origin-tag">📍 ${proc.origin}</span>
  `;

  const paperEl = document.getElementById('hero-paper');
  paperEl.textContent = data.paper;
  paperEl.className = `paper-tag-lg ${data.tagClass}`;

  document.getElementById('hero-pour-badge').textContent = data.pourBadge;
  document.getElementById('hero-clicks').textContent = data.clicksStr;
  document.getElementById('hero-microns').textContent = data.micronsStr;
  document.getElementById('hero-offset-note').textContent = data.baseRefStr;

  state.testClickInt = data.centerClick;
  renderTestClick();

  document.getElementById('hero-temp').textContent = data.tempStr;
  document.getElementById('hero-ratio').textContent = data.ratio;
  document.getElementById('hero-time').textContent = data.time;
  document.getElementById('hero-rationale').textContent = `${proc.originInsight} ${data.rationale}`;
  document.getElementById('hero-setup-box').innerHTML = data.setup;

  updateTimerCue();
}

function renderTestClick() {
  document.getElementById('live-click-val').textContent = (state.testClickInt / 10).toFixed(1);
  document.getElementById('live-click-um').textContent = `${(state.testClickInt * 22).toLocaleString('de-DE')} µm`;
}

function renderOverview() {
  const q = (document.getElementById('proc-search').value || '').toLowerCase().trim();
  const list = document.getElementById('overview-list');

  const filtered = PROCESSES.map((p, idx) => ({ ...p, idx })).filter(p => {
    const matchCat = state.procFilter === 'all' || p.cat === state.procFilter;
    const hay = `${p.name} ${p.origin} ${p.originInsight} ${p.planA.paper}`.toLowerCase();
    return matchCat && (!q || hay.includes(q));
  });

  list.innerHTML = filtered.map(p => {
    const dA = computeSetup(p, 'a', state.roast, state.dripper, state.beanState);
    const dB = computeSetup(p, 'b', state.roast, state.dripper, state.beanState);
    return `
      <article class="proc-card" data-open-idx="${p.idx}">
        <div class="proc-head">
          <div class="proc-title">${p.name}</div>
          <span class="pour-badge" style="font-size:10px;padding:3px 7px;">${dA.tempStr}</span>
        </div>
        <span class="proc-origin">${p.origin}</span>
        <div class="ov-row">
          <div class="ov-box">
            <small>✦ Plan A (${dA.paper.replace('Cafec ', '')})</small>
            <strong style="font-family:'JetBrains Mono',monospace;font-size:13px;">${dA.clicksStr}</strong>
            <span style="display:block;font-size:10.5px;color:var(--ink-muted);">${dA.pourBadge} • ${dA.time}</span>
          </div>
          <div class="ov-box plan-b">
            <small>⚡ Plan B (${dB.paper.replace('Cafec ', '')})</small>
            <strong style="font-family:'JetBrains Mono',monospace;font-size:13px;">${dB.clicksStr}</strong>
            <span style="display:block;font-size:10.5px;color:var(--ink-muted);">${dB.tempStr} • ${dB.pourBadge}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderWiki() {
  const q = (document.getElementById('wiki-search').value || '').toLowerCase().trim();
  const list = document.getElementById('wiki-list');

  const filtered = WIKI_CARDS.filter(w => {
    const matchCat = state.wikiFilter === 'all' || w.cat === state.wikiFilter;
    const hay = `${w.title} ${w.sub} ${w.bullets.join(' ')} ${w.tip}`.toLowerCase();
    return matchCat && (!q || hay.includes(q));
  });

  list.innerHTML = filtered.map((w, i) => `
    <article class="wiki-card ${i === 0 && !q ? 'open' : ''}" id="wiki-${w.id}">
      <div class="wiki-header" data-toggle-wiki="${w.id}">
        <div>
          <span class="wiki-badge">${w.badge}</span>
          <div class="wiki-title">${w.title}</div>
          <div class="wiki-sub">${w.sub}</div>
        </div>
        <svg class="wiki-arrow" style="transition:transform 0.18s;flex-shrink:0;color:var(--violet-bright);" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
      <div class="wiki-body">
        ${(w.svgs || []).map(svg => `<div class="wiki-graphic">${svg}</div>`).join('')}
        <div class="wiki-metrics">
          ${w.metrics.map(m => `<div class="wm-box"><span>${m.lbl}</span><strong>${m.val}</strong></div>`).join('')}
        </div>
        <ul class="wiki-list">
          ${w.bullets.map(b => `<li>${b}</li>`).join('')}
        </ul>
        <div class="setup-box">${w.tip}</div>
      </div>
    </article>
  `).join('');
}

function updateCalc(val) {
  const clicks = parseInt(val, 10);
  document.getElementById('calc-setting').textContent = (clicks / 10).toFixed(1);
  document.getElementById('calc-microns').textContent = `${(clicks * 22).toLocaleString('de-DE')} µm`;

  let hint = "";
  if (clicks <= 34) {
    hint = "<strong>Zuppa / Soup Zone (2.8–3.3):</strong> OXO Rapid Brewer oder AeroPress Flow-Control (22 g : 85 ml Klassik / 220 ml Lunga).";
  } else if (clicks <= 41) {
    hint = "<strong>AeroPress & High-Flow V60 Neo (3.6–4.1):</strong> 15 g AeroPress (45 s Bloom & Slow Press) oder kenianische/äthiopische Lots im V60 Neo.";
  } else if (clicks <= 52) {
    hint = "<strong>Cafec Abaca & V60 Neo Sweetspot (4.2–5.2):</strong> Anaerobic, Double Lactic Honey, Osmotic Dehydration, Co-Ferment & Decaf im Abaca / V60 Neo.";
  } else if (clicks <= 64) {
    hint = "<strong>Cafec Abaca+ & T-92 Zone (5.3–6.4):</strong> Natural/Thermal Shock im Abaca+ und Washed (Südamerika & Nordic Light) im Cafec T-92.";
  } else if (clicks <= 74) {
    hint = "<strong>Deep 27 & 30 g V60 Zone (6.5–7.4):</strong> Extra-grob für hohe Kaffeebetten im Cafec Deep 27 (8 g) oder im großen 30 g V60.";
  } else {
    hint = "<strong>Corrupted Cold Brew Zone (7.6–8.8):</strong> 1:10 (100 g : 1.000 ml) mit 69 °C SAMO-Hot Bloom (0–120 s) und 12–24 h Kalt-Immersion.";
  }
  document.getElementById('calc-hint').innerHTML = hint;
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function updateTimerCue() {
  const data = computeSetup(PROCESSES[state.coffeeIndex], state.plan, state.roast, state.dripper, state.beanState);
  const phaseEl = document.getElementById('timer-phase-label');
  const weightEl = document.getElementById('timer-target-weight');

  if (!state.timerRunning && state.timerSeconds === 0) {
    phaseEl.textContent = `Bereit (${data.pourBadge} • ${data.tempStr})`;
    weightEl.textContent = "0 g";
    return;
  }

  const finalTargetStr = data.bypassWater > 0
    ? `→ ${data.targetWater} g (+${data.bypassWater} g)`
    : `→ ${data.targetWater} g`;

  if (data.isTwoPour) {
    if (state.timerSeconds < 30) {
      phaseEl.textContent = "1. Bloom (1× sanft, kein Swirl)";
      weightEl.textContent = "→ 45 g";
    } else if (state.timerSeconds < 115) {
      phaseEl.textContent = "2. Hauptguss ruhig in die Mitte";
      weightEl.textContent = finalTargetStr;
    } else {
      phaseEl.textContent = `Drawdown läuft • Ziel: ${data.time}`;
      weightEl.textContent = "Fertig!";
    }
  } else {
    if (state.timerSeconds < 30) {
      phaseEl.textContent = "1. Bloom (kein Swirl!)";
      weightEl.textContent = "→ 45 g";
    } else if (state.timerSeconds < 60) {
      phaseEl.textContent = "2. Bloom (CO₂ lösen)";
      weightEl.textContent = "→ 90 g";
    } else if (state.timerSeconds < 135) {
      phaseEl.textContent = "3. Hauptguss zügig (10 ml/s)";
      weightEl.textContent = finalTargetStr;
    } else {
      phaseEl.textContent = `Drawdown läuft • Ziel: ${data.time}`;
      weightEl.textContent = "Fertig!";
    }
  }
}

function switchTab(tab) {
  document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  document.getElementById(`view-${tab}`).classList.add('active');
  document.getElementById(`nav-${tab}`).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function bindEvents() {
  const selectEl = document.getElementById('bean-select');
  selectEl.innerHTML = PROCESSES.map((p, idx) => `<option value="${idx}">${p.name}</option>`).join('');
  selectEl.value = "0";
  selectEl.addEventListener('change', e => {
    state.coffeeIndex = parseInt(e.target.value, 10) || 0;
    renderDecider();
  });

  // Roast switches
  ['ultralight', 'light', 'medium', 'dark'].forEach(r => {
    document.getElementById(`roast-${r}`).addEventListener('click', () => {
      state.roast = r;
      renderDecider();
      renderOverview();
    });
  });

  // Dripper switches (Hario V60 Neo vs Classic V60)
  ['neo', 'classic'].forEach(d => {
    document.getElementById(`dripper-${d}`).addEventListener('click', () => {
      state.dripper = d;
      renderDecider();
      renderOverview();
    });
  });

  // Bean state switches (Frozen vs Room Temp)
  ['frozen', 'fresh'].forEach(b => {
    document.getElementById(`beanstate-${b}`).addEventListener('click', () => {
      state.beanState = b;
      renderDecider();
      renderOverview();
    });
  });

  // Plan A / Plan B
  document.getElementById('btn-plan-a').addEventListener('click', () => {
    state.plan = 'a';
    renderDecider();
  });
  document.getElementById('btn-plan-b').addEventListener('click', () => {
    state.plan = 'b';
    renderDecider();
  });

  // Click Stepper
  document.getElementById('step-minus').addEventListener('click', () => {
    state.testClickInt = Math.max(20, state.testClickInt - 1);
    renderTestClick();
  });
  document.getElementById('step-plus').addEventListener('click', () => {
    state.testClickInt = Math.min(95, state.testClickInt + 1);
    renderTestClick();
  });

  // Live Timer
  document.getElementById('timer-start-btn').addEventListener('click', () => {
    const btn = document.getElementById('timer-start-btn');
    if (state.timerRunning) {
      clearInterval(state.timerInterval);
      state.timerRunning = false;
      btn.textContent = "Weiter";
    } else {
      state.timerRunning = true;
      btn.textContent = "Pause";
      updateTimerCue();
      state.timerInterval = setInterval(() => {
        state.timerSeconds++;
        document.getElementById('timer-display').textContent = formatTime(state.timerSeconds);
        updateTimerCue();
      }, 1000);
    }
  });

  document.getElementById('timer-reset-btn').addEventListener('click', () => {
    clearInterval(state.timerInterval);
    state.timerRunning = false;
    state.timerSeconds = 0;
    document.getElementById('timer-display').textContent = "0:00";
    document.getElementById('timer-start-btn').textContent = "Start";
    updateTimerCue();
  });

  // Tab 2 Search & Filters (Event Delegation)
  document.getElementById('proc-search').addEventListener('input', renderOverview);
  document.getElementById('overview-filters').addEventListener('click', e => {
    const btn = e.target.closest('.q-pill');
    if (!btn) return;
    state.procFilter = btn.dataset.cat;
    document.querySelectorAll('#overview-filters .q-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderOverview();
  });
  document.getElementById('overview-list').addEventListener('click', e => {
    const card = e.target.closest('.proc-card');
    if (!card) return;
    state.coffeeIndex = parseInt(card.dataset.openIdx, 10) || 0;
    state.plan = 'a';
    renderDecider();
    switchTab('decider');
  });

  // Tab 3 Search, Filters & Accordion (Event Delegation)
  document.getElementById('wiki-search').addEventListener('input', renderWiki);
  document.getElementById('wiki-filters').addEventListener('click', e => {
    const btn = e.target.closest('.q-pill');
    if (!btn) return;
    state.wikiFilter = btn.dataset.cat;
    document.querySelectorAll('#wiki-filters .q-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderWiki();
  });
  document.getElementById('wiki-list').addEventListener('click', e => {
    const header = e.target.closest('.wiki-header');
    if (!header) return;
    const targetCard = document.getElementById(`wiki-${header.dataset.toggleWiki}`);
    if (targetCard) targetCard.classList.toggle('open');
  });

  // Tab 4 Calculator
  document.getElementById('calc-slider').addEventListener('input', e => updateCalc(e.target.value));

  // Bottom Navigation
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Theme Toggle
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    document.getElementById('theme-icon').textContent = next === 'dark' ? '☀️' : '🌙';
    document.querySelector('meta[name="theme-color"]').setAttribute('content', next === 'dark' ? '#0B0914' : '#F5F2FB');
  });

  // Share Button
  document.getElementById('share-btn').addEventListener('click', () => {
    const proc = PROCESSES[state.coffeeIndex];
    const d = computeSetup(proc, state.plan, state.roast, state.dripper, state.beanState);
    const pageUrl = window.location.href;
    const text = `Corrupted Coffee • ${proc.name} [${ROAST_MODIFIERS[state.roast].label} | ${DRIPPER_MODIFIERS[state.dripper].label}]: ${d.paper} @ ZP6 ${d.clicksStr} (${d.micronsStr}), ${d.tempStr}, ${d.pourBadge}`;
    if (navigator.share) {
      navigator.share({ title: 'Corrupted Coffee', text, url: pageUrl }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(`${text}\n${pageUrl}`).then(() => {
        alert('Setup & Link in Zwischenablage kopiert:\n' + text);
      });
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  bindEvents();
  renderDecider();
  renderOverview();
  renderWiki();
  updateCalc(50);
});
