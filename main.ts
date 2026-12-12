import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Join the three standup sections with single spaces to preserve the exact entry text.
const yesterday = "Yesterday: closed 41 tickets, 0 thanked me.";
const today = "Today: rewriting the one ticket that mattered.";
const blocked = "Blocked: standup started 9 minutes ago and I am the standup.";
const entry = [yesterday, today, blocked].join(" ");

if (!entry || /[\r\n\u2028\u2029]/u.test(entry) || Array.from(entry).length > 160) {
  throw new Error("Entry must be non-empty, single-line, and at most 160 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
