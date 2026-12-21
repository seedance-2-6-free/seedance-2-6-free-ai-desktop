export type SeedanceTier = "flagship" | "flash";

export interface RenderSpec {
  modelId: "seedance-2.6-flagship" | "seedance-2.6-flash";
  maxResolution: "3840x2160" | "1920x1080";
  durationSec: number;
  audioLipSync: boolean;
}

export function buildRenderSpec(tier: SeedanceTier, seconds: number): RenderSpec {
  const clamped = Math.max(4, Math.min(30, Math.round(seconds)));
  if (tier === "flagship") {
    return {
      modelId: "seedance-2.6-flagship",
      maxResolution: "3840x2160",
      durationSec: clamped,
      audioLipSync: true,
    };
  }
  return {
    modelId: "seedance-2.6-flash",
    maxResolution: "1920x1080",
    durationSec: clamped,
    audioLipSync: true,
  };
}
