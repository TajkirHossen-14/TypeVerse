/* TypeVerse — app.js
   Orchestrator: views, navbar, hamburger drawer, theme, landing split,
   test configuration, engine wiring, live stats (rAF display + 1s sampling),
   results overlay, settings, special modes, shortcuts, exports. */

import { LANGUAGES, langById, generateWords, generateQuote, generateParagraph, generateSnippet } from './content.js';
import { TypingEngine } from './engine.js';
import { TestTimer } from './timer.js';
import {
  computeWPM, computeAccuracy, ratingFor, bestKeyFor, getBest, setBest,
  formatClock, formatDuration, storageGet, storageSet,
} from './stats.js';
import { drawWpmChart } from './chart.js';
import { renderHeatmap } from './heatmap.js';
import { initLeaderboard, refreshBoard, focusBoard, addScore } from './leaderboard.js';
import { addSession, renderHistory, exportCSV, exportPNG, exportPrint } from './history.js';
import { initTips, refreshTips } from './tips.js';
import { setSoundEnabled, ensureAudio, playClick, playError, playComplete, playPersonalBest } from './sound.js';

/* =====================================================================
   State
   ===================================================================== */
const SETTINGS_KEY = 'tv_settings';

const state = {
  mode: null,                 // null | 'general' | 'dev'
  view: 'landing',
  // general config
  testType: 'words',          // words | time | quotes | paragraphs
  wordCount: 25,
  timeLimit: 30,
  difficulty: 'medium',
  // dev config
  langId: 'javascript',
  // special modes
  settings: { sound: false, rage: false, zen: false, sudden: false },
  customText: null,
  // per-test runtime
  currentText: '',
  samples: [],                // wpm per second
  accLocked: 100,             // accuracy never recovers upward
  finished: false,
  lastResult: null,
};

const $ = id => document.getElementById(id);

/* =====================================================================
   Toast
   ===================================================================== */
let toastTimer = null;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 1800);
}

/* =====================================================================
   Theme
   ===================================================================== */
function applyTheme(theme) {
  document.body.dataset.theme = theme;
  // icon reflects the CURRENT theme: sun when light, moon when dark.
  // NOTE: these are SVG elements — the `hidden` IDL property only exists on
  // HTMLElement, so we must toggle the attribute itself.
  $('icon-sun').toggleAttribute('hidden', theme !== 'light');
  $('icon-moon').toggleAttribute('hidden', theme !== 'dark');
  $('drawer-icon-sun').toggleAttribute('hidden', theme !== 'light');
  $('drawer-icon-moon').toggleAttribute('hidden', theme !== 'dark');
  storageSet('tv_theme', theme);
  engine.refreshCaret();
}
function toggleTheme() {
  applyTheme(document.body.dataset.theme === 'light' ? 'dark' : 'light');
}

/* =====================================================================
   Views
   ===================================================================== */
function switchView(id) {
  state.view = id;
  document.body.dataset.view = id;
  for (const v of document.querySelectorAll('.view')) {
    v.classList.toggle('view--active', v.id === `view-${id}`);
  }
  for (const link of document.querySelectorAll('.nav-link')) {
    link.classList.toggle('is-active', link.dataset.nav === id);
  }
  closeDrawer();
  if (id === 'leaderboard') refreshBoard();
  if (id === 'history') renderHistory();
  if (id === 'tips') refreshTips();
  if (id === 'test') focusTyping();
}

function goToNav(id) {
  if (id === 'test' && state.mode === null) { switchView('landing'); return; }
  switchView(id);
}

/* =====================================================================
   Navbar / hamburger drawer
   ===================================================================== */
