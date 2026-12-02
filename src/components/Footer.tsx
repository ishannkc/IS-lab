import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-hairline">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-1.5 px-6 py-10 text-[13px] text-text-secondary sm:flex-row sm:items-center sm:justify-between">
        <p>
          {site.studentName} · {site.section} · {site.course}
        </p>
        <p>{site.university}</p>
      </div>
    </footer>
  );
}
