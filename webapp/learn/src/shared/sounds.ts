import { loadSettings } from "./settings";

// Tiny sounds made with the Web Audio API. No sound files to load.
let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (!loadSettings().soundOn) return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = "sine", vol = 0.18) {
  const c = audio();
  if (!c) return;
  const t = c.currentTime + start;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const sounds = {
  tap: () => tone(660, 0, 0.08, "triangle", 0.1),
  good: () => {
    tone(784, 0, 0.12, "triangle");
    tone(1047, 0.1, 0.18, "triangle");
  },
  /** A soft, friendly "try again" sound. Not a buzzer. */
  oops: () => tone(330, 0, 0.18, "sine", 0.12),
  pop: () => tone(880, 0, 0.06, "square", 0.05),
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.22, "triangle")),
};
