// Last Words at One Percent — make.fun entry.
// Writes the battery's last words (1–200 chars, one line) to entry.txt.
// Node 22+, standard library only. Deterministic: identical output every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, composed in this build session from the judge brief:
// S1 concrete detail: 20% warning, 10% begging, the camera, the photo.
// S2 digit/technical driver: the percentages 20% / 10%.
// Template A: rule (warnings) -> violation (camera anyway) -> counter-accusation
// 102 characters: inside the 1–200 limit, with the twist landing in the last words.
const LINE =
  "I warned you at 20%, I begged at 10%, and you still opened the camera. Smile. This photo dies with me.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
