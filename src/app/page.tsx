import { ExperimentCard } from "@/components/ExperimentCard";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { experiments } from "@/data/experiments";
import { site } from "@/data/site";

export default function Home() {
  return (
    <main id="content" className="flex-1">
      <Hero />

      <section id="experiments" className="mx-auto max-w-[1200px] scroll-mt-20 px-4 pt-20 sm:px-6">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-text">
            My Experiments
          </h2>
          <span className="rounded-full border border-hairline bg-surface px-3 py-1 text-[13px] text-text-secondary">
            {`${experiments.length} ${experiments.length === 1 ? "Experiment" : "Experiments"}`}
          </span>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {experiments.map((experiment) => (
            <Reveal key={experiment.slug}>
              <ExperimentCard experiment={experiment} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-[1080px] scroll-mt-20 px-4 pt-24 sm:px-6">
        <div className="max-w-[620px]">
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-accent-text">
            About
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-text">
            Why this site exists
          </h2>
          <div className="mt-4 flex flex-col gap-3 text-[17px] leading-[1.6] text-text-secondary">
            <p>
              I built this for {site.course} at {site.university}. A cipher is easier to
              understand once you can run it, so each report comes with a working tool that uses
              the same functions as the written sample.
            </p>
            <p>
              Every report follows the same eight sections, from the aim through the algorithm to a
              sample run with its full table of steps. Two labs are here so far.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
