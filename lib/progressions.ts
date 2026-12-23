export interface Prog { id: string; name: string; numerals: string[]; blurb: string; pattern: string; bpm: number; key: number; bars?: number }

export const PROGRESSIONS: Prog[] = [
  { id: 'I-V-vi-IV', name: 'I – V – vi – IV', numerals: ['I', 'V', 'vi', 'IV'], blurb: 'The pop/folk loop behind hundreds of songs.', pattern: 'folk', bpm: 80, key: 7 },
  { id: 'I-IV-V', name: 'I – IV – V', numerals: ['I', 'IV', 'V', 'IV'], blurb: 'Three-chord rock, country and folk.', pattern: 'eighths', bpm: 90, key: 9 },
  { id: 'I-vi-IV-V', name: 'I – vi – IV – V', numerals: ['I', 'vi', 'IV', 'V'], blurb: 'The 50s doo-wop progression ("Stand By Me").', pattern: 'pop', bpm: 90, key: 0 },
  { id: 'vi-IV-I-V', name: 'vi – IV – I – V', numerals: ['vi', 'IV', 'I', 'V'], blurb: 'Same chords as I–V–vi–IV but starting on the minor, a moodier feel.', pattern: 'pop', bpm: 85, key: 0 },
  { id: 'ii-V-I', name: 'ii7 – V7 – Imaj7', numerals: ['ii7', 'V7', 'Imaj7', 'Imaj7'], blurb: 'The jazz/soul cadence. Great for learning 7th chord shapes.', pattern: 'ballad', bpm: 70, key: 7 },
  { id: 'I-iii-IV-V', name: 'I – iii – IV – V', numerals: ['I', 'iii', 'IV', 'V'], blurb: 'Bright pop/soul progression.', pattern: 'pop', bpm: 85, key: 0 },
  { id: 'i-bVI-bIII-bVII', name: 'i – ♭VI – ♭III – ♭VII', numerals: ['i', 'bVI', 'bIII', 'bVII'], blurb: 'Minor-key ballad loop (Am F C G).', pattern: 'ballad', bpm: 70, key: 9 },
  { id: 'I-bVII-IV', name: 'I – ♭VII – IV', numerals: ['I', 'bVII', 'IV', 'I'], blurb: 'Southern-rock sound ("Sweet Home Alabama").', pattern: 'eighths', bpm: 98, key: 2 },
  { id: '12-bar', name: '12-bar blues', numerals: ['I7', 'I7', 'I7', 'I7', 'IV7', 'IV7', 'I7', 'I7', 'V7', 'IV7', 'I7', 'V7'], blurb: 'The blues form: 12 bars of dominant 7th chords.', pattern: 'eighths', bpm: 90, key: 9 },
];
