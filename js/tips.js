/* TypeVerse — tips.js
   Tips content, accordion rendering with EVENT DELEGATION (one listener
   per panel container), the finger diagram, and the "Where do you stand"
   WPM scale fed by the same personal-best data Results uses. */

import { renderFingerDiagram } from './heatmap.js';
import { getOverallBest, ratingFor } from './stats.js';

const GENERAL_TIPS = [
  {
    t: 'Posture beats willpower',
    b: `Sit with your feet flat, elbows at roughly 90&deg;, and screen at eye level. Wrists should hover, not rest, while typing. Slouching quietly costs you speed: a collapsed chest shortens your reach and tires your forearms in minutes, not hours.`,
  },
  {
    t: 'Live on the home row',
    b: `Your fingers belong on <code>A S D F</code> and <code>J K L ;</code> &mdash; the little bumps on <code>F</code> and <code>J</code> exist so you can find home without looking. Every keystroke is a short trip out and an immediate return. If a finger lingers away from home, the next reach starts from the wrong place.`,
  },
  {
    t: 'Accuracy first, always',
    b: `Speed is a side effect of accuracy. Practicing at 95%+ accuracy and a comfortable pace builds correct muscle memory; racing at 80% accuracy builds the wrong one, twice as fast. Slow down until errors nearly disappear, then let speed rise on its own.`,
  },
  {
    t: 'Stop looking at the keyboard',
    b: `Peeking feels faster but caps you around 40 WPM forever. Cover your hands with a towel for a week of practice if you must &mdash; the discomfort is temporary, the ceiling it removes is permanent.`,
  },
  {
    t: 'Breaking the speed barrier',
    b: `Everyone plateaus &mdash; commonly near 40, 60, and 80 WPM. To break through, alternate two kinds of practice: short bursts 10&ndash;20% above your comfortable speed (errors allowed), then longer accuracy-focused sessions at your normal pace. The burst stretches you; the accuracy work consolidates it.`,
  },
  {
    t: 'Read ahead of your fingers',
    b: `Fast typists read one or two words ahead of what their hands are typing. This buffer is what makes typing feel smooth instead of reactive. Quotes and paragraphs are better for training this than random words, because real sentences are predictable.`,
  },
  {
    t: 'Short daily sessions win',
    b: `Fifteen focused minutes a day beats a two-hour marathon on Sunday. Typing is motor learning, and motor learning consolidates during sleep. End sessions while you're still fresh &mdash; fatigue practice is error practice.`,
  },
];

const DEV_TIPS = [
  {
    t: 'Touch-typing for code is a different sport',
    b: `Prose is 95% lowercase letters; code is braces, operators, digits and CamelCase. Your weakest fingers (pinkies) carry the heaviest symbols: <code>;</code> <code>'</code> <code>[ ]</code> <code>\\</code> <code>-</code> <code>=</code> and both Shifts. Drill symbol rows on purpose &mdash; they will not fix themselves through prose practice.`,
  },
  {
    t: 'Bracket strategy: type pairs as one gesture',
    b: `Train <code>()</code>, <code>{}</code>, <code>[]</code> and <code>&lt;&gt;</code> as single two-keystroke gestures, not two separate decisions. Your editor may auto-close pairs, but in tests (and in every unfamiliar editor) the habit of firing both halves in rhythm keeps you from stalling mid-expression.`,
  },
  {
    t: 'Use the opposite-hand Shift',
    b: `Capital letters and shifted symbols should always use the Shift key on the opposite hand from the character. <code>{</code> is right-pinky Shift... no &mdash; left hand holds Shift while the right pinky strikes <code>[</code>. One-handed claw-shifting is the single most common source of symbol errors.`,
  },
  {
    t: 'Indentation is rhythm, not noise',
    b: `In TypeVerse, indentation is real typed whitespace &mdash; just like reading code aloud. Treat leading spaces as a drum count before the line begins. Consistent, calm indentation keystrokes stop you from rushing into the first word and fumbling it.`,
  },
  {
    t: 'TypeScript: own the angle brackets',
    b: `Type annotations mean <code>&lt;</code> and <code>&gt;</code> constantly: <code>Array&lt;string&gt;</code>, <code>Promise&lt;T&gt;</code>, <code>Map&lt;K, V&gt;</code>. Both live on shifted comma/period under your right middle and ring fingers. Drill <code>&lt;T&gt;</code> as one rolled gesture &mdash; Shift with the left hand, then a quick two-finger roll.`,
  },
  {
    t: 'Go: minimal punctuation, strict spacing',
    b: `Go removes semicolons and parentheses around conditions, but gofmt makes spacing itself part of the syntax: <code>:=</code> hugs its operands, tabs indent every block, and <code>func (s *Server)</code> has exactly one space in each gap. Type Go slowly once to learn where the spaces are &mdash; they're not decoration, they're the test.`,
  },
  {
    t: 'Rust: befriend & , &lt;&gt; and ::',
    b: `Rust leans on three clusters: <code>&amp;</code> for borrows, <code>&lt;&gt;</code> for generics and lifetimes, and <code>::</code> for paths like <code>std::collections::HashMap</code>. The double-colon deserves its own drill: right pinky holds home on <code>;</code>, so <code>::</code> is Shift+<code>;</code> twice &mdash; practice it until it's one sound, not two.`,
  },
  {
    t: 'C#: verbose is a feature — pace yourself',
    b: `C# spells everything out: <code>PascalCase</code> types, <code>camelCase</code> locals, and ceremony like <code>public async Task&lt;IEnumerable&lt;T&gt;&gt;</code>. Long identifiers punish rushing &mdash; read the whole identifier before your fingers start, and let nested closing braces come down like a staircase: one per line, one per beat.`,
  },
  {
    t: 'Numbers row without looking',
    b: `Array indices, versions, ports, hex colors &mdash; code is full of digits, and reaching for the number row blind is a skill of its own. Anchor on <code>F</code>/<code>J</code>, reach up without moving your wrist, and return home immediately. If digits are your heatmap's red zone, drill the Symbols mode here.`,
  },
];

