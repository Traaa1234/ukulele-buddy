# Known limits of in-browser chord detection, and what to build next

## Known limits

**Chroma can't tell chords apart as well as it seems in a quiet lab.**

1. **Neighbouring chords share notes.** Am (A C E) and F (A C F) differ by one pitch class; C (C E G) and Am share two.
   With real instruments, room reverb and sloppy tuning the cosine scores sit close together. The app therefore requires the
   expected chord to be the best match (`WIN_MARGIN`), not just above 0.75. Even so, a half-pressed F can pass as Am.
2. **A chord is only "heard" if you strum all strings.** Fingerpicked or partial strums produce a thin chroma vector that
   scores low. We tell kids to "strum down once".
3. **Fundamental resolution.** The 8192-sample window gives ~5 Hz bins at 44.1 kHz. That separates ukulele notes
   (C4 and up) but **not** the low strings of a guitar, so a guitar edition needs a longer window or a constant-Q transform.
4. **Buzz / muted-finger detection is only partly possible.** It works when the fretted note is a pitch the open strings
   don't also play (F finger 1, G7 fingers 1 and 3 were blamed correctly 8/8 in tests). When an open string doubles the same
   pitch (the ring finger in C, middle finger in Am and F), a muted finger removes only half of that pitch's energy, and it is
   found only 2–4 times in 8 (with ~1 in 20 false alarms on clean chords). The tip shows only when the strum wasn't already
   accepted, so it never nags a correct chord.
5. **Synthetic ≠ real.** The ≥ 90 % result (100 % in our runs) is on tone.js plucked and sawtooth voices, with ±15 ¢ random
   detune and a 12–32 ms strum spread, with and without pink noise. Real nylon and fluorocarbon strings, cheap tablet mics,
   cases, finger squeak and a singing child will behave differently. **Please test with real ukes and tune `LISTEN`.**
6. **Onset detection is a simple RMS spike.** Clapping, talking, a dropped pencil or the app's own speaker (when "Band" is on) can
   count as a strum. Calibration (2 s) raises the threshold in a noisy room, but it can't tell a clap from a strum. It
   also assumes the room is quiet for those 2 seconds.
7. **Timing is approximate.** Mic onsets are polled every 40 ms from the main thread and the tab can be throttled, and Bluetooth
   speakers/headphones add latency. We fix 60 ms of latency and accept hits within ±0.35 beat. Stars reward effort, not precision.
8. **Pitch detection** (pitchy) needs a single clear note. Open-string tuning works; a chord or a buzzing string gets no
   reading, and the child can always use "close enough" or "I did it!". Tuning to a different octave is folded, so low-G
   and high-G both work, but the app can't *prove* which G is fitted.
9. **Browser quirks.** iOS Safari must unlock audio and the mic from a tap, so there is a visible "Let Plink listen" button
   and nothing starts by itself. Speech voices vary by device (some have no English voice; captions always show the line).
   `localStorage` can be disabled in private tabs (progress then lives in memory only, and the parent area says so). No
   Subresource-Integrity hashes are on the CDN tags because jsDelivr's `+esm` bundle for pitchy is generated on demand.
10. **Down/up strum direction is not checked.** The down-down-up-down lesson only checks that you *played on the beats*.
11. **Strum patterns are simplified** to one strum per beat (D D U D). Real ukulele rhythm uses eighth notes.
12. **Songs are charted by ear in 4/4**, with a chord per bar. Row Row Row Your Boat and London Bridge are really 6/8 and 2/4.
    Teachers can re-chart them in the JSON.
13. **Look-alike chords are not told apart (library chords).** The 13 extra chords are recognised 100% of the time when
    played correctly (20 trials each, two synthetic voices), but a chord that shares three of its four notes is also
    accepted: Cmaj7 vs C or Em, C7 vs C or Cmaj7, A vs A7, D vs D7 or Dm, Am7 vs most things. G vs G7 is separated only by
    a wider margin (`WIN_MARGIN_EXTRA`), and a G7 played where G is asked is rejected but a G played where G7 is asked is
    accepted. This is why the app never blocks on listening and always has "I did it!".
14. **Chart fingerings are one common voicing per chord.** Barre chords (Db, E, F#, Ab, B, C#m, Bbm, Bm) use a flat finger or a
    stretch that small hands may find hard; teachers can swap in easier voicings in the JSON (`"library"`). The I – IV – V
    screen uses plain triads, with the dominant 7th (G7, D7, A7, E7, C7) offered only for the five friendly keys.
15. **Adult chord shapes are computed, not hand-picked.** Apart from the shapes taught in the lessons, the finder ranks every playable
    shape by a simple "ease" score (fewer fingers, smaller stretch, lower on the neck, open strings help). The first shape is usually
    the one a teacher would show, but not always, and some barre shapes need a strong index finger. The adult version does not use
    the microphone: it is for reading, hearing and practising along. Chords outside the 17 lesson/library chords are not matched by the listener.
16. **Pop songs are not included.** Their lyrics are copyrighted. The progression screen names a few songs only as examples of where a
    pattern is used (chords are facts, lyrics are not included), and "My songs" lets you keep your own sheets.
17. **Pattern playback is approximate.** It uses browser timers, so on a very busy device the beat can wobble a little. Down strums
    and up strums differ only in direction and loudness, and the muted chop is a short click, not a real muted strum.

18. **The guitar section has no microphone tuner or chord listening.** The mic features (tuner, "I heard your chord") are built for the ukulele lesson set. For tuning, the guitar section plays reference notes for you to match by ear; a clip-on tuner or a tuner app is more exact.
19. **Guitar shapes beyond the 33 hand-written ones are computed.** The search picks playable, low-on-the-neck shapes with the root in the bass, but it knows nothing about style, so now and then the first suggestion is not the shape a teacher would choose (for example Ab7 starts on its fifth). Check the other shapes shown.
20. **Guitar-only chord types** (power chords, 7sus4, maj9, m9, 6/9, 13, 7#9) are available only inside the guitar section. In the ukulele screens those names in a pasted chord sheet show "No shape for this one".
21. **Position buttons are a teaching aid.** Position N is the fret window that starts at the N-th scale note on the lowest string. It matches the familiar pentatonic boxes, but for seven-note scales it is one reasonable grouping, not the only one.

## What I would add next

* **Strum-direction detector.** Compare the spectral centroid / onset ordering across the strum: a down strum brightens
  from G to A strings, an up strum the reverse. This would verify the D-D-U-D lesson.
* **Real-instrument calibration set.** Record 20 strums of each chord on soprano, concert and tenor ukes (and a low-G) with
  children's hands, then tune `HARMONICS`, `COMPRESS` and thresholds, or fit templates from data.
* **Per-string "ring-out" check.** Strum slowly and look at each open string's decay in a longer window, so a muted finger
  is detectable even when an open string doubles its note.
* **Band / multiplayer mode.** Several kids on several devices, each assigned a part (rhythm, chord, melody). Needs local
  networking (WebRTC) and consent flows, so it is deliberately not in this offline-only build.
* **Backing tracks that don't leak into the mic** (headphones detection, or echo-aware onset gating while the band plays).
* **An AudioWorklet analyser** so pitch/onset run off the main thread, with sample-accurate onset times.
* **Practice plans from the log** ("tune-up and 2 min of C↔Am today"), and a teacher view for a small classroom (still local-only,
  e.g. exporting a progress file).
* **Guitar edition** (see README): new artwork, barre-chord diagrams, a low-E-capable analysis window.
* **More content:** extra public-domain songs, a "strum-along" with eighth notes, left-hand finger-strength mini-games, and
  translated captions/voices.
