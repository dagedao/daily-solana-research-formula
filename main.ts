// The Daily Solana Research Formula — make.fun entry
// u-cukimbekk-the-daily-solana-research-formula-6210d10f
//
// A practical AI workflow formula for automating daily Solana market
// research and alerting. Written to entry.txt under MAKEFUN_OUTPUT_DIR
// (or /output); the process exits immediately — there is no server here,
// just the formula text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "SOL loop 00/06/12/18 UTC (cron, $5 VPS). 1) Pull SOL/USD 1h/1d (CoinGecko, Binance), funding+OI (Coinglass), tx count, DEX vol, whales >$5M (Helius, Solscan), sentiment (LunarCrush). 2) Signal if: |24h|>8%, funding>0.1%/8h, DEX vol>3x 7d median, whale>$5M, sentiment>30pts; one source = noise. 3) GPT-4o-mini briefs signals in 5 lines. 4) Telegram #sol-desk; PagerDuty if 2+ signals coincide. Dedupe (signal,6h), max 3/day; quiet 01-07 UTC unless |move|>15%. 5) Feed down/3 retries -> PagerDuty 'pipeline down', keep last-good; 429 -> backoff 60s/300s/900s; log Postgres; Sunday baseline = 7d median.";

// The competition gate requires 1-600 UTF-8 characters, not only whitespace.
if (FORMULA.trim().length < 1 || FORMULA.length > 600) {
  throw new Error(`Formula must be 1-600 characters; got ${FORMULA.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, FORMULA, "utf8");

console.log(`Wrote ${FORMULA.length} characters to ${target}:`);
console.log(FORMULA);
