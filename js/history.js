/* TypeVerse — history.js
   Session history (auto-saved after every completed test, no name needed),
   history cards with sparklines + trend line, and the three export formats:
   CSV, PNG report card, Print/PDF. All native browser APIs, no libraries. */

import { storageGet, storageSet, relativeTime, datestamp, formatDuration } from './stats.js';
import { drawSparkline } from './chart.js';
import { langById } from './content.js';

const HIST_KEY = 'tv_history';
const MAX_SESSIONS = 10;

/* session: { ts, mode, langId, diff, testType, wpm, acc, errors, durationMs, samples } */

export function getHistory() {
  const h = storageGet(HIST_KEY, []);
  return Array.isArray(h) ? h : [];
}

export function addSession(session) {
  const h = getHistory();
  h.unshift(session);                       // newest first
  storageSet(HIST_KEY, h.slice(0, MAX_SESSIONS));
}

/* ---------- labels ---------- */

function contextLabel(s) {
  if (s.mode === 'dev') {
    const lang = langById(s.langId);
    return lang ? lang.label : 'Code';
  }
  const type = s.testType ? s.testType[0].toUpperCase() + s.testType.slice(1) : 'Words';
  return s.diff ? `${type} · ${s.diff[0].toUpperCase() + s.diff.slice(1)}` : type;
}

/* ---------- rendering ---------- */

export function renderHistory() {
  const wrap = document.getElementById('history-cards');
  const trend = document.getElementById('trend-line');
  const sessions = getHistory();

  updateExportButtons(sessions.length > 0);

  if (!sessions.length) {
    trend.textContent = '';
    wrap.innerHTML = `<div class="history-empty">
      <p><strong>No sessions yet.</strong></p>
      <p>Complete a test — it lands here automatically.</p>
    </div>`;
    return;
  }

  // trend: average of last 5, compared to the 5 before them (or slope of last 5)
  const last5 = sessions.slice(0, 5).map(s => s.wpm);
  const avg5 = last5.reduce((a, b) => a + b, 0) / last5.length;
  let dir = '';
  if (sessions.length >= 2) {
    const older = sessions.slice(1, 6).map(s => s.wpm);
    const avgOlder = older.reduce((a, b) => a + b, 0) / older.length;
    dir = avg5 >= avgOlder + 0.5
      ? ' · <span class="trend-up">improving \u2197</span>'
      : avg5 <= avgOlder - 0.5
        ? ' · <span class="trend-down">declining \u2198</span>'
        : ' · steady \u2192';
  }
  trend.innerHTML = `Last ${last5.length} avg: <strong>${Math.round(avg5)} WPM</strong>${dir}`;

  wrap.textContent = '';
  sessions.forEach((s, i) => {
    const card = document.createElement('article');
    card.className = 'history-card';

    const wpmEl = document.createElement('div');
    wpmEl.className = 'history-card__wpm';
    wpmEl.innerHTML = `${Math.round(s.wpm)}<small>WPM</small>`;

    const badge = document.createElement('span');
    badge.className = 'history-card__badge';
    badge.textContent = (s.mode === 'dev' ? 'DEV · ' : '') + contextLabel(s).toUpperCase();

    const meta = document.createElement('p');
    meta.className = 'history-card__meta';
    meta.textContent = `${Math.round(s.acc)}% acc · ${s.errors} errors · ${relativeTime(s.ts)}`;

    const spark = document.createElement('canvas');
    spark.className = 'history-card__spark';
    spark.setAttribute('aria-hidden', 'true');

    card.appendChild(wpmEl);
    card.appendChild(badge);
    card.appendChild(spark);
    card.appendChild(meta);
    wrap.appendChild(card);

    const samples = Array.isArray(s.samples) && s.samples.length > 1 ? s.samples : [s.wpm, s.wpm];
    drawSparkline(spark, samples, { width: 84, height: 34 });
  });
}

function updateExportButtons(hasData) {
  for (const id of ['export-csv', 'export-png', 'export-print']) {
    const btn = document.getElementById(id);
    if (!btn) continue;
    btn.disabled = !hasData;
    btn.dataset.tip = hasData ? '' : 'Complete a test first';
    if (!hasData) btn.setAttribute('data-tip', 'Complete a test first');
  }
}

/* ---------- exports ---------- */

function download(blobOrUrl, filename) {
  const a = document.createElement('a');
  const isBlob = blobOrUrl instanceof Blob;
  a.href = isBlob ? URL.createObjectURL(blobOrUrl) : blobOrUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (isBlob) setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

export function exportCSV() {
  const sessions = getHistory();
  if (!sessions.length) return false;
  const esc = v => `"${String(v).replace(/"/g, '""')}"`;
  const header = ['Date', 'Mode', 'Language/Difficulty', 'Test Type', 'WPM', 'Accuracy', 'Errors', 'Duration'];
  const rows = sessions.map(s => [
    new Date(s.ts).toISOString(),
    s.mode === 'dev' ? 'Developer' : 'General',
    s.mode === 'dev' ? (langById(s.langId)?.label || s.langId) : (s.diff || '—'),
    s.testType || 'code',
    Math.round(s.wpm),
    `${Math.round(s.acc * 10) / 10}%`,
    s.errors,
    formatDuration(s.durationMs || 0),
  ].map(esc).join(','));
  const csv = [header.map(esc).join(','), ...rows].join('\r\n');
  download(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }), `typeverse-csv-${datestamp()}.csv`);
  return true;
}

