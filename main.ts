import fs from "node:fs";
import path from "node:path";

// One sharp line, 180 characters or fewer, committing to a side:
// whether AI stocks or Bitcoin wins the next 12 months, and why.
const entry =
  "Bitcoin wins the next 12 months: AI stocks must earn their valuations every quarter, while Bitcoin only needs one more buyer who fears missing the scarcest asset.";

export function validateEntry(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 180) {
    problems.push(`must be 1-180 characters, got ${line.length}`);
  }
  if (line.includes("\n")) problems.push("must be exactly one line");
  if (line !== line.trim()) problems.push("must not have surrounding whitespace");
  if (/ {2,}/.test(line)) problems.push("must not contain double spaces");
  if (!/[.!?]$/.test(line)) problems.push("must end with sentence punctuation");
  if (!/^Bitcoin wins/.test(line)) problems.push("must commit to a side");
  if (!/AI stocks/.test(line)) problems.push("must name the losing side");
  if (line.includes("\t")) problems.push("must not contain tabs");
  if (/https?:|#/.test(line)) problems.push("must not contain URLs or hashtags");
  if (/^["']|["']$/.test(line)) problems.push("must not be wrapped in quotes");
  return problems;
}

const problems = validateEntry(entry);
if (problems.length > 0) {
  throw new Error(`Invalid entry: ${problems.join("; ")}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`Characters: ${entry.length} of 180`);
