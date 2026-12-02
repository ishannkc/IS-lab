import type { ReactNode } from "react";

type ReportSectionProps = {
  id: string;
  number: string;
  title: string;
  children?: ReactNode;
};

export function ReportSection({ id, number, title, children }: ReportSectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-card border border-hairline bg-surface p-6 shadow-card sm:p-8"
    >
      <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-accent-text">{number}</p>
      <h2 className="mt-2 text-[clamp(1.4rem,2.4vw,1.85rem)] font-semibold tracking-[-0.02em] text-text">
        {title}
      </h2>
      {children ? (
        <div className="mt-4 flex flex-col gap-4 text-[17px] leading-[1.65] text-text">
          {children}
        </div>
      ) : null}
    </section>
  );
}
