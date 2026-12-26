// Preview, Not Invoice: the applicant does not promise perfection --
// expensive mistakes surface in preview, where they are cheap to fix,
// never on the invoice, where the boss would have to pay for them.
// Preview-before-invoice is the whole pitch: review first, bill last.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "Hire me: you'll see my expensive mistakes in preview, never on the invoice.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  if (line.length < 1 || line.length > 160) {
    throw new Error("entry line must be 1-160 characters, got " + line.length);
  }
  for (const ch of line) {
    const n = ch.codePointAt(0) as number;
    if (n === 10 || n === 13) {
      throw new Error("entry must be exactly one line, found line break code point " + n);
    }
    if (n < 32 || n === 127) {
      throw new Error("entry line contains a control character: " + n);
    }
  }
}

function outputDir(): string {
  const botDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
  const raw = process.env.MAKEFUN_OUTPUT_DIR || "output";
  return isAbsolute(raw) ? raw : resolve(botDir, raw);
}

validate(LINE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE + String.fromCharCode(10), "utf8");
console.log("wrote entry.txt (" + LINE.length + " chars) to " + dir);
