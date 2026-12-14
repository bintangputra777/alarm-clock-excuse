// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You —
// u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496
// In the alarm clock's own voice: snooze abuse, the throw across the room,
// and a resignation it never actually tendered. Winner of a 14-line
// pairwise tournament against the brief (funny first read, sharp twist,
// unmistakably the clock talking).
const ENTRY =
  "You hit snooze nine times, then threw me at the wall at 7:40 — I took that as your formal resignation from mornings.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Self-check against the sealed gate (UTF-8, 1-200 chars, one line) so a
// future edit can never ship an invalid entry silently.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry violates the one-line 200-char gate (${chars} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
