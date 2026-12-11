// One-line excuse writer: validates the excuse, writes it to
// /output/entry.txt, then reads it back to prove what landed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late. Held the door for a piano delivery, got put on the rota, and now Tuesdays are mine forever.";

const MAX_CHARS = 120;
const OUT_FILE = "/output/entry.txt";

function checkedLine(raw: string): string {
  if (raw.length === 0) {
    throw new Error("excuse is empty");
  }
  if (raw.trim().length === 0) {
    throw new Error("excuse is whitespace only");
  }
  if (raw !== raw.trim()) {
    throw new Error("excuse has leading or trailing whitespace");
  }
  if (raw.length > MAX_CHARS) {
    throw new Error(
      `excuse is ${raw.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (raw.includes("\n") || raw.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
  return raw;
}

function main(): void {
  const line = checkedLine(EXCUSE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_FILE, line, "utf8");
  const back = readFileSync(OUT_FILE, "utf8");
  if (back !== line) {
    throw new Error("read-back mismatch: entry.txt differs from the excuse");
  }
  if (back.length !== line.length) {
    throw new Error("read-back mismatch: entry.txt length differs");
  }
}

main();
