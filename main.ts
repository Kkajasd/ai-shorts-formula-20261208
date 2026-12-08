// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// A compact, repeatable formula for AI Shorts of 60 seconds or under,
// applied beat by beat to "I Let My AI Farm a Testnet While I Slept".
// Writes the formula to /output/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "0-2s alarm 06:00+$; 'My AI farmed overnight-' freeze; loop 'one trade broke.' CAPS word-by-word bold, yellow $ low. 2-10s 02:00,03:30,05:00, 10-20 fail, 20-28 $ now, 28-30 Q tomorrow. Rehook 'wait-'@8,'broke'@18. Runway+CapCut+ElevenLabs 1.1x. Next: same frame+caps; Q=next hook.";

// Self-check against the kit gate: 1–280 characters, not only whitespace.
// Also assert the written bytes match exactly: no trailing newline (it would
// count toward the 280) and ASCII-only, so char count equals byte count.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} chars, outside the 1–280 gate`);
}
if (!/^[\x20-\x7e]*$/.test(ENTRY)) {
  throw new Error("entry must be plain ASCII so chars equal bytes");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Verify what was actually written, not just what was intended.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("written entry.txt differs from ENTRY");
}
