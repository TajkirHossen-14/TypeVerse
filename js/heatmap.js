/* TypeVerse — heatmap.js
   HTML/CSS keyboards:
   1. renderHeatmap() — Results keyboard colored by per-key error frequency.
   2. renderFingerDiagram() — Tips keyboard with home-row + finger colors.
   Shared row layout so both look identical in structure. */

export const KB_ROWS = [
  ['`','1','2','3','4','5','6','7','8','9','0','-','='],
  ['q','w','e','r','t','y','u','i','o','p','[',']','\\'],
  ['a','s','d','f','g','h','j','k','l',';','\''],
  ['z','x','c','v','b','n','m',',','.','/'],
];

const HOME_ROW = new Set(['a','s','d','f','j','k','l',';']);

/* finger assignment per key (left pinky ... right pinky) */
const FINGERS = {
  '`':'lp','1':'lp','q':'lp','a':'lp','z':'lp',
  '2':'lr','w':'lr','s':'lr','x':'lr',
  '3':'lm','e':'lm','d':'lm','c':'lm',
  '4':'li','5':'li','r':'li','t':'li','f':'li','g':'li','v':'li','b':'li',
  '6':'ri','7':'ri','y':'ri','u':'ri','h':'ri','j':'ri','n':'ri','m':'ri',
  '8':'rm','i':'rm','k':'rm',',':'rm',
  '9':'rr','o':'rr','l':'rr','.':'rr',
  '0':'rp','-':'rp','=':'rp','p':'rp','[':'rp',']':'rp','\\':'rp',';':'rp','\'':'rp','/':'rp',
};

const FINGER_NAMES = {
  lp: 'Left pinky', lr: 'Left ring', lm: 'Left middle', li: 'Left index',
  ri: 'Right index', rm: 'Right middle', rr: 'Right ring', rp: 'Right pinky',
};

function heatTier(count) {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4; // 10+ = deep red
}

function keyLabel(k) {
  if (k === 'space') return 'SPACE';
  if (k === 'enter') return '\u21B5';
  return k;
}

/**
 * Render the Results heatmap into `container` from keyErrors {char: count}.
 * Returns the top weak keys [{key, count}] (max 3).
 */
export function renderHeatmap(container, keyErrors) {
  container.textContent = '';
  const frag = document.createDocumentFragment();

  const makeKey = (k, extraClass = '') => {
    const el = document.createElement('span');
    el.className = 'kb-key' + (extraClass ? ' ' + extraClass : '');
    el.textContent = keyLabel(k);
    const count = keyErrors[k] || 0;
    const tier = heatTier(count);
    if (tier > 0) el.classList.add(`kb-key--heat${tier}`);
    if (count > 0) el.dataset.count = String(count);
    return el;
  };

  KB_ROWS.forEach((row, i) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'kb-row';
    for (const k of row) rowEl.appendChild(makeKey(k));
    // Enter sits at the right end of the home row, like a real keyboard
    if (i === 2) rowEl.appendChild(makeKey('enter', 'kb-key--wide'));
    frag.appendChild(rowEl);
  });
  // bottom row shaped like a real keyboard: modifiers + long blank spacebar
  const bottom = document.createElement('div');
  bottom.className = 'kb-row kb-row--bottom';
  const mod = (label) => {
    const el = document.createElement('span');
    el.className = 'kb-key kb-key--mod';
    el.textContent = label;
    return el;
  };
  bottom.appendChild(mod('ctrl'));
  bottom.appendChild(mod('alt'));
  const space = makeKey('space', 'kb-key--spacebar');
  space.textContent = '';                    // blank, like a real spacebar
  space.setAttribute('aria-label', 'Space bar');
  bottom.appendChild(space);
  bottom.appendChild(mod('alt'));
  bottom.appendChild(mod('ctrl'));
  frag.appendChild(bottom);

  container.appendChild(frag);

  return Object.entries(keyErrors)
    .filter(([, c]) => c > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([key, count]) => ({ key: keyLabel(key) === '\u21B5' ? 'Enter' : keyLabel(key), count }));
}

/**
 * Render the Tips finger diagram (home row highlighted, finger-group tints,
 * hover tooltips naming the finger) into `container`.
 */
export function renderFingerDiagram(container) {
  container.textContent = '';
  const frag = document.createDocumentFragment();

  for (const row of KB_ROWS) {
    const rowEl = document.createElement('div');
    rowEl.className = 'kb-row';
    for (const k of row) {
      const el = document.createElement('span');
      const fg = FINGERS[k];
      el.className = 'kb-key' + (fg ? ` fg-${fg}` : '');
      if (HOME_ROW.has(k)) el.classList.add('kb-key--home');
      el.textContent = k;
      if (fg) el.dataset.finger = FINGER_NAMES[fg] + (HOME_ROW.has(k) ? ' · home' : '');
      rowEl.appendChild(el);
    }
    frag.appendChild(rowEl);
  }
  // bottom row shaped like a real keyboard: modifiers + long blank spacebar
  const bottom = document.createElement('div');
  bottom.className = 'kb-row kb-row--bottom';
  const side = (label) => {
    const el = document.createElement('span');
    el.className = 'kb-key kb-key--mod';
    el.textContent = label;
    return el;
  };
  bottom.appendChild(side('ctrl'));
  bottom.appendChild(side('alt'));
  const space = document.createElement('span');
  space.className = 'kb-key kb-key--spacebar';
  space.setAttribute('aria-label', 'Space bar');
  space.dataset.finger = 'Thumbs · home';
  bottom.appendChild(space);
  bottom.appendChild(side('alt'));
  bottom.appendChild(side('ctrl'));
  frag.appendChild(bottom);

  // legend
  const legend = document.createElement('div');
  legend.className = 'finger-legend';
  const swatches = {
    lp: '#B3402E', lr: '#D9A93C', lm: '#2E8B57', li: '#3EA6B8',
    ri: '#5B7FE8', rm: '#7C5CFF', rr: '#9B4F96', rp: '#FF5C93',
  };
  for (const [fg, name] of Object.entries(FINGER_NAMES)) {
    const s = document.createElement('span');
    const i = document.createElement('i');
    i.style.background = swatches[fg];
    s.appendChild(i);
    s.appendChild(document.createTextNode(name));
    legend.appendChild(s);
  }
  frag.appendChild(legend);

  container.appendChild(frag);
}
