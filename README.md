# Computer Motherboard · Hind-TechLab

An interactive, bilingual (English / العربية) educational web presentation about computer motherboards,
built for diploma-level electronics engineering students. Pure HTML, CSS and JavaScript — no build step,
no external dependencies, works offline and on GitHub Pages.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or open `index.html` directly in a browser.

## Publish with GitHub Pages

Settings → Pages → *Deploy from a branch* → `main` / root. The site entry point is `index.html`
(`.nojekyll` is included so every asset is served as-is).

## What's inside (22 scenes)

| # | Scene | Interaction |
|---|-------|-------------|
| – | Opening boot sequence | Animated circuit traces converge on the Hind-TechLab chip, UEFI-style POST log |
| 1 | Welcome | Animated hero, quick jump to the explorer |
| 2 | What is a motherboard? | Definition, three functions, zoomable classic board diagram |
| 3 | Anatomy overview | Six building blocks highlighted on a live board map |
| 4 | Labelled diagram | Inspection lens with adjustable zoom |
| 5 | **Motherboard explorer** | 17 clickable hotspots, X-ray mode, category filter, guided tour, info panel |
| 6–15 | Component deep dives | CPU socket (LGA/PGA), EPS 8-pin, ATX 24-pin power-on sequence, multi-phase VRM simulator, PWM fan lab, USB headers, DIMM dual-channel, SATA/IDE/NVMe speed race, PCIe lane explorer, I/O ports |
| 16 | How components communicate | Animated bus diagram: boot, launch a game, save a file, stream video |
| 17 | Form factors | Mini-ITX / Micro-ATX / ATX / E-ATX drawn to scale + comparison table |
| 18 | Case sizes | "Which case fits this board?" + case comparison chart |
| 19 | Matching activity | Drag-and-drop or tap-to-pair |
| 20 | Identification challenge | 10 timed rounds on the real board photo |
| 21 | Quiz | 10 random questions from a 14-question bank, instant feedback, score ring, review |
| 22 | Summary | Recap + your activity scores |

## Controls

| Key | Action |
|-----|--------|
| `→` / `←`, `PageDown` / `PageUp`, `Space` | Next / previous (arrows follow reading direction in Arabic) |
| `Home` / `End` | First / last scene |
| `F` | Full-screen presentation mode |
| `L` | Switch English ↔ العربية (full RTL) |
| `M` | Slide map |
| `X` | Toggle X-ray on the explorer |
| `1`–`4` | Answer quiz options |

Touch: swipe left/right. Deep links: `index.html#5` opens scene 5.

## Project structure

```
index.html            entry point and scene markup
css/style.css         design system, layouts, responsive + RTL rules
js/data.js            bilingual content: components, hotspots, quiz, activities
js/fx.js              helpers, circuit-trace background, boot sequence
js/widgets.js         board stage, deep-dive simulations, data-flow, sizes
js/activities.js      matching, identification challenge, quiz, recap
js/app.js             navigation, language, full screen, explorer, lens, overlays
assets/img/           images extracted from the course slides
assets/fonts/         self-hosted Orbitron, Space Grotesk, JetBrains Mono, Cairo (SIL OFL)
```

Hotspot geometry lives in `js/data.js` (`areas`, in the 504 × 596 pixel space of
`assets/img/board-explorer.jpg`), so components can be added or adjusted without touching the code.
