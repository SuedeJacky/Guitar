export type Quality = 'maj' | 'min' | '7' | 'm7' | 'maj7' | 'sus4' | 'sus2';
export interface Shape { frets: number[]; barre?: { fret: number; from: number } }
export interface Chord { root: number; quality: Quality; name: string; shape: Shape }

const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const FLAT_KEYS = new Set([1, 3, 5, 8, 10]);

export const KEY_CHOICES = [
  { pc: 0, label: 'C' }, { pc: 1, label: 'Db' }, { pc: 2, label: 'D' }, { pc: 3, label: 'Eb' },
  { pc: 4, label: 'E' }, { pc: 5, label: 'F' }, { pc: 6, label: 'F#' }, { pc: 7, label: 'G' },
  { pc: 8, label: 'Ab' }, { pc: 9, label: 'A' }, { pc: 10, label: 'Bb' }, { pc: 11, label: 'B' },
];
export const keyLabel = (pc: number) => KEY_CHOICES[pc].label;
export const pcFromLabel = (l: string) => KEY_CHOICES.find((k) => k.label === l)!.pc;

const SUFFIX: Record<Quality, string> = { maj: '', min: 'm', '7': '7', m7: 'm7', maj7: 'maj7', sus4: 'sus4', sus2: 'sus2' };

// Open shapes: strings low E -> high e, -1 = muted, 0 = open
const OPEN: Record<string, number[]> = {
  C: [-1, 3, 2, 0, 1, 0], D: [-1, -1, 0, 2, 3, 2], E: [0, 2, 2, 1, 0, 0], F: [-1, -1, 3, 2, 1, 1],
  G: [3, 2, 0, 0, 0, 3], A: [-1, 0, 2, 2, 2, 0],
  Am: [-1, 0, 2, 2, 1, 0], Dm: [-1, -1, 0, 2, 3, 1], Em: [0, 2, 2, 0, 0, 0],
  A7: [-1, 0, 2, 0, 2, 0], B7: [-1, 2, 1, 2, 0, 2], C7: [-1, 3, 2, 3, 1, 0], D7: [-1, -1, 0, 2, 1, 2],
  E7: [0, 2, 0, 1, 0, 0], G7: [3, 2, 0, 0, 0, 1],
  Am7: [-1, 0, 2, 0, 1, 0], Dm7: [-1, -1, 0, 2, 1, 1], Em7: [0, 2, 0, 0, 0, 0],
  Cmaj7: [-1, 3, 2, 0, 0, 0], Fmaj7: [-1, -1, 3, 2, 1, 0], Gmaj7: [3, 2, 0, 0, 0, 2],
  Amaj7: [-1, 0, 2, 1, 2, 0], Dmaj7: [-1, -1, 0, 2, 2, 2],
  Asus4: [-1, 0, 2, 2, 3, 0], Dsus4: [-1, -1, 0, 2, 3, 3], Esus4: [0, 2, 2, 2, 0, 0],
  Asus2: [-1, 0, 2, 2, 0, 0], Dsus2: [-1, -1, 0, 2, 3, 0],
};
// Movable barre templates
const E_SHAPE: Partial<Record<Quality, number[]>> = {
  maj: [0, 2, 2, 1, 0, 0], min: [0, 2, 2, 0, 0, 0], '7': [0, 2, 0, 1, 0, 0],
  m7: [0, 2, 0, 0, 0, 0], maj7: [0, 2, 1, 1, 0, 0], sus4: [0, 2, 2, 2, 0, 0],
};
const A_SHAPE: Partial<Record<Quality, number[]>> = {
  maj: [-1, 0, 2, 2, 2, 0], min: [-1, 0, 2, 2, 1, 0], '7': [-1, 0, 2, 0, 2, 0],
  m7: [-1, 0, 2, 0, 1, 0], maj7: [-1, 0, 2, 1, 2, 0], sus4: [-1, 0, 2, 2, 3, 0], sus2: [-1, 0, 2, 2, 0, 0],
};

