import Link from "next/link";
import IceCostCalculator from "@/components/IceCostCalculator";
import AmazonCard from "@/components/AmazonCard";
import { FEATURED_AMAZON_PRODUCTS } from "@/lib/amazon";
import { getArticlesByType } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const transactional = getArticlesByType("transactional", 6);
  const informational = getArticlesByType("informational", 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0b192c] py-14 text-white sm:py-20">
        <div className="wrap relative z-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300">
              US Foodservice Ice Economics · {SITE_DOMAIN}
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Should Your Cafe or Catering Business Buy a Commercial Ice Machine or Keep Buying Bagged Ice?
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Compare your true cost per pound across daily ice demand, operating months per year, equipment price, electricity, water, filters, and sanitizing—and see your exact payback timeline in months.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#calculator" className="btn-primary text-sm sm:text-base">
                Run Cost-Per-Pound Calculator ↓
              </a>
              <Link
                href="/reviews/"
                className="inline-flex items-center rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Compare Ice Machines
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-xs font-bold uppercase text-sky-300">Bagged Ice Avg</div>
              <div className="mt-1 text-2xl font-extrabold">$0.18–$0.28/lb</div>
              <p className="mt-1 text-xs text-slate-300">Delivered or retail bags plus melt loss</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-xs font-bold uppercase text-emerald-300">Machine Ice Avg</div>
              <div className="mt-1 text-2xl font-extrabold">$0.02–$0.06/lb</div>
              <p className="mt-1 text-xs text-slate-300">Power, water, filters &amp; annual sanitizing</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-xs font-bold uppercase text-amber-300">Typical Payback</div>
              <div className="mt-1 text-2xl font-extrabold">6–16 Months</div>
              <p className="mt-1 text-xs text-slate-300">For 100+ lb/day coffee &amp; beverage stands</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-xs font-bold uppercase text-cyan-300">Peak Buffer</div>
              <div className="mt-1 text-2xl font-extrabold">+25%–35%</div>
              <p className="mt-1 text-xs text-slate-300">Recommended summer rush &amp; 90°F margin</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <div className="wrap -mt-6 relative z-20">
        <IceCostCalculator />
      </div>

      {/* Featured Transactional Reviews WITH Photos */}
      <section className="wrap mt-16 reveal-up">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
              Commercial Equipment Reviews
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Featured Commercial Ice Machine Comparisons
            </h2>
          </div>
          <Link
            href="/reviews/"
            className="text-sm font-bold text-sky-700 hover:underline"
          >
            Browse All Equipment Guides →
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {transactional.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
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
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                  Machine Comparison
                </span>
                <h3 className="mt-1 text-lg font-bold leading-snug text-slate-900 group-hover:text-sky-700">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                  {item.metaDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Informational Guides (No Images) */}
      <section className="wrap mt-16 reveal-up">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
              Demand Sizing &amp; Operating Economics
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Peak-Day Ice Demand &amp; Cost Guides
            </h2>
          </div>
          <Link
            href="/guides/"
            className="text-sm font-bold text-sky-700 hover:underline"
          >
            View All Sizing Guides →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {informational.map((guide) => (
            <Link
              key={guide.slug}
              href={`/${guide.slug}/`}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-sky-300 hover:shadow-sm"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                {guide.readTime} · Sizing Guide
              </span>
              <h3 className="mt-1.5 text-lg font-bold leading-snug text-slate-900 hover:text-sky-700">
                {guide.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                {guide.metaDescription}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Clusters */}
      <section className="wrap mt-16 reveal-up">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Explore by Equipment &amp; Sizing Topic
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((cluster) => (
            <Link
              key={cluster.id}
              href={`/category/${cluster.id}/`}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-sky-300 hover:shadow-sm"
            >
              <h3 className="text-lg font-bold text-slate-900">{cluster.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{cluster.description}</p>
              <span className="mt-3 inline-block text-xs font-bold text-sky-700">
                Explore Hub →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Commercial Picks */}
      <section className="wrap mt-16 reveal-up">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Top Commercial Ice Equipment Categories on Amazon
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {FEATURED_AMAZON_PRODUCTS.map((prod) => (
            <AmazonCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>
    </div>
  );
}
