# DEAD ZONE — Kiro Spec

## Requirements

### Functional
- REQ-01: Fetch the AWS Health RSS feed from `https://health.aws.amazon.com/health/status/rss` on page load, using the `api.allorigins.win` CORS proxy.
- REQ-02: Parse and display each incident item in a table with columns: SERVICE, STATUS, DETAILS, UPDATED.
- REQ-03: Classify each item as DEAD (outage), WOUNDED (degraded/impaired), or ALIVE (operational) based on title/description keywords.
- REQ-04: Show a full-page "THE DEAD REST TONIGHT" banner when the feed has zero items.
- REQ-05: Auto-refresh the feed every 5 minutes.
- REQ-06: Provide a toggle button to play/stop a looping Web Audio API chiptune riff (no autoplay).
- REQ-07: The chiptune engine must use a square-wave oscillator with WaveShaperNode distortion, playing a power-chord progression E5→D5→C5→D5 at 120 BPM in 8th-note rhythm.

### Non-Functional
- REQ-08: Zero build step — a single `index.html` opens directly with `open index.html` or any static server.
- REQ-09: No external JavaScript libraries or external audio files.
- REQ-10: Page must load from `file://` protocol (no server required).

## Design

### Visual
- Full dark background: `#0a0008` (near-black purple-black).
- Pixel font: Press Start 2P (Google Fonts CDN).
- Color palette: blood red (#8B0000, #CC0000), bone white (#E8E8D0), rusted orange (#CC5500), sickly green (#3A5A00), deep purple (#2D0057).
- CRT scanline effect: `repeating-linear-gradient` overlay at z-index 9999.
- Eddie-style skull mascot: pure SVG pixel art (16×16 pixel grid), no emoji.
- Animated pixel bats in header decoration row.
- Pixel tombstone SVG decorations.
- Degraded rows get animated left-border pixel flame (CSS `@keyframes`).
- Outage rows pulse background color.

### Layout
```
┌─────────────────────────────────────────────────────┐
│  [SKULL SVG]  DEAD ZONE                             │
│               AWS SERVICE HEALTH MONITOR            │
├─────────────────────────────────────────────────────┤
│  [BAT ROW]                                          │
├─────────────────────────────────────────────────────┤
│  LAST UPDATE timestamp         [🎸 PLAY THE DIRGE] │
├─────────────────────────────────────────────────────┤
│  "THE DEAD REST TONIGHT" banner  (all-clear only)  │
│  OR: incident table with tombstone decorations      │
└─────────────────────────────────────────────────────┘
```

### Audio Engine
- `AudioContext` created on first user click (browser policy).
- Lookahead scheduler pattern: `setTimeout` loop scheduling notes 100ms ahead.
- Power chord = root + 5th (+7 semitones) + octave root.
- Progression: E5→D5→C5→D5, 4 eighth-notes each, looping.

## Tasks

- [x] TASK-01: Write index.html with inline CSS + JS (no build step)
- [x] TASK-02: Implement RSS fetch + DOMParser XML parsing
- [x] TASK-03: Implement status classifier (keyword regex)
- [x] TASK-04: Render incident table with badge and flame animations
- [x] TASK-05: Implement Web Audio chiptune engine (scheduler pattern)
- [x] TASK-06: Add pixel skull SVG (Eddie style)
- [x] TASK-07: Add pixel bat, tombstone SVG decorations
- [x] TASK-08: Add CRT scanline overlay
- [x] TASK-09: Add all-clear banner
- [x] TASK-10: Wire music toggle button
- [x] TASK-11: Add Kiro spec, steering, and hook files
- [x] TASK-12: Git init, README, LICENSE, .gitignore
- [x] TASK-13: Push to public GitHub repo
