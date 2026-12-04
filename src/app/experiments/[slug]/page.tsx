import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaesarDemo } from "@/components/demos/CaesarDemo";
import { RailFenceDemo } from "@/components/demos/RailFenceDemo";
import { ReportHeader } from "@/components/ReportHeader";
import { ReportSection } from "@/components/ReportSection";
import { ReportSidebar } from "@/components/ReportSidebar";
import { experiments, type Experiment } from "@/data/experiments";
import { site } from "@/data/site";

type ExperimentPageProps = {
  params: Promise<{ slug: string }>;
};

const findExperiment = (slug: string) =>
  experiments.find((experiment) => experiment.slug === slug);

const buildSections = (experiment: Experiment) => [
  {
    id: "aim",
    number: "01",
    title: "Aim",
    body: <p>{experiment.aim}</p>,
  },
  {
    id: "introduction",
    number: "02",
    title: "Introduction",
    body: <p>{experiment.introduction}</p>,
  },
  {
    id: "objectives",
    number: "03",
    title: "Objectives",
    body: (
      <ol className="flex list-decimal flex-col gap-2 pl-5 marker:font-medium marker:text-accent-text">
        {experiment.objectives.map((objective) => (
          <li key={objective}>{objective}</li>
        ))}
      </ol>
    ),
  },
  {
    id: "required-tools",
    number: "04",
    title: "Required Tools",
    body: (
      <ul className="flex flex-wrap gap-2">
        {experiment.tools.map((tool) => (
          <li
            key={tool}
            className="rounded-pill border border-hairline bg-surface-muted px-3 py-1.5 text-[14px] text-text-secondary"
          >
            {tool}
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "theory",
    number: "05",
    title: "Theory",
    body: <p>{experiment.theory}</p>,
  },
  {
    id: "algorithm",
    number: "06",
    title: "Algorithm",
    body: (
      <ol className="flex list-decimal flex-col gap-2 pl-5 marker:font-medium marker:text-accent-text">
        {experiment.algorithm.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    ),
  },
  {
    id: "input-output",
    number: "07",
    title: "Sample Input and Output",
    body: (
      <div className="flex flex-col gap-4">
        <p>
          Everything runs in your browser. Type a message, press Encrypt or Decrypt, and the
          result shows what the cipher did to each character.
        </p>
        {experiment.demo === "caesar" ? <CaesarDemo /> : <RailFenceDemo />}
      </div>
    ),
  },
  {
    id: "conclusion",
    number: "08",
    title: "Conclusion",
    body: <p>{experiment.conclusion}</p>,
  },
];

export function generateStaticParams() {
  return experiments.map((experiment) => ({ slug: experiment.slug }));
}

export async function generateMetadata({ params }: ExperimentPageProps): Promise<Metadata> {
  const experiment = findExperiment((await params).slug);
  if (!experiment) return {};
  return { title: experiment.title, description: experiment.summary };
}

export default async function ExperimentPage({ params }: ExperimentPageProps) {
  const { slug } = await params;
  const experiment = findExperiment(slug);
  if (!experiment) notFound();

  const sections = buildSections(experiment);

  return (
    <main id="content" className="flex-1">
      <div className="border-b border-hairline">
        <div className="mx-auto flex h-12 max-w-[1080px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-1.5 text-[14px] text-text-secondary transition-colors hover:text-text"
          >
            <span aria-hidden="true">←</span> Back to Home
          </Link>
          <p className="hidden text-[13px] text-text-secondary sm:block">
            {site.course} · {site.university}
          </p>
        </div>
      </div>

      <ReportHeader experiment={experiment} />

      <div className="mx-auto mt-8 flex max-w-[1080px] flex-col gap-6 px-4 sm:px-6 lg:mt-10 lg:flex-row lg:items-start lg:gap-10">
        <ReportSidebar sections={sections.map(({ id, title }) => ({ id, title }))} />
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          {sections.map((section) => (
            <ReportSection
              key={section.id}
              id={section.id}
              number={section.number}
              title={section.title}
            >
              {section.body}
            </ReportSection>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-[1080px] px-4 sm:px-6">
        <Link
          href="/#experiments"
          className="inline-flex h-12 items-center gap-2 rounded-input border border-hairline bg-surface px-6 text-[15px] font-medium text-text transition duration-200 hover:-translate-y-px hover:shadow-lift"
        >
          <span aria-hidden="true">←</span> Back to All Experiments
        </Link>
      </div>
    </main>
  );
}
