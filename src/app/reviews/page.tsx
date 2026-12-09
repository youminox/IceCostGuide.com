import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByType } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Commercial Ice Machine Reviews & Brand Comparisons",
  description:
    "Browse commercial ice maker reviews and side-by-side brand comparisons by daily lb/24h production, storage bin capacity, ice style, and footprint.",
  alternates: { canonical: `${SITE_URL}/reviews/` },
};

export default async function ReviewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page || 1) || 1);
  const pageSize = 24;
  const all = getArticlesByType("transactional");
  const totalPages = Math.max(1, Math.ceil(all.length / pageSize));
  const slice = all.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="wrap py-10 sm:py-14">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Commercial Ice Machine Reviews &amp; Comparisons
      </h1>
      <p className="mt-2 text-slate-600">
        Showing {slice.length} of {all.length.toLocaleString("en-US")} equipment comparisons (Page {page} of {totalPages}).
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((item) => (
          <Link
            key={item.slug}
            href={`/${item.slug}/`}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-sky-300 hover:shadow-md"
          >
            {item.image && (
              <div className="aspect-[3/2] w-full overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={400}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
            )}
            <div className="p-5">
              <h2 className="text-lg font-bold text-slate-900 group-hover:text-sky-700">
                {item.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                {item.metaDescription}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-3">
          {page > 1 && (
            <Link
              href={`/reviews/?page=${page - 1}`}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:bg-slate-50"
            >
              ← Previous
            </Link>
          )}
          <span className="text-sm font-semibold text-slate-600">
            Page {page} / {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/reviews/?page=${page + 1}`}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:bg-slate-50"
            >
              Next →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