export type Voicing = 'open' | 'E' | 'A' | 'D' | 'mid' | 'high';
export const VOICINGS: { id: Voicing; label: string; hint: string }[] = [
  { id: 'open', label: 'Open chords', hint: 'Beginner shapes near the nut' },
  { id: 'E', label: 'E-shape barre', hint: 'Root on the 6th string, moves up the neck' },
  { id: 'A', label: 'A-shape barre', hint: 'Root on the 5th string, moves up the neck' },
  { id: 'D', label: 'D-shape (top strings)', hint: 'Small 4-string chords, root on the 4th string' },
  { id: 'mid', label: 'Mid-neck (≈ fret 5)', hint: 'Picks the closest shape around fret 5' },
  { id: 'high', label: 'High (≈ fret 9)', hint: 'Picks the closest shape around fret 9' },
];
const D_SHAPE: Partial<Record<Quality, number[]>> = {
  maj: [-1, -1, 0, 2, 3, 2], min: [-1, -1, 0, 2, 3, 1], '7': [-1, -1, 0, 2, 1, 2],
  m7: [-1, -1, 0, 2, 1, 1], maj7: [-1, -1, 0, 2, 2, 2], sus4: [-1, -1, 0, 2, 3, 3], sus2: [-1, -1, 0, 2, 3, 0],
};
const MOVABLE = {
  E: { t: E_SHAPE, root: 4, from: 0 },
  A: { t: A_SHAPE, root: 9, from: 1 },
  D: { t: D_SHAPE, root: 2, from: -1 },
} as const;

/** Build a movable shape; f = fret position (0 = the open version of that shape) */
export function movable(v: 'E' | 'A' | 'D', root: number, q: Quality): (Shape & { pos: number }) | null {
  const m = MOVABLE[v], t = m.t[q];
  if (!t) return null;
  const f = (root - m.root + 12) % 12;
  return { frets: t.map((x) => (x < 0 ? -1 : x + f)), barre: f > 0 && m.from >= 0 ? { fret: f, from: m.from } : undefined, pos: f };
}

export function hasOpenShape(root: number, q: Quality) { return !!OPEN[SHARP[root] + SUFFIX[q]]; }

export function shapeFor(root: number, q: Quality, voicing: Voicing = 'open'): Shape {
  if (voicing === 'E' || voicing === 'A' || voicing === 'D') {
    const m = movable(voicing, root, q);
    if (m) return { frets: m.frets, barre: m.barre };
  } else if (voicing === 'mid' || voicing === 'high') {
    const target = voicing === 'mid' ? 5 : 9;
    const c = (['E', 'A', 'D'] as const).map((v) => movable(v, root, q)).filter((x): x is Shape & { pos: number } => !!x);
    c.sort((a, b) => Math.abs(a.pos - target) - Math.abs(b.pos - target));
    if (c[0]) return { frets: c[0].frets, barre: c[0].barre };
  }
  const open = OPEN[SHARP[root] + SUFFIX[q]];
  if (open) return { frets: open };
  const cands: { f: number; t: number[]; from: number }[] = [];
  const e = E_SHAPE[q], a = A_SHAPE[q];
  if (e) cands.push({ f: ((root - 4 + 12) % 12) || 12, t: e, from: 0 });
  if (a) cands.push({ f: ((root - 9 + 12) % 12) || 12, t: a, from: 1 });
  cands.sort((x, y) => x.f - y.f);
  const c = cands[0];
  return { frets: c.t.map((x) => (x < 0 ? -1 : x + c.f)), barre: { fret: c.f, from: c.from } };
}

export function chordName(root: number, q: Quality, flat = false) { return (flat ? FLAT : SHARP)[root] + SUFFIX[q]; }

/** All fingerings of one chord, from the nut upward */
export function voicingsFor(root: number, q: Quality, flat = false) {
  const out: { label: string; chord: Chord }[] = [];
  const mk = (shape: Shape): Chord => ({ root, quality: q, name: chordName(root, q, flat), shape });
  const open = OPEN[SHARP[root] + SUFFIX[q]];
  if (open) out.push({ label: 'Open shape', chord: mk({ frets: open }) });
  for (const [v, label] of [['E', 'E-shape'], ['A', 'A-shape'], ['D', 'D-shape (top 4 strings)']] as const) {
    const m = movable(v, root, q);
    if (m && !(open && m.pos === 0)) out.push({ label: `${label} · fret ${m.pos || 'open'}`, chord: mk({ frets: m.frets, barre: m.barre }) });
  }
  return out;
}

