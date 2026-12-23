export interface Song {
  title: string;
  artist: string;
  key: number; // pitch class, original key
  pattern: string;
  bpm: number;
  level: 'Easy' | 'Medium';
  sections: { name: string; numerals: string[] }[];
  note?: string;
}

// Progressions only (no lyrics). Simplified for practice, so check an official chart for the full arrangement.
export const SONGS: Song[] = [
  { title: 'Let It Be', artist: 'The Beatles', key: 0, pattern: 'ballad', bpm: 72, level: 'Easy', sections: [
    { name: 'Verse', numerals: ['I', 'V', 'vi', 'IV'] }, { name: 'Chorus', numerals: ['vi', 'V', 'IV', 'I'] } ] },
  { title: 'Stand By Me', artist: 'Ben E. King', key: 9, pattern: 'pop', bpm: 118, level: 'Easy', sections: [
    { name: 'Main loop', numerals: ['I', 'vi', 'IV', 'V'] } ] },
  { title: 'No Woman, No Cry', artist: 'Bob Marley', key: 0, pattern: 'offbeat', bpm: 78, level: 'Easy', sections: [
    { name: 'Main loop', numerals: ['I', 'V', 'vi', 'IV'] } ] },
  { title: 'Country Roads', artist: 'John Denver', key: 7, pattern: 'folk', bpm: 82, level: 'Easy', sections: [
    { name: 'Verse', numerals: ['I', 'V', 'vi', 'IV'] }, { name: 'Chorus', numerals: ['I', 'V', 'IV', 'I'] } ] },
  { title: 'Wagon Wheel', artist: 'Old Crow Medicine Show', key: 9, pattern: 'folk', bpm: 80, level: 'Easy', sections: [
    { name: 'Main loop', numerals: ['I', 'V', 'vi', 'IV'] } ], note: 'Often played with capo 2 in G shapes.' },
  { title: 'Knockin’ on Heaven’s Door', artist: 'Bob Dylan', key: 7, pattern: 'ballad', bpm: 68, level: 'Easy', sections: [
    { name: 'Verse', numerals: ['I', 'V', 'ii7', 'I', 'V', 'IV'] } ] },
  { title: 'Brown Eyed Girl', artist: 'Van Morrison', key: 7, pattern: 'folk', bpm: 150, level: 'Easy', sections: [
    { name: 'Verse', numerals: ['I', 'IV', 'I', 'V'] } ] },
  { title: 'Sweet Home Alabama', artist: 'Lynyrd Skynyrd', key: 2, pattern: 'eighths', bpm: 98, level: 'Easy', sections: [
    { name: 'Riff', numerals: ['I', 'bVII', 'IV'] } ] },
  { title: 'Ring of Fire', artist: 'Johnny Cash', key: 7, pattern: 'folk', bpm: 108, level: 'Easy', sections: [
    { name: 'Verse', numerals: ['I', 'IV', 'I', 'V'] } ] },
  { title: 'Riptide (style)', artist: 'Vance Joy', key: 0, pattern: 'pop', bpm: 100, level: 'Medium', sections: [
    { name: 'Main loop', numerals: ['vi', 'V', 'I', 'I'] } ], note: 'Verse/chorus loop, uses mostly the same 3 chords.' },
];
