import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  return {
    title: def.name,
    description: def.description,
    alternates: { canonical: `${SITE_URL}/category/${def.id}/` },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ cluster: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) notFound();

  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page || 1) || 1);
  const pageSize = 24;
  const all = getArticlesByCluster(def.id);
  const totalPages = Math.max(1, Math.ceil(all.length / pageSize));
  const slice = all.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="wrap py-10 sm:py-14">
      <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
        Topic Cluster Hub
      </span>
      <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
        {def.name}
      </h1>
      <p className="mt-2 max-w-3xl text-slate-600">{def.description}</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((item) => (
          <Link
            key={item.slug}
            href={`/${item.slug}/`}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-sky-300 hover:shadow-md"
          >
            {item.type === "transactional" && item.image && (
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
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                {item.type === "transactional" ? "Equipment Comparison" : "Sizing Guide"}
              </span>
              <h2 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-sky-700">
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
              href={`/category/${def.id}/?page=${page - 1}`}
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
              href={`/category/${def.id}/?page=${page + 1}`}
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
