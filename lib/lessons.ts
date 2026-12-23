import type { Voicing } from './theory';

export interface Lesson {
  day: number;
  week: number;
  title: string;
  goal: string;
  key: number;          // pitch class of the key
  minor?: boolean;      // display only
  numerals: string[];   // relative to the major scale of key
  pattern: string;
  bpm: number;
  barsPerChord?: number;
  melody?: string[][];  // chord-melody line: one array of 8 slots per bar, 'string:fret' (1 = high e … 6 = low E) or '-'
  voicing?: Voicing;    // which fret position / shape family to show
  steps: string[];      // practice routine
  singer: string;       // singing / companion tip
  minutes: number;
}

export const WEEKS = [
  'Week 1 · First chords',
  'Week 2 · Changes & rhythm',
  'Week 3 · Blues, capo & barre chords',
  'Week 4 · Sing & perform',
  'Week 5 · Moving shapes up the neck',
  'Week 6 · Pro voicings & songs',
  'Week 7 · Chord + melody together',
  'Week 8 · Fingerstyle & percussive feel',
  'Week 9 · Arrange, accompany & perform',
];

export const LEVELS = [
  { id: 1, name: 'Level 1 · Open chords', blurb: 'First chords near the nut, simple strums, 3- and 4-chord songs.', from: 1, to: 14 },
  { id: 2, name: 'Level 2 · Barre, capo & singing', blurb: 'Blues, 7th chords, barre chords, capo, and playing with a singer.', from: 15, to: 30 },
  { id: 3, name: 'Level 3 · Up the neck', blurb: 'The same chord in different fret positions: E-, A- and D-shapes, mid-neck and high voicings.', from: 31, to: 42 },
  { id: 4, name: 'Level 4 · Pro acoustic: chord + melody', blurb: 'Play melody and chords at the same time like a professional acoustic player: fingerstyle, percussive feel, fills, arrangements and backing a singer.', from: 43, to: 56 },
];
export const levelOf = (day: number) => LEVELS.find((l) => day >= l.from && day <= l.to)!.id;

const L = (week: number, day: number, title: string, goal: string, key: number, numerals: string[], pattern: string, bpm: number,
  steps: string[], singer: string, extra: Partial<Lesson> = {}): Lesson =>
  ({ day, week, title, goal, key, numerals, pattern, bpm, steps, singer, minutes: 20, ...extra });

