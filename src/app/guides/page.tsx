import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByType } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Peak-Day Ice Demand & Operating Cost Guides",
  description:
    "Educational guides for cafes, beverage stands, and catering operators on estimating peak-day ice demand, utility costs, filtration, and plumbing.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default async function GuidesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page || 1) || 1);
  const pageSize = 24;
  const all = getArticlesByType("informational");
  const totalPages = Math.max(1, Math.ceil(all.length / pageSize));
  const slice = all.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="wrap py-10 sm:py-14">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Peak-Day Ice Demand &amp; Cost Guides
      </h1>
      <p className="mt-2 text-slate-600">
        Practical formulas, utility benchmarks, and sizing guides ({all.length} articles).
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((guide) => (
          <Link
            key={guide.slug}
            href={`/${guide.slug}/`}
            className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-sky-300 hover:shadow-sm"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
              {guide.readTime} · Cost &amp; Sizing Guide
            </span>
            <h2 className="mt-1.5 text-lg font-bold text-slate-900 hover:text-sky-700">
              {guide.title}
            </h2>
            <p className="mt-2 line-clamp-2 text-sm text-slate-600">
              {guide.metaDescription}
            </p>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-3">
          {page > 1 && (
            <Link
              href={`/guides/?page=${page - 1}`}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800"
            >
              ← Previous
            </Link>
          )}
          <span className="text-sm font-semibold text-slate-600">
            Page {page} / {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/guides/?page=${page + 1}`}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800"
            >
              Next →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
