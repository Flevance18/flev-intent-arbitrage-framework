import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const ignored = new Set([".git", "node_modules", "dist", "coverage"]);
const patterns = [
  /private[_-]?key\s*[:=]/i,
  /api[_-]?key\s*[:=]\s*['"][A-Za-z0-9_\-]{16,}/i,
  /secret\s*[:=]\s*['"][A-Za-z0-9_\-]{16,}/i,
  /wallet\s*[:=]\s*['"][A-Za-z0-9_\-]{16,}/i,
  /0x[a-fA-F0-9]{64}/
];

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (ignored.has(name)) continue;
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) out.push(...walk(path));
    else out.push(path);
  }
  return out;
}

const hits = [];
for (const file of walk(root)) {
  const text = readFileSync(file, "utf8");
  for (const pattern of patterns) {
    if (pattern.test(text)) hits.push(file.replace(root + "/", ""));
  }
}

if (hits.length) {
  console.error("Potential secret-like content found:", [...new Set(hits)]);
  process.exit(1);
}
console.log("Secret audit passed: no secret-like content detected.");
