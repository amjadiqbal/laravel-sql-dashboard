# Package art standard, v2: "one idea per package, only the maker's mark repeats"

v2 adopted 2026-12-16 (Amjad approved; Laravel packages coordinator). It replaces v1 ("show, don't decorate",
2026-12-02), whose covers were true inside but shared one frame: Geist on a navy dot grid, Tailwind `-400`
accents, a two-tone headline, pill chips, a traffic-light code card, a fixed grid. At thumbnail size the four
covers were the same picture, and the frame read as AI-made.

The research behind v2, with sources, case studies and reference images:
`Products/marketplaces/laravel/research/art-2026-12-16/ART-RESEARCH.md` (and `reference/`). The ledger of
every cover made under v2: `research/art-2026-12-16/ART-LEDGER.csv`.

## Principle

**Every package gets its own idea. Only the facts and a small maker's mark repeat.**
The art must be (1) true, (2) about this package and no other, (3) visibly chosen by a person.

## What carries over from v1 (unchanged)

- **Truth.** Every code line is copied from the README. Every number, chart line, UI pixel and output comes
  from the package running in a scratch Laravel app on seeded demo data, never typed in by hand. Demo data is
  labelled as demo data (on the art where figures could be mistaken for claims, and in the README alt text).
- **The lead example must draw a good result.** If the README's first example draws a weak picture, add a
  short real example to the README top and use exactly that.
- **Capture scripts live in the repo** (`art/src/capture/`), never only in a scratchpad. Use fixed seeds so the
  same dataset comes back.
- **Advisors need a real database with real problems**: native Homebrew servers (MySQL, PostgreSQL, Redis) on a
  non-default port, data directory in the scratchpad, socket path under `/tmp`, stopped by PID; problems built
  on purpose and traffic generated so every finding shown is one the package really found.
- **Demo GIF**: ≤ 10 s, 800 px wide, ≤ 2.5 MB. It follows the real happy path (required fields filled, real
  controls clicked) and shows a change you can see without reading. On a busy machine build it from
  Playwright screenshots assembled with the ffmpeg concat demuxer, not a screen recording (list the final
  hold at half its length; the demuxer plays the repeated last entry again).
- **Crops at 1:1** when a real UI crop is used: capture at a viewport where the element has its final width,
  deviceScaleFactor 2.
- **Brown scan** on every PNG and a sample of GIF frames: count pixels with hue 0–45°, saturation > .3,
  value .15–.7. Count only fills: anti-aliased edges of solid warm text and thin lines are allowed; map the
  pixels with a mask image before deciding. No translucent warm fill anywhere.
- **Social preview**: 1280×640, under 1 MB, uploaded in GitHub Settings → Social preview via Claude in Chrome,
  then `gh api graphql -f query='{repository(owner:"amjadiqbal",name:"<repo>"){usesCustomOpenGraphImage}}'`
  must return true and the served image must be byte-identical to the file.
- **Check before going live**: send the rendered files to the coordinator; Amjad sees the cover first.
- **Clean up**: stop scratch servers and databases by PID, remove launch entries, delete scratch apps.

## The process, per package (in this order)

1. **Write the one-sentence job** of the package in plain words.
2. **Pick a concept from the job, not from a style.** Write down 5 metaphors; keep the one that is (a) drawable
   with simple shapes, (b) specific to this job, (c) carries a small joke or human detail. Concept families
   (record the one used in the ledger):
   - **Object**: the job as an everyday object (a receipt, a chart recorder, a luggage tag, a fuse box).
   - **Marked-up document**: real output printed on paper and annotated by hand (rough.js marks, margin notes).
   - **Hand-drawn diagram**: what it does as a rough.js/Excalidraw sketch with real names in it.
   - **Data as typography**: the real numbers set huge, poster style.
   - **Proof chart**: a chart of real measurements, styled as the concept, not as a dashboard widget.
   - **Terminal**: a VHS recording or a terminal-built header.
   - **Pixel/ASCII**: a pixel- or character-built mark or texture.
   - **Wordmark only**: a drawn or modified wordmark when no good image exists.
   - **Commissioned illustration/mascot**: flagships only (see the research).
3. **Choose type, palette and layout from the vetted lists below**, different from the last three ledger rows
   on at least three of five axes: concept family, layout, display typeface, palette, medium.
4. **Draft at thumbnail first** (400×200). If the idea doesn't read there, change the idea, not the polish.
5. **Build with code** (below), then add **one human touch** a generator would not choose: a tilted sheet, a
   hand-written note, a torn edge, an off-grid element, a joke in the small print, a misregistration.
6. **Review** with the checklist, write `art/src/CONCEPT.md`, add the ledger row, send for Amjad's look, ship.

## Deliverables (all in `art/`)