// key pcs: C0 Db1 D2 Eb3 E4 F5 F#6 G7 Ab8 A9 Bb10 B11
export const LESSONS: Lesson[] = [
  L(1, 1, 'Meet the guitar: Em & Am', 'Hold the guitar comfortably, tune up, and play your first two chords.', 4, ['i', 'iv'], 'quarter', 50, [
    'Sit tall, guitar resting on your right leg, neck angled slightly up. Tune with a tuner app (E A D G B e).',
    'Fret Em slowly (fingers 2 and 3 on the A and D strings). Strum down once per beat. Make sure every string rings.',
    'Do the same with Am. Check each string one by one (finger picking test).',
    'Switch Em → Am every 4 beats with the player. Slow is perfect. Aim for 5 clean rounds.',
  ], 'Hum the root note of each chord. Just match your voice to the guitar for a few minutes.'),
  L(1, 2, 'D and A', 'Add two bright major chords: D and A.', 2, ['I', 'V'], 'quarter', 50, [
    'Shape D (fingers 1-2-3 in a small triangle). Strum only the top 4 strings.',
    'Shape A (three fingers in a row on the D, G and B strings, or a mini barre). Strum from the 5th string.',
    'Change D → A with the player. Keep your strumming hand moving even if the change is late.',
    'Review: Em, Am from yesterday (2 minutes).',
  ], 'Speak the chord names on the beat while you strum: "D, two, three, four, A, two, three, four".'),
  L(1, 3, 'G and C', 'Learn the two chords that unlock hundreds of songs.', 7, ['I', 'IV'], 'quarter', 50, [
    'Shape G (try fingers 2-3-4 or 2-1-3 on a fresh day). Strum all six strings.',
    'Shape C. Strum from the 5th string. Roll your finger tips up so open strings ring.',
    'Practice the G ↔ C change with the player, 4 beats each.',
    'Quick drill: set a 1-minute timer and count how many clean G → C changes you can do.',
  ], 'Sing "la la la" over G and C. Notice how G feels like home and C feels like moving away.'),
  L(1, 4, 'The three-chord song', 'Combine G, C and D: the classic I – IV – V – I.', 7, ['I', 'IV', 'V', 'I'], 'quarter', 55, [
    'Say the pattern out loud: G, C, D, G. Plan every change one beat early.',
    'Play along. When you miss a change, keep strumming and land on the next chord.',
    'Hardest change first: D → G. Do it 10 times in a row, no strumming.',
    'Play the full loop 5 times without stopping.',
  ], 'Pick a simple melody like "Happy Birthday" and sing it while the chords loop.'),
  L(1, 5, 'Down-up eighths', 'Keep a constant down-up hand motion (the engine of every strum).', 7, ['I', 'IV', 'V', 'IV'], 'eighths', 60, [
    'On a muted or single chord (G): D U D U D U D U, counting "1 & 2 & 3 & 4 &".',
    'Your hand never stops. The pattern decides which strums touch the strings.',
    'Play G C D C with the player (down-up eighths).',
    'Speed up by 5 BPM each time you play it cleanly.',
  ], 'Count "1 & 2 & 3 & 4 &" out loud while you strum, this is how singers keep the guitar steady.'),
  L(1, 6, 'The folk strum: G D Em C', 'Learn the most-used strum and the most-used progression in pop & folk.', 7, ['I', 'V', 'vi', 'IV'], 'folk', 70, [
    'Strum pattern: D · D U · U D U. Practice it on a muted chord until it feels automatic.',
    'Apply it to G, D, Em, C. One bar each.',
    'This chord loop, I – V – vi – IV, is behind "Let It Be", "No Woman No Cry", "Country Roads" and many more.',
    'Play 8 clean rounds without stopping.',
  ], 'Pick a song from the Songs page that uses I V vi IV and sing the first verse.', { minutes: 25 }),
  L(1, 7, 'Week 1 review', 'Light day: play, enjoy, and consolidate. Rest is part of learning.', 7, ['I', 'IV', 'V', 'vi'], 'folk', 70, [
    'Play Em, Am, D, A, G, C slowly in a row, strumming once each.',
    'Replay any lesson from the week that felt shaky.',
    'Play one full progression of your choice for 5 minutes as if you were accompanying someone.',
  ], 'Record a 30-second voice memo of you playing. Listen back for steadiness, not perfection.', { minutes: 15 }),

  L(2, 8, 'E, A and B: the rock trio', 'Play a classic I – IV – V in the key of A.', 9, ['I', 'IV', 'V', 'IV'], 'eighths', 70, [
    'E major: same shape as Em plus finger 1 on the G string.',
    'Chord set: A, D, E. Practice A → D → E → D.',
    'Strum eighths and accent beats 2 and 4 slightly.',
  ], 'Try singing a rock tune ("Twist and Shout" feel) over A D E.'),
  L(2, 9, 'Pop pattern with I V vi IV in C', 'Same loop, new key.', 0, ['I', 'V', 'vi', 'IV'], 'pop', 75, [
    'Chords: C G Am F. Use the easy F (4 strings: Fmaj7 style is fine to start).',
    'Strum pattern pop: D · · U · U D U.',
    'Count "1 & 2 & 3 & 4 &" and feel where the strums land. The gaps are as important as the hits.',
  ], 'Sing along on any I V vi IV song. The loop is the same, just change the key picker on the Songs page.'),
  L(2, 10, 'Chord change speed drills', 'Fast, relaxed chord changes.', 7, ['I', 'IV'], 'quarter', 60, [
    'G ↔ C: 1-minute timer. Count clean changes. Write the number down.',
    'Prepare the next shape in the air during the last beat.',
    'D ↔ A, Em ↔ Am: 1 minute each.',
    'Tomorrow: beat today’s number.',
  ], 'Hum while you change chords so you do not tense up.'),
  L(2, 11, 'Dominant 7th chords', 'Add colour with G7, C7 and D7.', 7, ['I', 'IV', 'V7', 'I'], 'folk', 70, [
    'D7: same shape as D with one finger movement. Compare with D.',
    'G7 and C7: notice the extra tension that pulls toward the next chord.',
    'Play G C D7 G with the folk strum.',
  ], 'Listen for the “wants to resolve” pull of the V7 chord. Sing the last note of a song over it.'),
  L(2, 12, 'Dynamics: soft and loud', 'Make the same chords sound like different parts of a song.', 0, ['I', 'V', 'vi', 'IV'], 'folk', 75, [
    'Play the loop softly (verse), 4 rounds. Then loudly (chorus) for 4 rounds.',
    'Try palm muting: rest the side of your picking hand lightly on the strings next to the bridge.',
    'Verse = quieter, chorus = bigger. This makes singers feel supported.',
  ], 'Sing the verse quietly with soft strumming, and push your voice and strum together in the chorus.'),
  L(2, 13, 'Easy F and Fmaj7', 'Conquer the F chord.', 0, ['I', 'vi', 'IV', 'V'], 'pop', 70, [
    'Fmaj7: fingers on D, G, B strings, high e open. A friendly F cousin.',
    'Then easy F (4 strings). Press hard with the barre finger tilted on its side.',
    'Play C Am F G with the pop strum.',
  ], 'Sing the root note of each chord, bass note first.'),
  L(2, 14, 'Week 2 checkpoint', 'Play three progressions without stopping.', 0, ['I', 'V', 'vi', 'IV'], 'pop', 80, [
    'Play G D Em C (folk), C G Am F (pop), and A D E (rock), 4 rounds each.',
    'Record yourself. Notice changes that are late.',
    'Write down your 2 weakest changes. Spend 5 minutes on those.',
  ], 'Choose one song from the Songs page and sing the chorus.', { minutes: 25 }),

  L(3, 15, 'Capo: change key, keep shapes', 'Use a capo to fit songs to your voice.', 2, ['I', 'V', 'vi', 'IV'], 'folk', 75, [
    'Place the capo right behind fret 2. Tune again.',
    'Play G D Em C shapes: you now sound in A! Move the capo to fret 4 → B.',
    'Use the Songs page “Capo helper” to find the best capo for your voice.',
  ], 'Find the key where the highest note of the chorus is comfortable. Write it down.'),
  L(3, 16, '12-bar blues in A', 'Learn the blues form every guitarist knows.', 9, ['I7', 'I7', 'I7', 'I7', 'IV7', 'IV7', 'I7', 'I7', 'V7', 'IV7', 'I7', 'V7'], 'eighths', 80, [
    'Chords: A7, D7, E7. Count 12 bars: 4 on A7, 2 on D7, 2 on A7, 1 E7, 1 D7, 1 A7, 1 E7.',
    'Play down-up eighths and accent beats 2 and 4.',
    'Loop it 5 times without stopping.',
  ], 'Make up silly words over the blues. Blues is storytelling!', { barsPerChord: 1, minutes: 25 }),
  L(3, 17, 'Minor blues', 'Moody minor sounds: Em7, Am7, B7.', 4, ['i7', 'i7', 'iv7', 'iv7', 'i7', 'i7', 'V7', 'V7', 'iv7', 'iv7', 'i7', 'V7'], 'ballad', 70, [
    'Em7 (open) and Am7 are easy shapes. B7 is a fun finger-twister.',
    'Play the form slowly, 5 times.',
    'Listen for the smooth, moody feel.',
  ], 'Sing low and slow. Minor keys sound great with a gentle voice.'),
  L(3, 18, 'Barre chords I: Bm', 'Start the barre chord journey with Bm.', 2, ['I', 'V', 'vi', 'IV'], 'folk', 65, [
    'Press your index finger across fret 2 (strings 1–5). Roll it slightly on its side.',
    'Add fingers 2, 3, 4 into the A-shape (minor).',
    'Play D A Bm G slowly. It is OK to buzz on day 1. Muscle memory takes weeks.',
  ], 'Hum the root note of Bm, then the melody.', { minutes: 25 }),
  L(3, 19, 'Barre chords II: F & Bb', 'E-shape and A-shape barre chords.', 5, ['I', 'vi', 'IV', 'V'], 'pop', 70, [
    'F barre: E-shape at fret 1. Bb barre: A-shape at fret 1.',
    'Keep your thumb behind the neck and elbow loose.',
    'Play F Dm Bb C slowly with the player.',
  ], 'Pick any pop song in F and sing the chorus.', { minutes: 25 }),
  L(3, 20, 'Transposing with shapes', 'The same loop in different keys.', 7, ['I', 'vi', 'IV', 'V'], 'pop', 75, [
    'Play I vi IV V in G. Then switch the key picker to A (use barre chords), then D.',
    'Notice the pattern of numbers never changes.',
    'This skill lets you play with ANY singer in ANY key.',
  ], 'Ask a friend (or yourself) to sing and pick the key that feels best.'),
  L(3, 21, 'Week 3 checkpoint', 'Test your skills.', 9, ['I', 'IV', 'V', 'IV'], 'eighths', 85, [
    'Play the 12-bar blues in A at 85 BPM.',
    'Play I V vi IV in G, C, D and A.',
    'Record and listen.',
  ], 'Sing a favourite song with your own accompaniment.', { minutes: 25 }),

  L(4, 22, 'Count & sing', 'Sing and strum at the same time.', 7, ['I', 'V', 'vi', 'IV'], 'folk', 70, [
    'First speak the lyrics on the strum rhythm, hand never stops.',
    'Strum quietly, sing normally. Then loud both.',
    'If you lose the strum, simplify to steady downs and keep singing.',
  ], 'The strum is a metronome for your voice; the voice is the star.'),
  L(4, 23, 'Find your key', 'Match the song to your voice using the Songs page.', 7, ['I', 'IV', 'V'], 'folk', 70, [
    'Sing the song a cappella and find the highest and lowest note.',
    'Use the key picker to shift up or down until it feels easy.',
    'Pick the capo spot with the easiest chord shapes.',
  ], 'A comfortable key is the best vocal technique you can have.'),
  L(4, 24, 'Verse vs chorus', 'Create contrast in a song.', 0, ['vi', 'IV', 'I', 'V'], 'ballad', 75, [
    'Verse: palm-muted steady downs. Chorus: open eighths.',
    'Practice switching at the chorus. A little crescendo on the last bar!',
    'Play the loop 8 times alternating soft and loud.',
  ], 'Let your voice go up a bit in volume in the chorus too.'),
  L(4, 25, 'Fingerpicking intro', 'Play a pattern with thumb and fingers.', 0, ['I', 'V', 'vi', 'IV'], 'arp', 70, [
    'Thumb (p) plays the bass note, fingers i-m-a play strings 3-2-1.',
    'Pattern: p i m a p i m a.',
    'Loop one chord until smooth, then add changes.',
  ], 'Fingerpicking leaves lots of space for the singer. Sing the melody on top.'),
  L(4, 26, 'Minor ballad', 'Play the Am F C G progression in a gentle style.', 9, ['i', 'bVI', 'bIII', 'bVII'], 'ballad', 65, [
    'Am F C G (i VI III VII). Use the ballad pattern.',
    'Play softly. Let notes ring.',
    'Try ending on the Am chord for a calm finish.',
  ], 'Sing slowly with feeling. Imagine telling a story.'),
  L(4, 27, 'Turnarounds & endings', 'Finish songs like a pro.', 2, ['I', 'IV', 'V', 'V7', 'I'], 'folk', 80, [
    'A turnaround is a short chord sequence that leads back to the beginning.',
    'End the song with a slow D chord and let it ring.',
    'Try cutting the sound with your palm for a sharp ending.',
  ], 'Hold the last note of your vocal as the chord rings.'),
  L(4, 28, 'Sus chords for colour', 'Add Dsus4 and Dsus2 to decorate a plain chord.', 2, ['I', 'Isus4', 'I', 'Isus2'], 'folk', 70, [
    'Play D, then lift or add one finger for Dsus4 / Dsus2.',
    'This is the secret behind many singer-songwriter songs.',
    'Apply it to A and E too.',
  ], 'Sing a drone note while the sus chord resolves.'),
  L(4, 29, 'Perform a full song', 'Pick one song and play it through.', 0, ['I', 'V', 'vi', 'IV'], 'pop', 80, [
    'Open the Songs page and choose a song. Choose your key and capo.',
    'Play the whole song: intro, verse, chorus, verse, chorus, outro.',
    'Record it.',
  ], 'Look up from the guitar once in a while! This is how you perform.', { minutes: 30 }),
  L(4, 30, 'Graduation day', 'Celebrate. You can accompany a singer.', 7, ['I', 'V', 'vi', 'IV'], 'folk', 85, [
    'Play for a friend or family member (or record a video).',
    'Write down your next goals: new chords, new songs, fingerstyle?',
    'Keep a daily 15-minute habit and the songs will come.',
  ], 'You did it. Keep playing, keep singing.', { minutes: 30 }),
  // ---------- Level 3: different fret positions ----------
  L(5, 31, 'E-shape barre chords', 'Learn the movable E-shape: one shape, every chord, any fret.', 7, ['I', 'IV', 'V', 'IV'], 'eighths', 70, [
    'The E-shape is just the open E chord moved up the neck with your index finger as a "new nut" (the barre).',
    'The root is on the 6th string, so the fret you barre names the chord. Barre fret 3 = G, fret 5 = A, fret 8 = C.',
    'Play G (fret 3), C (fret 8), D (fret 10) with the player set to E-shape barre. Watch the fret number on each diagram.',
    'Don’t squeeze hard. Roll the index finger slightly onto its side and keep your thumb low behind the neck.',
  ], 'Because the root is on the low E string, find your singer’s key by sliding up and down the neck.', { voicing: 'E', minutes: 25 }),
  L(5, 32, 'A-shape barre chords', 'The second movable shape: root on the 5th string.', 7, ['I', 'IV', 'V', 'IV'], 'eighths', 70, [
    'A-shape is the open A chord moved up the neck. Root on the 5th string, strum from the 5th string.',
    'Same G C D progression, now at G (fret 10), C (fret 3), D (fret 5).',
    'Compare with yesterday: the same chords, completely different place on the neck.',
    'Switch the player between E-shape and A-shape and repeat.',
  ], 'Higher positions sound brighter. Try both and pick what suits the song.', { voicing: 'A', minutes: 25 }),
  L(5, 33, 'One chord, many places', 'See how a single chord can be played all over the neck.', 0, ['I', 'vi', 'IV', 'V'], 'pop', 70, [
    'Open the Chords page, pick C major, and look at every position it shows.',
    'Play C open, then C as an A-shape (fret 3), then C as an E-shape (fret 8).',
    'Use the Position menu in the player to hear the loop in different places.',
    'Choose the shape that makes your next chord change the shortest move.',
  ], 'Singers love a smooth bass line. Moving less keeps the harmony tidy under the voice.', { voicing: 'E', minutes: 25 }),
  L(5, 34, 'Minor barre shapes', 'Gm, Cm and Dm with the minor E-shape.', 7, ['i', 'iv', 'v', 'i'], 'ballad', 65, [
    'The minor E-shape is the open Em moved up. Gm = fret 3, Cm = fret 8, Dm = fret 10.',
    'Play the loop slowly in the minor E-shape.',
    'Notice how all three chords use the same fingering. Only the position changes.',
  ], 'Minor positions on the neck sound warm and dramatic. Sing slowly.', { voicing: 'E', minutes: 25 }),
  L(5, 35, 'D-shape: small chords on the top strings', 'Four-string voicings that are easy to move and sit nicely with a voice.', 2, ['I', 'IV', 'V', 'IV'], 'folk', 75, [
    'D-shape uses only the top four strings and sounds light and clear.',
    'Play D (open), G (fret 5), A (fret 7).',
    'Because they are small, you can shift between them very quickly.',
    'These shapes keep the guitar out of the singer’s way. Great for accompaniment.',
  ], 'Small chords leave room for your voice, so use them under the verse.', { voicing: 'D' }),
  L(5, 36, 'Playing around fret 5', 'Pick the nearest shape for each chord and stay in one area.', 7, ['I', 'vi', 'IV', 'V'], 'pop', 75, [
    'Set Position = Mid-neck (≈ fret 5). The player picks E-, A- or D-shapes near fret 5.',
    'Learn where G, Em, C and D sit within frets 2–10.',
    'Play it slowly and watch how little your hand moves.',
  ], 'Staying in one area gives a smooth, professional sound under the vocal.', { voicing: 'mid' }),
  L(6, 37, 'High-neck voicings', 'Brighter chord positions around fret 9.', 7, ['I', 'V', 'vi', 'IV'], 'folk', 75, [
    'Set Position = High (≈ fret 9).',
    'Play the same I V vi IV loop. It should sound brighter than the open version.',
    'Use a capo-like sparkle: great for choruses.',
  ], 'Go up the neck on the chorus for a lift while you sing louder.', { voicing: 'high' }),
  L(6, 38, '7th and maj7 chords up the neck', 'Add jazzy colour with maj7, m7 and 7 shapes.', 7, ['Imaj7', 'vi7', 'ii7', 'V7'], 'ballad', 65, [
    'Play Gmaj7 – Em7 – Am7 – D7 around fret 5.',
    'These chords are the same shapes with one or two fingers lifted.',
    'Play it softly, with the ballad pattern.',
  ], 'These chords suit slow songs. Sing the melody with plenty of space.', { voicing: 'mid', minutes: 25 }),
  L(6, 39, 'Soul and pop: I – iii – IV – V', 'A bright progression that sounds great higher up the neck.', 0, ['I', 'iii', 'IV', 'V'], 'pop', 85, [
    'Play C – Em – F – G in mid-neck shapes.',
    'Keep the pattern relaxed: 1 & 2 & 3 & 4 &.',
    'Try a different key each time.',
  ], 'Try singing a simple “oo” melody over the loop.', { voicing: 'mid' }),
  L(6, 40, '12-bar blues with A-shape 7ths', 'Play the blues up the neck: A7, D7 and E7 as movable shapes.', 9, ['I7', 'I7', 'I7', 'I7', 'IV7', 'IV7', 'I7', 'I7', 'V7', 'IV7', 'I7', 'V7'], 'eighths', 90, [
    'A7 is open (fret 0), D7 sits at fret 5 and E7 at fret 7 when played as A-shapes.',
    'Slide between positions. Keep the strumming hand steady.',
    'Now move the whole blues to another key by changing the key picker.',
  ], 'Sing a blues story. Blues has room for both voice and guitar.', { voicing: 'A', minutes: 30 }),
  L(6, 41, 'Ballad up the neck', 'Combine everything for a pop ballad in a singer-friendly key.', 4, ['I', 'V', 'vi', 'IV'], 'ballad', 70, [
    'Use High voicings for the chorus and D-shape (top 4 strings) for the verse.',
    'Switch the Position menu between them to hear the difference.',
    'Play the loop with a gentle fingerpicking feel.',
  ], 'Choose the key that makes the chorus comfortable to sing.', { voicing: 'high', minutes: 25 }),
  L(6, 42, 'Level 3 graduation', 'Play one song in three different positions.', 9, ['vi', 'IV', 'I', 'V'], 'pop', 90, [
    'Play the loop in open, mid-neck and high voicings.',
    'Pick a song from the Songs page and choose the position that suits the singer.',
    'Record it and celebrate.',
  ], 'You can now accompany a singer in any key, anywhere on the neck.', { voicing: 'mid', minutes: 30 }),
  // ---------- Level 4: professional acoustic, chord + melody ----------
  L(7, 43, 'Chord-melody basics', 'Play a melody on the top strings while the chord rings underneath.', 0, ['I', 'V', 'vi', 'IV'], 'stab', 70, [
    'Warm-up (3 min): Play C, G, Am, F slowly, one strum per bar. Check every string rings.',
    'Read the tab in the player (high e on top). Play only the melody notes with your fingers and thumb. Slow, 60 BPM.',
    'Now hold the full chord shape and let the melody notes ring on top. This is the heart of chord-melody.',
    'Press Play along. You hear one chord hit per bar plus the melody. Match it, then mute the melody (checkbox) and play it yourself.',
    'Cool-down: play the loop 5 times without stopping.',
  ], 'The melody line is a vocal line on guitar. Hum it while you play so the notes sing.', {
    minutes: 30,
    melody: [
      ['1:0', '-', '2:1', '-', '2:0', '-', '3:0', '-'],
      ['2:0', '-', '2:3', '-', '1:3', '-', '2:3', '-'],
      ['1:0', '-', '2:1', '-', '1:0', '-', '2:1', '-'],
      ['2:1', '-', '1:1', '-', '2:1', '-', '3:2', '-'],
    ],
  }),
  L(7, 44, 'Bass note + melody (thumb independence)', 'Thumb plays the bass, fingers play the melody, and they stay independent.', 7, ['I', 'V', 'vi', 'IV'], 'sparse', 70, [
    'Warm-up (5 min): thumb alone on strings 6-5-4 following the chord roots: G, D, E, C.',
    'Add the melody with fingers 1-2-3 on the top strings, one bar at a time. Thumb on beat 1 and 3.',
    'Start slowly, 50 BPM. If one hand falters, stop and loop just that bar.',
    'Play along with the sparse pattern (bass and plucks) plus the melody.',
  ], 'Independent thumb and fingers is the basis of every fingerstyle arrangement. It takes weeks, so keep it slow and steady.', {
    minutes: 30,
    melody: [
      ['2:0', '-', '2:3', '-', '1:3', '-', '2:3', '-'],
      ['3:2', '-', '2:3', '-', '1:2', '-', '2:3', '-'],
      ['1:0', '-', '2:0', '-', '3:0', '-', '2:0', '-'],
      ['2:1', '-', '1:0', '-', '2:1', '-', '3:0', '-'],
    ],
  }),
  L(7, 45, 'Fills and passing notes', 'Connect chords with little melodic runs between the vocal lines.', 0, ['I', 'IV', 'I', 'V'], 'sparse', 75, [
    'Warm-up (4 min): play C, F, C, G slowly with the sparse pattern.',
    'Learn the fill at the end of bar 1: G then A then G on the 3rd string.',
    'Add each fill at the end of a bar, leading into the next chord.',
    'Rule of thumb: fill when the singer rests, stay out of the way when they sing.',
  ], 'Fills answer the singer. A fill is a reply, not an interruption.', {
    minutes: 30,
    melody: [
      ['1:0', '-', '2:1', '-', '3:0', '-', '3:2', '3:0'],
      ['1:1', '-', '2:1', '-', '3:2', '-', '2:1', '1:0'],
      ['1:0', '-', '2:1', '-', '3:0', '-', '3:2', '3:0'],
      ['2:0', '-', '2:3', '-', '3:0', '-', '2:0', '-'],
    ],
  }),
  L(7, 46, 'Hammer-ons, pull-offs and slides', 'Add pro ornaments: legato techniques that make the guitar sing.', 9, ['i', 'bVII', 'bVI', 'V'], 'sparse', 80, [
    'Warm-up (3 min): hammer-on from open to fret 2 on the 3rd string, 10 times, then pull-off back.',
    'Apply the ornament to the first melody note of each bar: pick once, hammer for the next note.',
    'Play the Am – G – F – E loop (the Andalusian cadence) with the melody. Slow, then 80 BPM.',
    'Add a slide into the last chord, one fret from below.',
  ], 'Legato notes sound like a singer gliding between pitches.', {
    minutes: 30,
    melody: [
      ['1:0', '-', '2:1', '-', '1:0', '-', '2:1', '1:0'],
      ['2:0', '-', '2:3', '-', '2:0', '-', '1:3', '-'],
      ['2:1', '-', '1:1', '-', '2:1', '-', '3:2', '-'],
      ['2:0', '-', '1:0', '-', '2:0', '-', '3:1', '-'],
    ],
  }),
  L(8, 47, 'Alternating bass fingerstyle (Travis-style)', 'The steady thumb pattern at the heart of acoustic folk, country and pop.', 0, ['I', 'vi', 'IV', 'V'], 'travis', 70, [
    'Warm-up (5 min): thumb alternates between the root and the 5th: C chord, strings 5 and 4, "dum-dum-dum-dum".',
    'Add the treble: thumb on every beat (B, a), fingers pluck strings 3-2-1 on the off-beats (p).',
    'Play the pattern on one chord for 2 minutes, then add chord changes slowly.',
    'Press Play along: B bass, p treble, a alternate bass.',
  ], 'The thumb is the metronome. Once it is automatic you can sing over it freely.', { minutes: 30 }),
  L(8, 48, 'Alternating bass + melody on top', 'Combine the steady thumb with a singing melody.', 0, ['I', 'V', 'vi', 'IV'], 'travis', 70, [
    'Warm-up (4 min): yesterday’s alternating bass on C, G, Am, F, no melody.',
    'Add the melody notes on the top two strings, one bar at a time, with the thumb never stopping.',
    'If it falls apart, drop to half speed. Only speed up when it is relaxed.',
    'Record yourself and listen for a steady thumb.',
  ], 'This is the sound of a fingerstyle professional: bass, chords and melody all at once.', {
    minutes: 35,
    melody: [
      ['1:0', '-', '-', '-', '2:1', '-', '-', '-'],
      ['2:0', '-', '-', '-', '2:3', '-', '-', '-'],
      ['1:0', '-', '-', '-', '2:1', '-', '-', '-'],
      ['2:1', '-', '-', '-', '1:1', '-', '-', '-'],
    ],
  }),
  L(8, 49, 'Percussive acoustic: chucks and backbeat', 'Use the guitar as a drum for bands and busking.', 7, ['I', 'IV', 'V', 'IV'], 'chuck', 85, [
    'Warm-up (3 min): rest your fretting fingers lightly on the strings to deaden them, strike with the strumming hand: "chk".',
    'Pattern: down, ·, chuck (×), ·, down, ·, chuck, up. The chuck lands on beats 2 and 4, like a snare drum.',
    'Play G C D C with the chuck pattern at 85 BPM.',
    'Tap your foot on 1 and 3 so the backbeat is always clear.',
  ], 'A percussive backbeat gives a solo singer-guitarist a full band feel.', { minutes: 25 }),
  L(8, 50, 'Dynamics, touch and tone', 'Control volume and tone like a studio player.', 2, ['I', 'IV', 'V', 'I'], 'folk', 80, [
    'Warm-up (3 min): play one chord with pp, p, mp, mf, f, ff volume by changing how hard you strike.',
    'Move your picking hand: near the soundhole is warm, near the bridge is bright.',
    'Play the loop three times: whisper, normal, big. Get the volume change without changing the tempo.',
    'Pick two of these tones for your verse and chorus.',
  ], 'Your voice and guitar should breathe together: quiet when you whisper, big when you belt.', { minutes: 25 }),
  L(9, 51, 'Song study 1: full chord-melody', 'Play a complete verse of chord-melody in G.', 7, ['I', 'V', 'vi', 'IV'], 'sparse', 72, [
    'Warm-up (4 min): G, D, Em, C with the sparse pattern.',
    'Learn the melody a bar at a time: bar 1, then bars 1-2, then 1-3, then all four.',
    'Play with the backing and then without. Listen for even timing.',
    'Record and listen back. Mark the two weakest bars and drill them.',
  ], 'Sing the melody out loud while you play it. If you can sing it, you understand it.', {
    minutes: 35,
    melody: [
      ['1:3', '-', '2:3', '-', '2:0', '-', '3:0', '-'],
      ['1:2', '-', '2:3', '-', '3:2', '-', '2:3', '-'],
      ['1:3', '-', '2:0', '-', '1:0', '-', '2:0', '-'],
      ['1:0', '-', '2:1', '-', '3:0', '-', '2:1', '-'],
    ],
  }),
  L(9, 52, 'Slides, vibrato and expression', 'Make each melody note sing.', 0, ['I', 'IV', 'I', 'V'], 'sparse', 70, [
    'Warm-up (3 min): practise vibrato on one note: roll your finger side to side (or bend gently) for 4 beats.',
    'Slide into a note from one fret below, and slide off the end of a long note.',
    'Play the fills melody from day 45 and add one slide and one vibrato per bar.',
    'Don’t overdo it: one ornament per bar is plenty.',
  ], 'Ornaments are how a guitar imitates a human voice.', {
    minutes: 30,
    melody: [
      ['1:0', '-', '2:1', '-', '3:0', '-', '3:2', '3:0'],
      ['1:1', '-', '2:1', '-', '3:2', '-', '2:1', '1:0'],
      ['1:0', '-', '2:1', '-', '3:0', '-', '3:2', '3:0'],
      ['2:0', '-', '2:3', '-', '3:0', '-', '2:0', '-'],
    ],
  }),
  L(9, 53, 'Accompanying a singer like a pro', 'Know when to play, when to rest, and how to support the vocal.', 7, ['I', 'V', 'vi', 'IV'], 'folk', 75, [
    'Warm-up (3 min): play the loop at low volume.',
    'Verse: sparse or fingerstyle. Pre-chorus: build with strums. Chorus: full strum with bass.',
    'Leave gaps for the singer’s breaths and put fills there.',
    'Count 4 bars as intro, then drop out for two bars as if someone is singing. Return on the downbeat.',
    'Find the key with the singer first (Songs page), then choose a capo.',
  ], 'Your job is to make the singer sound great. Watch their breath and match their phrasing.', { minutes: 35 }),
  L(9, 54, 'Intros, outros and turnarounds', 'Start and end songs with style.', 0, ['I', 'vi', 'ii', 'V'], 'sparse', 80, [
    'Warm-up (3 min): play the I vi ii V loop (C Am Dm G) with the melody notes shown.',
    'Use this as an intro: play it twice, then start the verse.',
    'Outro: play it once, then end on a held C with a slow strum and let it ring.',
    'Write your own 4-bar intro and keep it simple.',
  ], 'A great intro tells the audience what the song feels like before you sing a word.', {
    minutes: 30,
    melody: [
      ['1:0', '-', '2:1', '-', '3:0', '-', '2:1', '-'],
      ['1:0', '-', '2:1', '-', '1:0', '-', '2:1', '-'],
      ['1:1', '-', '2:3', '-', '1:1', '-', '3:2', '-'],
      ['2:0', '-', '2:3', '-', '1:3', '-', '2:0', '-'],
    ],
  }),
  L(9, 55, 'Arrange your own song', 'Build a full arrangement from a simple progression.', 7, ['I', 'V', 'vi', 'IV'], 'folk', 80, [
    'Pick a song from the Songs page. Choose key, capo and tempo for the singer.',
    'Plan the arrangement: intro (4 bars), verse (sparse), pre-chorus (building), chorus (full), instrumental (melody), outro.',
    'Choose a position for each section: open for verse, mid-neck for chorus, high for the final chorus.',
    'Practise each section on its own, then the whole song.',
  ], 'Contrast is everything: soft to loud, low to high, sparse to full.', { minutes: 40 }),
  L(9, 56, 'Pro graduation: perform', 'Play and sing a full song with chords, bass and melody.', 7, ['I', 'V', 'vi', 'IV'], 'sparse', 80, [
    'Warm-up (5 min): the Level 4 techniques, one at a time.',
    'Perform your arrangement from yesterday for a friend or on video.',
    'Review the recording for timing, tone and dynamics.',
    'Plan your next 30 days: a new song each week and a new technique each month.',
  ], 'You can now play chords and melody together and accompany a singer. Keep performing.', {
    minutes: 40,
    melody: [
      ['1:3', '-', '2:3', '-', '2:0', '-', '3:0', '-'],
      ['1:2', '-', '2:3', '-', '3:2', '-', '2:3', '-'],
      ['1:3', '-', '2:0', '-', '1:0', '-', '2:0', '-'],
      ['1:0', '-', '2:1', '-', '3:0', '-', '2:1', '-'],
    ],
  }),
];
