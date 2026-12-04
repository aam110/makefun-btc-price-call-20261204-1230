import { writeFileSync, mkdirSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "BTC $53,000 at 21:00 WIB, 5 Dec 2026. The quantum flush ran $59,558 to $50,855 — $8,703; a quarter of it back is $53,031, so $53,000. Inflows of 67,848 BTC ($3.58B) are still selling, so the bounce stalls at the quarter mark. Over $53,244 kills it; under $50,855 opens $49,500.";

// Self-check against the competition gate: entry.txt must be 1-280 chars.
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${entry.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
