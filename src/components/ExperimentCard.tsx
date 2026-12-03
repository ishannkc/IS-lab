import Link from "next/link";
import type { Experiment } from "@/data/experiments";

type ExperimentCardProps = {
  experiment: Experiment;
};

export function ExperimentCard({ experiment }: ExperimentCardProps) {
  return (
    <Link
      href={`/experiments/${experiment.slug}`}
      aria-label={`Lab ${experiment.labNumber}: ${experiment.title}`}
      className="flex h-full flex-col gap-3 rounded-card border border-hairline bg-surface p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift sm:p-8"
    >
      <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-accent-text">
        Lab {experiment.labNumber}
      </span>
      <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-text">
        {experiment.title}
      </h3>
      <p className="text-[15px] leading-[1.6] text-text-secondary">{experiment.summary}</p>
      <span className="mt-auto pt-3 text-[15px] font-medium text-accent-text">
        View experiment <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
