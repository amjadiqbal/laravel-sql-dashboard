# Package art standard: "show, don't decorate"

Pilot: laravel-sql-dashboard, 2026-12-02. Model: the Lomkit Laravel Rest API cover (a promise, real code, and
what that code produces). Replaces the old shared template (icon tile, title, subtitle, pills, fake UI bars).

The rule in one line: **every picture on the cover is real.** The code is copied from the README, and every
result is cropped from a screenshot of the package running in a real Laravel app. Nothing is drawn to look
like UI.

## Deliverables (all in `art/`)

| File | Size | What |
|---|---|---|
| `social-preview.png` | 1280×640, 1× | Dark cover. Uploaded as the GitHub social preview (Settings → General → Social preview); keep it under 1 MB |
| `banner-dark.png` | 2560×1280 (1280×640 @2×) | Same dark cover, for the README `<picture>` in dark mode |
| `banner-light.png` | 2560×1280 | Light variant: light ground, same layout, crops taken in light mode |
| `demo.gif` | 800 px wide, ≤10 s, ≤3 MB | Real recording at the top of the README (GitHub plays a GIF inline; a repo MP4 does not) |
| `demo.mp4` | same clip, H.264 | For social posts |
| `screenshot.png` | 1400×945 | A full screen of the package, further down the README |
| `icon.svg`, `icon.png` | 512×512 | Unchanged; used as the brand mark on the cover |
| `src/` | | Everything needed to rebuild the above (below) |

## The layout (1280×640 canvas, px)

```
 64                              560  610           1062      1232
 ┌──────────────────────────────────────────────────────────────┐ 0
 │ [icon 36] Laravel  SQL Dashboard  ┌─ code card ──────────┐   │ 52-60
 │                                   │ ● ● ●  Query name    │   │
 │ SQL in.          (accent)         │ SELECT … real code   │   │
 │ Charts out.      (ink)            └──●───────────────────┘   │
 │                                      │  ┌─ result crop ────┐ │ 250
 │ One sentence, ≤ 30ch per line,       └──┤ real screenshot  │ │
 │ muted, 21px.                         │  │ (chart / table)  │ │
 │                                      │  └──────────────────┘ │
 │ (•chip) (•chip) (•chip)              └──┤ 2nd real crop    │ │ 524
 └──────────────────────────────────────────────────────────────┘ 640
```

- **Ground:** `#0A0F1C` with a 24 px dot grid (`#18233A`, 1.2 px dots). Light: `#F7F9FC`, dots `#E3E9F2`.
- **Left column** (x 64, width 500, top/bottom 60):
  - brand line: the package icon at 36 px, "Laravel" in ink, the product name in the accent, Geist 22/650;
  - headline: 2–4 words over two lines, Geist 92 px / 760, line-height .98, tracking -0.045em. Line 1 in the
    accent, line 2 in ink. It states the promise (input → output), never the package name;
  - one sentence, Geist 21 px, muted (`#A3B1C6` / `#475569`), max 30ch;
  - at most 3 chips pinned to the bottom: 40 px pills, 15.5 px / 550, a 7 px accent dot. The chip row must
    end before x 600.
- **Right column** (x 610–1232):
  - **code card** (x 610, y 52, width ≈450): always dark (`#0F1729`, head `#131D33`, border `#22304D`) in both
    themes, three neutral dots and the real file/query name in Geist Mono 13. Code in Geist Mono 16/1.62,
    4–6 lines, ≤ 48 characters a line. Highlight only keywords (accent) and the package's own syntax
    (here `{variables}`: `#D1FAE5` on solid `#0F3B2E`). No rainbow theme;
  - **result** (x 664, y 250, width 568): the real crop at **1:1** (capture the page at a viewport where the
    element is ~568 px wide, at deviceScaleFactor 2), so the tick labels and numbers stay their real size;
  - optional **second result** (x 664, y 524, width 568, height ≤ 84): another real state (an alert, a
    finding). Crop it in a frame with `overflow: hidden` when it is taller;
  - **wires**: a 2 px accent line with a 5 px dot leaving the code card's bottom edge at x 640, running down
    and turning into each result with a 12 px radius. They say "this code produces this".
- Card shadow `0 24px 48px -12px rgba(0,0,0,.55)` (light: `0 24px 48px -16px rgba(15,23,42,.22)`); radius 14
  (code card), 12 (crops).

