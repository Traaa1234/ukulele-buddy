# Uke Buddies 🌴

A free, private ukulele-learning web app for children aged 5–15, with a **Little Buddy mode** for ages 4–6.
A child with a ukulele and a tablet goes from "never held one" to strumming songs with **C, Am, F and G7**,
in 5–10 minute sessions, with no adult needed after setup.

* **No backend, no accounts, no ads, no analytics.** One self-contained `index.html`.
* The microphone is analysed live in memory. **Nothing is recorded or sent anywhere.**
* The only network requests are four library files from `cdn.jsdelivr.net` (pinned versions):
  `pitchy`, `meyda`, `tone`, `svguitar` (with its roughjs hand-drawn renderer).
* Progress lives in `localStorage` (every access is in `try/catch`; if storage is blocked it falls back to memory).

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app (CSS, lesson JSON, and the JS modules). |
| `sw.js` | **Optional** service worker so the app works offline after the first visit. The app works without it. |
| `README.md` | This file. |
| `KNOWN_LIMITS.md` | What in-browser chord detection can't do, and what to build next. |

## How to run

The microphone, speech and the service worker need a secure origin (`https://` or `http://localhost`); opening the file
by double-click (`file://`) works for lessons but browsers usually refuse the mic there.

```bash
cd ukulele-buddy
python3 -m http.server 8080
# open http://localhost:8080 on the laptop, or serve over HTTPS for an iPad
```

Any static host works (GitHub Pages, Netlify, a school server). Keep `index.html` and `sw.js` side by side.

**Offline:** open the app once with internet. The service worker then caches the page *and* the four CDN files,
so later visits work with no connection. If you change a library version in `index.html` (`Libs.URLS`), change the same
URL in `sw.js` (`LIBS`).

**First use for a grown-up:** tap 🔒, hold the button for 3 seconds, answer the times-table question, then pick
the ukulele size, low-G, left-handed mode, voice and Little Buddy mode.

## The app at a glance

* **8 levels, 34 micro-lessons** (Meet Uke → Tune Up → Steady Beat → C → Am + "magic move" → F + down-down-up-down →
  G7 + the four-chord progression → Song Stage with 7 public-domain songs and a karaoke bar), plus the Songbook (15 songs), All chords (17 chords), the 24-chord Chord chart and I – IV – V patterns outside the lessons.
* **Chords are colour + shape + number** (C blue circle ①, Am orange square ②, F green triangle ③, G7 pink diamond ④),
  and fingers are colour + number. Never colour alone. The palette is the colour-blind-safe Okabe-Ito set, and every
  text/background pair is WCAG-AA checked.
* **Listening is optional.** Every exercise has an "I did it! ✅" button. Feedback is encouraging only: no red X,
  no buzzer, no lives. Stars reward effort and a steady beat, not perfection.
* **Parent area** (hold 3 s + multiplication): settings, progress log, printable sticker sheet and chord cards
  (US Letter and A4), tips on tuning pegs / new-string stretch / sore fingertips, test tone, self-tests, reset.
* **Songbook** (home → 🎵 Songbook): 15 public-domain songs, easiest first. Each song page shows the chord pictures
  (tap to hear) and the **words with the chord above each line**; then 👂 Listen (backing band) or 🎸 Play along.
* **All chords** (home → 🎸 All chords): the 4 lesson chords plus 13 popular ones (G, Em, Dm, A, A7, C7, E7, Cmaj7, Am7,
  D, D7, Gm, Bb) as hand-drawn diagrams, grouped easy → tricky, with a Major / Minor / 7th filter and a 🔊 Hear it button.
* **Chord chart** (home → 📋 Chord chart): all **12 major and 12 minor chords** in one chart, one diagram each (tap to hear).
  High chords such as Ab show their starting fret ("3fr"). 🖨️ Print fits US Letter and A4. Fingerings are one common voicing per chord.
* **I – IV – V** (home → 🔺 I – IV – V): pick any of the 12 keys and see the three chords that fit together as a triangle
  (Home, Away, Pull home!), their diagrams, and four classic patterns with a ▶ Hear it button: I-IV-V-I, 12-bar blues,
  I-V-vi-IV and I-vi-IV-V. The chords are worked out from the key by counting 0, 5, 7 and 9 semitones along the chart.