function openDrawer() {
  $('mobile-drawer').hidden = false;
  $('drawer-backdrop').hidden = false;
  const btn = $('hamburger-btn');
  btn.setAttribute('aria-expanded', 'true');
  btn.setAttribute('aria-label', 'Close menu');
  requestAnimationFrame(() => {
    $('mobile-drawer').classList.add('is-open');
    $('drawer-backdrop').classList.add('is-open');
  });
}
function closeDrawer() {
  const drawer = $('mobile-drawer');
  if (drawer.hidden) return;
  const btn = $('hamburger-btn');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', 'Open menu');
  drawer.classList.remove('is-open');
  $('drawer-backdrop').classList.remove('is-open');
  setTimeout(() => { drawer.hidden = true; $('drawer-backdrop').hidden = true; }, 260);
}
function toggleDrawer() {
  $('mobile-drawer').hidden ? openDrawer() : closeDrawer();
}

function updateModeBadge() {
  const badge = $('mode-badge');
  if (state.mode === null) { badge.hidden = true; return; }
  badge.hidden = false;
  if (state.mode === 'dev') {
    const lang = langById(state.langId);
    badge.textContent = `DEV · ${lang ? lang.label.toUpperCase() : ''}`;
  } else {
    badge.textContent = 'EVERYONE';
  }
}

/* =====================================================================
   Landing
   ===================================================================== */
function resetLanding() {
  const split = $('landing-split');
  split.classList.remove('is-choosing');
  for (const half of split.querySelectorAll('.landing-half')) half.classList.remove('is-picked');
}

function pickMode(mode, halfEl) {
  const split = $('landing-split');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const commit = () => {
    state.mode = mode;
    applyTheme(mode === 'dev' ? 'dark' : 'light');
    $('config-general').hidden = mode !== 'general';
    $('config-dev').hidden = mode !== 'dev';
    updateModeBadge();
    switchView('test');
    newTest();
    resetLanding();
  };
  if (reduced) { commit(); return; }
  split.classList.add('is-choosing');
  halfEl.classList.add('is-picked');
  setTimeout(commit, 430);
}

/* =====================================================================
   Test content generation
   ===================================================================== */
function generateText() {
  if (state.customText) return state.customText;
  if (state.mode === 'dev') return generateSnippet(state.langId);
  switch (state.testType) {
    case 'time': return generateWords(state.difficulty, 220);
    case 'quotes': return generateQuote();
    case 'paragraphs': return generateParagraph();
    default: return generateWords(state.difficulty, state.wordCount);
  }
}

function isTimeMode() {
  return state.customText ? true : (state.mode === 'general' && state.testType === 'time');
}

function isCodeMode() {
  return state.mode === 'dev' && !state.customText;
}

/* =====================================================================
   Engine + timer + live stats
   ===================================================================== */
const engine = new TypingEngine({
  display: $('text-display'),
  scroller: $('typing-scroll'),
  caret: $('caret'),
  onStart: handleTestStart,
  onKey: handleKeyResult,
  onFinish: handleTestFinish,
});

const timer = new TestTimer({
  onTick: handleSecondTick,
  onExpire: () => engine.finish('time'),
});

let rafId = null;
let sampledWpm = 0; // updated once per second, displayed via rAF

function handleTestStart() {
  timer.reset(isTimeMode() ? state.timeLimit : null);
  timer.start();
  state.samples = [];
  state.accLocked = 100;
  startRaf();
}

function handleKeyResult(correct) {
  if (correct) playClick();
  else {
    playError();
    if (state.settings.sudden) { engine.finish('sudden'); return; }
    if (state.settings.rage) {
      toast('Rage Mode: restart!');
      restartTest(true);
    }
  }
}

function handleSecondTick(sec, elapsedMs) {
  const snap = engine.snapshot();
  sampledWpm = computeWPM(snap.correctChars, elapsedMs);
  state.samples.push(Math.round(sampledWpm * 10) / 10);
  // accuracy never recovers upward
  const acc = computeAccuracy(snap.typedCorrect, snap.typedTotal);
  if (acc < state.accLocked) state.accLocked = acc;
  // chart appears at >=3 points
  if (state.samples.length >= 3) {
    $('chart-wrap').hidden = false;
    drawWpmChart($('wpm-chart'), state.samples);
  }
}

