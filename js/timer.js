/* TypeVerse — timer.js
   Test clock: counts up (words/quotes/paragraphs/code) or down (time mode).
   Emits a per-second tick (for WPM sampling) and an expiry callback. */

export class TestTimer {
  constructor({ onTick, onExpire } = {}) {
    this.onTick = onTick || (() => {});
    this.onExpire = onExpire || (() => {});
    this.reset();
  }

  reset(limitSec = null) {
    this.limitMs = limitSec ? limitSec * 1000 : null;
    this.startTs = null;
    this.running = false;
    this._lastWholeSec = -1;
    if (this._int) { clearInterval(this._int); this._int = null; }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.startTs = performance.now();
    this._lastWholeSec = -1;
    // 250ms interval: catches every whole-second boundary reliably
    this._int = setInterval(() => this._check(), 250);
  }

  stop() {
    this.running = false;
    if (this._int) { clearInterval(this._int); this._int = null; }
  }

  elapsedMs() {
    if (this.startTs === null) return 0;
    return performance.now() - this.startTs;
  }

  remainingMs() {
    if (this.limitMs === null) return null;
    return Math.max(0, this.limitMs - this.elapsedMs());
  }

  displayMs() {
    // countdown in time mode, count-up otherwise
    return this.limitMs !== null ? this.remainingMs() : this.elapsedMs();
  }

  _check() {
    if (!this.running) return;
    const sec = Math.floor(this.elapsedMs() / 1000);
    if (sec !== this._lastWholeSec) {
      this._lastWholeSec = sec;
      this.onTick(sec, this.elapsedMs());
    }
    if (this.limitMs !== null && this.elapsedMs() >= this.limitMs) {
      this.stop();
      this.onExpire();
    }
  }
}