export function exportPNG() {
  const sessions = getHistory();
  if (!sessions.length) return false;

  const dark = document.body.dataset.theme === 'dark';
  const W = 900, H = 560, dpr = 2;
  const canvas = document.createElement('canvas');
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const bg = dark ? '#0D1220' : '#EAF6FC';
  const panel = dark ? '#151C2F' : '#FFFFFF';
  const ink = dark ? '#D9E1F2' : '#12303F';
  const soft = dark ? '#7C8AA8' : '#557687';
  const accent = dark ? '#7C5CFF' : '#2AA3D9';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // wordmark
  ctx.fillStyle = accent;
  ctx.font = '700 30px "JetBrains Mono", monospace';
  ctx.fillText('<TypeVerse/>', 48, 66);
  ctx.fillStyle = soft;
  ctx.font = '14px "Sora", sans-serif';
  ctx.fillText(`Progress report · ${datestamp()}`, 48, 92);

  // stats
  const wpms = sessions.map(s => s.wpm);
  const avgWpm = Math.round(wpms.reduce((a, b) => a + b, 0) / wpms.length);
  const bestWpm = Math.round(Math.max(...wpms));
  const avgAcc = Math.round(sessions.reduce((a, s) => a + s.acc, 0) / sessions.length);
  const modeCounts = {};
  for (const s of sessions) {
    const key = s.mode === 'dev' ? (langById(s.langId)?.label || 'Code') : 'General';
    modeCounts[key] = (modeCounts[key] || 0) + 1;
  }
  const topMode = Object.entries(modeCounts).sort((a, b) => b[1] - a[1])[0][0];

  const cells = [
    [String(sessions.length), 'SESSIONS'],
    [String(avgWpm), 'AVG WPM'],
    [String(bestWpm), 'BEST WPM'],
    [`${avgAcc}%`, 'AVG ACCURACY'],
    [topMode, 'MOST PRACTICED'],
  ];
  const cw = (W - 96 - 4 * 16) / 5;
  cells.forEach(([val, label], i) => {
    const x = 48 + i * (cw + 16);
    ctx.fillStyle = panel;
    roundRect(ctx, x, 120, cw, 110, 14);
    ctx.fill();
    ctx.fillStyle = i <= 2 ? accent : ink;
    ctx.font = `700 ${val.length > 8 ? 18 : 30}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(val, x + cw / 2, 178);
    ctx.fillStyle = soft;
    ctx.font = '600 11px "Sora", sans-serif';
    ctx.fillText(label, x + cw / 2, 206);
    ctx.textAlign = 'left';
  });

  // trend line panel (chronological: oldest -> newest)
  ctx.fillStyle = panel;
  roundRect(ctx, 48, 260, W - 96, 230, 14);
  ctx.fill();
  ctx.fillStyle = soft;
  ctx.font = '600 12px "Sora", sans-serif';
  ctx.fillText('WPM TREND (recent sessions)', 72, 292);

  const chrono = sessions.slice().reverse().map(s => s.wpm);
  const px = 72, py = 310, pw = W - 144, ph = 150;
  const maxV = Math.max(...chrono, 40);
  const pts = chrono.map((v, i) => ({
    x: chrono.length === 1 ? px + pw / 2 : px + (i / (chrono.length - 1)) * pw,
    y: py + ph - (v / maxV) * ph,
  }));
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  for (const p of pts) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
  }

  ctx.fillStyle = soft;
  ctx.font = '12px "Sora", sans-serif';
  ctx.fillText('typeverse — keep typing.', 48, H - 30);

  download(canvas.toDataURL('image/png'), `typeverse-report-${datestamp()}.png`);
  return true;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function exportPrint() {
  const sessions = getHistory();
  if (!sessions.length) return false;
  const report = document.getElementById('print-report');
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  const wpms = sessions.map(s => s.wpm);
  const avgWpm = Math.round(wpms.reduce((a, b) => a + b, 0) / wpms.length);
  const bestWpm = Math.round(Math.max(...wpms));
  const avgAcc = Math.round(sessions.reduce((a, s) => a + s.acc, 0) / sessions.length);

  const rows = sessions.map(s => `<tr>
      <td>${new Date(s.ts).toLocaleString()}</td>
      <td>${s.mode === 'dev' ? 'Developer' : 'General'}</td>
      <td>${esc(s.mode === 'dev' ? (langById(s.langId)?.label || s.langId) : (s.diff || '—'))}</td>
      <td>${esc(s.testType || 'code')}</td>
      <td>${Math.round(s.wpm)}</td>
      <td>${Math.round(s.acc)}%</td>
      <td>${s.errors}</td>
      <td>${formatDuration(s.durationMs || 0)}</td>
    </tr>`).join('');

  report.innerHTML = `
    <h1>&lt;TypeVerse/&gt; — Progress Report</h1>
    <p class="pr-sub">typeverse-print-${datestamp()} · ${sessions.length} sessions</p>
    <div class="pr-stats">
      <div><strong>${avgWpm}</strong> avg WPM</div>
      <div><strong>${bestWpm}</strong> best WPM</div>
      <div><strong>${avgAcc}%</strong> avg accuracy</div>
    </div>
    <table>
      <thead><tr><th>Date</th><th>Mode</th><th>Language/Difficulty</th><th>Type</th><th>WPM</th><th>Acc</th><th>Errors</th><th>Duration</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
  window.print();
  return true;
}