| File | Size | Notes |
|---|---|---|
| `hero.png` (+ `hero-dark.png` only if the concept needs it) | 2560×1280, or a wider strip | README top. Prefer one image on its own opaque ground that works in both GitHub themes; a light paper cover in dark mode is fine and stands out. |
| `social-preview.png` | 1280×640, < 1 MB | The same concept recomposed for the card (not a crop of the hero). Must read at 400×200. |
| `icon.svg`, `icon.png` | 512×512 | The concept reduced to one mark. Works at 32 px on light and dark. No stock shapes (shield, check, sparkle, bolt, rocket, gear), no gradient tile. |
| `demo.gif` (+ `demo.mp4`) | 800 px wide, ≤ 10 s, ≤ 2.5 MB | UI packages: Playwright stills or recording. CLI packages and Rust crates: a VHS `.tape` kept in `art/src/demo.tape`. |
| `screenshot.png` | full real screen | Further down the README. |
| `src/` | | Everything that rebuilds the above, plus `CONCEPT.md`: job, metaphor, palette, type and licences, the human touch, the one choice only a person would make, the checklist result. |

Old v1 files (`banner-dark.png`, `banner-light.png`) are removed when a package moves to v2.

## Techniques (all code-made; no AI image generation)

- **Flat SVG drawn by hand in code**: few shapes, 2–3 colours, a deliberate imperfection (stroke width
  variation, slight rotation, overlaps). Draw it; don't assemble icons.
- **rough.js** (MIT) for hand-drawn marks; always set `seed` so renders are reproducible, `roughness` 0.8–1.6.
- **Real output annotated**: real code, real numbers and real lines, marked up with rough.js circles, arrows,
  underlines and a handwriting face for notes. No cards with soft shadows around them.
- **Print texture in code**: paper grain (SVG `feTurbulence`, neutral grey, never warm), halftone or dither,
  riso misregistration (offset one colour layer 2–4 px). Overprints: blue or black over orange or yellow makes
  brown; avoid those pairs.
- **Data as type**, **generated charts from real data** (styled as the concept: plotter pen, chalk, print),
  **pixel/ASCII** marks, **VHS** tapes for terminals, an optional **photograph of something real**.

## Vetted typefaces (free; licence checked on Fontsource or Google Fonts before first use)

**Banned as display faces:** Geist, Inter, Inter Tight, Space Grotesk, Instrument Serif, Roboto, system UI
fonts. Never reuse the previous package's display face.

| Role | Faces |
|---|---|
| Grotesk / neo-grotesk display | Bricolage Grotesque, Schibsted Grotesk, Familjen Grotesk, Hanken Grotesk, Archivo / Archivo Black, Chivo, Mona Sans, Hubot Sans |
| Condensed / poster | Big Shoulders Display, Bebas Neue, Oswald, Antonio, Barlow Condensed, Saira Extra Condensed |
| Characterful / wide | Syne, Unbounded, Dela Gothic One, Rubik Mono One, Bagel Fat One, Caprasimo |
| Serif / editorial | Fraunces, Young Serif, Gloock, DM Serif Display, Newsreader, Literata, Libre Caslon Display |
| Monospace (real code only) | IBM Plex Mono, JetBrains Mono, Martian Mono, Commit Mono, Monaspace, Chivo Mono, Courier Prime, Victor Mono |
| Pixel / terminal | Departure Mono, Silkscreen, Pixelify Sans, VT323, Press Start 2P |
| Handwriting (notes only, never real data) | Caveat, Kalam, Gochi Hand, Excalidraw's Virgil/Excalifont |

One display face + one mono (for real code) + optionally one hand face. Self-host from Fontsource
(`npm pack @fontsource/<face>`, take the latin `.woff2` files) and note the licence in `CONCEPT.md`.

## Vetted palettes (2–3 colours, solid fills only, brown-safe)

Pick one per package and don't reuse any of the last three ledger rows.

| Name | Colours | Mood |
|---|---|---|
| Graph paper | `#EEF4EF` paper, `#C9DFCF` grid, `#1F3FD1` pen blue, `#E5243B` red pen (lines only) | technical drawing |
| Proof sheet | `#F7F7F4` paper, `#161616` ink, `#E8173C` correction red (strokes and text only) | marked-up printout |
| Cobalt + lemon | `#0038FF`, `#F5F05A`, `#FFFFFF` | Swiss poster |
| Blueprint | `#1D3A8A` ground, `#EAF0FF` lines, `#FFE14D` highlight | engineering |
| Chalkboard | `#1E2B24` slate green, `#F1F4EE` chalk, `#8FE3C9` mint | teaching/diagram |
| Riso pink + teal | `#FF48B0`, `#00838A`, white paper (overprint = dark violet, never brown) | print, playful |
| Signal | `#101418` ink, `#ECEFF3` ground, `#00C27A` signal green | instrument panel |
| Lime on ink | `#151A1E`, `#C8F169`, `#FFFFFF` | terminal, high contrast, flat (no glow) |
| Ice | `#E6F1F8`, `#0B4F6C`, `#FF3864` | cold data, one hot mark |
| Newsprint | `#E9EBEE`, `#121212`, one spot colour per package (not amber/orange) | editorial |

