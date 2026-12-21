import { totalSequenceDuration } from "./clipChainer.js";
import { validateReferences } from "./refBinder.js";
import { buildRenderSpec, type SeedanceTier } from "./tierPlanner.js";

const tierArg = (process.argv[3] as SeedanceTier | undefined) === "flash" ? "flash" : "flagship";
const secArg = Number(process.argv[5] ?? 15);
const spec = buildRenderSpec(tierArg, secArg);
const refs = validateReferences([
  { kind: "image", tag: "lead-character", weight: 0.9 },
  { kind: "audio", tag: "dialogue-sync", weight: 1.0 },
]);
const totalSec = totalSequenceDuration([
  { index: 0, direction: "initial", cameraCue: "slow dolly in", seconds: spec.durationSec },
  { index: 1, direction: "extend-forward", cameraCue: "pan right", seconds: 8 },
]);

console.log(JSON.stringify({ spec, refs, totalSec }, null, 2));
