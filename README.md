# GuitarWise: learn guitar progressions, day by day

A 56-day web app (works in the browser and on mobile) for learning acoustic guitar through chord progressions, and for accompanying a singer. It is based on the idea in `task.md`: learn progressions day by day, master the acoustic, and play along with a singer.

Progressions only. There are no lyrics or copyrighted tabs in the app.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Requires Node 18.18 or newer.

## Using the app

| Page | What it does |
|------|--------------|
| **Plan** (`/`) | Home screen with your next lesson, progress, streak, a **level filter** and a **"Jump to any day"** menu. |
| **Day** (`/day/1` … `/day/56`) | One lesson: goal, play-along player, practice routine, singing tip, and a "Mark day complete" button. A drop-down at the top jumps to any other day. |
| **Progressions** (`/progressions`) | 9 classic progressions (I–V–vi–IV, 12-bar blues, ii–V–I and more). Pick a key and see the whole progression in every fret form (open, E-, A-, D-shape, mid-neck, high) with the fret of each chord, then tap "Use this form" to play along. |
| **Songs** (`/songs`) | 10 well-known progressions, a key picker for the singer, and a capo helper. |
| **Chords** (`/chords`) | Chord finder: pick any root and type (major, minor, 7, m7, maj7, sus) and see it in every position on the neck. |

### Levels

You can start at any level and open any day. Nothing is locked.

| Level | Days | What you learn |
|-------|------|----------------|
| **1 · Open chords** | 1–14 | Em, Am, D, A, G, C, E, F, 7th chords, folk and pop strums. |
| **2 · Barre, capo & singing** | 15–30 | Capo, 12-bar and minor blues, barre chords, transposing, fingerpicking, verse/chorus. |
| **3 · Up the neck** | 31–42 | The same chords at different fret positions: E-shape, A-shape and D-shape voicings, mid-neck and high voicings, 7th and maj7 chords up the neck. |
| **4 · Pro acoustic: chord + melody** | 43–56 | Playing melody and chords at the same time: chord-melody, bass + melody independence, fills, hammer-ons/pull-offs/slides, alternating-bass (Travis-style) fingerstyle, percussive chucks, dynamics, arranging, intros/outros, accompanying a singer, and a final performance. |

### Chord-melody practice (Level 4)

On lessons with a melody, the player shows the melody as **guitar tab** (top line = high e string, numbers = frets). The current bar and note light up as it plays. You hear the chords and the melody together.

- **Melody checkbox:** turn the melody off to play it yourself over the chords.
- **Key and position are locked** in these lessons, because the tab uses fixed frets.
- **Practice routine:** each lesson is a timed session: warm-up, technique, then repertoire, with the minutes shown.
- **New strum patterns for pro styles:** sparse (bass + pluck), one chord hit per bar, alternating bass (`B` bass, `a` alternate bass, `p` pluck) and percussive chuck (`×` = muted chuck).

### Fret positions

Every chord has several fingerings. The **Position on the neck** menu in the player switches the whole progression between them:

- **Open chords:** the beginner shapes near the nut.
- **E-shape barre:** root on the 6th string. Barre fret 3 = G, fret 5 = A, fret 8 = C.
- **A-shape barre:** root on the 5th string.
- **D-shape:** small four-string chords on the top strings.
- **Mid-neck (≈ fret 5) / High (≈ fret 9):** for each chord, picks the nearest shape to that area of the neck.

Level 3 lessons set this for you, and you can change it at any time.

### The play-along player

1. Press **▶ Play along**. You hear a one-bar count-in, then the chords loop.
2. The chord diagram and the strum cell that are playing are highlighted.
3. Settings you can change at any time, even while it plays:
   - **Key:** transposes the whole progression and redraws the shapes.
   - **Strum:** the strumming pattern.
   - **Tempo:** 40–160 BPM.
   - **Bars per chord:** 1, 2 or 4.
   - **Click** and **Guitar sound:** switch each on or off.

Strum symbols: `↓` down, `↑` up, `B` bass note, `p` treble pluck, `·` rest. Each pattern has 8 steps per bar, counted "1 & 2 & 3 & 4 &".

### Singer and capo helper (Songs page)

1. Pick a song and a section (verse or chorus).
2. Sing along and change the **Key** until the highest note feels comfortable.
3. The helper tells you which capo fret to use so you can play easy open-chord shapes. For example, "sounding key B → capo 4, play G shapes".

### Progress tracking

Completed days and your streak are saved in your browser (`localStorage`), so there is no account or server. Clearing the browser data resets it. The Plan page also has a "Reset progress" link.

## How it works

### Progressions are stored as Roman numerals

Chords are stored as numerals relative to a key, not as fixed chord names. For example, `['I', 'V', 'vi', 'IV']` becomes G D Em C in the key of G and C G Am F in the key of C. This is what makes the key picker work for any singer.

- Uppercase means major, and lowercase means minor (`vi` is a minor chord).
- Suffixes are `7`, `maj7`, `sus4` and `sus2` (for example `V7`, `ii7`, `Isus4`).
- `b` and `#` prefixes flatten or sharpen a degree (for example `bVII`).
- Numerals are always counted against the major scale of the key, so A minor's `Am F C G` is written `i bVI bIII bVII` in key A.

