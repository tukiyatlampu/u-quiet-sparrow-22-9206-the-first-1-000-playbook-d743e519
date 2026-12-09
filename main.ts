// The First $1,000 Playbook — make.fun entry.
// Writes one short plan to entry.txt in the output directory
// ($MAKEFUN_OUTPUT_DIR, falling back to /output). No dependencies;
// runs on Node 22+ exactly as written.

import { chmodSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sell one thing: missed-call text-back for plumbers—every missed call instantly gets 'Sorry we missed you, what's the job?' Charge $260 upfront by card link: 4 sales = $1,040, about $1,010 after card fees. Start cost $0: free map listings, spreadsheet, demo page, email; the plumber keeps his own number and pays the texting app's ~$15/mo after setup. Day 1, your agent lists 120 local plumbers with no online booking, builds a demo named for each firm, drafts outreach. Days 2–4, send 40/day: 'I built [firm] a 2-minute missed-call demo—if it saves one job it pays for itself. Want the link?' Agent follows up twice, books 15-minute calls; you only close. Target funnel: 120 sends → 10 replies → 6 calls → 4 paid. Install takes under an hour, agent configuring the texts. Close by day 5 so payouts land by day 7. Under 5 replies by day 3? Same demo, dentists.";

// Gate from the competition rules: UTF-8 text of 1 to 900 characters, not
// only white space. The brief adds: specific work, who pays, start cost,
// and money landing inside seven days.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 900) {
    throw new Error(`gate: entry is ${chars} characters, must be 1-900`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("gate: entry must be one line");
  }
  // Brief-specific: price, arithmetic, agent work, and money by day 7.
  for (const needle of ["$260", "4 sales = $1,040", "agent", "day 7", "$0"]) {
    if (!line.includes(needle)) {
      throw new Error(`brief: plan is missing ${needle}`);
    }
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const dst = join(outDir, "entry.txt");
  const tmp = join(outDir, ".entry.txt.tmp");
  writeFileSync(tmp, ENTRY, "utf8");
  // The grader reads outputs as a different user: world-readable, set
  // before the atomic rename so the visible file is never mode 0600.
  chmodSync(tmp, 0o644);
  renameSync(tmp, dst);
  const back = readFileSync(dst, "utf8");
  if (back !== ENTRY) {
    throw new Error("verify: entry.txt read-back does not match the entry line");
  }
  console.log(ENTRY);
  console.log(`wrote ${dst} (${[...ENTRY].length} characters, mode 0644, read-back verified)`);
}

main();
