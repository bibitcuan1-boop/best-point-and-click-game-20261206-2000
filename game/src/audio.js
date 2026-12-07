// The Winter Letter — sound: every note is synthesised live with WebAudio.
// No audio files, no network; the room hums, clicks chime, the ending resolves.

let ctx = null;
let muted = false;
let ambienceOn = false;

function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

export function unlockAudio() {
  try { audio(); startAmbience(); } catch { /* sound is optional */ }
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

// A soft room tone: two detuned sines through a low gain, plus a slow LFO.
export function startAmbience() {
  if (ambienceOn) return;
  ambienceOn = true;
  try {
    const ac = audio();
    const gain = ac.createGain();
    gain.gain.value = 0.035;
    gain.connect(ac.destination);
    for (const freq of [110, 164.8]) {
      const osc = ac.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.detune.value = freq === 110 ? -4 : 5;
      osc.connect(gain);
      osc.start();
    }
    const lfo = ac.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ac.createGain();
    lfoGain.gain.value = 0.015;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    lfo.start();
  } catch { /* keep playing silently */ }
}

function tone(freq, when, dur, type, vol, slideTo) {
  const ac = audio();
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, when);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, when + dur);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(vol, when + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(when);
  osc.stop(when + dur + 0.05);
}

function play(notes) {
  if (muted) return;
  try {
    const ac = audio();
    const t0 = ac.currentTime + 0.02;
    for (const [freq, delay, dur, type, vol, slide] of notes) {
      tone(freq, t0 + delay, dur, type, vol, slide);
    }
  } catch { /* sound is optional */ }
}

export const sfx = {
  click() { play([[660, 0, 0.07, 'triangle', 0.12]]); },
  hover() { play([[880, 0, 0.05, 'sine', 0.05]]); },
  pickup() { play([[523.25, 0, 0.12, 'triangle', 0.14], [783.99, 0.09, 0.18, 'triangle', 0.14]]); },
  locked() { play([[196, 0, 0.09, 'square', 0.06], [185, 0.1, 0.12, 'square', 0.06]]); },
  unlock() { play([[392, 0, 0.1, 'triangle', 0.14], [523.25, 0.08, 0.1, 'triangle', 0.14], [659.25, 0.16, 0.22, 'triangle', 0.16]]); },
  pour() { play([[440, 0, 0.25, 'sine', 0.08, 330], [554, 0.2, 0.3, 'sine', 0.06, 415]]); },
  paper() { play([[1200, 0, 0.06, 'sawtooth', 0.03], [900, 0.07, 0.08, 'sawtooth', 0.03]]); },
  ending() {
    play([
      [261.63, 0, 0.5, 'triangle', 0.15],
      [329.63, 0.25, 0.5, 'triangle', 0.15],
      [392.0, 0.5, 0.5, 'triangle', 0.15],
      [523.25, 0.75, 0.9, 'triangle', 0.18],
      [659.25, 1.0, 1.2, 'sine', 0.12],
    ]);
  },
};
