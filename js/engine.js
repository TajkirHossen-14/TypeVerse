/* TypeVerse — engine.js
   The typing engine: renders target text as per-character spans, consumes
   keystrokes, tracks correctness/streak/per-key errors, moves the caret,
   scrolls lines, and reports completion.

   Display can be syntax-highlighted (token spans wrap .ch spans) but ALL
   comparison runs against the plain-text string. */

import { tokenize } from './content.js';

export class TypingEngine {
  /**
   * @param {object} opts
   *  display   — the .text-display element
   *  scroller  — the .typing-scroll element
   *  caret     — the .caret element
   *  onStart() — first keystroke of a test
   *  onKey(correct:boolean, char:string)
   *  onFinish(reason:'complete'|'time'|'sudden')
   */
  constructor(opts) {
    this.display = opts.display;
    this.scroller = opts.scroller;
    this.caret = opts.caret;
    this.onStart = opts.onStart || (() => {});
    this.onKey = opts.onKey || (() => {});
    this.onFinish = opts.onFinish || (() => {});
    this.state = 'idle'; // idle | running | done
    this.chars = [];
    this.text = '';
  }

  /* ---------- setup ---------- */

  load(text, { code = false, langId = null } = {}) {
    this.text = text;
    this.codeMode = code;
    this.state = 'idle';
    this.index = 0;
    this.typedTotal = 0;   // every keystroke (excl. backspace)
    this.typedCorrect = 0; // correct keystrokes (accuracy numerator, never restored by backspace)
    this.correctNow = 0;   // currently-correct chars in the buffer (WPM basis)
    this.errors = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.keyErrors = {};   // char -> error count (for the heatmap)
    this._renderText(langId);
    this._collectChars();
    this._markWord();
    this.caret.classList.remove('caret--active');
    this._moveCaret();
    // reset scroll
    this.display.style.transform = 'translateY(0px)';
  }

  _renderText(langId) {
    const frag = document.createDocumentFragment();
    let idx = 0;

    const emitChar = (parent, ch) => {
      const span = document.createElement('span');
      span.className = 'ch ch--pending';
      span.dataset.index = String(idx++);
      if (ch === '\n') {
        span.classList.add('ch--nl');
        span.textContent = '\n';
      } else {
        span.textContent = ch;
      }
      parent.appendChild(span);
    };

    if (this.codeMode && langId) {
      // token spans (.kw/.str/.cmt/.num/.fn) wrap per-char .ch spans
      const tokens = tokenize(this.text, langId);
      for (const tok of tokens) {
        const parent = tok.cls ? document.createElement('span') : frag;
        if (tok.cls) parent.className = tok.cls;
        for (const ch of tok.text) emitChar(parent, ch);
        if (tok.cls) frag.appendChild(parent);
      }
    } else {
      for (const ch of this.text) emitChar(frag, ch);
    }

    this.display.textContent = '';
    this.display.appendChild(frag);

    // mark leading-indentation whitespace (dimmed)
    if (this.codeMode) {
      let atLineStart = true;
      for (const span of this.display.querySelectorAll('.ch')) {
        const c = span.textContent;
        if (c === '\n') { atLineStart = true; continue; }
        if (atLineStart && (c === ' ' || c === '\t')) span.classList.add('ch--indent');
        else atLineStart = false;
      }
    }
  }

  _collectChars() {
    this.chars = Array.from(this.display.querySelectorAll('.ch'));
  }

  /* ---------- input ---------- */

  /** returns true when the keystroke was consumed */
  type(char) {
    if (this.state === 'done' || this.index >= this.chars.length) return false;
    if (this.state === 'idle') {
      this.state = 'running';
      this.caret.classList.add('caret--active');
      this.onStart();
    }

    const expected = this.text[this.index];
    const span = this.chars[this.index];
    const correct = char === expected;

    span.classList.remove('ch--pending');
    span.classList.add(correct ? 'ch--correct' : 'ch--wrong');
    if (!correct && (expected === ' ' || expected === '\n' || expected === '\t')) {
      span.classList.add('ch--ws');
    }

    this.typedTotal++;
    if (correct) {
      this.typedCorrect++;
      this.correctNow++;
      this.streak++;
      if (this.streak > this.maxStreak) this.maxStreak = this.streak;
    } else {
      this.errors++;
      this.streak = 0;
      const k = expected === ' ' ? 'space' : expected === '\n' ? 'enter' : expected.toLowerCase();
      this.keyErrors[k] = (this.keyErrors[k] || 0) + 1;
    }

    this.index++;
    this._markWord();
    this._moveCaret();
    this.onKey(correct, char);

    if (this.index >= this.chars.length) {
      this.finish('complete');
    }
    return true;
  }

  backspace() {
    if (this.state !== 'running' || this.index === 0) return;
    this.index--;
    const span = this.chars[this.index];
    if (span.classList.contains('ch--correct')) this.correctNow--;
    span.classList.remove('ch--correct', 'ch--wrong', 'ch--ws');
    span.classList.add('ch--pending');
    this._markWord();
    this._moveCaret();
  }

  finish(reason) {
    if (this.state === 'done') return;
    this.state = 'done';
    this.caret.classList.remove('caret--active');
    this.onFinish(reason);
  }

  /* ---------- results snapshot ---------- */

  snapshot() {
    return {
      correctChars: this.correctNow,
      typedTotal: this.typedTotal,
      typedCorrect: this.typedCorrect,
      errors: this.errors,
      streak: this.streak,
      maxStreak: this.maxStreak,
      keyErrors: { ...this.keyErrors },
      totalChars: this.index,
      length: this.text.length,
    };
  }

  /* ---------- caret + word highlight + line scroll ---------- */

  _markWord() {
    // clear previous word highlight
    for (const el of this.display.querySelectorAll('.ch--word')) el.classList.remove('ch--word');
    if (this.state === 'done' || this.codeMode) return; // word highlight is a prose feature
    // find current word bounds around this.index
    let start = this.index;
    while (start > 0 && !/\s/.test(this.text[start - 1])) start--;
    let end = this.index;
    while (end < this.text.length && !/\s/.test(this.text[end])) end++;
    for (let i = start; i < end; i++) {
      const s = this.chars[i];
      if (s) s.classList.add('ch--word');
    }
  }

  _moveCaret() {
    const target = this.chars[Math.min(this.index, this.chars.length - 1)];
    if (!target) return;
    const atEnd = this.index >= this.chars.length;
    const dispRect = this.display.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    const x = (atEnd ? rect.right : rect.left) - dispRect.left;
    const y = rect.top - dispRect.top;

    // line-height in px (matches --type-line resolution)
    const lineH = parseFloat(getComputedStyle(this.display).lineHeight) || 38;

    // keep the caret's line as the 2nd visible line once past line 1
    const line = Math.round(y / lineH);
    const offset = Math.max(0, (line - 1) * lineH);
    this.display.style.transform = `translateY(${-offset}px)`;

    const caretY = y - offset + lineH * 0.14;
    this.caret.style.transform = `translate(${x}px, ${caretY}px)`;
  }

  /** re-measure after resize / font swap */
  refreshCaret() {
    if (this.chars.length) this._moveCaret();
  }
}
