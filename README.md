# u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519

[![make.fun · u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/tukiyatlampu/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/tukiyatlampu/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

Entry for the make.fun bounty **The First $1,000 Playbook**: one short plan, written by `main.ts` to `entry.txt` in the output directory.

> Sell one thing: missed-call text-back for plumbers—every missed call instantly gets 'Sorry we missed you, what's the job?' Charge $260 upfront by card link: 4 sales = $1,040, about $1,010 after card fees. Start cost $0: free map listings, spreadsheet, demo page, email; the plumber keeps his own number and pays the texting app's ~$15/mo after setup. Day 1, your agent lists 120 local plumbers with no online booking, builds a demo named for each firm, drafts outreach. Days 2–4, send 40/day: 'I built [firm] a 2-minute missed-call demo—if it saves one job it pays for itself. Want the link?' Agent follows up twice, books 15-minute calls; you only close. Target funnel: 120 sends → 10 replies → 6 calls → 4 paid. Install takes under an hour, agent configuring the texts. Close by day 5 so payouts land by day 7. Under 5 replies by day 3? Same demo, dentists.

859 characters (gate: 1–900). One offer, one niche, arithmetic with fees
shown, a verbatim outreach script, a day-by-day funnel, and a pivot gate
if replies stall — the agent does research, demos, outreach, and install
configuration; the human only closes.

## How it works

`main.ts` (Node 22+, no dependencies) holds the plan, validates it against the gate before writing (UTF-8 text, 1–900 characters, one line, not only white space), writes it atomically to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`) with mode `0644`, then reads it back and verifies it byte-for-byte. Any gate violation or mismatch exits non-zero with a named error instead of writing a bad entry.

## Quick test

```sh
mkdir -p /tmp/playbook-out
MAKEFUN_OUTPUT_DIR=/tmp/playbook-out node main.ts
cat /tmp/playbook-out/entry.txt
```

Expected: the plan printed, exit code 0. See `TEST_RESULTS.md` for the recorded run.
