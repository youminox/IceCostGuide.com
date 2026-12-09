import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonCard from "@/components/AmazonCard";
import type { ArticleData, ArticleIndexEntry } from "@/lib/articles";
import { FEATURED_AMAZON_PRODUCTS } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleIndexEntry[];
}) {
  const cluster = getClusterById(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const isTransactional = article.type === "transactional";

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Organization", name: SITE_DOMAIN },
    publisher: { "@type": "Organization", name: SITE_DOMAIN, url: SITE_URL },
    ...(isTransactional && article.image
      ? { image: `${SITE_URL}${article.image}` }
      : {}),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      ...(cluster
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: cluster.shortName,
              item: `${SITE_URL}/category/${cluster.id}/`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: cluster ? 3 : 2,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  const contextualAmazon = {
    ...FEATURED_AMAZON_PRODUCTS[isTransactional ? 0 : 3],
    id: `ctx-${article.slug}`,
    badge: isTransactional ? "Top Commercial Pick" : "Recommended Equipment",
    title: article.amazonProductFocus || "Commercial Ice Machine & Filtration Gear",
    queryUS: `${article.amazonProductFocus || article.primaryKeyword} commercial ice machine`,
    queryES: `${article.amazonProductFocus || "maquina de hielo comercial"}`,
  };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="wrap py-8 sm:py-12">
        {/* Breadcrumbs */}
        <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-sky-700">
            Home
          </Link>
          <span>/</span>
          {cluster && (
            <>
              <Link
                href={`/category/${cluster.id}/`}
                className="hover:text-sky-700"
              >
                {cluster.shortName}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-slate-800">{article.primaryKeyword}</span>
        </nav>

        {/* Header */}
        <header className="max-w-4xl">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                isTransactional
                  ? "bg-amber-100 text-amber-900"
                  : "bg-sky-100 text-sky-900"
              }`}
            >
              {isTransactional ? "Equipment Comparison" : "Cost & Sizing Guide"}
            </span>
            <span className="text-xs text-slate-500">
              {article.readTime} · {article.wordCount.toLocaleString("en-US")} words · Updated {article.updatedAt.slice(0, 10)}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          {/* Direct Answer Box (Snippet / AI Overview) */}
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/80 p-5 text-base leading-relaxed text-slate-800">
            <div className="mb-1 text-xs font-bold uppercase tracking-wider text-sky-800">
              Quick Answer
            </div>
            <p className="m-0">{article.directAnswer}</p>
          </div>
        </header>

        {/* Transactional Photo ONLY (strictly forbidden on informational) */}
        {isTransactional && article.image && (
          <figure className="mt-7 max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <img
              src={article.image}
              alt={article.imageAlt || article.title}
              width={article.imageWidth || 1200}
              height={article.imageHeight || 800}
              className="h-auto w-full object-cover"
            />
          </figure>
        )}

        {/* Comparison Table (Above the fold on transactional, or data table on informational) */}
        {article.comparisonTable && (
          <section className="mt-8 max-w-4xl overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            {article.comparisonTable.caption && (
              <div className="border-b border-slate-100 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-800">
                {article.comparisonTable.caption}
              </div>
            )}
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70">
                  {article.comparisonTable.headers.map((h, idx) => (
                    <th key={idx} className="px-4 py-3 font-bold text-slate-800">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {article.comparisonTable.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b border-slate-100 last:border-b-0 hover:bg-sky-50/40"
                  >
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 py-3 text-slate-700">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* Transactional Product Reviews */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section className="mt-10 max-w-4xl space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Detailed Commercial Machine Breakdown
            </h2>
            {article.products.map((prod, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    {prod.badge && (
                      <span className="inline-block rounded-full bg-sky-100 px-3 py-0.5 text-xs font-bold text-sky-800">
                        {prod.badge}
                      </span>
                    )}
                    <h3 className="mt-1 text-xl font-bold text-slate-900">
                      {idx + 1}. {prod.name}
                    </h3>
                    <p className="text-sm text-slate-600">Best for: {prod.bestFor}</p>
                  </div>
                  {prod.priceRange && (
                    <span className="rounded-xl bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-800">
                      {prod.priceRange}
                    </span>
                  )}
                </div>

                <ul className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                  {prod.keySpecs.map((spec, sIdx) => (
                    <li key={sIdx} className="rounded-lg bg-slate-50 px-3 py-2">
                      {spec}
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  {prod.analysis}
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-emerald-50/70 p-4">
                    <div className="text-xs font-bold uppercase text-emerald-800">
                      Pros
                    </div>
                    <ul className="mt-2 space-y-1 text-sm text-emerald-950">
                      {prod.pros.map((p, pIdx) => (
                        <li key={pIdx}>+ {p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-rose-50/70 p-4">
                    <div className="text-xs font-bold uppercase text-rose-800">
                      Cons
                    </div>
                    <ul className="mt-2 space-y-1 text-sm text-rose-950">
                      {prod.cons.map((c, cIdx) => (
                        <li key={cIdx}>− {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5">
                  <AmazonCard
                    compact
                    product={{
                      id: `${article.slug}-p-${idx}`,
                      badge: prod.badge || "Commercial Pick",
                      title: prod.name,
                      subtitle: prod.bestFor,
                      features: [],
                      categoryType: "modular",
                      queryUS: prod.queryUS,
                      queryES: prod.queryES,
                      asinUS: prod.asinUS,
                      asinES: prod.asinES,
                      ctaLabel: "Check Price on Amazon",
                    }}
                  />
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Main Body Sections */}
        <div className="prose prose-slate mt-10 max-w-4xl prose-headings:font-bold prose-a:text-sky-700">
          {article.sections.map((sec, idx) => (
            <section key={idx} className="mb-8">
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul>
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {article.buyersGuide && (
            <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 not-prose">
              <h2 className="text-2xl font-bold text-slate-900">
                {article.buyersGuide.heading}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-slate-700">
                {article.buyersGuide.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Contextual Amazon Card */}
        <div className="mt-8 max-w-4xl">
          <AmazonCard product={contextualAmazon} />
        </div>

        {/* Calculator CTA */}
        <div className="mt-8 max-w-4xl rounded-2xl bg-[#0b192c] p-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold">
                Run Your Exact Bagged Ice vs. Machine Payback Numbers
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Enter your daily lb consumption, operating months, water, power, and filter costs.
              </p>
            </div>
            <Link href="/calculator/" className="btn-primary text-sm">
              Open ROI Calculator →
            </Link>
          </div>
        </div>

        {/* FAQs */}
        {article.faqs && article.faqs.length > 0 && (
          <section className="mt-10 max-w-4xl">
            <h2 className="text-2xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-base font-bold text-slate-900">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Internal Links (Cluster & Pillar) */}
        {related.length > 0 && (
          <section className="mt-12 max-w-4xl border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900">
              Related Commercial Ice Guides &amp; Comparisons
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-sky-300 hover:shadow-sm"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wide text-sky-700">
                    {rel.type === "transactional" ? "Equipment Guide" : "Cost & Sizing"}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900">
                    {rel.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                    {rel.metaDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
