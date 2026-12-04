"use client";

import { useId, useState } from "react";
import { caesar, type CaesarResult } from "@/lib/ciphers/caesar";
import { CopyButton } from "./CopyButton";

type Mode = "encrypt" | "decrypt";

/** Spaces and control codes either vanish when copied or cannot be pasted back. */
const LOSSY = /[\s\u0000-\u001f\u007f]/;

export function CaesarDemo() {
  const inputId = useId();
  const keyId = useId();
  const [input, setInput] = useState("");
  const [key, setKey] = useState("3");
  const [result, setResult] = useState<CaesarResult | null>(null);
  const [usedMode, setUsedMode] = useState<Mode>("encrypt");
  const [error, setError] = useState("");

  const run = (mode: Mode) => {
    if (input.trim() === "") {
      setResult(null);
      setError("Type a message first, then run the cipher.");
      return;
    }
    if (key.trim() === "") {
      setResult(null);
      setError("Enter a key between 0 and 127.");
      return;
    }
    try {
      setResult(caesar(input, Number(key), mode));
      setUsedMode(mode);
      setError("");
    } catch (cause) {
      setResult(null);
      setError(cause instanceof Error ? cause.message : "Something went wrong. Try again.");
    }
  };

  const clear = () => {
    setInput("");
    setKey("3");
    setResult(null);
    setError("");
  };

  const lossy = result !== null && usedMode === "encrypt" && LOSSY.test(result.output);

  return (
    <div className="rounded-card border border-hairline bg-surface-muted p-5 sm:p-6">
      <p className="inline-flex items-center gap-2 rounded-pill border border-hairline bg-surface px-3 py-1 text-[12px] font-medium uppercase tracking-[0.08em] text-accent-text">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
        Live tool
      </p>

      <div className="mt-5 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor={inputId} className="text-[14px] font-medium text-text">
            Plaintext or Ciphertext
          </label>
          <textarea
            id={inputId}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            rows={3}
            placeholder="Enter your message here…"
            className="w-full resize-y rounded-input border border-hairline bg-surface px-3.5 py-3 text-[16px] leading-[1.5] text-text placeholder:text-text-secondary"
          />
          <p className="text-[13px] leading-[1.5] text-text-secondary">
            Whitespace is automatically removed before processing.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={keyId} className="text-[14px] font-medium text-text">
            Integer Encryption Key (0–127)
          </label>
          <input
            id={keyId}
            type="number"
            inputMode="numeric"
            min={0}
            max={127}
            step={1}
            value={key}
            onChange={(event) => setKey(event.target.value)}
            className="h-11 w-32 rounded-input border border-hairline bg-surface px-3.5 text-[16px] text-text"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2" role="group" aria-label="Run the cipher">
            <button
              type="button"
              onClick={() => run("encrypt")}
              className="inline-flex h-11 items-center rounded-input bg-accent px-5 text-[15px] font-medium text-on-accent transition duration-200 hover:bg-accent-hover hover:shadow-lift"
            >
              Encrypt
            </button>
            <button
              type="button"
              onClick={() => run("decrypt")}
              className="inline-flex h-11 items-center rounded-input border border-hairline bg-surface px-5 text-[15px] font-medium text-text transition duration-200 hover:shadow-card"
            >
              Decrypt
            </button>
          </div>
          <button
            type="button"
            onClick={clear}
            className="inline-flex h-11 items-center rounded-input px-3 text-[14px] text-accent-text transition-colors hover:bg-surface"
          >
            Clear Results
          </button>
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-input border border-hairline bg-surface px-3.5 py-2.5 text-[14px] leading-[1.5] text-text"
          >
            {error}
          </p>
        ) : null}

        <p aria-live="polite" className="sr-only">
          {result
            ? `${usedMode === "encrypt" ? "Encrypted" : "Decrypted"} output: ${result.output}`
            : ""}
        </p>

        {result ? (
          <div className="flex flex-col gap-4 rounded-card border border-hairline bg-surface p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13px] leading-[1.5] text-text-secondary">
                {usedMode === "encrypt" ? "Encrypted" : "Decrypted"}
                {result.inputFormat === "numbers" ? " from a list of ASCII codes" : ""}
              </p>
              <div className="flex flex-wrap gap-2">
                <CopyButton text={result.output} />
                {usedMode === "encrypt" ? (
                  <CopyButton
                    text={result.steps.map((step) => step.shifted).join(",")}
                    label="Copy codes"
                  />
                ) : null}
              </div>
            </div>

            <p className="break-words font-mono text-[15px] leading-[1.6] text-text">
              {result.output}
            </p>

            {lossy ? (
              <p className="text-[13px] leading-[1.5] text-text-secondary">
                This output contains spaces or control codes. They can disappear when copied, so
                use Copy codes and paste the numbers to decrypt.
              </p>
            ) : null}

            <div
              role="region"
              aria-label="Step by step character codes"
              tabIndex={0}
              className="max-h-80 overflow-auto rounded-input border border-hairline"
            >
              <table className="w-full min-w-[320px] border-collapse text-left text-[14px]">
                <caption className="sr-only">
                  Character, ASCII code, shifted code and result for each step
                </caption>
                <thead className="text-text-secondary">
                  <tr>
                    <th scope="col" className="bg-surface-muted px-3 py-2 font-medium">
                      Character
                    </th>
                    <th scope="col" className="bg-surface-muted px-3 py-2 font-medium">
                      ASCII
                    </th>
                    <th scope="col" className="bg-surface-muted px-3 py-2 font-medium">
                      Shifted
                    </th>
                    <th scope="col" className="bg-surface-muted px-3 py-2 font-medium">
                      Result
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {result.steps.map((step, index) => (
                    <tr key={index} className="border-t border-hairline">
                      <td className="px-3 py-1.5 font-mono">{step.char}</td>
                      <td className="px-3 py-1.5 font-mono tabular-nums">{step.code}</td>
                      <td className="px-3 py-1.5 font-mono tabular-nums">{step.shifted}</td>
                      <td className="px-3 py-1.5 font-mono">{step.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