function startRaf() {
  cancelAnimationFrame(rafId);
  const loop = () => {
    if (engine.state === 'running') {
      const snap = engine.snapshot();
      $('stat-wpm').textContent = String(Math.round(sampledWpm));
      $('stat-acc').textContent = `${Math.round(state.accLocked)}%`;
      $('stat-timer').textContent = formatClock(timer.displayMs());
      $('stat-errors').textContent = String(snap.errors);
      $('stat-streak').textContent = String(snap.streak);
      rafId = requestAnimationFrame(loop);
    }
  };
  rafId = requestAnimationFrame(loop);
}

function resetLiveStats() {
  sampledWpm = 0;
  $('stat-wpm').textContent = '0';
  $('stat-acc').textContent = '100%';
  $('stat-timer').textContent = isTimeMode() ? formatClock(state.timeLimit * 1000) : '0:00';
  $('stat-errors').textContent = '0';
  $('stat-streak').textContent = '0';
}

/* =====================================================================
   Test lifecycle
   ===================================================================== */
function loadTest(text) {
  state.currentText = text;
  state.finished = false;
  timer.stop();
  timer.reset(isTimeMode() ? state.timeLimit : null);
  cancelAnimationFrame(rafId);
  state.samples = [];
  state.accLocked = 100;
  engine.load(text, { code: isCodeMode(), langId: state.langId });
  $('chart-wrap').hidden = true;
  $('live-stats').classList.toggle('is-zen', state.settings.zen);
  resetLiveStats();
  // language accent on the typing box (dev)
  const box = $('typing-box');
  const lang = langById(state.langId);
  box.style.setProperty('--lang-accent', state.mode === 'dev' && lang ? lang.accent : '');
  focusTyping();
}

function newTest() { loadTest(generateText()); }
function restartTest(silent = false) {
  loadTest(state.currentText);
  if (!silent) focusTyping();
}

function focusTyping() {
  // ghost input receives keystrokes (needed for mobile keyboards)
  const gi = $('ghost-input');
  if (state.view === 'test') {
    gi.value = '';
    gi.focus({ preventScroll: true });
    $('focus-overlay').hidden = true;
  }
}

function handleTestFinish(reason) {
  if (state.finished) return;
  state.finished = true;
  timer.stop();
  cancelAnimationFrame(rafId);

  const elapsed = Math.max(500, timer.elapsedMs());
  const snap = engine.snapshot();
  const wpm = computeWPM(snap.correctChars, elapsed);
  const acc = Math.min(state.accLocked, computeAccuracy(snap.typedCorrect, snap.typedTotal));

  const bKey = bestKeyFor(state.mode, state.langId);
  const prevBest = getBest(bKey);
  const isNewBest = prevBest === null ? wpm > 0 : wpm > prevBest;
  if (isNewBest && wpm > 0) setBest(bKey, Math.round(wpm * 10) / 10);

  if (isNewBest && wpm > 0) playPersonalBest();
  else playComplete();

  state.lastResult = {
    wpm, acc, errors: snap.errors, maxStreak: snap.maxStreak,
    totalChars: snap.totalChars, elapsed, reason,
    keyErrors: snap.keyErrors, isNewBest: isNewBest && wpm > 0, prevBest,
    samples: state.samples.slice(),
  };

  // auto-save to history (no name required)
  addSession({
    ts: Date.now(),
    mode: state.mode,
    langId: state.mode === 'dev' ? state.langId : null,
    diff: state.mode === 'general' ? state.difficulty : null,
    testType: state.customText ? 'custom' : (state.mode === 'dev' ? 'code' : state.testType),
    wpm: Math.round(wpm * 10) / 10,
    acc: Math.round(acc * 10) / 10,
    errors: snap.errors,
    durationMs: Math.round(elapsed),
    samples: state.samples.slice(-30),
  });

  showResults();
}

