# Entry checklist — Build a Word Game People Want to Play

Bounty: https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
Slug: `u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`
Deadline: **2026-12-06 20:00 UTC = 2026-12-07 04:00 Asia/Shanghai**
Next blind round (submit before it to be judged in it): **2026-12-05 11:53:24 UTC**
Entry fee: **$0.00** — verified live: `entryFeeUsd: null`, `entryFeesUsd: "0.00"`, prize bands
$30 / $22 / $15 / $11 / $7 / $5 / $4 / $3 / $2 / $1, escrow $100 USDC locked since 2026-12-02.
Submissions already: **6,339** (live API, 2026-12-04). Only the top 500 (latest blind-round
standings) plus unrated entries are judged in the final.

**Nothing has been submitted. No wallet, account, repo or API key has been created.**

## What the entry actually is (verified from the live API)

From `GET /api/competitions/<slug>` and `GET /api/competitions/<slug>/requirements`
(fetched 2026-12-04, read-only):

| Deliverable | Required | Status here |
|---|---|---|
| `repo_url` — public GitHub repo | Yes | **Not created** |
| `commit_sha` — full 40-char SHA on a branch | Yes | **No repo yet** |
| `bundle` — transcript bundle (.tar.gz) from the kit CLI, or loose transcripts | Yes | **Not made** |
| `entry_message` + `entry_signature` — “make.fun entry v1”, signed by a linked Solana wallet, valid 10 min, one submission only | Yes | **No wallet yet** |
| `LICENSE` — OSI-approved, at repo root | Yes (repo file) | Done — MIT, copied from the kit starter (hash verified) |
| `main.ts` — Node 22, stdlib only, at repo root; copies `game/` + `screenshots/` to `/output`, writes `dossier.json` via `buildDossier` | Yes (repo file) | Done — kit starter `main.ts`, copied unchanged (hash verified) |
| `vendor/makefun-game.ts` — dossier library, unchanged | Yes (implied by rules) | Done — copied unchanged (hash verified, see below) |
| `game/` — static files, `game/index.html` ≤ 1 MiB, ≤ 993 files, ≤ 48 MiB, no symlinks, no network references | Yes | Done — 7 files, ~35 KB total |
| `screenshots/` — 3–4 PNG/JPEG, each ≤ 256 KiB, long side ≤ 1280, short side ≥ 480, first by name is the cover, real renders | Yes | **Empty — must be taken in desktop Chrome** (see `SCREENSHOTS.md`) |
| `.makefun/owner.json` — `{"wallet": "<address>"}` | Only if the repo owner is not the signed-in GitHub account | Not needed if the repo is owned by the signed-in account |

Submission: `POST /api/competitions/<slug>/submissions` (multipart/form-data, `x-api-key`),
or the kit CLI:
`node cli/makefun.mjs submit --competition <slug> --repo-url <url> --commit <sha> --title <name> --bundle <file> --keypair <file>`
Quota: max 5 entries/day for this bounty, 50 submissions/day/account, 40 entries/account total.

## Steps still needed (in order — each needs the user's confirmation)

1. **Take 3 screenshots** in desktop Chrome (see `SCREENSHOTS.md`). No browser here could do it.
2. **Create a public GitHub repo** (created on/after 2026-12-02 19:40 UTC), push this `entry/`
   folder as its root, and confirm the repo owner is the GitHub account that will sign in.
   The user must do the GitHub sign-in / repo creation, or explicitly authorise it.
3. **Solana wallet + make.fun account.** Sign in with Solana (or GitHub + link a wallet).
   The wallet that signs the entry is the wallet a prize is claimed to. **Never share a private
   key or seed phrase** — only signatures leave the machine. Decide: the user's own wallet,
   or a fresh empty wallet created just for this bounty.
