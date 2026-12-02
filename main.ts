// Sell Sunscreen to a Vampire — one-line entry.
// The pitch: a vampire's sunburn has become his identifying description,
// repeated in his victims' last words and now held by every hunter in the
// county. Sunscreen is sold not as burn prevention but as witness
// protection: it deletes the description.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = fileURLToPath(new URL(".", import.meta.url));

const victims = 3;
const dyingWords = "the vampire with the sunburn";
const whoHasTheDescription = "Every hunter in the county";
const product = "sunscreen";

function buildLine(): string {
  const countWord = victims === 3 ? "Three" : String(victims);
  const setup = `${countWord} victims, same last words: '${dyingWords}.'`;
  const stakes = `${whoHasTheDescription} has that description now.`;
  const pitch = `This ${product} deletes it.`;
  return [setup, stakes, pitch].join(" ");
}

function main(): void {
  const line = buildLine();
  if (line.length > 199) {
    throw new Error(`entry line is ${line.length} characters, cap is 199`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  console.log(`wrote entry.txt (${line.length} chars) to ${outDir}`);
}

main();