## Colour

- **One solid accent per package**, taken from the package's own UI. sql-dashboard: `#34D399` on dark,
  `#059669` on light (both from its `layout.blade.php`).
- No brown, tan, maroon or muted dark orange/red anywhere. No translucent warm fills on dark. Real crops
  keep the package's own colours (a red "FAILING" badge text is fine; it is solid text, not a fill).
- Check before committing: the brown scan below returns 0 for all three PNGs.

## Type

Geist and Geist Mono (OFL-1.1), self-hosted from `@fontsource-variable/geist` and
`@fontsource-variable/geist-mono` (`npm pack`, take `files/*-latin-wght-normal.woff2`). Never a system font.

## Copy rules

- Headline: the promise as input → output, 2–4 words, two short sentences (sql-dashboard: "SQL in. Charts out.").
  Candidates for the next ones: mysql-advisor "Slow query. Exact fix.", first-party-analytics "Your traffic. Your database."
- The code on the cover must appear, character for character, in the README's top section. If the README's
  best example draws a weak result (sql-dashboard's orders+revenue query drew a flat orders line), write a
  shorter real example into the README top and use that.
- Chips: facts a buyer filters on (safety, alerts, supported databases), ≤ 3, short enough to fit.

## The demo GIF

- 9–10 s, 1000×620 viewport, dark mode, recorded by Playwright's `recordVideo` against the demo app.
- Shows the promise happening: type the code → run → the result appears; then one second action
  (change a variable and rerun, or the alert firing).
- Encode: `ffmpeg -i in.webm -vf "fps=12,scale=800:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" demo.gif`
  and `ffmpeg -i in.webm -c:v libx264 -pix_fmt yuv420p -crf 23 -preset slow -movflags +faststart -an demo.mp4`.
- In the README: banner `<picture>`, the H1, two lines and the code block, then the GIF, then the rest.

## Rebuilding (sql-dashboard; copy and adapt per package)

`src/` holds:

- `cover.html`: the cover; `?theme=dark|light`. Crops are read from `shots/<theme>/`.
- `render.mjs`: serves `art/` over http, waits for fonts and images (fails on a broken image), writes the three PNGs.
- `capture/seed-shop.php`, `capture/seed-dash.php`: the demo data (a read-only SQLite shop: 60 days of
  orders, 3 failed jobs) and the saved queries, dashboard and check.
- `capture/crops.mjs` (element crops; `VW=600` sets the viewport width), `capture/demo.mjs` (the recording),
  `capture/dashboard.mjs` (screenshot.png).

Steps:

1. Scratch app: `ci-serial.sh composer create-project laravel/laravel <app>`; install the package from
   `git archive HEAD` through a non-symlinked path repo; a unique `SESSION_COOKIE`; `MAIL_MAILER=log`.
   Add a read-only `dashboard` SQLite connection, `php <capture>/seed-shop.php database/shop.sqlite`,
   `php artisan migrate`, `php artisan tinker --execute="require '<capture>/seed-dash.php';"`,
   `php artisan sql-dashboard:run-checks --force` (so the check shows FAILING).
   The capture scripts sign in through a scratch-only route:
   `Route::get('/dev-login', fn () => tap(redirect('/sql-dashboard'), fn () => Auth::login(User::firstOrCreate(['email' => 'analyst@shop.test'], ['name' => 'Sara (analyst)', 'password' => bcrypt(Str::random(32))]))));`
   Never ship that route.
2. Serve it (preview_start entry), then with `PLAYWRIGHT_CORE=<path to playwright-core>` and `APP_URL`:
   `VW=600 node crops.mjs ../shots/dark dark`, `VW=600 node crops.mjs ../shots/light light`,
   `node demo.mjs <tmp>` (then the ffmpeg lines above), `node dashboard.mjs ../../screenshot.png`.
3. `node art/src/render.mjs` from the repo root.
4. Look at all three PNGs at full size and at 400×200 (the GitHub card size); everything on the right must
   still read as "code → chart" there.
5. Brown scan (expects 0 for each file):
   `ffmpeg -i X.png -vf scale=iw/2:-1 -f rawvideo -pix_fmt rgb24 X.rgb` then count pixels with hue 0–45°,
   saturation > .3, value .15–.7.
6. Upload `social-preview.png` in GitHub Settings via Claude in Chrome; check
   `gh api graphql -f query='{repository(owner:"amjadiqbal",name:"<repo>"){usesCustomOpenGraphImage}}'` is true.
7. Stop the server and delete the scratch app.

## Rules learned in the pilot and the first rollout (accepted by the coordinator, 2026-12-02)

1. **The lead example must draw a good result.** If the README's first example produces a weak picture (here:
   orders and revenue on one axis drew a flat orders line), add a short, real example at the top of the README
   that draws a clear one, and put exactly that on the cover.
