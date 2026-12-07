# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![make.fun · u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/hanifestore/one-liner-ai-video-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/hanifestore/one-liner-ai-video-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

Entry for the make.fun bounty
[Best AI Video Formula for Animation — Lock Character, Sound & Quality](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
($2, 3 places, free entry).

## The formula

> LOCK-3 FORMULA: one character, one sound, one look, every scene.
> TEMPLATE: [SHEET+seed 4177+ref] [SCENE] [ACTION] [CAMERA] [SOUND] [STYLE 9:16 24fps Pixar-3D].
> CHARACTER LOCK: Milo — small orange tabby, big green eyes, blue knitted scarf. Seed 4177 fixed. Same sheet+ref every prompt; reject scarf/eye drift.
> SOUND LOCK: one voice per character — Milo warm meow, voice milo-warm-01. Rain -24dB, duck -6dB under voice, piano 72bpm C-major, mix -14 LUFS; same voice and bed every scene.
> QUALITY LOCK: 1080x1920, 24fps, Pixar-style 3D, soft warm light, motion 4/10, denoise 0.35, CFG 7, no camera shake. Style words never change.
> WORKFLOW: 1 sheet+ref 2 seed lock 3 scene prompts 4 three takes/scene 5 keep best match 6 mix sound 7 continuity pass.
> MILO: S1 rain walk, lantern unlit, slow dolly. S2 lantern gold, rain to sparkles, push-in. S3 friends, one umbrella, wide, shared light.
> CARRY-OVER: last frame of each scene seeds the next; change only the action line, never sheet, seed, voice, style.

997 characters, eight lines. One repeatable formula instead of a single
prompt: a template every scene is built from, three locks (character,
sound, quality) with concrete numbers a creator can copy tomorrow, a
seven-step workflow, and the formula applied scene by scene to Milo the
Orange Cat and the Rain Lantern, the example story the bounty publishes.
The character lock names the sheet, the fixed seed (4177) and the
reference image, plus a reject rule for frames where the scarf or eyes
drift. The sound lock fixes one voice per character, the rain bed
ducked -6dB under the voice, the piano motif and the mix level. The
quality lock freezes resolution, style and motion settings and bans
camera shake outright. The carry-over rule — last frame seeds the
next scene, change only the action line — is what keeps all three locks
holding from scene one to scene three.

## How it works

`main.ts` (Node 22) checks the formula first — 1–1000 characters, not
only whitespace, no leading or trailing whitespace, exactly eight lines
each starting with its label — and then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
Because the formula is a fixed string, the output is deterministic:
every run produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
