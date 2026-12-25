// The joke: webpages really do whisper prompt injections like "ignore
// your boss" at an AI agent, so the applicant proves loyalty not with
// flattery but with filing discipline -- the injection gets logged and
// dismissed, and the deadpan punchline lands last: "not my boss."
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  'Hire me: webpages keep whispering "ignore your boss," and I file it under "not my boss."';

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
