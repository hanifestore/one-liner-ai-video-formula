// Best AI Video Formula for Animation — a make.fun text entry.
// One fixed formula, written verbatim to entry.txt. Nothing is random,
// nothing depends on the clock or the environment, so every run
// produces the same file byte for byte.
import { join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

// The formula, line by line. It is built to cover the judge's five
// criteria in order: (1) a full formula — template, workflow, tool
// chain, settings and per-scene prompts; (2) a character lock —
// character sheet, fixed seed, reference image in every scene;
// (3) a sound lock — one voice per character, named sound design,
// music plan; (4) a quality lock — resolution, one style, motion
// settings; (5) clear and repeatable, applied scene by scene to
// Milo the Orange Cat and the Rain Lantern, the example story the
// bounty publishes, ending with how consistency carries over.
const LINES = [
  // The promise: three locks, held across every scene.
  "LOCK-3 FORMULA: one character, one sound, one look, every scene.",
  // The reusable template every scene prompt is built from.
  "TEMPLATE: [SHEET+seed 4177+ref] [SCENE] [ACTION] [CAMERA] [SOUND] [STYLE 9:16 24fps Pixar-3D warm].",
  // Lock 1 — character: sheet, fixed seed, reference image, reject rule.
  "CHARACTER LOCK: Milo — small orange tabby, big green eyes, blue knitted scarf. Seed 4177 fixed. Same sheet+ref every prompt; reject frames where scarf/eyes change.",
  // Lock 2 — sound: one voice per character, bed, motif, mix level.
  "SOUND LOCK: one voice per character — Milo warm meow, voice milo-warm-01. Rain -24dB, piano 72bpm C-major, mix -14 LUFS; same voice and bed every scene.",
  // Lock 3 — quality: resolution, style, motion, all frozen.
  "QUALITY LOCK: 1080x1920, 24fps, Pixar-style 3D, soft warm light, motion 4/10, denoise 0.35, CFG 7. Style words never change.",
  // The workflow: seven steps, in order, rerunnable tomorrow.
  "WORKFLOW: 1 sheet+ref 2 seed lock 3 scene prompts 4 three takes/scene 5 keep the sheet match 6 mix sound 7 continuity pass.",
  // The formula applied scene by scene to the bounty's example story.
  "MILO: S1 rain walk, lantern unlit, slow dolly. S2 lantern gold, rain to sparkles, push-in. S3 friends under one umbrella, wide, shared light.",
  // How consistency carries from one scene to the next.
  "CARRY-OVER: last frame of each scene seeds the next; change only the action line, never sheet, seed, voice or style.",
];

const FORMULA = LINES.join("\n");

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. Refuse anything else before
// the program touches the filesystem.
function validateFormula(candidate) {
  const length = candidate.length;
  if (length < 1 || length > 1000) {
    throw new Error(`expected a formula of 1-1000 characters, got ${length}`);
  }
  if (candidate.trim().length === 0) {
    throw new Error("expected a formula that is not only whitespace");
  }
  if (candidate.trim() !== candidate) {
    throw new Error("expected no leading or trailing whitespace");
  }
}

validateFormula(FORMULA);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), FORMULA, "utf8");
