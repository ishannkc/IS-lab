export type RailFenceMode = "encrypt" | "decrypt";

export type RailFenceResult = {
  /** Ciphertext when encrypting, plaintext when decrypting. */
  output: string;
  rail1: string[];
  rail2: string[];
};

function interleave(rail1: string[], rail2: string[]): string[] {
  const merged: string[] = [];
  for (let index = 0; index < rail1.length; index++) {
    merged.push(rail1[index]);
    if (index < rail2.length) merged.push(rail2[index]);
  }
  return merged;
}

export function railFence(input: string, mode: RailFenceMode): RailFenceResult {
  const chars = [...input];
  if (chars.length === 0) return { output: "", rail1: [], rail2: [] };

  const half = Math.ceil(chars.length / 2);
  const rail1 =
    mode === "encrypt" ? chars.filter((_, index) => index % 2 === 0) : chars.slice(0, half);
  const rail2 =
    mode === "encrypt" ? chars.filter((_, index) => index % 2 === 1) : chars.slice(half);

  const output =
    mode === "encrypt" ? [...rail1, ...rail2].join("") : interleave(rail1, rail2).join("");

  return { output, rail1, rail2 };
}