* **🎓 Adult version** (home → 🎓 Adult version; the 🏠 button and `Esc` stay inside it): a calmer, denser look for grown-up players.
  * **Chord finder:** 15 chord types (major, minor, 7, maj7, m7, 6, m6, sus2, sus4, dim, dim7, m7b5, aug, add9, 9) in all 12 keys,
    **180 chords**, three shapes each (easiest first), plus the same type in all 12 keys at a glance. Shapes are worked out by a
    search (only chord tones, a 4-fret hand span, at most 4 fingers); the shapes taught in the lessons always come first.
  * **Scales:** major, natural minor, major and minor pentatonic, blues, harmonic minor, dorian and mixolydian in any key, on a
    13-fret neck diagram (key notes are dark squares, others are circles) with note names or intervals, a ▶ play-up-and-down
    button, and the chords of the key (triads and sevenths). Mirrors for left-handed players.
  * **Patterns:** 6 strumming patterns (down strums, down-up, island, reggae chop, boom-chick, waltz) and 3 fingerpicking
    patterns, any chord, tempo 40-140 bpm, with the playing slot lit up.
  * **Progressions:** 10 patterns (four-chord pop, 50s, anthem, three-chord rock, 12-bar blues, ii-V-I, rhythm changes, canon,
    minor loop, Andalusian) in any key, with shapes, a Hear it button and the chords of the key. Song titles are only examples.
  * **My songs:** paste your own chord sheet (`[C]` in brackets before the syllable), then transpose, change text size,
    auto-scroll and print. Three traditional songs are included. Sheets stay in this browser (`localStorage`, never sent anywhere).
  * **No pop lyrics are included**: pop songs are under copyright. Paste sheets you are allowed to use.
