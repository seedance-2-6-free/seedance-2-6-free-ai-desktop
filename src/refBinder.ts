export interface MultimodalRef {
  kind: "image" | "video" | "audio";
  tag: string;
  weight: number;
}

export function validateReferences(refs: MultimodalRef[]): { valid: boolean; count: number } {
  return {
    valid: refs.length <= 50 && refs.every((r) => r.weight >= 0 && r.weight <= 1),
    count: refs.length,
  };
}
