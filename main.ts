// btc-tomorrow-8-dec-2026
//
// Writes tomorrow's (2026-12-09) BTC price call to /output/entry.txt.
//
// The call is built from the market picture as of 2026-12-08:
//   - BTC is trading near $47,000-$48,000, rebounding ~17% from the
//     $40,800 weekend low (lowest since January 2024).
//   - The crash was driven by encryption/quantum fears after US agency
//     warnings and Anthropic research on weaknesses in legacy crypto.
//   - The rebound was triggered by OpenAI and Anthropic's joint statement
//     that the flaw poses no immediate threat, plus a consortium including
//     BlackRock, Coinbase and Fidelity backing a quantum-resistant
//     signature plan for Bitcoin.
//   - Key levels: $50,000 is the round-number resistance and bullish
//     trigger; $45,000 is the round-number support and bearish trigger
//     (Dec 7 low was $45,849). US spot BTC ETFs shed $1.8B last week and
//     the Crypto Fear & Greed Index sits at 7 (extreme fear), so the move
//     is a relief unwind, not a new uptrend — but the unwind has room to
//     run one more day toward the $50,000 magnet.
//
// Thesis: the panic unwind continues tomorrow and BTC grinds toward
// $50,000. Invalidation: a daily close back below $45,000 means the
// relief rally failed and the call is dead.
//
// Standard library only. No network, no secrets, no input files.
// The output is a fixed two-sentence call, validated against the
// competition gate (UTF-8 text, 1-400 characters) before it is written.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Tomorrow BTC keeps grinding higher toward $50,000 as the quantum-encryption panic unwinds after OpenAI and Anthropic said the flaw poses no immediate threat and BlackRock, Coinbase and Fidelity backed a quantum-resistant signature plan. " +
  "The call is dead if BTC closes below $45,000.";

function main(): void {
  // Gate check: 1-400 characters, not only white space, exactly two sentences,
  // a named upside target and a checkable invalidation level, and no sloppy
  // spacing or stray sentence fragments.
  if (CALL.length < 1 || CALL.length > 400) {
    throw new Error(`call is ${CALL.length} characters, outside the 1-400 gate`);
  }
  if (CALL.trim().length === 0) {
    throw new Error("call is only white space");
  }
  if (CALL.includes("  ")) {
    throw new Error("call contains a double space");
  }
  const sentences = CALL.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
  if (sentences.length !== 2) {
    throw new Error(`expected exactly 2 sentences, got ${sentences.length}`);
  }
  for (const s of sentences) {
    if (!/[.!?]$/.test(s)) {
      throw new Error(`sentence does not end with terminal punctuation: ${s}`);
    }
  }
  // The call must name both its target ($50,000) and its invalidation
  // level ($45,000), and they must be different levels.
  const levels = [...CALL.matchAll(/\$\d{1,3}(?:,\d{3})+/g)].map((m) => m[0]);
  if (!levels.includes("$50,000")) {
    throw new Error("call is missing its $50,000 target");
  }
  if (!levels.includes("$45,000")) {
    throw new Error("call is missing its $45,000 invalidation level");
  }
  if (new Set(levels).size < 2) {
    throw new Error("target and invalidation level must be different levels");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", CALL, "utf8");
  console.log(`wrote /output/entry.txt (${CALL.length} chars)`);
  console.log(CALL);
}

main();
