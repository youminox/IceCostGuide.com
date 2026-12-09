import Link from "next/link";
import { SITE_DOMAIN } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-slate-900 no-underline"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b192c] text-lg text-sky-300">
            🧊
          </span>
          <span className="text-lg tracking-tight">{SITE_DOMAIN}</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-700 md:flex">
          <Link href="/calculator/" className="hover:text-sky-700">
            ROI Calculator
          </Link>
          <Link href="/reviews/" className="hover:text-sky-700">
            Machine Reviews
          </Link>
          <Link href="/guides/" className="hover:text-sky-700">
            Demand Guides
          </Link>
          <Link href="/category/brand-vs-brand/" className="hover:text-sky-700">
            Brand Comparisons
          </Link>
        </nav>

        <Link
          href="/calculator/"
          className="rounded-full bg-sky-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-sky-700 sm:text-sm"
        >
          Calculate Payback
        </Link>
      </div>
    </header>
  );
}
