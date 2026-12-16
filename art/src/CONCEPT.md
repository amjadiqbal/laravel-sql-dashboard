# laravel-sql-dashboard art, No. 01: "the chart recorder"

ART-STANDARD v2 (see `../ART-STANDARD.md`). Ledger row 01 in
`Products/marketplaces/laravel/research/art-2026-12-16/ART-LEDGER.csv`.

## Job

Saved read-only SQL that your team runs as charts, puts on dashboards, and checks on a schedule.

## Metaphor (concept family: object + proof chart)

A lab **strip-chart recorder**: a roll of graph paper runs under the pens. The query is fed in on a card; the
pens draw what it returns. It is a two-pen recorder:

- **pen 1 (blue)** draws the real 31-day "Revenue per day" line, the README's own query
  (`SELECT day, sum(total) AS revenue FROM orders WHERE status = {status} AND day >= {since} GROUP BY day`)
  run with `status = paid`, `since = -30 days`;
- **pen 2 (ink)** draws "Failed jobs per day" against a **red-pen dashed alert line at 0**: the package's real
  scheduled check "Failed jobs above 0", and the margin note is the check's real result ("failed is 3, above 0",
  mailed to ops@shop.test).

The strip header prints the run's real parameters and says "demo shop data".

## Truth

Every number and line comes from the package running in a scratch Laravel app on its demo shop
(`capture/seed-shop.php`, `capture/seed-dash.php`, `capture/seed-recorder.php`), exported from the package's own
rendered pages by `capture/export-data.mjs` into `data/`: the 31 chart points (each point's `<title>`), the rows
of "Failed jobs per day", and the check line. The query on the card is copied from the README top section.

## Type, palette, medium

- **Display:** Schibsted Grotesk 700 / 500 (OFL-1.1, `@fontsource/schibsted-grotesk` 5.3.1), the name set
  small and plain like a label on the machine.
- **Mono, real code and the recorder's printed data only:** IBM Plex Mono 400 / 500 (OFL-1.1,
  `@fontsource/ibm-plex-mono` 5.3.2).
- **Hand, notes only:** Caveat 500 / 600 (OFL-1.1, `@fontsource/caveat` 5.3.1).
- **Palette:** Graph paper: `#EEF4EF` paper, `#C9DFCF` grid (`#B5D0BC` every fifth line), `#1F3FD1` pen blue,
  `#E5243B` red pen (lines and text only), `#1C2430` ink, `#4B5560` graphite, `#D9E0DB` cool grey ground.
  No warm colour except the red pen's thin lines and text.
- **Medium:** flat SVG drawn in code, rough.js (MIT, 4.6.6, `vendor/rough.js`, fixed seeds) for the pencil
  circles and the red-pen arrow, SVG `feTurbulence` paper grain (neutral grey).

## Human touches

The paper roll sits 1.5° off level with a torn left edge; the query card is punched like a feed card and
tilted the other way; `{status}` and `{since}` are circled in pencil; there is an ink blot where the pen first
touched the paper; the red pen writes the alert in the margin with a hand-drawn arrow to the spike.

## The one choice only a person would make

Making it a **two-pen** recorder: the second pen logs failed jobs against a red alert line, so the cover shows
the package's scheduled check firing on real data, not just a chart. A generator draws "a chart"; this shows
a chart and its alarm going off, in the margin, in red ink.

## Icon

The recorder's nib (the same nib that holds both pens on the covers) drawing the revenue line's real shape
(climb, peak, drop, recover) across graph squares, crossing one red dashed alert line, on a plain
graph-paper square. No bars, no shield, no gradient tile.

## Demo GIF

Kept from v1: real stills of the package (type the query → run → chart → saved query rerun). It shows the
running package, which is what this cover describes.

## Self-review (2026-12-16)

An independent review (impeccable finish reviewer) of the first render found 1 avoid-list hit and 1
borderline on the covers (monospace for non-code labels; a grid not aligned to the data) and 1 on the icon (a
generic "trending up" zig-zag). All three were fixed:

- **Avoid list: 0 hits.** Mono is used only for the SQL on the card and the maker's mark. Labels are
  Schibsted Grotesk with tabular figures. The graph paper is now the chart's own scale (one major square =
  1,000 of revenue, two minor squares = one day, one minor square = one failed job), so it is chart paper, not
  texture. No banned face, no Tailwind swatch, no glow or gradient, no pills, no traffic lights, no shadows.
- **Swap test: passes.** The card holds this package's query; pen 1 draws its result; pen 2 crosses the red
  alert line of this package's scheduled check, circled, with the check's real result in the margin.
- **Thumbnail:** the name, the card, the blue line, the red circle and the note read at 400×200. The icon
  (the revenue curve's shape crossing a red dashed alert line, with the recorder's nib) reads at 32 px on
  light and dark.
- **Truth:** the alert line is drawn between 0 and 1 (counts are whole numbers), labelled "> 0", the check's
  condition. The note quotes the check run ("failed is 3, above 0", "alert sent").
- **Brown scan:** 0 on `hero.png`, `social-preview.png`, `icon.png`.
- **Ledger diff:** first v2 row; the v1 covers differ on every axis.
