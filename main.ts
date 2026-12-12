import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the three standup sections readable while preserving exact spacing.
const entry = [
  "Shipped: 214 invoices reconciled.",
  "Building: a refund bot that says sorry in nine languages.",
  "Blocked: finance renamed the sheet final_v27; v26 has the money.",
].join(" ");

if (entry.length === 0 || /[\r\n\u2028\u2029]/u.test(entry) || Array.from(entry).length > 160) {
  throw new Error("Entry must be nonempty, single-line, and at most 160 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
