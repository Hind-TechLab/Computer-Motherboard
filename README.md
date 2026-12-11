# Computer Motherboard · Hind-TechLab

An interactive, bilingual (English / العربية) 16:9 presentation about computer motherboards for
diploma-level electronics engineering students. Plain HTML, CSS and JavaScript: no build step and no
external requests, so it runs offline and on GitHub Pages.

All graphics are original SVG drawn in code (`js/board.js`, `js/widgets.js`). The site contains no
photographs or slide images.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish with GitHub Pages

Settings → Pages → *Deploy from a branch* → `main` / root. The entry point is `index.html`.

## Presentation layout

The stage is a fixed 1920 × 1080 canvas, scaled to fit any landscape screen (projector, laptop, tablet,
phone in landscape). Each slide fits on one screen with no scrolling. On a phone held upright, the slides
reflow into a single column you can scroll.

## The 25 slides

| # | Slide | Interaction |
|---|-------|-------------|
| – | Boot screen | Animated POST log on the Hind-TechLab chip, language choice |
| 1 | Title | 3D-tilt SVG motherboard |
| 2 | What is a motherboard? | Four roles + isometric PCB layer stack you can explode and inspect |
| 3 | Six zones | Select a zone and it lights up on the board |
| 4 | **Motherboard explorer** | 20 clickable parts, category filter, X-ray labels, live signal paths, guided tour |
| 5–16 | Component lessons | CPU socket (LGA/PGA install steps), VRM buck simulator, ATX 24 / EPS 12V pinouts + power-on timing, chipset architecture, DDR4/DDR5 + channel simulator, PCIe slots to scale + lane bandwidth, M.2 sizes & keys, SATA connectors + speed race, BIOS/UEFI POST simulator & CMOS, fan PWM/tach lab, front-panel & USB headers, rear I/O panel |
| 17 | How components communicate | Animated packets on a system block diagram (boot, game, save file, stream) |
| 18 | Form factors | E-ATX / ATX / Micro-ATX / Mini-ITX drawn to scale |
| 19 | Which case fits? | Board vs case compatibility |
| 20 | Boot order | Put the power-on sequence in order |
| 21 | Matching | Drag-and-drop or tap-to-pair |
| 22 | Identification challenge | 10 timed rounds on the SVG board |
| 23 | Quiz | 10 random questions from a 16-question bank, instant feedback, score |
| 24 | Summary | Recap + your activity scores |
| 25 | References | Specifications and sources |

## Student handout

`handout.html` is a printable A4 handout built from the same lesson data. It has a cover page with a
numbered board map and a one-line summary of every component, then one page per component: what it does,
an everyday comparison, key points, how it works, words to know, workshop tips and space for notes.
It is available in English and العربية. Open it from the Summary slide, choose a language, then press
**Print / Save as PDF**. Add `?lang=ar` to the address to open it in Arabic.

## Controls

| Key | Action |
|-----|--------|
| `→` / `←`, `PageDown` / `PageUp`, `Space` | Next / previous (arrows follow reading direction in Arabic) |
| `Home` / `End` | First / last slide |
| `F` | Full-screen presentation mode |
| `L` | English ↔ العربية (full RTL) |
| `M` | Slide map |
| `X` | X-ray labels on the explorer |
| `1`–`4` | Answer quiz options |

Touch: swipe left/right. Deep links: `index.html#4` opens slide 4.

## Project structure

```
index.html          entry point and slide markup
css/style.css       design system, 16:9 stage, responsive + RTL rules
js/data.js          bilingual content: lessons, parts, activities, quiz, references
js/fx.js            helpers, circuit background, boot sequence, bidi handling
js/board.js         the SVG motherboard (interactive, X-ray, live signals)
js/widgets.js       per-component simulations and diagrams
js/activities.js    boot order, matching, identification, quiz, summary
js/app.js           navigation, scaling, language, full screen, explorer
handout.html        printable student handout (js/handout.js, css/handout.css)
assets/fonts/       self-hosted Orbitron, Space Grotesk, JetBrains Mono, Cairo (SIL OFL)
```
