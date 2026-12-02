# ☠ DEAD ZONE :: AWS Service Health Monitor ☠

> *"Can I play with madness? Can I play with AWS?"*

A pixel-art heavy metal Halloween dashboard for AWS service health — built for **Kiroween 2026 Costume Contest**.

---

## 🎸 What It Is

**DEAD ZONE** is a single-page AWS service health monitor styled as an Iron Maiden "Dance of Death" pixel-art experience.

- Fetches the live [AWS Health RSS feed](https://health.aws.amazon.com/health/status/rss) on load
- Classifies incidents as **DEAD** (outage), **WOUNDED** (degraded), or **ALIVE** (operational)
- Shows a **"THE DEAD REST TONIGHT"** banner when all services are up
- Plays a looping 8-bit power-chord riff via the Web Audio API
- Full CRT scanline overlay, animated pixel flames, bats, and tombstones

No build step. No dependencies. Pure HTML, CSS, and JavaScript.

---

## 🏃 How to Run

```bash
open index.html
```

Or serve it with any static server:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

---

## 🎃 Theme

Iron Maiden "Dance of Death" pixel-art heavy metal Halloween:

- **Font:** Press Start 2P (Google Fonts CDN)
- **Background:** `#0a0008` near-black purple-black
- **Colors:** blood red, bone white, rusted orange, sickly green, deep purple
- **Effects:** CRT scanline overlay, animated pixel flames on incident rows, flapping pixel bats
- **Mascot:** Eddie-style SVG pixel-art skull (no emoji — real SVG paths)
- **Audio:** Web Audio API square-wave + distortion chiptune, E5→D5→C5→D5 power chord loop at 120 BPM

---

## 🤖 Kiro Features Used

This project was built with [Kiro](https://kiro.dev) and demonstrates three Kiro AI-native features:

### 1. `.kiro/specs/dashboard.md` — Spec
A structured Requirements / Design / Tasks spec file that describes the entire dashboard. Kiro uses this to understand project intent and guide code generation.

### 2. `.kiro/steering/theme.md` — Steering
A steering document that locks the pixel-art heavy-metal aesthetic. Any AI-assisted edits in this project are constrained by these rules automatically.

### 3. `.kiro/hooks/validate-theme.json` — Hook
A file-save hook that fires whenever an `.html`, `.css`, or `.js` file is saved, reminding contributors of the theme rules. Keeps the aesthetic consistent across AI-assisted iterations.

---

## 🏆 Kiroween 2026

**Category:** Costume Contest

**Entry:** DEAD ZONE — dressing up AWS infrastructure monitoring in full Iron Maiden pixel-art regalia.

**Conference:** AWS re:Invent 2026 (November 30 – December 6, 2026)

---

## 📡 Data Source

AWS Health RSS feed: `https://health.aws.amazon.com/health/status/rss`
Fetched via CORS proxy: `https://api.allorigins.win/raw?url=`

---

## 📄 License

MIT — see [LICENSE](LICENSE)

---

*☠ Stay metal. Stay pixelated. ☠*
