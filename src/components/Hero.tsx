import Link from "next/link";
import { site } from "@/data/site";

const tags = [site.studentName, site.section, site.university];

export function Hero() {
  const firstName = site.studentName.split(" ")[0];

  return (
    <section id="home" className="scroll-mt-20">
      <div className="mx-auto max-w-[1200px] px-4 pt-8 sm:px-6 sm:pt-14">
        <div className="relative overflow-hidden rounded-hero border border-hairline bg-surface px-6 py-14 sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 size-[420px] rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative flex max-w-[720px] flex-col items-start gap-6">
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-accent-text">
              {site.section} · {site.course}
            </p>
            <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-text">
              Lab reports you can run.
            </h1>
            <p className="max-w-[560px] text-[17px] leading-[1.6] text-text-secondary sm:text-[19px]">
              I&apos;m {firstName}, and this is where I keep the experiments from {site.section} at{" "}
              {site.university}. Each one has a written report and a working tool, so you can try
              the cipher yourself instead of taking the write-up on trust.
            </p>
            <ul className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-hairline bg-surface-muted px-3 py-1.5 text-[13px] text-text-secondary"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <Link
              href="/#experiments"
              className="mt-1 inline-flex h-12 items-center rounded-full bg-accent px-7 text-[16px] font-medium text-on-accent transition duration-200 hover:-translate-y-px hover:shadow-lift"
            >
              Explore Experiments
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
