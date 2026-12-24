import {
  PROCESSES,
  ROAST_MODIFIERS,
  BEAN_STATE_MODIFIERS,
  DRIPPER_MODIFIERS,
  ZP6_V60_FLOOR,
  ZP6_DECAF_FLOOR,
  PAPER_BRAKE_LADDER
} from './data/processes.js?fix=1';
import { WIKI_CARDS } from './data/wiki.js?fix=1';

function loadPref(key, allowed, fallback) {
  try {
    const val = window.localStorage.getItem(`cc_${key}`);
    return allowed.includes(val) ? val : fallback;
  } catch {
    return fallback;
  }
}

function savePref(key, val) {
  try {
    window.localStorage.setItem(`cc_${key}`, val);
  } catch {
    // ignore storage errors in private/offline contexts
  }
}

const state = {
  coffeeIndex: 0,
  // Roast is bean-specific and starts cleanly on Light so temperatures never look unexpectedly shifted
  roast: 'light',
  dripper: loadPref('dripper', ['neo', 'classic'], 'neo'),
  beanState: loadPref('beanState', ['frozen', 'fresh'], 'frozen'),
  plan: 'a',
  testClickInt: 56,
  procFilter: 'all',
  wikiFilter: 'all',
  timerSeconds: 0,
  timerRunning: false,
  timerInterval: null
};

function parseTimeRange(str) {
  const m = str.match(/(\d+):(\d+)\s*[–-]\s*(\d+):(\d+)/);
  if (!m) return { minSec: 120, maxSec: 145 };
  return {
    minSec: parseInt(m[1], 10) * 60 + parseInt(m[2], 10),
    maxSec: parseInt(m[3], 10) * 60 + parseInt(m[4], 10)
  };
}