* **🎸 Guitar** (kids home → 🎸 Guitar (adults), or Adult version → 🎸 Guitar): the same tools for a six-string guitar in standard tuning (E A D G B E). The app switches the instrument to a 6-string guitar only inside this section; the kids' lessons and the ukulele screens are unchanged.
  * **Start here:** hear the six open strings to tune by ear, how to hold the guitar, how to read chord diagrams, ten first chords in a good teaching order, and a practice plan.
  * **Chord finder:** 22 chord types (the 15 above plus power chords, 7sus4, maj9, m9, 6/9, 13 and 7#9) in all 12 keys, so 264 chords, with up to four shapes each. Strings that are not played are marked with a cross. Shapes come from a search (only chord tones, a 4-fret hand span, at most 4 fingers, the root as the lowest note where possible); 33 standard open and barre shapes are written out by hand and always come first, with the usual fingering.
  * **Chord chart:** the 33 standard shapes grouped (beginner, sevenths, sus/add9, barre), plus a barre-chord map: for every key, the fret of the E-shape and A-shape barre chord.
  * **Scales:** 14 scales on a 15-fret neck with note names or intervals and Position 1…N buttons that light one fret window (for a pentatonic, the familiar boxes).
  * **Patterns:** 9 strums (adds straight eighths, rock backbeat, boom-chuck with root and alternate bass notes) and 3 fingerpicking patterns (classic arpeggio, Travis picking, up the strings).
  * **Progressions:** 16 patterns (the 10 above plus rock vamp, power-chord riff, minor blues, jazz blues, circle of fifths and royal road).
  * **Songs:** your own sheets (shared with the ukulele list) and 7 traditional songs (4 are guitar-only).
* **Keyboard path:** every control is a real `<button>`; `Esc` goes home; in the beat game `Space` taps.

## How to add a song

All lesson content is the JSON block near the top of `index.html`: `<script type="application/json" id="content">`.
No code changes are needed. **Use public-domain songs only.**

1. Add an entry to `"songs"`. Each bar is 4 beats; `c` is a chord id from `"chords"` **or `"library"`** and `l` is the lyric shown on that bar:

```json
"skip-to-my-lou": {
  "title": "Skip to My Lou", "icon": "🦘", "bpm": 60,
  "bars": [
    { "c": "C",  "l": "Skip, skip, skip" },
    { "c": "C",  "l": "to my Lou" },
    { "c": "G7", "l": "Skip to my Lou" },
    { "c": "C",  "l": "my dar-ling" }
  ]
}
```

2. **Songbook:** add the song's id to `"songOrder"` (easiest first). It then appears in the Songbook with its lyrics-and-chords
   page automatically. No code changes.
3. **Optional, in a lesson:** add a step to a lesson's `"steps"` (or create a lesson in a level):

```json
{ "t": "song", "icon": "🦘", "say": "Skip to my Lou!", "song": "skip-to-my-lou", "mode": "play" }
```

## How to add a chord to the library

Add an entry to `"library"` (open-string frets for G C E A, `-1` = muted; fingers 1-4, `0` = open):

```json
"Fmaj7": { "name": "Fmaj7", "frets": [2, 4, 1, 0], "fingers": [2, 4, 1, 0], "tip": "Stretch, then relax.", "kind": "major" }
```

Then list its id in a group in `"chordGroups"` to show it on the All chords screen, or in `"chart"` (`majors` / `minors`, one per key, in order C Db D Eb E F F# G Ab A Bb B) to show it on the Chord chart. For a chord played high on the neck add `"base": 3` (the fret the diagram starts at; `frets` stay absolute). Colour, shape and number are assigned
automatically (never colour alone), and the listening template is built from the frets. Library chords never compete with
each other in the matcher, so adding one cannot make the four lesson chords harder to recognise.

`"mode": "listen"` plays the backing band for the child to hear; `"mode": "play"` listens to them strum.

Other things you can edit in the same block: lesson order, step text (keep each `say` to **8 words or fewer**; a
test enforces this), chords and fingerings, strum patterns, tips for the parent area. Hand-specific wording uses the tokens
`{fretHand}`, `{FretHand}`, `{strumHand}`, `{StrumHand}` so left-handed mode reads correctly.

## How to adjust the thresholds

Everything the "ears" do is in the `LISTEN` object (search `const LISTEN` in `index.html`), each value with a comment:

| Setting | Default | Turn it when… |
|---|---|---|
| `CLARITY_MIN` | 0.9 | Tuner ignores a quiet uke → lower a little (0.85). Tuner jumps around → raise. |
| `PITCH_MEDIAN` | 5 | Number of frames median-smoothed for the tuner. |
| `ONSET_MIN_RMS`, `ONSET_AMBIENT_MULT`, `ONSET_RATIO` | 0.012, 3, 1.8 | Strums not noticed → lower. Claps/chatter counted as strums → raise. |
| `AMBIENT_MS` | 2000 | Length of the "Shh… listening to the room" calibration. |
| `CHROMA_FROM_MS`..`CHROMA_TO_MS` | 150..450 | The ~300 ms window averaged after the strum onset. |
| `COMPRESS` | 0.5 | Chroma power compression. Lower = quiet strings matter more. |
| `ACCEPT` / `ALMOST` | 0.75 / 0.60 | Cosine-similarity cut-offs for "yes" and the gentle "almost!" band. |
| `WIN_MARGIN` | 0.02 | Expected chord must also be (about) the best match, so Am doesn't pass as F. |
| `BUZZ_RATIO`, `BUZZ_GAIN` | 0.5, 0.02 | How easily a "buzzy / muted finger" tip appears. |

Tuning tolerance (±10 / ±15 / ±25 cents) and the finger-rest break length are in the parent Settings.
Chord **templates** are *built from the fingering* (open-string notes + frets + a harmonic model, `Theory.HARMONICS`),
never typed by hand. The parent area → Tools → "Chroma templates and thresholds" shows the vectors in use.

## Self-tests (hidden harness)

* **Parent area → Tools:** 🔊 *440 Hz test tone* (renders a tone with tone.js and runs it through the same pitch code as the
  mic; it must read **A4 within ±3 cents**) and 🧪 *Chord self-test* (synthesises C, Am, F, G7 with tone.js, 20 trials each,
  two voices, random detune and strum timing, then classifies them with the **same `Listener` code the mic uses**).
* **Route `#/__test`:** the same buttons plus a left-handed mirror check and a buzz-finger test.
* **Console:** `UkeTest.Harness.chordTrials(20)`, `UkeTest.Harness.tunerTest(440)`, `UkeTest.Harness.mirrorCheck()`.
* `?speed=4` on the URL runs the metronome 4× faster (for automated tests).

## Porting to guitar

The app was written so a guitar edition is mostly **data**:

1. In the JSON add `instruments.guitar` with six strings (`midi` 40, 45, 50, 55, 59, 64) and set `"defaultInstrument": "guitar"`.
2. Give each chord a 6-number `frets` array (`-1` = muted) and `fingers`. Diagrams (svguitar `strings: 6`), chroma templates,
   buzz detection, left-handed mirroring, chord stickers and the tuner target list all derive from those arrays.
3. Rewrite the lesson text/steps and songs. `tune` steps use `"string": 0..5`.

A prototype swap-in (E, A, D, G, B, E strings; Em, Am, C, G) rendered mirrored diagrams and classified synthesized guitar
chords 40/40 with **no code changes**. Left to do for a polished guitar edition: guitar artwork (the `Art.ukeSvg` drawing),
a barre-chord diagram style, and a low-E-friendly analysis window (see KNOWN_LIMITS.md).

## Code map (inside `index.html`)

`Theory` / `LISTEN` / `Matcher` / `Listener` (pure audio logic) → `Libs` (CDN loader) → `Store` (storage) →
`Content` (JSON) → `Say` (speech + captions) → `Sound` (tone.js) → `Mic` (mic + calibration) → `Art` / `Diagram` (SVG) →
`Clock` / `Rhythm` (metronome and hit matching) → `Steps` (one renderer per step type) → `Lesson` / `Screens` / `Session`
(router, runner, break) → `Music` / `Adult` (adult version: theory + screens) → `Parent` → `Harness` → `route()` / boot.

## How to extend the adult version

Guitar content sits in the same `"adult"` block as `"gQualities"`, `"gAliases"`, `"gScales"`, `"gStrums"`, `"gPicks"`, `"gProgressions"`, `"guitarShapes"` (name → frets and fingers, `x` = muted) and `"learn"`; the guitar itself is `"instruments"."guitar"`. Add a guitar-only sample song with `"only": "guitar"`.

All in the JSON block under `"adult"`: add a chord type to `"qualities"` (intervals in semitones; it appears in all 12 keys automatically), a scale to
`"scales"`, a strum to `"strums"` (one entry per eighth note: `D`, `U`, `x` chop or empty), a picking pattern to `"picks"` (string numbers 1-4,
an inner list plays strings together), a progression to `"progressions"` (roman numerals, `b` = flat, lower case = minor, `°`, `7`, `maj7`),
or a sample song to `"samples"` (chord-sheet text).