### Chord shapes

[lib/theory.ts](lib/theory.ts) turns a numeral and a key into a chord name and a fingering. In `open` mode it looks the chord up in a table of open shapes. If there isn't one, it generates a movable barre shape at the lowest fret. In the other modes it always builds the chosen movable shape.

Voicings come from movable templates (E-, A- and D-shapes) that slide up by the distance from the shape's root note. For example, an E-shape barre at fret `n` has its root on the 6th string at fret `n`.

A fingering is six numbers, from the low E string to the high e string. `-1` means muted and `0` means open.

### Audio

[lib/audio.ts](lib/audio.ts) uses the Web Audio API with no sample files. A "pluck" is two detuned oscillators through a filter whose cutoff falls over time, and a strum plays the strings a few milliseconds apart. A down strum plays all strings, and an up strum plays the top four, more softly.

The player ([components/ProgressionPlayer.tsx](components/ProgressionPlayer.tsx)) schedules notes slightly ahead of time on the audio clock, about 150 ms. Timing stays steady even when the page is busy. The visual highlight follows the audio clock.

Browsers only allow sound after a user action, so the first press of Play starts the audio engine.

## Project structure

```
app/
  layout.tsx            Page shell and navigation
  page.tsx              Home / 30-day plan
  day/[n]/page.tsx      Lesson page (pre-built for every day)
  progressions/page.tsx Progressions in every fret form
  songs/page.tsx        Songs page
  chords/page.tsx       Chord library
components/
  ProgressionPlayer.tsx Play-along player (chords, strum, click)
  ChordDiagram.tsx      SVG chord diagram
  HomeClient.tsx        Home page with progress
  ProgressionsClient.tsx Progression picker + fret-form comparison
  FretForms.tsx         One row of diagrams per fret form
  SongsClient.tsx       Song picker and capo helper
  CompleteButton.tsx    "Mark day complete"
  Nav.tsx               Top bar on desktop, bottom tabs on mobile
lib/
  lessons.ts            The 56 lessons (edit this to change the course)
  songs.ts              The song list
  progressions.ts       The progression library
  theory.ts             Numerals, chord shapes, strum patterns, capo logic
  audio.ts              Synthesized guitar and metronome click
  progress.ts           localStorage progress and streak
public/                 PWA manifest and icon
```

## Customising

**Edit a lesson or add one.** Open [lib/lessons.ts](lib/lessons.ts). Each lesson has a key (0 = C … 11 = B), numerals, strum pattern id, BPM, practice steps and a singing tip. To add a chord-melody, give the lesson `melody`: one array of 8 slots per bar, each `'string:fret'` (1 = high e … 6 = low E) or `'-'`. Set `voicing` (`'open'`, `'E'`, `'A'`, `'D'`, `'mid'` or `'high'`) to choose the fret position. Lessons are numbered from 1. New ones appear on the Plan page and get a `/day/N` page after the next build. A new week needs an entry in `WEEKS`, and a new level needs an entry in `LEVELS` with its day range.

**Add a song.** Open [lib/songs.ts](lib/songs.ts) and add an entry with its original key, tempo, pattern and numerals per section.

**Add a strum pattern.** Add an entry to `PATTERNS` in [lib/theory.ts](lib/theory.ts). It needs 8 steps made of `D` (down), `U` (up), `B` (bass), `A` (alternate bass), `P` (treble pluck), `X` (muted chuck) and `-` (rest).

**Change the look.** Colours are CSS variables at the top of [app/globals.css](app/globals.css).

## Deploying

The app is a static site (`output: 'export'` in `next.config.mjs`), so any static host works.

### Netlify

- **Drag and drop:**
  1. Run `npm run build`. This creates the `out/` folder.
  2. Drag `out/` onto https://app.netlify.com/drop.
  3. You get a free `something.netlify.app` URL.
- **From GitHub:**
  1. Push the project to GitHub.
  2. In Netlify choose *Add new site → Import from Git*.
  3. The settings are already in [netlify.toml](netlify.toml): build command `npm run build`, publish directory `out`.

### Other hosts

Vercel, Cloudflare Pages and GitHub Pages also work. Use the same build command and serve the `out/` folder.

### Use it like a phone app

Open the site on your phone. Then use "Add to Home Screen" (Safari: Share menu; Chrome: browser menu). It opens full-screen from the manifest in `public/`.

## Known limits

- The guitar sound is synthesized. It is good enough for timing and chord changes, but it is not a recording of a real guitar.
- The player is in 4/4 with 8 steps per bar. Songs in 3/4 or 6/8 (for example "Hallelujah") are not included for that reason.
- Song progressions are simplified for practice. Check an official chart for the full arrangement.
- Melodies in Level 4 are original simple lines written for practice (not transcriptions of songs), and they use fixed frets, so they can't be transposed.
- Progress is stored per browser and device, with no sync between devices.

## Tech

Next.js 15 (App Router), React 19, TypeScript, the Web Audio API and plain CSS. There are no runtime dependencies beyond Next.js and React.