/* =====================================================================
   Results overlay
   ===================================================================== */
let countUpRaf = null;

function showResults() {
  const r = state.lastResult;
  const overlay = $('results-overlay');
  overlay.hidden = false;

  const lang = langById(state.langId);
  $('results-context').textContent = state.mode === 'dev'
    ? `Developer · ${lang ? lang.label : ''}${r.reason === 'sudden' ? ' · sudden death' : r.reason === 'time' ? ' · time up' : ''}`
    : `Everyone · ${state.customText ? 'Custom' : state.testType} · ${state.difficulty}${r.reason === 'sudden' ? ' · sudden death' : ''}`;

  // count-up WPM
  const wpmEl = $('res-wpm');
  const target = Math.round(r.wpm);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  cancelAnimationFrame(countUpRaf);
  if (reduced) {
    wpmEl.textContent = String(target);
  } else {
    const t0 = performance.now();
    const dur = 900;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      wpmEl.textContent = String(Math.round(target * eased));
      if (p < 1) countUpRaf = requestAnimationFrame(step);
    };
    countUpRaf = requestAnimationFrame(step);
  }

  // rating (+ god mode shimmer, reserved for >150)
  const rating = ratingFor(r.wpm);
  const ratingEl = $('res-rating');
  ratingEl.textContent = rating;
  ratingEl.classList.toggle('results-rating--god', rating === 'God Mode');

  // personal best line
  const pb = $('pb-line');
  pb.classList.toggle('is-newbest', r.isNewBest);
  if (r.isNewBest) {
    pb.textContent = r.prevBest !== null
      ? `\u2605 New Personal Best! Previous: ${Math.round(r.prevBest)} WPM`
      : '\u2605 New Personal Best!';
  } else {
    pb.textContent = r.prevBest !== null ? `Your best: ${Math.round(r.prevBest)} WPM` : '';
  }

  $('res-acc').textContent = `${Math.round(r.acc)}%`;
  $('res-errors').textContent = String(r.errors);
  $('res-streak').textContent = String(r.maxStreak);
  $('res-chars').textContent = String(r.totalChars);
  $('res-time').textContent = formatDuration(r.elapsed);

  // heatmap + weakest keys
  const weak = renderHeatmap($('heatmap'), r.keyErrors);
  $('weak-keys').innerHTML = weak.length
    ? `Weakest keys: ${weak.map(w => `<strong>${w.key}</strong> (${w.count})`).join(', ')}`
    : 'No errors — flawless run.';

  $('save-name').value = storageGet('tv_name', '');
  $('save-btn').disabled = false;
  $('save-btn').textContent = 'Save Score';
}

function closeResults() {
  $('results-overlay').hidden = true;
  cancelAnimationFrame(countUpRaf);
}

function copyResult() {
  const r = state.lastResult;
  if (!r) return;
  const lang = langById(state.langId);
  const ctx = state.mode === 'dev' ? `Developer/${lang ? lang.label : ''}` : `Everyone/${state.testType}/${state.difficulty}`;
  const line = `TypeVerse — ${Math.round(r.wpm)} WPM · ${Math.round(r.acc)}% acc · ${r.errors} errors · ${formatDuration(r.elapsed)} · ${ctx} · ${ratingFor(r.wpm)}`;
  const done = () => toast('Copied!');
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(line).then(done).catch(() => fallbackCopy(line, done));
  } else {
    fallbackCopy(line, done);
  }
}
function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); done(); } catch { toast('Copy failed'); }
  ta.remove();
}

/* =====================================================================
   Settings
   ===================================================================== */