/* ---------- accordion rendering ---------- */

function accordionHTML(items) {
  return items.map((item, i) => `
    <div class="accordion" data-acc="${i}">
      <button class="accordion__head" aria-expanded="false">
        <span>${item.t}</span>
        <svg class="accordion__chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <div class="accordion__body"><div class="accordion__inner"><p>${item.b}</p></div></div>
    </div>`).join('');
}

/* ONE delegated listener per panel — every accordion works no matter how many render */
function bindAccordion(panel) {
  panel.addEventListener('click', (e) => {
    const head = e.target.closest('.accordion__head');
    if (!head || !panel.contains(head)) return;
    const acc = head.closest('.accordion');
    const open = acc.classList.toggle('is-open');
    head.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

/* ---------- WPM scale ---------- */

const SCALE_MAX = 170;
const MARKS = [20, 40, 60, 80, 100, 120, 150];

function renderScale() {
  const wrap = document.getElementById('wpm-scale');
  const best = getOverallBest();
  const youPos = best !== null ? Math.min(100, (best / SCALE_MAX) * 100) : null;

  const marks = MARKS.map(m => {
    const x = (m / SCALE_MAX) * 100;
    return `<span class="wpm-scale__mark" style="left:${x}%"><b>${m}</b>${ratingFor(m - 1)}</span>`;
  }).join('');

  wrap.innerHTML = `
    <div class="wpm-scale__bar">
      ${youPos !== null ? `<span class="wpm-scale__you" style="left:${youPos}%" title="Your best: ${Math.round(best)} WPM"></span>` : ''}
    </div>
    <div class="wpm-scale__marks">${marks}</div>`;

  const level = document.getElementById('your-level');
  if (best === null) {
    level.innerHTML = `Take a test to see your typing level.`;
  } else {
    level.innerHTML = `Your Level: <strong>${ratingFor(best)}</strong> (${Math.round(best)} WPM personal best)`;
  }
}

/* ---------- init ---------- */

export function initTips() {
  const panelGeneral = document.getElementById('tips-panel-general');
  const panelDev = document.getElementById('tips-panel-dev');
  panelGeneral.innerHTML = accordionHTML(GENERAL_TIPS);
  panelDev.innerHTML = accordionHTML(DEV_TIPS);
  bindAccordion(panelGeneral);
  bindAccordion(panelDev);

  // tab switching — delegated so BOTH tabs work
  const tabs = document.getElementById('tips-tabs');
  tabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tips-tab]');
    if (!btn) return;
    const which = btn.dataset.tipsTab;
    for (const b of tabs.querySelectorAll('.seg__btn')) {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    }
    panelGeneral.hidden = which !== 'general';
    panelDev.hidden = which !== 'dev';
  });

  renderFingerDiagram(document.getElementById('finger-diagram'));
  renderScale();
}

/** call when entering the Tips view so the level readout stays fresh */
export function refreshTips() {
  renderScale();
}
