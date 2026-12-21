export interface ClipSegment {
  index: number;
  direction: "initial" | "extend-forward" | "extend-backward";
  cameraCue: string;
  seconds: number;
}

export function totalSequenceDuration(segments: ClipSegment[]): number {
  return segments.reduce((acc, seg) => acc + seg.seconds, 0);
}