const DEG: Record<string, number> = { i: 0, ii: 2, iii: 4, iv: 5, v: 7, vi: 9, vii: 11 };
const RX = /^([b#]?)(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)(maj7|sus4|sus2|7)?$/;

/** Roman numeral (relative to the MAJOR scale of the key) -> concrete chord */
export function chordFromNumeral(numeral: string, keyPc: number, voicing: Voicing = 'open'): Chord {
  const m = RX.exec(numeral);
  if (!m) throw new Error('Bad numeral ' + numeral);
  const [, acc, deg, suf] = m;
  const upper = deg === deg.toUpperCase();
  const root = (keyPc + DEG[deg.toLowerCase()] + (acc === 'b' ? -1 : acc === '#' ? 1 : 0) + 12) % 12;
  let quality: Quality;
  if (suf === '7') quality = upper ? '7' : 'm7';
  else if (suf === 'maj7') quality = 'maj7';
  else if (suf === 'sus4') quality = 'sus4';
  else if (suf === 'sus2') quality = 'sus2';
  else quality = upper ? 'maj' : 'min';
  const flat = FLAT_KEYS.has(keyPc);
  return { root, quality, name: (flat ? FLAT : SHARP)[root] + SUFFIX[quality], shape: shapeFor(root, quality, voicing) };
}

export const progressionChords = (numerals: string[], keyPc: number, voicing: Voicing = 'open') => numerals.map((n) => chordFromNumeral(n, keyPc, voicing));

/** Pitch (MIDI) of an open string, low E -> high e */
export const OPEN_MIDI = [40, 45, 50, 55, 59, 64];

// ---- Strum patterns: 8 eighth-notes per bar (1 & 2 & 3 & 4 &) ----
// D down, U up, B bass note, P treble pluck, - rest
export const PATTERNS = [
  { id: 'quarter', name: 'Steady downs', steps: ['D', '-', 'D', '-', 'D', '-', 'D', '-'] },
  { id: 'eighths', name: 'Down-up eighths', steps: ['D', 'U', 'D', 'U', 'D', 'U', 'D', 'U'] },
  { id: 'folk', name: 'Folk / campfire', steps: ['D', '-', 'D', 'U', '-', 'U', 'D', 'U'] },
  { id: 'pop', name: 'Pop strum', steps: ['D', '-', '-', 'U', '-', 'U', 'D', 'U'] },
  { id: 'offbeat', name: 'Reggae off-beat', steps: ['-', '-', 'U', '-', '-', '-', 'U', '-'] },
  { id: 'arp', name: 'Arpeggio / fingerpick', steps: ['B', 'P', 'P', 'P', 'B', 'P', 'P', 'P'] },
  { id: 'sparse', name: 'Sparse (bass + pluck), for chord-melody', steps: ['B', '-', 'P', '-', 'B', '-', 'P', '-'] },
  { id: 'stab', name: 'One chord hit per bar (melody does the rest)', steps: ['D', '-', '-', '-', '-', '-', '-', '-'] },
  { id: 'travis', name: 'Alternating bass (Travis-style)', steps: ['B', 'P', 'A', 'P', 'B', 'P', 'A', 'P'] },
  { id: 'chuck', name: 'Percussive chuck (backbeat)', steps: ['D', '-', 'X', '-', 'D', '-', 'X', 'U'] },
  { id: 'ballad', name: 'Slow ballad', steps: ['D', '-', '-', '-', 'D', '-', 'D', 'U'] },
] as const;
export const patternById = (id: string) => PATTERNS.find((p) => p.id === id) ?? PATTERNS[0];

/** Capo helper: which capo positions let you play in friendly open-chord keys */
const EASY = new Map([[0, 'C'], [7, 'G'], [2, 'D'], [9, 'A'], [4, 'E']]);
export function capoOptions(targetPc: number) {
  return Array.from({ length: 8 }, (_, capo) => {
    const shapePc = (targetPc - capo + 12) % 12;
    return { capo, shapePc, easy: EASY.has(shapePc), shapeKey: keyLabel(shapePc) };
  });
}
