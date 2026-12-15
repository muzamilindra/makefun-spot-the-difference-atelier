// WebAudio oscillator sound effects: no audio files and no network requests.
export function createAudio() {
  let ac = null;

  function context() {
    if (!ac) {
      try {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (Ctor) ac = new Ctor();
      } catch {
        ac = null;
      }
    }
    if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }

  function tone(freq, { to = null, type = 'sine', dur = 0.16, gain = 0.16, delay = 0 } = {}) {
    const ctx = context();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + dur);
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  return {
    unlock() {
      context();
    },
    /** Bright two-note chime; rises a little with each find in a streak. */
    playFound(streak = 0) {
      const step = Math.min(streak, 5);
      const base = 660 * Math.pow(2, step / 12);
      tone(base, { type: 'sine', dur: 0.14, gain: 0.16 });
      tone(base * 1.5, { type: 'sine', dur: 0.2, gain: 0.13, delay: 0.07 });
      tone(base * 2, { type: 'triangle', dur: 0.22, gain: 0.05, delay: 0.12 });
    },
    /** Dull thud for a wrong click. */
    playWrong() {
      tone(150, { to: 62, type: 'triangle', dur: 0.22, gain: 0.24 });
      tone(88, { to: 46, type: 'sine', dur: 0.26, gain: 0.18, delay: 0.02 });
    },
    playHint() {
      tone(920, { to: 690, type: 'triangle', dur: 0.16, gain: 0.1 });
      tone(690, { type: 'sine', dur: 0.2, gain: 0.08, delay: 0.1 });
    },
    /** Short fanfare; more notes for more stars. */
    playWin(stars = 3) {
      const notes = stars >= 3 ? [523, 659, 784, 1047, 1319] : stars === 2 ? [523, 659, 784, 1047] : [440, 554, 659];
      notes.forEach((f, i) => tone(f, { type: 'triangle', dur: 0.22, gain: 0.14, delay: i * 0.09 }));
      tone(notes[notes.length - 1] / 2, { type: 'sine', dur: 0.5, gain: 0.1, delay: notes.length * 0.09 - 0.04 });
    },
    playTimeout() {
      tone(330, { to: 165, type: 'sawtooth', dur: 0.45, gain: 0.12 });
      tone(165, { to: 82, type: 'sine', dur: 0.5, gain: 0.12, delay: 0.1 });
    },
  };
}
