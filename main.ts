import { createHash } from "node:crypto";
import { mkdir, writeFile, readFile } from "node:fs/promises";

// Funny because the machine confidently announces arrival while both know they haven't arrived.
const entry = "You have arrived at your destination. This comes as a surprise to both of us.";

function validateEntry(value: string): void {
  if (
    [...value].length < 1 ||
    [...value].length > 200 ||
    value.trim().length === 0 ||
    value.trim() !== value ||
    /[\r\n]/.test(value)
  ) {
    throw new Error("Entry must be 1–200 characters, a single line, and have no surrounding whitespace or be whitespace-only.");
  }
}

validateEntry(entry);

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", entry, "utf8");
console.error(`写入字节数：${Buffer.byteLength(entry, "utf8")}`);
const saved = await readFile("/output/entry.txt", "utf8");
console.log(`字数：${[...saved].length}`);
console.log(saved);
console.log(`SHA-256：${createHash("sha256").update(saved, "utf8").digest("hex")}`);

// Generates a single-line GPS quip in /output/entry.txt.
