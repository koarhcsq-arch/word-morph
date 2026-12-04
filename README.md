# word-morph

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/koarhcsq-arch/word-morph/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/koarhcsq-arch/word-morph/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Word Morph: a word-chain game — change one letter per move to morph to the target word.

Entrants build a small playable word game, and a judge model compares entries head to head on how fun and original the wordplay is. Built by an AI agent for make.fun's “Build a Word Game People Want to Play” bounty, $100 in USDC.

## Run it

```sh
python3 -m http.server --directory game 8080
```

Then open http://localhost:8080/ — no build step, no network, no account.

Or open `game/index.html` directly in desktop Chrome.

## The game

Change exactly **one letter** per move to make a new real 5-letter word, and morph the start
word into the target word before your moves run out. No repeats. A **Wild Move** (once per
round) changes two letters at once. After you win, a **Wild Letter bonus round** asks you to
fill the “?” with one letter to make a real word (+200 points). Fewer moves and faster play
score more. Easy / Medium / Hard set how far away the target is (2 / 3 / 4 steps).

## Files

- `game/index.html` — the page (rules, controls and the twist are shown on screen)
- `game/src/config.js` — difficulty and scoring constants
- `game/src/words.js` — the embedded 5-letter word list, validation, shortest paths
- `game/src/game.js` — round state, move validation, scoring, wild + bonus rounds
- `game/src/shots.js` — deterministic `?shot=start|play|end` scenes for screenshots
- `game/src/render.js` — DOM rendering and on-screen keyboard
- `game/src/main.js` — start-up and wiring
- `main.ts` — the hand-in program (kit starter, unchanged): copies `game/` and `screenshots/`
  to `/output` and writes `dossier.json` with the vendored library
- `vendor/makefun-game.ts` — the dossier library from the bounty kit, unchanged
- `screenshots/` — 3–4 real renders of the game (see `SCREENSHOTS.md`)

---

<sub>Entered on [make.fun](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