function formatTime(sec) {
  const sTot = Math.max(0, Math.round(sec));
  const m = Math.floor(sTot / 60);
  const s = sTot % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function computeSetup(procObj, planKey, roastKey, dripperKey, beanStateKey) {
  const base = planKey === 'a' ? procObj.planA : procObj.planB;
  const rMod = ROAST_MODIFIERS[roastKey];
  const dMod = DRIPPER_MODIFIERS[dripperKey];
  const bMod = BEAN_STATE_MODIFIERS[beanStateKey];

  // Grind: Neo may go slightly finer (-0.2), NEVER below activeFloor (4.0 standard V60, 3.8 Decaf only)
  const activeFloor = procObj.floorOverride || ZP6_V60_FLOOR;
  const isDecafFloor = activeFloor === ZP6_DECAF_FLOOR;
  const rawCenter = base.baseClick + rMod.clickDelta + dMod.clickDelta + bMod.clickDelta;
  const rawMin = rawCenter - base.spread;
  const floorApplied = rawMin < activeFloor;

  const minClick = Math.max(activeFloor, rawMin);
  const maxClick = Math.min(90, Math.max(minClick + 4, rawCenter + base.spread));
  const centerClick = Math.round((minClick + maxClick) / 2);

  // Temperature (unchanged baseTemp +/- 1 °C + roast delta)
  const tempCenter = Math.max(78, Math.min(96, base.baseTemp + rMod.tempDelta));
  const tempMin = tempCenter - 1;
  const tempMax = tempCenter + 1;

  // Pour mode & ratio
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

  // Target time adjustment for Hario V60 Neo & Frozen beans
  const baseRange = parseTimeRange(base.time);
  const rawTimeDelta = dMod.timeDeltaSec + bMod.timeDeltaSec;
  const physMinFloor = isTwoPour ? 75 : 90;
  const targetMinSec = Math.max(physMinFloor, baseRange.minSec + rawTimeDelta);
  const targetMaxSec = Math.max(targetMinSec + 18, baseRange.maxSec + rawTimeDelta);
  const timeStr = `${formatTime(targetMinSec)}–${formatTime(targetMaxSec)}`;

  const timeRefStr = rawTimeDelta < 0
    ? `Basis: ${base.time} (${rawTimeDelta} s)`
    : "Klassik-Referenz";

  const nextSlowerPaper = PAPER_BRAKE_LADDER[base.paper] || "Cafec T-92 (TH-1)";
  const showShortTimeCourage = rawTimeDelta < 0 || targetMinSec <= 115;

  let baseRefStr;
  if (isDecafFloor) {
    baseRefStr = dripperKey === 'neo'
      ? "Neo (−0.2) • Decaf-Range inkl. 3.8–3.9"
      : "Decaf-Range inkl. 3.8–3.9 • gröber ebenfalls top";
  } else if (floorApplied) {
    baseRefStr = "V60-Floor aktiv: ≥ 4.0 (40 Klicks) • nicht feiner gehen";
  } else if (dripperKey === 'neo') {
    baseRefStr = "Neo: −0.2 Klicks feiner (aber nie unter 4.0)";
  } else {
    baseRefStr = "Klassik V60 • Sweetspot ≥ 4.0";
  }

  return {
    ...base,
    centerClick,
    minClick,
    maxClick,
    floorApplied,
    isDecafFloor,
    clicksStr: `${(minClick / 10).toFixed(1)} – ${(maxClick / 10).toFixed(1)}`,
    micronsStr: `${(minClick * 22).toLocaleString('de-DE')} – ${(maxClick * 22).toLocaleString('de-DE')} µm`,
    baseRefStr,
    tempStr: `${tempMin}–${tempMax} °C`,
    pourBadge,
    isTwoPour,
    ratio,
    targetWater,
    bypassWater,
    targetMinSec,
    targetMaxSec,
    time: timeStr,
    timeRefStr,
    nextSlowerPaper,
    showShortTimeCourage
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

  const floorBadge = document.getElementById('hero-floor-badge');
  if (floorBadge) {
    if (data.floorApplied) {
      floorBadge.textContent = data.isDecafFloor ? '⚠ Decaf-Floor ≥ 3.8 aktiv' : '⚠ V60-Floor ≥ 4.0 aktiv';
      floorBadge.style.display = 'inline-flex';
    } else {
      floorBadge.style.display = 'none';
    }
  }

  state.testClickInt = data.centerClick;
  renderTestClick();

  document.getElementById('hero-temp').textContent = data.tempStr;
  document.getElementById('hero-ratio').textContent = data.ratio;
  document.getElementById('hero-time').textContent = data.time;
  document.getElementById('hero-time-ref').textContent = data.timeRefStr;
  document.getElementById('hero-rationale').textContent = `${proc.originInsight} ${data.rationale}`;
  document.getElementById('hero-setup-box').innerHTML = data.setup;

  const courageBox = document.getElementById('hero-courage-box');
  if (courageBox) {
    if (data.showShortTimeCourage) {
      courageBox.style.display = 'block';
      courageBox.innerHTML = `<strong>✦ Schnellerer Brew = besseres Ergebnis (${data.time}):</strong> Mit dem V60 Neo kannst du etwas feiner gehen (−0.2 Klicks), aber bei regulärem V60 nicht unter <strong>4.0</strong>. Der schnellere Durchlauf ist kein Fehler, sondern belohnt mit mehr Klarheit, saubererer Sensorik und besserem Geschmack in der Tasse. Falls dir Körper fehlt: erst <strong>${data.nextSlowerPaper}</strong> probieren.`;
    } else {
      courageBox.style.display = 'none';
    }
  }

  updateTimerCue();
}

function renderTestClick() {
  document.getElementById('live-click-val').textContent = (state.testClickInt / 10).toFixed(1);
  document.getElementById('live-click-um').textContent = `${(state.testClickInt * 22).toLocaleString('de-DE')} µm`;

  const warnEl = document.getElementById('live-click-warning');
  if (!warnEl) return;

  const proc = PROCESSES[state.coffeeIndex];
  const data = computeSetup(proc, state.plan, state.roast, state.dripper, state.beanState);
  const isDecafProfile = proc.floorOverride === ZP6_DECAF_FLOOR;

  if (isDecafProfile) {
    if (state.testClickInt < ZP6_DECAF_FLOOR) {
      warnEl.className = 'click-warn-bar is-danger';
      warnEl.innerHTML = `✕ <strong>Unter Decaf-Untergrenze (&lt; 3.8 / 38 Klicks)!</strong> Auch bei Decaf wird es im V60 darunter meist zu dicht/backig. (OXO/AeroPress bleiben unberührt.)`;
    } else if (state.testClickInt < ZP6_V60_FLOOR) {
      warnEl.className = 'click-warn-bar is-info';
      warnEl.innerHTML = `ℹ <strong>Decaf-Spielraum (3.8–3.9):</strong> Bei Decaf funktionieren 1–2 Klicks feiner oft fantastisch – alternativ gröber (4.2–4.9) für noch mehr Klarheit.`;
    } else {
      warnEl.className = 'click-warn-bar';
      warnEl.textContent = '';
    }
  } else {
    if (state.testClickInt < ZP6_V60_FLOOR) {
      warnEl.className = 'click-warn-bar is-danger';
      warnEl.innerHTML = `✕ <strong>Unter V60-Untergrenze (&lt; 4.0 / 40 Klicks)!</strong> Mit der ZP6 Special wird der V60 (Klassik &amp; Neo) hier meist zu dicht/backig – kaum Spielraum, außer du willst bewusst ein sehr dichtes Ergebnis. Lieber ≥ 4.0 bleiben &amp; ggf. auf <strong>${data.nextSlowerPaper}</strong> wechseln. (Decaf 3.8–3.9, OXO &amp; AeroPress bleiben unberührt.)`;
    } else {
      warnEl.className = 'click-warn-bar';
      warnEl.textContent = '';
    }
  }
}

function renderOverview() {
  const q = (document.getElementById('proc-search').value || '').toLowerCase().trim();
  const list = document.getElementById('overview-list');
  const strip = document.getElementById('overview-status-strip');

  if (strip) {
    const dLbl = DRIPPER_MODIFIERS[state.dripper].label;
    const bLbl = BEAN_STATE_MODIFIERS[state.beanState].label;
    const rLbl = ROAST_MODIFIERS[state.roast].label;
    strip.innerHTML = `<span>Aktiv: ${rLbl} • ${dLbl} • ${bLbl}</span><span style="color:var(--abacaplus);">V60 ≥ 4.0 (Decaf 3.8)</span>`;
  }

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
            <span style="display:block;font-size:10.5px;color:var(--ink-muted);">${dB.tempStr} • ${dB.time}</span>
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
    hint = "<strong>OXO / Zuppa Zone (2.8–3.3 Klassik, bis 3.6 Lunga):</strong> Für OXO Rapid Brewer &amp; AeroPress Flow-Control ausdrücklich empfohlen (kein V60!).";
  } else if (clicks <= 37) {
    hint = "<strong>OXO Lunga (bis 3.6) &amp; AeroPress (3.6–4.1 empfohlen):</strong> Für OXO &amp; AeroPress absolut empfehlenswert. Für V60 zu fein – dort besser ≥ 4.0 bleiben.";
  } else if (clicks <= 39) {
    hint = "<strong>AeroPress (empfohlen) &amp; Decaf-Spielraum im V60 (3.8–3.9):</strong> Bei Decaf oft fantastisch. Für reguläre V60-Kaffees (Klassik &amp; Neo) unter der <strong>4.0-Grenze</strong> – dort meist zu dicht/backig.";
  } else if (clicks <= 52) {
    hint = "<strong>ZP6 V60 Sweetspot (4.0–5.2):</strong> Ab 40 Klicks sauber, klar &amp; juicy! Gilt für Klassik V60 &amp; V60 Neo (Neo darf etwas feiner, aber nie &lt; 4.0).";
  } else if (clicks <= 64) {
    hint = "<strong>Cafec Abaca+ &amp; T-92 Zone (5.3–6.4):</strong> Natural/Thermal Shock im Abaca+ und Washed (Südamerika &amp; Nordic Light) im Cafec T-92.";
  } else if (clicks <= 74) {
    hint = "<strong>Deep 27 &amp; 30 g V60 Zone (6.5–7.4):</strong> Extra-grob für hohe Kaffeebetten im Cafec Deep 27 (8 g) oder im großen 30 g V60.";
  } else {
    hint = "<strong>Corrupted Cold Brew Zone (7.6–8.8):</strong> 1:10 (100 g : 1.000 ml) mit 69 °C SAMO-Hot Bloom (0–120 s) und 12–24 h Kalt-Immersion.";
  }
  document.getElementById('calc-hint').innerHTML = hint;
}

function updateTimerCue() {
  const data = computeSetup(PROCESSES[state.coffeeIndex], state.plan, state.roast, state.dripper, state.beanState);
  const cueBox = document.getElementById('timer-cue-box');
  const phaseEl = document.getElementById('timer-phase-label');
  const weightEl = document.getElementById('timer-target-weight');

  cueBox.classList.remove('is-sweetspot', 'is-over');

  if (!state.timerRunning && state.timerSeconds === 0) {
    phaseEl.textContent = `Bereit (${data.pourBadge} • Ziel ${data.time})`;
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
    } else if (state.timerSeconds < 68) {
      phaseEl.textContent = "2. Hauptguss ruhig in die Mitte";
      weightEl.textContent = finalTargetStr;
    } else if (state.timerSeconds < data.targetMinSec) {
      phaseEl.textContent = `Drawdown läuft • Ziel: ${data.time}`;
      weightEl.textContent = "Läuft…";
    } else if (state.timerSeconds <= data.targetMaxSec) {
      cueBox.classList.add('is-sweetspot');
      phaseEl.textContent = "✓ Optimal-Fenster! (Schnell = klar & lecker)";
      weightEl.textContent = "Fertig?";
    } else {
      cueBox.classList.add('is-over');
      phaseEl.textContent = "Über Zielzeit (nächstes Mal gröber/schneller)";
      weightEl.textContent = "Abnehmen!";
    }
  } else {
    if (state.timerSeconds < 30) {
      phaseEl.textContent = "1. Bloom (kein Swirl!)";
      weightEl.textContent = "→ 45 g";
    } else if (state.timerSeconds < 60) {
      phaseEl.textContent = "2. Bloom (CO₂ lösen)";
      weightEl.textContent = "→ 90 g";
    } else if (state.timerSeconds < 84) {
      phaseEl.textContent = "3. Hauptguss zügig (10 ml/s)";
      weightEl.textContent = finalTargetStr;
    } else if (state.timerSeconds < data.targetMinSec) {
      phaseEl.textContent = `Drawdown läuft • Ziel: ${data.time}`;
      weightEl.textContent = "Läuft…";
    } else if (state.timerSeconds <= data.targetMaxSec) {
      cueBox.classList.add('is-sweetspot');
      phaseEl.textContent = "✓ Optimal-Fenster! (Schnell = klar & lecker)";
      weightEl.textContent = "Fertig?";
    } else {
      cueBox.classList.add('is-over');
      phaseEl.textContent = "Über Zielzeit (nächstes Mal gröber/schneller)";
      weightEl.textContent = "Abnehmen!";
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

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
  document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#0B0914' : '#F5F2FB');
}

function bindEvents() {
  const selectEl = document.getElementById('bean-select');
  selectEl.innerHTML = PROCESSES.map((p, idx) => `<option value="${idx}">${p.name}</option>`).join('');
  selectEl.value = "0";
  selectEl.addEventListener('change', e => {
    state.coffeeIndex = parseInt(e.target.value, 10) || 0;
    renderDecider();
  });

  ['ultralight', 'light', 'medium', 'dark'].forEach(r => {
    document.getElementById(`roast-${r}`).addEventListener('click', () => {
      state.roast = r;
      renderDecider();
      renderOverview();
    });
  });

  ['neo', 'classic'].forEach(d => {
    document.getElementById(`dripper-${d}`).addEventListener('click', () => {
      state.dripper = d;
      savePref('dripper', d);
      renderDecider();
      renderOverview();
    });
  });

  ['frozen', 'fresh'].forEach(b => {
    document.getElementById(`beanstate-${b}`).addEventListener('click', () => {
      state.beanState = b;
      savePref('beanState', b);
      renderDecider();
      renderOverview();
    });
  });

  document.getElementById('btn-plan-a').addEventListener('click', () => {
    state.plan = 'a';
    renderDecider();
  });
  document.getElementById('btn-plan-b').addEventListener('click', () => {
    state.plan = 'b';
    renderDecider();
  });

  document.getElementById('step-minus').addEventListener('click', () => {
    state.testClickInt = Math.max(30, state.testClickInt - 1);
    renderTestClick();
  });
  document.getElementById('step-plus').addEventListener('click', () => {
    state.testClickInt = Math.min(95, state.testClickInt + 1);
    renderTestClick();
  });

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

  document.getElementById('calc-slider').addEventListener('input', e => updateCalc(e.target.value));

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    savePref('theme', next);
    applyTheme(next);
  });

  document.getElementById('share-btn').addEventListener('click', () => {
    const proc = PROCESSES[state.coffeeIndex];
    const d = computeSetup(proc, state.plan, state.roast, state.dripper, state.beanState);
    const pageUrl = window.location.href;
    const text = `Corrupted Coffee • ${proc.name} [${ROAST_MODIFIERS[state.roast].label} | ${DRIPPER_MODIFIERS[state.dripper].label} | ${BEAN_STATE_MODIFIERS[state.beanState].label}]: ${d.paper} @ ZP6 ${d.clicksStr} (${d.micronsStr}), ${d.tempStr}, ${d.pourBadge}, Ziel ${d.time}`;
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
  const savedTheme = loadPref('theme', ['dark', 'light'], 'dark');
  applyTheme(savedTheme);
  bindEvents();
  renderDecider();
  renderOverview();
  renderWiki();
  updateCalc(50);
});
