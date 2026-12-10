import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drafts considered (problem + code + punchline had to pull together):
// - ERR_CHAIR_WARDROBE: clean laundry living on the chair as storage/seating/guilt.
// - ERR_NAME_RETRIEVAL: the name your brain delivers unprompted at 3:12 a.m.
// - ERR_LID_MATCH: 14 containers, zero matching lids.
// Winner: the keys were not lost, they were assisting the search — the
// deadpan timeout code withholds that until the final word.
const entry =
  "ERR_SEARCH_TIMEOUT (0x4B45): Five-minute search for your keys aborted; they were in your hand, helping.";

// Gate self-check: one sentence, 1-180 chars, at most 25 words.
const words = entry.trim().split(/\s+/).filter(Boolean);
const sentenceEnders = entry.match(/[.!?]+(?=\s|$)/g) ?? [];
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${entry.length}`);
}
if (words.length > 25) {
  throw new Error(`entry must be at most 25 words, got ${words.length}`);
}
if (sentenceEnders.length !== 1 || !entry.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
if (/[\r\n]/.test(entry) || entry !== entry.trim()) {
  throw new Error("entry must be a single trimmed line");
}
if (!/^ERR_[A-Z_]+ \(0x[0-9A-F]+\):/.test(entry)) {
  throw new Error("entry must open with a deadpan ERR_ code and hex value");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry (${entry.length} chars, ${words.length} words)`);
