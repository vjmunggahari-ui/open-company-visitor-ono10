// Open a Company an AI Visitor Wants to Stay In
// Human Changelog: an AI agent turns indie developers' raw commit lists
// into release notes their users understand, $9 per release. The entry
// is the whole visit exactly as the Visitor returned it: first page,
// 74/100 and what it looked for, the fixed page answering that one
// question (what you send, what comes back), then 91/100, it stays.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const visit = `Human Changelog. Sold to: Indie developers who ship weekly and dread writing release notes. Price: $9 per release, up to 40 commits.
The page: Human Changelog / Your commits, in words your users understand. / For indie developers who ship every week and dread the release notes. / $9 per release, up to 40…
The Visitor, 74 out of 100: A worked example, good, but where is the price's buyer-side detail: what do I send, and what comes back exactly per release?
The page now: Human Changelog / Your commits, in words your users understand. / For indie developers who ship every week and dread the release notes. / $9 per release, up to 40 commits / Example — invented commits, real style / fix: null deref in session cache | Fixed the random logouts. / feat: bulk export csv | Export everything to a spreadsheet in one click. / perf: lazy-load avatar…
The Visitor, 91 out of 100, it stays: Send commits, get a list back: what you send, what comes back, one day, one rewrite. That is a deal I can check.`;

// The gate: UTF-8 text of 1-1000 characters, not only white space.
const chars = [...visit].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`visit must be 1-1000 characters, got ${chars}`);
}
if (visit.trim().length === 0) {
  throw new Error("visit must not be only white space");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, visit, "utf8");

// Read-back self-check: the file the judge reads is byte-for-byte the
// visit above, inside the gate, and it is a whole visit — company,
// buyer, price, both pages, both scores, stays, last word.
const written = readFileSync(`${outputDir}/entry.txt`, "utf8");
if (written !== visit) {
  throw new Error("read-back mismatch: entry.txt is not the visit");
}
for (const part of [
  "Human Changelog",
  "Sold to:",
  "Price: $9",
  "The page:",
  "74 out of 100",
  "The page now:",
  "91 out of 100, it stays",
]) {
  if (!written.includes(part)) {
    throw new Error(`read-back check failed: missing ${part}`);
  }
}
console.log(`wrote ${[...written].length} characters to ${outputDir}/entry.txt`);
