/* TypeVerse — stats.js
   Pure stat math + safe localStorage helpers + personal bests + ratings. */

/* ---------- storage (every call wrapped in try/catch) ---------- */
export function storageGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function storageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/* ---------- math ---------- */
export function computeWPM(correctChars, elapsedMs) {
  if (elapsedMs <= 0) return 0;
  const minutes = elapsedMs / 60000;
  return (correctChars / 5) / minutes;
}

export function computeAccuracy(correctTyped, totalTyped) {
  if (totalTyped === 0) return 100;
  return (correctTyped / totalTyped) * 100;
}

/* ---------- rating scale ---------- */
export const RATINGS = [
  { max: 20, label: 'Beginner' },
  { max: 40, label: 'Learning' },
  { max: 60, label: 'Average' },
  { max: 80, label: 'Good' },
  { max: 100, label: 'Fast' },
  { max: 120, label: 'Pro' },
  { max: 150, label: 'Expert' },
  { max: Infinity, label: 'God Mode' },
];

export function ratingFor(wpm) {
  return RATINGS.find(r => wpm < r.max)?.label ?? 'God Mode';
}

/* ---------- personal bests ----------
   keyed by mode context: 'general' or 'dev:<langId>' */
const BEST_KEY = 'tv_best';

export function bestKeyFor(mode, langId) {
  return mode === 'dev' ? `dev:${langId}` : 'general';
}

export function getBest(key) {
  const map = storageGet(BEST_KEY, {});
  return typeof map[key] === 'number' ? map[key] : null;
}

export function setBest(key, wpm) {
  const map = storageGet(BEST_KEY, {});
  map[key] = wpm;
  storageSet(BEST_KEY, map);
}

export function getOverallBest() {
  const map = storageGet(BEST_KEY, {});
  const values = Object.values(map).filter(v => typeof v === 'number');
  return values.length ? Math.max(...values) : null;
}

/* ---------- formatting ---------- */
export function formatClock(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}

export function formatDuration(ms) {
  const s = ms / 1000;
  return s < 60 ? `${s.toFixed(1)}s` : formatClock(ms);
}

export function relativeTime(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(ts).toLocaleDateString();
}

export function datestamp(d = new Date()) {
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
