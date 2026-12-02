# Theme Steering — DEAD ZONE Pixel-Art Heavy Metal Halloween

## Locked Aesthetic Rules

This project has a strict visual identity. All contributions MUST follow these rules.

### Color Palette (locked — no substitutions)

| Token         | Hex       | Use                              |
|---------------|-----------|----------------------------------|
| `--bg`        | `#0a0008` | Page background                  |
| `--blood`     | `#8B0000` | Borders, shadows, accents        |
| `--blood-lt`  | `#CC0000` | Primary text highlights, flames  |
| `--bone`      | `#E8E8D0` | Body text, headings              |
| `--rust`      | `#CC5500` | Warnings, wounded state          |
| `--sick`      | `#3A5A00` | Operational/alive state          |
| `--purple`    | `#2D0057` | Header background, row accents   |
| `--purple-lt` | `#5a0099` | Hover states, secondary accents  |

No other colors unless explicitly approved.

### Typography
- **Font:** Press Start 2P (Google Fonts CDN) — the ONLY allowed typeface.
- Font sizes use `px` or `clamp()` only. No `rem`, no `em`.
- Letter spacing: at minimum 1px on all headings, 2px+ on section labels.

### Icons and Graphics
- **No emoji for structural icons.** Use SVG pixel art or CSS shapes.
- Eddie skull: SVG only (see `index.html`), never an emoji skull.
- Bats, tombstones: pixel-grid SVG (viewBox multiples of 2×2 pixels).
- CSS `image-rendering: pixelated` on all SVG elements.

### Effects
- CRT scanline: `body::before` with `repeating-linear-gradient`, `pointer-events: none`, `z-index: 9999`. Do not remove or disable.
- Animations: CSS `@keyframes` with `steps()` timing for pixel-art feel. Avoid `ease` or `cubic-bezier`.
- Outage rows: pulsing background animation.
- Degraded rows: animated left-border pixel flame.

### Borders and Layout
- All borders: `1px solid <color>` only. No `border-radius`. No rounded corners.
- Pixel art aesthetic means hard edges everywhere.
- Box shadows use solid pixel offsets: `2px 2px 0 #330000` style (not blurred except for glow effects).

### Audio
- Web Audio API only. No `<audio>` tags, no external audio files.
- Must not autoplay (browser policy + UX requirement).
- Square wave + WaveShaperNode distortion only. No other waveform types allowed.

## What NOT to Do

- ❌ No light backgrounds, light color schemes, or "clean" UI styling.
- ❌ No rounded corners, gradients used as fills (scanlines are an overlay, not a fill).
- ❌ No external JavaScript libraries.
- ❌ No emoji used as structural icons (decorative text ☠ in ASCII bands is fine).
- ❌ No build tools, bundlers, or compiled assets — must remain `open index.html` runnable.
- ❌ No new colors outside the locked palette without explicit approval.
