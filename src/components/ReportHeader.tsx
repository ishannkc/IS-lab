import type { Experiment } from "@/data/experiments";

type ReportHeaderProps = {
  experiment: Experiment;
};

export function ReportHeader({ experiment }: ReportHeaderProps) {
  return (
    <header className="mx-auto max-w-[1080px] px-4 pt-10 sm:px-6">
      <p className="inline-flex items-center rounded-pill border border-hairline bg-surface px-3 py-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-accent-text">
        Lab {experiment.labNumber}
      </p>
      <h1 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-text">
        {experiment.title}
      </h1>
      <p className="mt-3 max-w-[620px] text-[17px] leading-[1.6] text-text-secondary">
        {experiment.summary}
      </p>
    </header>
  );
}
