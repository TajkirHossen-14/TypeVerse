/* TypeVerse — chart.js
   Canvas WPM-over-time graph. One data point per elapsed second,
   smooth curve, gradient fill, theme-aware. Also exports a tiny
   sparkline painter reused by History cards and the PNG report. */

function accentColor() {
  const styles = getComputedStyle(document.body);
  return styles.getPropertyValue('--accent').trim() || '#2AA3D9';
}
function softColor() {
  return getComputedStyle(document.body).getPropertyValue('--ink-soft').trim() || '#888';
}

function hexToRgba(hex, a) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

/* Catmull-Rom smooth path through points */
function smoothPath(ctx, pts) {
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    ctx.bezierCurveTo(c1x, c1y, c2x, c2y, p2.x, p2.y);
  }
}

/**
 * Draw the live WPM chart onto `canvas` from `samples` (array of wpm numbers,
 * one per second). No-ops below 3 points (caller hides the wrap until then).
 */
export function drawWpmChart(canvas, samples) {
  if (!canvas || samples.length < 3) return;
  const dpr = window.devicePixelRatio || 1;
  const cssW = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  const cssH = 160;
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssW, cssH);

  const pad = { l: 34, r: 10, t: 12, b: 20 };
  const w = cssW - pad.l - pad.r;
  const h = cssH - pad.t - pad.b;
  const maxWpm = Math.max(40, Math.ceil(Math.max(...samples) / 20) * 20);

  const accent = accentColor();
  const soft = softColor();

  // gridlines + y labels
  ctx.strokeStyle = hexToRgba(accent.startsWith('#') ? accent : '#2AA3D9', 0.12);
  ctx.fillStyle = soft;
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = (maxWpm / steps) * i;
    const y = pad.t + h - (v / maxWpm) * h;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(pad.l + w, y);
    ctx.stroke();
    ctx.fillText(String(Math.round(v)), pad.l - 6, y + 3);
  }

  const pts = samples.map((v, i) => ({
    x: pad.l + (i / (samples.length - 1)) * w,
    y: pad.t + h - (Math.min(v, maxWpm) / maxWpm) * h,
  }));

  // gradient fill under the curve
  const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + h);
  const accentHex = accent.startsWith('#') ? accent : '#2AA3D9';
  grad.addColorStop(0, hexToRgba(accentHex, 0.28));
  grad.addColorStop(1, hexToRgba(accentHex, 0.02));
  ctx.beginPath();
  smoothPath(ctx, pts);
  ctx.lineTo(pts[pts.length - 1].x, pad.t + h);
  ctx.lineTo(pts[0].x, pad.t + h);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // the line itself
  ctx.beginPath();
  smoothPath(ctx, pts);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // last-point dot
  const last = pts[pts.length - 1];
  ctx.beginPath();
  ctx.arc(last.x, last.y, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = accentHex;
  ctx.fill();

  // x label
  ctx.textAlign = 'center';
  ctx.fillStyle = soft;
  ctx.fillText(`${samples.length}s`, pad.l + w, cssH - 6);
}

/**
 * Tiny sparkline (History cards, PNG report). Returns nothing; paints canvas.
 * `values` = wpm numbers in chronological order.
 */
export function drawSparkline(canvas, values, { width = 90, height = 30, color = null } = {}) {
  if (!canvas || values.length === 0) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const col = color || accentColor();
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = Math.max(1, max - min);
  const pts = values.map((v, i) => ({
    x: values.length === 1 ? width / 2 : 3 + (i / (values.length - 1)) * (width - 6),
    y: height - 4 - ((v - min) / span) * (height - 8),
  }));
  ctx.beginPath();
  if (pts.length === 1) {
    ctx.arc(pts[0].x, pts[0].y, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    return;
  }
  smoothPath(ctx, pts);
  ctx.strokeStyle = col;
  ctx.lineWidth = 1.8;
  ctx.lineJoin = 'round';
  ctx.stroke();
}