function openSettings() {
  $('settings-panel').hidden = false;
  $('settings-backdrop').hidden = false;
  $('settings-btn').setAttribute('aria-expanded', 'true');
}
function closeSettings() {
  $('settings-panel').hidden = true;
  $('settings-backdrop').hidden = true;
  $('settings-btn').setAttribute('aria-expanded', 'false');
}
function toggleSettings() {
  $('settings-panel').hidden ? openSettings() : closeSettings();
}

function persistSettings() { storageSet(SETTINGS_KEY, state.settings); }

function applyCustomText(raw) {
  const text = raw.replace(/\r\n/g, '\n').trim();
  if (!text) { toast('Paste some text first'); return; }
  state.customText = text.slice(0, 2000);
  $('custom-pill').hidden = false;
  closeSettings();
  if (state.mode === null) state.mode = 'general';
  $('config-general').hidden = state.mode !== 'general';
  $('config-dev').hidden = state.mode !== 'dev';
  updateModeBadge();
  switchView('test');
  newTest();
  toast('Custom text loaded (time mode)');
}
function clearCustomText() {
  state.customText = null;
  $('custom-pill').hidden = true;
  $('custom-text-input').value = '';
  if (state.view === 'test') newTest();
}

/* =====================================================================
   Config controls (general + dev) — all via delegation
   ===================================================================== */
function setActiveIn(container, btn, attr) {
  for (const b of container.querySelectorAll('.seg__btn, .lang-btn')) {
    const active = b === btn;
    b.classList.toggle('is-active', active);
    if (b.hasAttribute('aria-selected') || attr) b.setAttribute('aria-selected', active ? 'true' : 'false');
  }
}

function buildLangStrip() {
  const strip = $('lang-strip');
  strip.textContent = '';
  for (const lang of LANGUAGES) {
    const btn = document.createElement('button');
    btn.className = 'lang-btn' + (lang.id === state.langId ? ' is-active' : '');
    btn.dataset.lang = lang.id;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', lang.id === state.langId ? 'true' : 'false');
    btn.style.setProperty('--lang-accent', lang.accent);
    const dot = document.createElement('span');
    dot.className = 'lang-btn__dot';
    btn.appendChild(dot);
    btn.appendChild(document.createTextNode(lang.label));
    strip.appendChild(btn);
  }
}

/* =====================================================================
   Keyboard input plumbing
   ===================================================================== */
function isTypingContext(e) {
  const t = e.target;
  return t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && t.id !== 'ghost-input'));
}

function handleGlobalKeydown(e) {
  // global shortcuts first
  if (e.key === 'Escape') {
    if (!$('results-overlay').hidden) { closeResults(); return; }
    if (!$('settings-panel').hidden) { closeSettings(); return; }
    if (!$('mobile-drawer').hidden) { closeDrawer(); return; }
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key === '/') { e.preventDefault(); toggleSettings(); return; }
  if ((e.ctrlKey || e.metaKey) && (e.key === 'l' || e.key === 'L')) { e.preventDefault(); switchView('leaderboard'); return; }
  if ((e.ctrlKey || e.metaKey) && (e.key === 'h' || e.key === 'H')) { e.preventDefault(); switchView('history'); return; }
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); if (state.mode) { switchView('test'); newTest(); } return; }

  if (isTypingContext(e)) return; // let form fields behave normally

  // Tab always restarts (never inserts a literal tab)
  if (e.key === 'Tab') {
    e.preventDefault();
    if (state.mode && state.view === 'test') { restartTest(); toast('Restarted'); }
    return;
  }

  // typing input only applies on the test view with an overlay-free screen
  if (state.view !== 'test' || state.mode === null) return;
  if (!$('results-overlay').hidden || !$('settings-panel').hidden) return;

  ensureAudio(); // lazy AudioContext on a real user gesture

  if (e.key === 'Backspace') {
    e.preventDefault();
    engine.backspace();
    return;
  }
  if (e.key === 'Enter') {
    e.preventDefault();
    engine.type('\n');   // meaningful character in code mode
    return;
  }
  if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    engine.type(e.key);  // space included — a real typed character
  }
}

