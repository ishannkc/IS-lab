"use client";

import { useId, useState } from "react";
import { railFence, type RailFenceResult } from "@/lib/ciphers/railFence";
import { CopyButton } from "./CopyButton";

type Mode = "encrypt" | "decrypt";

export function RailFenceDemo() {
  const inputId = useId();
  const [input, setInput] = useState("");
  const [result, setResult] = useState<RailFenceResult | null>(null);
  const [usedMode, setUsedMode] = useState<Mode>("encrypt");
  const [error, setError] = useState("");

  const run = (mode: Mode) => {
    if (input.length === 0) {
      setResult(null);
      setError("Type a message first, then run the cipher.");
      return;
    }
    setResult(railFence(input, mode));
    setUsedMode(mode);
    setError("");
  };

  const clear = () => {
    setInput("");
    setResult(null);
    setError("");
  };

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
            All characters, including spaces, are retained.
          </p>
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
              </p>
              <CopyButton text={result.output} />
            </div>

            <p className="whitespace-pre-wrap break-words font-mono text-[15px] leading-[1.6] text-text">
              {result.output}
            </p>

            <div>
              <p className="text-[13px] leading-[1.5] text-text-secondary">
                {usedMode === "encrypt"
                  ? "Each character dealt onto its rail, in order."
                  : "The two halves interleaved back into the message."}
              </p>
              <div
                role="group"
                aria-label="Rail arrangement"
                tabIndex={0}
                className="mt-2 overflow-x-auto rounded-input border border-hairline bg-surface-muted p-3"
              >
                <div
                  aria-hidden="true"
                  className="grid gap-y-1.5"
                  style={{
                    gridTemplateColumns: `repeat(${result.rail1.length + result.rail2.length}, minmax(1.5rem, 1.5rem))`,
                  }}
                >
                  {result.rail1.map((char, index) => (
                    <span
                      key={`rail1-${index}`}
                      style={{ gridColumn: index * 2 + 1, gridRow: 1 }}
                      className="text-center font-mono text-[14px] text-text"
                    >
                      {char === " " ? "·" : char}
                    </span>
                  ))}
                  {result.rail2.map((char, index) => (
                    <span
                      key={`rail2-${index}`}
                      style={{ gridColumn: index * 2 + 2, gridRow: 2 }}
                      className="text-center font-mono text-[14px] text-text"
                    >
                      {char === " " ? "·" : char}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <dl className="flex flex-col gap-2 text-[14px]">
              <div className="flex flex-col gap-0.5">
                <dt className="text-[13px] text-text-secondary">Rail 1</dt>
                <dd className="break-words whitespace-pre-wrap font-mono text-text">
                  {result.rail1.length > 0 ? result.rail1.join("") : "(empty)"}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="text-[13px] text-text-secondary">Rail 2</dt>
                <dd className="break-words whitespace-pre-wrap font-mono text-text">
                  {result.rail2.length > 0 ? result.rail2.join("") : "(empty)"}
                </dd>
              </div>
            </dl>
          </div>
        ) : null}
      </div>
    </div>
  );
}
