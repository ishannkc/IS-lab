import "./check.css";

const appearances = [
  { name: "Light", className: "scheme-light" },
  { name: "Dark", className: "scheme-dark" },
] as const;

const swatches = [
  { name: "bg", className: "bg-bg" },
  { name: "surface", className: "bg-surface" },
  { name: "surface-muted", className: "bg-surface-muted" },
  { name: "accent", className: "bg-accent" },
  { name: "accent-hover", className: "bg-accent-hover" },
  { name: "accent-text", className: "bg-accent-text" },
  { name: "text", className: "bg-text" },
  { name: "text-secondary", className: "bg-text-secondary" },
] as const;

function Specimen() {
  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col items-start gap-3">
        <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-accent-text">
          Lab 01
        </p>
        <p className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.03em] text-text">
          ASCII Caesar Cipher
        </p>
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-text">Section heading</h2>
        <h3 className="text-lg font-semibold tracking-[-0.01em] text-text">Subsection</h3>
        <p className="text-[17px] leading-[1.6] text-text">
          Each character is turned into its ASCII value and shifted by the key. This is body
          text at 17px, the size most reports will use.{" "}
          <a href="#top">An inline link sits at 6.5:1.</a>
        </p>
        <p className="text-[15px] leading-[1.6] text-text-secondary">
          Secondary text at 15px, for helper lines and captions.
        </p>
        <p className="font-mono text-sm text-text">KHOOR ZRUOG · 75 72 79</p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-text-secondary">Buttons</h2>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="h-11 rounded-full bg-accent px-6 text-[15px] font-medium text-on-accent transition duration-200 hover:-translate-y-px hover:shadow-lift"
          >
            Encrypt
          </button>
          <button
            type="button"
            className="h-11 rounded-full border border-hairline bg-surface px-6 text-[15px] font-medium text-text transition-colors hover:bg-surface-muted"
          >
            Decrypt
          </button>
          <button type="button" className="h-11 rounded-full px-4 text-[15px] font-medium text-accent-text">
            Clear results
          </button>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-text-secondary">Pills</h2>
        <div className="flex flex-wrap gap-2">
          {["Ishan Kc", "CS 30", "Kathmandu University"].map((label) => (
            <span
              key={label}
              className="rounded-full border border-hairline bg-surface px-3 py-1.5 text-[13px] text-text-secondary"
            >
              {label}
            </span>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-text-secondary">Card</h2>
        <a
          href="#top"
          className="flex flex-col gap-2 rounded-card border border-hairline bg-surface p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift"
        >
          <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-accent-text">
            Lab 02
          </span>
          <span className="text-xl font-semibold tracking-[-0.02em] text-text">
            Rail Fence Cipher
          </span>
          <span className="text-[15px] leading-[1.6] text-text-secondary">
            Two-rail zigzag transposition encryption.
          </span>
          <span className="text-[15px] font-medium text-accent-text">View experiment →</span>
        </a>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-semibold text-text-secondary">Form controls</h2>
        <label className="flex flex-col gap-2 text-[15px] font-medium text-text">
          Plaintext or ciphertext
          <textarea
            rows={3}
            placeholder="Enter your message here…"
            className="rounded-input border border-hairline bg-surface px-3 py-2.5 text-[15px] font-normal text-text placeholder:text-text-secondary"
          />
        </label>
        <label className="flex flex-col gap-2 text-[15px] font-medium text-text">
          Integer encryption key (0–127)
          <input
            type="number"
            min={0}
            max={127}
            defaultValue={3}
            className="h-11 w-32 rounded-input border border-hairline bg-surface px-3 text-[15px] font-normal text-text"
          />
        </label>
        <label className="flex items-center gap-3 text-[15px] text-text">
          <input type="checkbox" className="size-4 accent-accent" />
          Keep whitespace
        </label>
        <div
          role="group"
          aria-label="Mode"
          className="inline-flex w-fit rounded-full border border-hairline bg-surface-muted p-1"
        >
          <button
            type="button"
            aria-pressed="true"
            className="h-9 rounded-full bg-surface px-4 text-[14px] font-medium text-text shadow-card"
          >
            Encrypt
          </button>
          <button
            type="button"
            aria-pressed="false"
            className="h-9 rounded-full px-4 text-[14px] font-medium text-text-secondary"
          >
            Decrypt
          </button>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-text-secondary">Tokens</h2>
        <ul className="flex flex-wrap gap-3">
          {swatches.map((swatch) => (
            <li key={swatch.name} className="flex flex-col gap-1.5">
              <span className={`block size-12 rounded-input border border-hairline ${swatch.className}`} />
              <span className="font-mono text-[11px] text-text-secondary">{swatch.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default function CheckPage() {
  return (
    <main id="top" className="mx-auto flex max-w-[1400px] flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl tracking-[-0.03em] text-text">Design system check</h1>
        <p className="max-w-prose text-[15px] leading-[1.6] text-text-secondary">
          Temporary page for Step 2. Both appearances rendered side by side at once. This route
          is deleted in Step 10.
        </p>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        {appearances.map((appearance) => (
          <section
            key={appearance.name}
            aria-label={`${appearance.name} appearance`}
            className={`${appearance.className} rounded-hero border border-hairline bg-bg p-6 lg:p-8`}
          >
            <p className="mb-8 text-[12px] font-medium uppercase tracking-[0.08em] text-text-secondary">
              {appearance.name} appearance
            </p>
            <Specimen />
          </section>
        ))}
      </div>
    </main>
  );
}