/* =====================================================================
   Wiring — every listener in one auditable place
   ===================================================================== */
function bindEvents() {
  /* navbar */
  $('logo-btn').addEventListener('click', () => {
    state.mode = null;
    state.customText = null;
    $('custom-pill').hidden = true;
    updateModeBadge();
    resetLanding();
    switchView('landing');
  });
  document.querySelector('.navbar__center').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-nav]');
    if (btn) goToNav(btn.dataset.nav);
  });
  $('theme-btn').addEventListener('click', toggleTheme);
  $('settings-btn').addEventListener('click', toggleSettings);

  /* hamburger + drawer */
  $('hamburger-btn').addEventListener('click', toggleDrawer);
  $('drawer-backdrop').addEventListener('click', closeDrawer);
  $('mobile-drawer').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-nav]');
    if (btn) { goToNav(btn.dataset.nav); }
  });
  $('drawer-settings-btn').addEventListener('click', () => { closeDrawer(); openSettings(); });
  $('drawer-theme-btn').addEventListener('click', () => { toggleTheme(); });

  /* landing */
  $('pick-general').addEventListener('click', (e) => pickMode('general', e.currentTarget));
  $('pick-dev').addEventListener('click', (e) => pickMode('dev', e.currentTarget));

  /* general config — delegated per group */
  $('type-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-type]');
    if (!btn) return;
    state.testType = btn.dataset.type;
    setActiveIn($('type-tabs'), btn, true);
    const tiered = state.testType === 'words' || state.testType === 'time';
    $('opt-words').hidden = state.testType !== 'words';
    $('opt-time').hidden = state.testType !== 'time';
    $('difficulty-tabs').hidden = !tiered;
    $('config-divider-1').hidden = !tiered;
    $('config-divider-2').hidden = !tiered;
    newTest();
  });
  $('opt-words').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-words]');
    if (!btn) return;
    state.wordCount = Number(btn.dataset.words);
    setActiveIn($('opt-words'), btn);
    newTest();
  });
  $('opt-time').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-time]');
    if (!btn) return;
    state.timeLimit = Number(btn.dataset.time);
    setActiveIn($('opt-time'), btn);
    newTest();
  });
  $('difficulty-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-diff]');
    if (!btn) return;
    state.difficulty = btn.dataset.diff;
    setActiveIn($('difficulty-tabs'), btn);
    newTest();
  });

  /* dev language strip — one delegated listener for all 13 */
  $('lang-strip').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang]');
    if (!btn) return;
    state.langId = btn.dataset.lang;
    setActiveIn($('lang-strip'), btn, true);
    updateModeBadge();
    newTest();
  });

  /* test actions */
  $('restart-btn').addEventListener('click', () => restartTest());
  $('newtext-btn').addEventListener('click', () => newTest());
  $('typing-box').addEventListener('click', focusTyping);
  $('focus-overlay').addEventListener('click', focusTyping);

  /* ghost input: mobile keyboards type through input events */
  const gi = $('ghost-input');
  gi.addEventListener('input', () => {
    const v = gi.value;
    if (v && state.view === 'test' && state.mode && $('results-overlay').hidden && $('settings-panel').hidden) {
      ensureAudio();
      for (const ch of v) engine.type(ch);
    }
    gi.value = '';
  });
  gi.addEventListener('blur', () => {
    if (state.view === 'test' && state.mode && engine.state !== 'done' && $('results-overlay').hidden && $('settings-panel').hidden) {
      $('focus-overlay').hidden = false;
    }
  });
  gi.addEventListener('focus', () => { $('focus-overlay').hidden = true; });

  /* results overlay */
  $('results-close').addEventListener('click', closeResults);
  $('results-backdrop').addEventListener('click', closeResults);
  $('res-again').addEventListener('click', () => { closeResults(); restartTest(); });
  $('res-new').addEventListener('click', () => { closeResults(); newTest(); });
  $('res-lb').addEventListener('click', () => {
    closeResults();
    focusBoard(state.mode, state.langId);
    switchView('leaderboard');
  });
  $('res-copy').addEventListener('click', copyResult);
  $('save-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('save-name').value.trim() || 'Anonymous';
    storageSet('tv_name', name);
    const r = state.lastResult;
    if (!r) return;
    addScore({ mode: state.mode, langId: state.langId, name, wpm: r.wpm, acc: r.acc });
    $('save-btn').disabled = true;
    $('save-btn').textContent = 'Saved \u2713';
    toast('Score saved to leaderboard');
  });

  /* settings */
  $('settings-close').addEventListener('click', closeSettings);
  $('settings-backdrop').addEventListener('click', closeSettings);
  $('set-sound').addEventListener('change', (e) => {
    state.settings.sound = e.target.checked;
    setSoundEnabled(state.settings.sound);
    if (state.settings.sound) { ensureAudio(); playClick(); }
    persistSettings();
  });
  $('set-rage').addEventListener('change', (e) => { state.settings.rage = e.target.checked; persistSettings(); });
  $('set-zen').addEventListener('change', (e) => {
    state.settings.zen = e.target.checked;
    $('live-stats').classList.toggle('is-zen', state.settings.zen && engine.state !== 'done');
    persistSettings();
  });
  $('set-sudden').addEventListener('change', (e) => { state.settings.sudden = e.target.checked; persistSettings(); });
  $('custom-apply').addEventListener('click', () => applyCustomText($('custom-text-input').value));
  $('custom-clear').addEventListener('click', () => { clearCustomText(); toast('Custom text cleared'); });
  $('custom-pill-clear').addEventListener('click', () => { clearCustomText(); toast('Custom text cleared'); });

  /* history exports */
  $('export-csv').addEventListener('click', () => { if (exportCSV()) toast('CSV downloaded'); });
  $('export-png').addEventListener('click', () => { if (exportPNG()) toast('PNG report downloaded'); });
  $('export-print').addEventListener('click', () => exportPrint());

  /* footer quick links (delegated) */
  const footerNav = document.querySelector('.footer__links');
  if (footerNav) {
    footerNav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-nav]');
      if (btn) { goToNav(btn.dataset.nav); window.scrollTo({ top: 0 }); }
    });
  }

  /* global keys */
  document.addEventListener('keydown', handleGlobalKeydown);

  /* keep caret aligned on resize */
  let resizeT = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => engine.refreshCaret(), 120);
  });
}

