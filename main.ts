import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const here = dirname(fileURLToPath(import.meta.url));
const inputPath = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.png");

function main(): void {
  if (!existsSync(inputPath)) {
    throw new Error(`Missing required asset: ${inputPath}`);
  }
  const imageBytes = readFileSync(inputPath);
  if (imageBytes.byteLength === 0 || imageBytes.byteLength > MAX_BYTES) {
    throw new Error(`Invalid entry.png size: ${imageBytes.byteLength} bytes (expected 1..${MAX_BYTES})`);
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, imageBytes);
}

main();
