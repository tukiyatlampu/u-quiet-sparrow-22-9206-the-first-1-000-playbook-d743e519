# Test results

Gate (from the competition kit RULES.txt): `/output/entry.txt` must be UTF-8
text of 1 to 900 characters, not only white space; the brief asks for one
short plan with specific work, who pays, start cost, and money landing
inside seven days. Entrypoint `main.ts` at the repo root, Node 22+,
no dependencies. LICENSE is MIT (OSI-approved).

## Local run

Command:

```sh
MAKEFUN_OUTPUT_DIR=<temp dir> node main.ts
```

Result (run locally, Node v24.22.1, exit code 0, zero errors; run again
after a validation-strengthening revision of `main.ts`, same result):

```text
Sell one thing: missed-call text-back for plumbers—every missed call instantly gets 'Sorry we missed you, what's the job?' Charge $260 upfront by card link: 4 sales = $1,040, about $1,010 after card fees. Start cost $0: free map listings, spreadsheet, demo page, email; the plumber keeps his own number and pays the texting app's ~$15/mo after setup. Day 1, your agent lists 120 local plumbers with no online booking, builds a demo named for each firm, drafts outreach. Days 2–4, send 40/day: 'I built [firm] a 2-minute missed-call demo—if it saves one job it pays for itself. Want the link?' Agent follows up twice, books 15-minute calls; you only close. Target funnel: 120 sends → 10 replies → 6 calls → 4 paid. Install takes under an hour, agent configuring the texts. Close by day 5 so payouts land by day 7. Under 5 replies by day 3? Same demo, dentists.
wrote <temp dir>/entry.txt (859 characters, mode 0644, read-back verified)
```

Checks after the run:

- `cmp` of the written `entry.txt` against the committed `entry.txt`: identical.
- Character count: 859 (gate allows 1–900), 871 bytes, exactly 1 line,
  not only white space.
- Output file mode: 644 (world-readable for the grader).
- `main.ts` validates the gate plus brief specifics (price, arithmetic,
  agent work, day-7 money) before writing and verifies the file by reading
  it back; a violation or mismatch exits non-zero.