/* =====================================================================
   Offline support (service worker + online/offline status)
   ===================================================================== */
function initOffline() {
  window.addEventListener('offline', () => toast('You are offline — TypeVerse still works'));
  window.addEventListener('online', () => toast('Back online'));

  if (!('serviceWorker' in navigator)) return;
  const firstInstall = !navigator.serviceWorker.controller;
  navigator.serviceWorker.register('./sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      if (firstInstall) toast('Offline ready — TypeVerse works without internet');
    })
    .catch(() => { /* offline caching is optional; the app still runs */ });
}

/* =====================================================================
   Init
   ===================================================================== */
function init() {
  // restore settings + theme
  const saved = storageGet(SETTINGS_KEY, null);
  if (saved && typeof saved === 'object') {
    state.settings = { ...state.settings, ...saved };
  }
  $('set-sound').checked = state.settings.sound;
  $('set-rage').checked = state.settings.rage;
  $('set-zen').checked = state.settings.zen;
  $('set-sudden').checked = state.settings.sudden;
  setSoundEnabled(state.settings.sound);

  applyTheme(storageGet('tv_theme', 'light') === 'dark' ? 'dark' : 'light');

  buildLangStrip();
  initLeaderboard();
  initTips();
  renderHistory();
  bindEvents();
  initOffline();
  switchView('landing');
}

init();
