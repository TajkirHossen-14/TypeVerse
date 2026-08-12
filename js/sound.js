/* TypeVerse — sound.js
   All sound is procedurally generated with the Web Audio API.
   AudioContext is created LAZILY on first user gesture; sound defaults OFF. */

let ctx = null;
let enabled = false;

export function setSoundEnabled(on) { enabled = !!on; }
export function isSoundEnabled() { return enabled; }

/* Call from a trusted user-gesture handler (keydown/click). Safe to call often. */
export function ensureAudio() {
  if (!enabled) return null;
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function blip({ freq = 600, type = 'sine', dur = 0.05, gain = 0.08, when = 0, glideTo = null }) {
  const ac = ensureAudio();
  if (!ac) return;
  try {
    const t0 = ac.currentTime + when;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  } catch { /* ignore */ }
}

/* short click for each correct keystroke */
export function playClick() {
  blip({ freq: 2100 + Math.random() * 300, type: 'triangle', dur: 0.03, gain: 0.045 });
}

/* low error blip */
export function playError() {
  blip({ freq: 160, type: 'sawtooth', dur: 0.12, gain: 0.07, glideTo: 90 });
}

/* completion fanfare: rising major triad */
export function playComplete() {
  blip({ freq: 523.25, type: 'sine', dur: 0.16, gain: 0.09, when: 0 });     // C5
  blip({ freq: 659.25, type: 'sine', dur: 0.16, gain: 0.09, when: 0.11 });  // E5
  blip({ freq: 783.99, type: 'sine', dur: 0.26, gain: 0.10, when: 0.22 });  // G5
}

/* distinct personal-best fanfare: longer, brighter, with an octave cap */
export function playPersonalBest() {
  blip({ freq: 523.25, type: 'triangle', dur: 0.14, gain: 0.10, when: 0 });
  blip({ freq: 659.25, type: 'triangle', dur: 0.14, gain: 0.10, when: 0.10 });
  blip({ freq: 783.99, type: 'triangle', dur: 0.14, gain: 0.10, when: 0.20 });
  blip({ freq: 1046.5, type: 'triangle', dur: 0.42, gain: 0.12, when: 0.30 });
  blip({ freq: 1318.5, type: 'sine', dur: 0.5, gain: 0.06, when: 0.34 });
}
