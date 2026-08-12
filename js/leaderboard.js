/* TypeVerse — leaderboard.js
   Everyone / Developers tabs; dev tab has per-language sub-tabs generated
   from the SINGLE LANGUAGES config. Skeleton-loading placeholder is shown
   for ~250ms before the real rows swap in. */

import { LANGUAGES, langById } from './content.js';
import { storageGet, storageSet } from './stats.js';

const LB_KEY = 'tv_leaderboard';

/* board shape: { general: [entry], dev: { [langId]: [entry] } }
   entry: { name, wpm, acc, ts } */
function getBoard() {
  const b = storageGet(LB_KEY, null);
  return b && typeof b === 'object'
    ? { general: b.general || [], dev: b.dev || {} }
    : { general: [], dev: {} };
}

export function addScore({ mode, langId, name, wpm, acc }) {
  const board = getBoard();
  const entry = { name, wpm: Math.round(wpm), acc: Math.round(acc * 10) / 10, ts: Date.now() };
  if (mode === 'dev') {
    const list = board.dev[langId] || [];
    list.push(entry);
    list.sort((a, b) => b.wpm - a.wpm);
    board.dev[langId] = list.slice(0, 10);
  } else {
    board.general.push(entry);
    board.general.sort((a, b) => b.wpm - a.wpm);
    board.general = board.general.slice(0, 10);
  }
  storageSet(LB_KEY, board);
}

/* ---------- rendering ---------- */

let currentAud = 'general';
let currentLang = LANGUAGES[0].id;
let skeletonTimer = null;

function skeletonHTML() {
  let rows = '';
  for (let i = 0; i < 5; i++) {
    rows += `<div class="skeleton-row">
      <span class="skeleton-bar skeleton-bar--rank"></span>
      <span class="skeleton-bar skeleton-bar--name"></span>
      <span class="skeleton-bar skeleton-bar--num"></span>
      <span class="skeleton-bar skeleton-bar--num"></span>
    </div>`;
  }
  return rows;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function tableHTML(list, emptyLabel) {
  if (!list.length) {
    return `<div class="lb-empty">
      <span class="lb-empty__glyph">\u2328</span>
      <p><strong>No scores yet${emptyLabel ? ` for ${esc(emptyLabel)}` : ''}.</strong></p>
      <p>Finish a test and save your score to claim the top spot.</p>
    </div>`;
  }
  const rows = list.map((e, i) => {
    const rank = i + 1;
    const medal = rank <= 3 ? ` lb-rank--${rank}` : '';
    const date = new Date(e.ts).toLocaleDateString();
    return `<tr>
      <td><span class="lb-rank${medal}">${rank}</span></td>
      <td>${esc(e.name)}</td>
      <td class="lb-wpm">${e.wpm}</td>
      <td>${e.acc}%</td>
      <td>${date}</td>
    </tr>`;
  }).join('');
  return `<table class="lb-table">
    <thead><tr><th>Rank</th><th>Name</th><th>WPM</th><th>Accuracy</th><th>Date</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function renderRows(wrap) {
  const board = getBoard();
  if (currentAud === 'dev') {
    const lang = langById(currentLang);
    wrap.innerHTML = tableHTML(board.dev[currentLang] || [], lang ? lang.label : '');
  } else {
    wrap.innerHTML = tableHTML(board.general, '');
  }
}

/** Show skeleton briefly, then the real rows. Called on every view/tab switch. */
export function refreshBoard() {
  const wrap = document.getElementById('lb-table-wrap');
  if (!wrap) return;
  clearTimeout(skeletonTimer);
  wrap.innerHTML = skeletonHTML();
  skeletonTimer = setTimeout(() => renderRows(wrap), 250);
}

function renderLangTabs() {
  const tabs = document.getElementById('lb-lang-tabs');
  tabs.textContent = '';
  for (const lang of LANGUAGES) {
    const btn = document.createElement('button');
    btn.className = 'lang-btn' + (lang.id === currentLang ? ' is-active' : '');
    btn.dataset.lbLang = lang.id;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', lang.id === currentLang ? 'true' : 'false');
    btn.style.setProperty('--lang-accent', lang.accent);
    const dot = document.createElement('span');
    dot.className = 'lang-btn__dot';
    btn.appendChild(dot);
    btn.appendChild(document.createTextNode(lang.label));
    tabs.appendChild(btn);
  }
}

/** One-time wiring. Both audience tabs + delegated language sub-tabs. */
export function initLeaderboard() {
  const audTabs = document.getElementById('lb-audience-tabs');
  const langTabs = document.getElementById('lb-lang-tabs');
  renderLangTabs();

  // delegation: works for BOTH audience buttons
  audTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lb-aud]');
    if (!btn) return;
    currentAud = btn.dataset.lbAud;
    for (const b of audTabs.querySelectorAll('.seg__btn')) {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    }
    langTabs.hidden = currentAud !== 'dev';
    refreshBoard();
  });

  // delegation: all 13 language sub-tabs share one listener
  langTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lb-lang]');
    if (!btn) return;
    currentLang = btn.dataset.lbLang;
    for (const b of langTabs.querySelectorAll('.lang-btn')) {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    }
    refreshBoard();
  });
}

/** Jump straight to the tab matching the finished test (used from Results). */
export function focusBoard(mode, langId) {
  currentAud = mode === 'dev' ? 'dev' : 'general';
  if (mode === 'dev' && langId) currentLang = langId;
  const audTabs = document.getElementById('lb-audience-tabs');
  for (const b of audTabs.querySelectorAll('[data-lb-aud]')) {
    const active = b.dataset.lbAud === currentAud;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-selected', active ? 'true' : 'false');
  }
  document.getElementById('lb-lang-tabs').hidden = currentAud !== 'dev';
  renderLangTabs();
  refreshBoard();
}