2. **Crops at 1:1.** Capture with the viewport set so the element is about 568 px wide (`VW=600`) at
   deviceScaleFactor 2, and show it at 568 px. Shrinking a wide capture makes labels unreadable.
3. **Short chips.** Three chips must end before x 600; prefer 1–3 words each.
4. **Advisors need a real database with real problems.** Use native Homebrew servers (MySQL, PostgreSQL,
   Redis) on a non-default port, data directory in the scratchpad, socket path under `/tmp` (MySQL refuses
   socket paths over 103 characters), stopped by PID. Build the problems on purpose (a `foreignId` without
   `->constrained()`, a duplicate index, a table without a primary key) and generate the traffic the checks
   read (an N+1 loop, scans without an index), so every finding on the cover is one the package really found.
5. **The demo follows the real happy path.** Fill required fields first (a browser "Name required" bubble
   stopped the first take), click real controls, and show a change the viewer can see without reading: a
   chart redrawing, a count going from 5 to 4, a card disappearing. Keep everything on one screen (a taller
   viewport, e.g. 1000×760) rather than scrolling.
6. **Keep the GIF under ~2.5 MB:** 800 px wide, 12 fps, a 96-colour palette.
7. **Brown scan:** count only fills. Anti-aliased edges of solid yellow or amber text and 1–4 px borders on a
   dark ground show up as a few hundred "brown-ish" pixels; that is solid text and lines, which the rule
   allows. Map the pixels (write a mask image) before deciding; a block of them is a fill and must go.
8. **Font:** Geist and Geist Mono for every cover, for now (coordinator, 2026-12-02).

9. **On a busy machine, build the demo from screenshots, not a screen recording.** At load averages around 70,
   Playwright's `recordVideo` dropped the frames that mattered (first-party-analytics, 2026-12-04). Take real
   screenshots at each step (`page.screenshot`), plus 12–16 frames for any scroll, and assemble them with the ffmpeg
   concat demuxer at fixed durations (see first-party-analytics `art/src/capture/demo.mjs` and `demo.sh`). The
   demuxer plays the repeated last entry again, so list the final hold at half its length.
10. **Keep every capture script in the repo** (`art/src/capture/`), not in a scratchpad: a session restart wiped
    one mid-task. With fixed seeds the same dataset comes back exactly.
11. **One result is enough** when the real result is tall (a payout ledger with its button). Don't shrink it to fit a
    second frame. Sample figures get a small "DEMO DATA" tag above the frame (Geist Mono 12, muted), and the
    README alt text says demo data too.

### The advisor variant (mysql-advisor, redis-advisor)

- Code card: the two README commands (`composer require …`, `php artisan <pkg>:report`) titled `terminal`,
  the command in the accent.
- Result: the worst real finding cropped from the dashboard down to its first fix block (`clip` to the
  `.fix` element's bottom + 9 px, so the next block's button doesn't show), and a second finding's header
  (badge and title) in a 78 px frame.
- Headline: the problem → the fix ("Slow query. / Exact fix.").
- Demo: the dashboard with the finding → Copy on its fix → the fix applied to the demo database during the
  recording → "Run checks again" → the finding is gone and the counts change.

## Per-package checklist

- [ ] Promise headline (2–4 words) and one sentence
- [ ] Code copied from the README top section
- [ ] Result crops from the package running, at 1:1, dark and light
- [ ] One accent from the package's own UI; brown scan 0
- [ ] ≤ 3 chips that fit before x 600
- [ ] Demo GIF ≤ 10 s at the top of the README
- [ ] Social preview uploaded and verified
- [ ] Old template sources (`banner-*.svg`, `social-preview.svg`) removed
