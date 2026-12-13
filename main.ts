import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The wallet reviews its owner: sat on, stuffed with receipts, loyalty card long dead.
const ENTRY =
  "★★☆☆☆ Sat on all day, opened only to flash a loyalty card expired in 2019; he still stuffs me with receipts for returns he swore he'd make in March. Would not be carried again.";

function gate(t: string): boolean {
  if (!t || t.length > 199) return false;
  if (!/^[★☆]{5} /.test(t)) return false;
  const body = t.slice(6).toLowerCase();
  const keywords = ["loyalty", "receipts", "carried"];
  return keywords.every((k) => body.includes(k));
}

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

assert(gate(ENTRY), "entry must pass gate");
assert(!gate(""), "empty must fail");
assert(!gate("★★☆☆☆ " + "x".repeat(250)), "overlong must fail");
assert(!gate("★★☆☆☆ Nice wallet, no complaints here at all."), "thin content must fail");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
assert(back === ENTRY, "readback must be identical");

console.log(ENTRY);
console.log(ENTRY.length);
