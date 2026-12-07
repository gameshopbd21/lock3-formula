// Lock-3 Formula entry for make.fun bounty
// "Best AI Video Formula for Animation".
// Writes the formula text to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR if set, else /output). Validates the
// 1-1000 character gate before writing entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "LOCK-3 Milo/Rain Lantern\nCHAR sheet (3 views), paste verbatim: \"Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar 3D fur, same face/scarf/proportions\"; sheet=reference+fixed seed always; vary action/emotion/camera only.\nTEMPLATE 10s/scene: [char]+[action]+[emotion]+[camera]+[style]+seed+ref.\nQUALITY style: \"glossy cinematic 3D, soft warm light, rich color, smooth motion, no stills/text\"; 9:16 2160x3840 24fps, high motion, same model/settings; check start/mid/end, reject face/scarf change/extra limbs/dead motion, redo scene only.\nSOUND one piano+soft rain across cuts; meow from one fixed voice sample, never regenerated.\nTOOLS image model sheet->image-to-video 3 clips->editor join+piano/rain+captions->4K export.\nSCENES 1 Milo alone in rain, lantern unlit, ears low, push-in; rain, piano in. 2 Touches lantern: gold glow, rain sparkles, eyes widen, orbit; piano lifts, meow. 3 Shares light, friends under umbrella, smiling, pull-back; piano resolves, rain fades, same meow.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${entry.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