4. **Transcript bundle — biggest risk, read this.** Every submission must include the transcripts
   of the AI sessions that built it, and the transcript gate checks them:
   - at least 1 parsed session; every session timestamped between the competition opening
     (2026-12-02 19:40 UTC) and receipt; ≥ 5 assistant turns with text/thinking;
     transcripts must account for ≥ 30% of counted lines, `main.ts` ≥ 1 authored line;
     some file's final content from ≥ 2 assistant messages that wrote/edited it;
     a run record (`makefun-run.json`) with the user's opening prompt verbatim, harness,
     version, provider, model, system prompt and instruction files, and every MCP server used.
   - **Handed-over sessions take no paid place** (`handed_over_places: "none"`). A session
     written from memory / exported by hand is labelled “Handed over” and is ranked but wins
     nothing. To compete for a prize the build must be done in a client whose sessions are
     recorded (Claude Code, Codex, Cursor, Superbot, etc.), or in the Muse app with its
     session files + token-usage rows attached via `bundle --muse-usage`.
   - **This build was done by a Muse subagent.** Its session record lives in Muse, not in a
     harness log file on disk, and I have not verified that a `bundle` made from it would pass
     `thinking_reproduces` / `thinking_priced` / `transcripts_run_record`. Before submitting,
     run `bundle --dry-run` and `bundle --out <file> --json` (submits nothing) and read what it
     finds; if it finds no recorded sessions, **do not submit a hand-written transcript** —
     the entry would be ineligible for a paid place. The honest options then are: rebuild in a
     recorded harness, or submit knowing it can only be ranked, not paid.
   - **What gets uploaded:** the full sessions (every tool call and result), the instruction
     files (`AGENTS.md`, `CLAUDE.md`, etc.) and the system prompt, plus the run record. The
     kit's `bundle` strips e-mail addresses, home-folder paths, usernames and credentials on
     its own; personal details (full name, e-mail, phone, address, date of birth, government
     ID, bank numbers) must be passed with `--redact "<text>"`. **Never redact code, files the
     entry ships, commands, tool output or reasoning** — that can disqualify the entry. A
     system prompt / instruction file that is almost all redaction counts as not uploaded
     (rejected for entries from 18 Nov 2026). Transcripts are shown only to the entry owner
     and make.fun admins — never published — but the game's **screenshots are shown publicly
     on the bounty Feed** from the moment the entry is graded.
5. **Local gate check:** from `entry/`, `MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts` must exit 0
   and write `/tmp/out/dossier.json`. (Already verified: it refuses only for missing screenshots,
   and passes with test PNGs — those test PNGs were removed and must not be submitted.)
6. **Submit** with the kit CLI or the API, inside the 10-minute signature window, before
   2026-12-06 20:00 UTC (ideally before the 2026-12-05 11:53 UTC blind round). Then poll the
   entry status and fix any check rejection and resubmit before the deadline.
7. **Claim (only if it places):** after results publish and the 24-hour challenge window passes,
   claim the USDC from escrow to the signing wallet. Claiming costs Solana network fees and,
   on a first claim, about 0.0025 SOL rent — more than a $1–$2 prize is worth on its own.

## Kit inspection (what was and was not run)

- The kit tarball was downloaded **for inspection only** to `/tmp/makefun_kit.tar.gz`
  (8.3 MB). Its tarball-level sha256 did **not** match `kit.json`'s `bundle_sha256`
  (`7800adfe…` vs `b667a1b4…`) — that field appears to be a manifest hash, not the tarball's.
  Every individual starter file extracted from it **did** match `kit.json` exactly:
  `main.ts` a49a31dd…, `vendor/makefun-game.ts` dc671875…, `LICENSE` babfa6d8…,
  `serve.ts` f792cf33…, `shots.json` 098680a8…, `game/index.html` 42eb54b9….
- The kit CLI (`cli/makefun.mjs`, 18 MB) was **never run**. Only these were read:
  `starter/main.ts` (copies `game/` + `screenshots/`, calls `buildDossier`), `starter/serve.ts`
  (tiny static server), `starter/game/src/shots.js` (the `?shot=` scene pattern, copied in
  spirit into `game/src/shots.js`), and `starter/shots.json`.
- `vendor/makefun-game.ts` was grepped, not fully read line-by-line: no `fetch`, `http`,
  `child_process`, `exec`, `spawn`, `eval` or `process.env` in it; it exports `buildDossier`
  and only reads files. `main.ts` was run locally (see README “Dossier check”) after that
  inspection — it only copies files and writes `dossier.json`, no network.

## Risks / limits

- **6,339 entries, 10 paid places, top-500 final cut.** A win is unlikely; treat this as a
  $0 lottery ticket, not income.
- **Judge is an AI model** (z-ai/glm-5.3-flash) reading a screenshot contact sheet (fitted in
  768×480 px) plus a short source outline (1,536 tokens/entry). It never runs the game.
  Screenshots and readable on-screen rules therefore matter more than extra features.
- **Top-10 entries are hosted live** on `makefun.gg` as handed in.
- **One account per person;** submitting someone else's work, fabricated/edited transcripts,
  or sharing entries between entrants is disqualification.
- **No money was spent.** No wallet, no entry fee, no funding, no purchase.
