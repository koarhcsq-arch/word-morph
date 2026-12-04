# Screenshots — NOT done yet

`entry/screenshots/` is currently **empty**. No screenshots exist. Do not submit without them:
the gate refuses an entry with no screenshots, and the judge sees the game mostly through them.

## What is needed

3–4 PNG or JPEG screenshots, each:
- ≤ 256 KiB, long side ≤ 1280 px, short side ≥ 480 px
- named with letters, digits and `. _ -` only (e.g. `1-start.jpg`), first by name is the cover
- **real renders of this game's own code in a browser, never edited, composited or borrowed**

## How to take them (desktop Chrome)

1. Serve the entry game: from `entry/`, run a static server over `game/`
   (e.g. `python3 -m http.server --directory game 8080`) and open it in desktop Chrome
   at a window about 1280 × 800.
2. Open each scene and take a screenshot of the browser window:
   - `http://localhost:8080/?shot=start&seed=1` → save as `screenshots/1-start.jpg`
     (how-to-play panel, start word STONE, target SHORE)
   - `http://localhost:8080/?shot=play&seed=1` → save as `screenshots/2-play.jpg`
     (a round in progress: chain STONE → STORE, feedback visible)
   - `http://localhost:8080/?shot=end&seed=1` → save as `screenshots/3-end.jpg`
     (end of a round: “You did it!”, score, Wild Letter bonus open)
3. Check each file is ≤ 256 KiB (re-save at lower JPEG quality if needed) and that text is
   readable when shrunk — the judge sees a contact sheet fitted inside 768 × 480 px.
4. Verify locally before submitting:
   `MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts` from `entry/` — it must exit 0 and write
   `/tmp/out/dossier.json`. (It currently refuses with exactly one reason: no screenshots.)

## Why they are not here yet

This build ran in a headless VM with no desktop Chrome, Playwright or Puppeteer available,
so no real render could be taken here. Do **not** generate screenshots with an image model
or paint them by hand — the rules require real renders of the app's own code.
