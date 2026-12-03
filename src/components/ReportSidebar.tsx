"use client";

import { useEffect, useState } from "react";

type ContentsSection = {
  id: string;
  title: string;
};

type ReportSidebarProps = {
  sections: ContentsSection[];
};

export function ReportSidebar({ sections }: ReportSidebarProps) {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const update = () => {
      let current = sections[0].id;
      // Eight rect reads per scroll event, which is cheap at this size.
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= 96) current = section.id;
      }
      // The last section can never reach the top, so the bottom of the page selects it.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);

  return (
    <aside aria-label="Contents" className="lg:w-[220px] lg:shrink-0">
      <nav
        aria-label="Report sections"
        className="-mx-4 border-b border-hairline px-4 pb-2 sm:-mx-6 sm:px-6 lg:hidden"
      >
        <ul className="flex gap-2 overflow-x-auto pb-1">
          {sections.map((section) => (
            <li key={section.id} className="shrink-0">
              <a
                href={`#${section.id}`}
                aria-current={active === section.id ? "location" : undefined}
                className={`flex h-11 items-center rounded-full border px-4 text-[13px] ${
                  active === section.id
                    ? "border-transparent bg-surface text-text"
                    : "border-hairline text-text-secondary"
                }`}
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Report sections" className="sticky top-20 hidden lg:block">
        <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-text-secondary">
          Contents
        </p>
        <ul className="mt-3 flex flex-col gap-1">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={active === section.id ? "location" : undefined}
                className={`flex min-h-11 items-center rounded-input px-3 py-1.5 text-[14px] leading-snug transition-colors ${
                  active === section.id
                    ? "bg-surface text-text shadow-card"
                    : "text-text-secondary hover:text-text"
                }`}
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
