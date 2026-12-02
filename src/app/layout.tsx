import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { SiteNav } from "@/components/SiteNav";

export const metadata: Metadata = {
  title: {
    default: "Information Security Lab",
    template: "%s · Information Security Lab",
  },
  description:
    "Lab reports and working demos for Information Security (CS 30) at Kathmandu University.",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-bg text-text">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2.5 focus:text-[14px] focus:font-medium focus:text-text focus:shadow-lift"
        >
          Skip to content
        </a>
        <SiteNav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
