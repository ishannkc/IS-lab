import Link from "next/link";
import { site } from "@/data/site";

const links = [
  { label: "Home", href: "/#home" },
  { label: "Experiments", href: "/#experiments" },
  { label: "About", href: "/#about" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-bg/80 backdrop-blur-xl backdrop-saturate-150">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6"
      >
        <Link
          href="/"
          aria-label="Information Security Lab home"
          className="-mx-2 flex h-11 items-center gap-2.5 px-2"
        >
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-full bg-accent text-[11px] font-bold text-on-accent"
          >
            IS
          </span>
          <span className="hidden text-[15px] font-semibold tracking-[-0.01em] text-text sm:inline">
            {site.course} Lab
          </span>
        </Link>
        <ul className="flex items-center gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="flex h-11 items-center rounded-input px-3 text-[14px] text-text-secondary transition-colors hover:text-text"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