Real UI crops keep the package's own colours. Every palette still goes through the brown scan.

## The maker's mark (the only thing that repeats)

One small mono stamp, same place, same size, on every hero and social preview: bottom-right, 1 line,
`amjadiqbal / laravel — No. NN` (NN = the package's catalogue number in the ledger). Set in the package's own
mono face at about 2% of the image height, in the palette's ink. Nothing else is shared: not the layout, the
face, the palette or the icon shape.

## The avoid list ("looks AI"; each cover hits at most 1, 0 is the target)

- **Type:** Geist, Inter, Inter Tight, Space Grotesk, Instrument Serif, Roboto or system UI as the display face;
  a serif-italic accent word inside a sans headline; a two-tone headline or gradient text; the "Short. Punchy."
  two-full-stop cadence or copy that fits any product; monospace for non-code text; all-caps micro-labels
  everywhere.
- **Colour and light:** purple, indigo or violet-to-blue gradients; cyan-on-dark; neon on near-black;
  unmodified Tailwind `-400`/`-500` swatches as the brand colour; glows, coloured shadows, radial blobs,
  aurora or grainy mesh gradients; glassmorphism; dark by default with grey body text; any brown or translucent
  warm fill.
- **Layout and shapes:** text left / card right / chips at the bottom; traffic-light dots on a window; pills with
  coloured dots, badges above the title, a row of three of anything; coloured left/top borders on cards, cards in
  cards, 12–16 px radius with a soft 40 px shadow on everything; a dot grid or faint line grid "for texture"
  (a grid that is the concept's own paper, such as graph paper on a chart recorder, is not decoration);
  perfect centring and symmetry; decorative sparklines or fake UI bars.
- **Imagery:** isometric 3D, floating cubes, low-poly, orbs; stock icon shapes (shield-check, sparkles, bolt,
  rocket, gear); any AI-generated image; an icon that would still make sense on another package.

## Review checklist (all must pass)

- [ ] **Swap test:** put another package's name on it. If it still works, the concept is too generic. Redo.
- [ ] **Avoid-list count:** 0 target, 1 limit. Name the **one choice only a person with an opinion would make**
      in `CONCEPT.md`; if you can't name it, it fails.
- [ ] **Ledger diff:** differs from each of the last three rows on ≥ 3 of 5 axes.
- [ ] **Truth:** every code line from the README, every number and line from the running package; demo data
      labelled.
- [ ] **Thumbnail:** the social preview reads at 400×200; the icon at 32 px on light and dark.
- [ ] **No AI images**, no stock icon shapes, no copied art, logo or mascot.
- [ ] **Brown scan** = 0 fills on every PNG and on GIF frame samples.
- [ ] **Type:** no banned display face; licences noted.
- [ ] **One human touch** present.
- [ ] Amjad has seen it (via the coordinator) before it is committed or uploaded.
- [ ] Social preview uploaded; `usesCustomOpenGraphImage` true; served image byte-identical.

## Rebuilding sql-dashboard's art (No. 01, "the chart recorder")

`art/src/` holds `CONCEPT.md`, `hero.html` (renders `hero.png` and `social-preview.png` with `?view=hero|card`),
`icon.svg` source notes, `render.mjs`, the fonts, `vendor/rough.js`, `data/` (the real series exported from the
package) and `capture/`:

1. Scratch app: `ci-serial.sh composer create-project laravel/laravel <app>`; install the package from
   `git archive HEAD` through a non-symlinked path repo; unique `SESSION_COOKIE`; `MAIL_MAILER=log`; a read-only
   `dashboard` SQLite connection; `php capture/seed-shop.php database/shop.sqlite`; `php artisan migrate`;
   `php artisan tinker --execute="require 'capture/seed-dash.php';"`; `php artisan sql-dashboard:run-checks --force`.
   The scratch-only `/dev-login` route signs in the capture scripts; never ship it.
2. Serve it; `node capture/export-data.mjs data/` reads the real series from the package's own rendered chart
   (the `<title>` of every point) and the real check line from the Checks page.
3. `node render.mjs` from `art/src` writes `hero.png`, `social-preview.png` and `icon.png`.
4. Review (checklist above), brown scan, thumbnail check; demo stills as before (`capture/demo.mjs`).
