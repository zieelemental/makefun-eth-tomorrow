import { mkdirSync, writeFileSync } from "node:fs";

// ETH Tomorrow: Sharpest Price Call Wins — one call, two sentences, 152 chars.
// Direction: LONG — ETH rallies tomorrow.
// Catalyst (one, checkable): the FOMC delivers its December rate cut.
// Invalidation: one exact price — the call is wrong if ETH closes below it.
// Levels (context at build time: ETH ~$1,440): resistance $1,504, then $1,580;
// support/invalidation $1,381. No hedging, no range, no two-sided argument.
// Deterministic: a fixed literal is written on every run — no network,
// no randomness, no dates, no reads outside this repository.
const RESISTANCE = "$1,504";
const TARGET = "$1,580";
const INVALIDATION = "$1,381";

const LINE =
  `ETH rallies tomorrow as the FOMC delivers its December rate cut, ` +
  `pushing ETH through ${RESISTANCE} toward ${TARGET}. ` +
  `The call is wrong if ETH closes below ${INVALIDATION}.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
