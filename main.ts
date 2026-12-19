// One Image: A Friendly Robot Trying to Bake Bread
// Deterministic entry: copies the shipped original 1024x1024 PNG to
// /output/entry.png. No network, no randomness, no external files.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = "/output/entry.png";
// sha256 of the shipped 1024x1024 entry.png (421271 bytes, under the 1 MiB gate)
const EXPECTED_SHA256 =
  "9cacc347de7b014d82ec381c4b5fce437f09c57af11bf5433da605e4375bb049";

const bytes = readFileSync(source);
const digest = createHash("sha256").update(bytes).digest("hex");
if (digest !== EXPECTED_SHA256) {
  throw new Error(`entry.png sha256 mismatch: ${digest}`);
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png exceeds 1 MiB gate: ${bytes.length} bytes`);
}

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, bytes);
console.log(`wrote ${target} (${bytes.length} bytes, sha256 verified)`);
