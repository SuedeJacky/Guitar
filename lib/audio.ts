import { OPEN_MIDI } from './theory';

let ctx: AudioContext | null = null;
export function getCtx(): AudioContext {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

export function click(t: number, accent: boolean) {
  const c = getCtx();
  const o = c.createOscillator(), g = c.createGain();
  o.frequency.value = accent ? 1600 : 1100;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(accent ? 0.35 : 0.2, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  o.connect(g).connect(c.destination);
  o.start(t); o.stop(t + 0.06);
}

function pluck(midi: number, t: number, vol: number, dur = 1.6) {
  const c = getCtx();
  const f = 440 * Math.pow(2, (midi - 69) / 12);
  const g = c.createGain();
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(Math.min(f * 8, 5000), t);
  lp.frequency.exponentialRampToValueAtTime(Math.max(f * 1.5, 400), t + dur * 0.6);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  for (const [type, detune, mix] of [['sawtooth', 0, 0.6], ['triangle', 6, 0.5]] as const) {
    const o = c.createOscillator(), og = c.createGain();
    o.type = type; o.frequency.value = f; o.detune.value = detune; og.gain.value = mix;
    o.connect(og).connect(lp);
    o.start(t); o.stop(t + dur + 0.05);
  }
  lp.connect(g).connect(c.destination);
}

/** A single melody note: stringIdx 0 = low E … 5 = high e */
export function note(stringIdx: number, fret: number, t: number, vol = 0.24) {
  pluck(OPEN_MIDI[stringIdx] + fret, t, vol, 1.4);
}

/** kind: D down, U up, B bass note, A alternate (second) bass note, P treble pluck, X muted chuck */
export function strum(frets: number[], t: number, kind: string) {
  const played = frets.map((f, s) => ({ s, midi: f < 0 ? -1 : OPEN_MIDI[s] + f })).filter((x) => x.midi >= 0);
  if (!played.length) return;
  if (kind === 'B') return pluck(played[0].midi, t, 0.22);
  if (kind === 'A') return pluck((played[1] ?? played[0]).midi, t, 0.2);
  if (kind === 'X') { played.forEach((x, i) => pluck(x.midi, t + i * 0.006, 0.08, 0.07)); return; }
  if (kind === 'P') {
    played.filter((x) => x.s >= 3).forEach((x, i) => pluck(x.midi, t + i * 0.012, 0.1, 1.0));
    return;
  }
  const down = kind === 'D';
  const list = down ? played : played.filter((x) => x.s >= 2).reverse();
  list.forEach((x, i) => pluck(x.midi, t + i * 0.014, down ? 0.14 : 0.09));
}
