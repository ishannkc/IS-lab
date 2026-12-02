import { describe, expect, it } from "vitest";
import { caesar, CONTROL_PLACEHOLDER } from "./caesar";
import { railFence } from "./railFence";

describe("caesar", () => {
  it("round-trips text for several keys, including 0 and 127", () => {
    for (const key of [0, 1, 3, 64, 127]) {
      const encrypted = caesar("Hello, World", key, "encrypt");
      expect(caesar(encrypted.output, key, "decrypt").output).toBe("Hello,World");
    }
  });

  it("loses a ciphertext character if the shift turns it into whitespace", () => {
    // "!" is 33, and 33 + 127 = 32, a space, which decryption removes from its input
    const encrypted = caesar("Hello!", 127, "encrypt");
    expect(encrypted.output.endsWith(" ")).toBe(true);
    expect(caesar(encrypted.output, 127, "decrypt").output).toBe("Hello");
  });

  it("matches a known example", () => {
    expect(caesar("Hello", 3, "encrypt").output).toBe("Khoor");
    expect(caesar("Khoor", 3, "decrypt").output).toBe("Hello");
  });

  it("removes whitespace before processing", () => {
    expect(caesar("a b\tc\nd", 0, "encrypt").output).toBe("abcd");
  });

  it("wraps around the top of the range", () => {
    // 65 + 127 = 192, and 192 mod 128 = 64, which is "@"
    expect(caesar("A", 127, "encrypt").output).toBe("@");
    // 65 - 127 = -62, and -62 mod 128 = 66, which is "B"
    expect(caesar("A", 127, "decrypt").output).toBe("B");
  });

  it("records a step per character and hides control codes behind a placeholder", () => {
    const result = caesar("A\0", 0, "encrypt");
    expect(result.steps).toEqual([
      { char: "A", code: 65, shifted: 65, result: "A" },
      { char: CONTROL_PLACEHOLDER, code: 0, shifted: 0, result: CONTROL_PLACEHOLDER },
    ]);
    expect(result.output).toBe("A\0");
  });

  it("rejects keys that are not whole numbers from 0 to 127", () => {
    for (const key of [-1, 128, 3.5, Number.NaN]) {
      expect(() => caesar("A", key, "encrypt")).toThrow("0 to 127");
    }
  });

  it("rejects characters outside ASCII", () => {
    expect(() => caesar("héllo", 3, "encrypt")).toThrow("standard ASCII");
    expect(() => caesar("😀", 3, "encrypt")).toThrow("standard ASCII");
  });

  it("detects a comma separated list of numbers on decrypt", () => {
    const numbers = caesar("68,69,70", 3, "decrypt");
    expect(numbers.inputFormat).toBe("numbers");
    expect(numbers.output).toBe("ABC");

    const text = caesar("DEF", 3, "decrypt");
    expect(text.inputFormat).toBe("text");
    expect(text.output).toBe("ABC");
  });

  it("round-trips through a copied list of codes, including control characters", () => {
    const encrypted = caesar("Hello", 3, "encrypt");
    const copied = encrypted.steps.map((step) => step.shifted).join(",");
    expect(caesar(copied, 3, "decrypt").output).toBe("Hello");

    const withControl = caesar("A", 126, "encrypt");
    const controlCopy = withControl.steps.map((step) => step.shifted).join(",");
    expect(caesar(controlCopy, 126, "decrypt").output).toBe("A");
  });

  it("rejects numbers outside the range", () => {
    expect(() => caesar("200", 0, "decrypt")).toThrow("between 0 and 127");
  });
});

describe("railFence", () => {
  it("matches a known example", () => {
    const result = railFence("HELLOWORLD", "encrypt");
    expect(result.rail1).toEqual(["H", "L", "O", "O", "L"]);
    expect(result.rail2).toEqual(["E", "L", "W", "R", "D"]);
    expect(result.output).toBe("HLOOLELWRD");
  });

  it("round-trips even and odd lengths", () => {
    for (const text of ["HELLOWORLD", "HELLOWORL", "A", "ABCDEFG"]) {
      const encrypted = railFence(text, "encrypt");
      expect(railFence(encrypted.output, "decrypt").output).toBe(text);
    }
  });

  it("handles an empty string", () => {
    expect(railFence("", "encrypt")).toEqual({ output: "", rail1: [], rail2: [] });
    expect(railFence("", "decrypt")).toEqual({ output: "", rail1: [], rail2: [] });
  });

  it("keeps spaces and punctuation", () => {
    const result = railFence("HELLO WORLD", "encrypt");
    expect(result.rail1.join("")).toBe("HLOWRD");
    expect(result.rail2.join("")).toBe("EL OL");
    expect(result.output).toBe("HLOWRDEL OL");
    expect(railFence(result.output, "decrypt").output).toBe("HELLO WORLD");
  });
});
