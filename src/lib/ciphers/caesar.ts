const SIZE = 128;

/** Shifted codes below 32 and 127 are control characters that do not display. */
export const CONTROL_PLACEHOLDER = "·";

export type CaesarMode = "encrypt" | "decrypt";

export type CaesarStep = {
  /** Input character, or the placeholder when the code is a control character. */
  char: string;
  code: number;
  shifted: number;
  /** Shifted character, or the placeholder when it would not display. */
  result: string;
};

export type CaesarResult = {
  output: string;
  steps: CaesarStep[];
  /** Which form the input was read as. Decrypt accepts raw text or a list of codes. */
  inputFormat: "text" | "numbers";
};

const isControl = (code: number) => code < 32 || code === 127;

const display = (code: number) => (isControl(code) ? CONTROL_PLACEHOLDER : String.fromCodePoint(code));

const isCodeList = (input: string) => /^\d+(,\d+)*$/.test(input);

export function caesar(input: string, key: number, mode: CaesarMode): CaesarResult {
  if (!Number.isInteger(key) || key < 0 || key >= SIZE) {
    throw new Error("The key must be a whole number from 0 to 127.");
  }

  const squeezed = input.replace(/\s+/g, "");
  const inputFormat = mode === "decrypt" && isCodeList(squeezed) ? "numbers" : "text";

  const codes =
    inputFormat === "numbers"
      ? squeezed.split(",").map(Number)
      : [...squeezed].map((char) => char.codePointAt(0) ?? 0);

  if (codes.some((code) => code >= SIZE)) {
    throw new Error(
      inputFormat === "numbers"
        ? "Numbers must be between 0 and 127."
        : "Please use standard ASCII characters only.",
    );
  }

  const steps = codes.map((code) => {
    const shifted =
      mode === "encrypt"
        ? (code + key) % SIZE
        : (((code - key) % SIZE) + SIZE) % SIZE;
    return { char: display(code), code, shifted, result: display(shifted) };
  });

  return {
    output: steps.map((step) => String.fromCodePoint(step.shifted)).join(""),
    steps,
    inputFormat,
  };
}
