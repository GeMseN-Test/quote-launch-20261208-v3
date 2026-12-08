// Quote the Launch entrypoint.
// Copies the declared X post descriptor into the grader output folder.
import { chmodSync, copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POST.json");
const targetPath = join(outputDir, "POST.json");

try {
  mkdirSync(outputDir, { recursive: true });
  const raw = readFileSync(sourcePath, "utf8");
  const parsed = JSON.parse(raw) as { url?: string };
  copyFileSync(sourcePath, targetPath);
  chmodSync(targetPath, 0o644);
  if (parsed.url) {
    console.log(parsed.url);
  }
} catch (error) {
  console.error(`failed to publish POST.json: ${String(error)}`);
  process.exit(1);
}
