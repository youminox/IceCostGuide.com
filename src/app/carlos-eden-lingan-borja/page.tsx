import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const PAGE_PATH = "/carlos-eden-lingan-borja/";
const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of IceCostGuide.com",
  description:
    "Official ownership and E-E-A-T transparency page for IceCostGuide.com: Carlos Eden Lingan Borja (Charlie Lingan), commercial ice cost modeling mission, entrepreneurial credentials, and direct contact.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: CANONICAL_URL,
    siteName: SITE_DOMAIN,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of IceCostGuide.com",
    description:
      "Meet the founder, legal owner, and editorial director responsible for IceCostGuide.com's bagged ice vs. commercial ice machine cost calculators and equipment guides.",
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${CANONICAL_URL}#profilepage`,
    url: CANONICAL_URL,
    name: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of IceCostGuide.com",
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${CANONICAL_URL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Founder, Legal Owner, and Editorial Director",
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
      knowsAbout: [
        "Commercial ice machine cost-per-pound modeling",
        "Bagged ice vs. ice maker payback analysis",
        "Foodservice equipment sizing and peak-day ice demand",
        "Digital brand building and independent online publishing",
      ],
    },
  };

  return (
    <div className="bg-[#f6f9fc]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Variant 1 — Executive Navy Header + Stacked Editorial Flow */}
      <section className="border-b border-slate-800 bg-gradient-to-br from-[#06101d] via-[#0b192c] to-[#0d2744] py-14 text-white">
        <div className="wrap max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-sky-200/75">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white">Carlos Eden Lingan Borja</li>
            </ol>
          </nav>

          <span className="mt-5 inline-flex items-center rounded-full border border-sky-400/35 bg-sky-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-200">
            Official Publisher Profile · E-E-A-T · {SITE_DOMAIN}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            CARLOS EDEN LINGAN BORJA
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Better known professionally as <strong className="text-white">Charlie Lingan</strong>,
            he is the founder, legal owner, and editorial director responsible for{" "}
            <strong className="text-white">IceCostGuide.com</strong>, an independent US commercial
            ice cost modeling and equipment sizing resource.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-200">
            <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-medium">
              Base: {LEGAL_OWNER.location}
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-medium">
              Role: Legal Owner &amp; Editorial Director
            </span>
            <a
              href="mailto:info@charlielingan.com"
              className="rounded-full border border-sky-400/40 bg-sky-500/20 px-3.5 py-1.5 font-semibold text-sky-100 transition-colors hover:bg-sky-500/30"
            >
              info@charlielingan.com
            </a>
          </div>
        </div>
      </section>

      {/* Stacked Single-Column Editorial Sections */}
      <div className="wrap max-w-4xl space-y-8 py-12">
        {/* 1. Owner Identity & Regulatory Alignment */}
        <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0369a1]">
            Ownership &amp; Compliance
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#0f172a] sm:text-3xl">
            Official Ownership and Editorial Accountability at IceCostGuide.com
          </h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-slate-700">
            <strong>IceCostGuide.com</strong> (<code>icecostguide.com</code>) is wholly owned by{" "}
            <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>, who serves
            as founder, legal owner, and editorial director overseeing every calculator formula,
            payback-month model, and commercial equipment comparison published on the site.
          </p>
          <p className="mt-3.5 text-[1.02rem] leading-relaxed text-slate-700">
            Our publishing practices are built for complete operational transparency in alignment
            with <strong>Google E-E-A-T</strong> principles, <strong>Google AdSense</strong>{" "}
            publisher standards, and the <strong>Amazon Associates Operating Agreement</strong>.
            Advertising and affiliate disclosures are stated openly across the site and never
            distort our cost-per-pound calculations or brand comparisons.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold">
            <Link
              href="/legal-notice/"
              className="rounded-full border border-blue-100 bg-[#f0f9ff] px-3.5 py-1.5 text-[#0369a1] hover:border-[#0284c7]"
            >
              Legal Notice
            </Link>
            <Link
              href="/affiliate-disclosure/"
              className="rounded-full border border-blue-100 bg-[#f0f9ff] px-3.5 py-1.5 text-[#0369a1] hover:border-[#0284c7]"
            >
              Affiliate Disclosure
            </Link>
            <Link
              href="/privacy-policy/"
              className="rounded-full border border-blue-100 bg-[#f0f9ff] px-3.5 py-1.5 text-[#0369a1] hover:border-[#0284c7]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service/"
              className="rounded-full border border-blue-100 bg-[#f0f9ff] px-3.5 py-1.5 text-[#0369a1] hover:border-[#0284c7]"
            >
              Terms of Service
            </Link>
          </div>
        </section>

        {/* 2. Niche Purpose */}
        <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0369a1]">
            Commercial Foodservice Mission
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#0f172a] sm:text-3xl">
            Why We Built IceCostGuide.com for Commercial Ice Cost Modeling and Equipment Sizing
          </h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-slate-700">
            Independent cafes, boba shops, smoothie bars, food trucks, and catering teams across the
            United States routinely struggle to determine when buying bagged ice stops making
            financial sense compared to purchasing a commercial ice machine. Manufacturer spec
            sheets rarely account for real-world 90°F kitchen derating, kWh electricity rates, water
            and sewer costs, scale-filter replacements, or peak-day bin recovery.
          </p>
          <p className="mt-3.5 text-[1.02rem] leading-relaxed text-slate-700">
            IceCostGuide.com was created to replace guesswork with transparent numbers. Through our
            free bagged-ice versus commercial-machine calculator, payback-months estimator, and
            brand-to-brand breakdowns, we help hospitality operators evaluate capacity, electrical
            voltage, drainage, and storage footprints honestly so they protect margins and avoid
            costly sizing mistakes.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/calculator/" className="btn-primary text-sm">
              Open Ice Cost Calculator
            </Link>
            <Link
              href="/reviews/"
              className="inline-flex items-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 transition-colors hover:border-[#0284c7] hover:text-[#0369a1]"
            >
              Browse Commercial Reviews
            </Link>
          </div>
        </section>

        {/* 3. Business Trajectory Credential Card */}
        <section className="rounded-2xl border border-slate-800 bg-[#0b192c] p-7 text-white shadow-md sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
            Professional Track Record
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Entrepreneurial Background Supporting IceCostGuide.com&apos;s Independent Research
          </h2>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-slate-300">
            Charlie Lingan approaches commercial equipment research as a hands-on digital
            entrepreneur and builder of established brands, bringing unit-economics discipline and
            operational rigor shaped across recognized business ventures:
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-base font-bold text-sky-300">You Minox</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Established commercial brand reflecting practical experience in digital commerce,
                product positioning, and measurable customer value.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-base font-bold text-cyan-300">Venzzio</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Business venture centered on brand architecture, competitive differentiation, and
                transparent buyer communication.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-base font-bold text-emerald-300">Proflimsa</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Commercial hygiene and professional maintenance background that directly informs our
                emphasis on water filtration, sanitation, and ice-machine descaling.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Official Founder Website Reference — SINGLE External Dofollow Link */}
        <section className="rounded-2xl border border-blue-200 bg-[#f0f9ff] p-7 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0369a1]">
            Founder Reference
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#0f172a]">
            Additional Background on the Publisher Behind IceCostGuide.com
          </h2>
          <p className="mt-3.5 text-[1.02rem] leading-relaxed text-slate-700">
            Readers, hospitality vendors, and industry peers who would like to learn more about the
            broader entrepreneurial portfolio and independent publishing work led by{" "}
            <a
              href="https://charlielingan.com"
              target="_blank"
              rel="noopener"
              className="font-bold text-[#0369a1] underline decoration-[#0284c7]/70 underline-offset-4 hover:text-[#0284c7]"
            >
              Charlie Lingan
            </a>{" "}
            can visit his official personal website for full biographical details and project
            updates beyond commercial ice cost analysis.
          </p>
        </section>

        {/* 5. Direct Official Contact */}
        <section className="rounded-2xl border border-emerald-200 bg-white p-7 shadow-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Direct Communication
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#0f172a]">
            Direct Editorial and Commercial Contact for IceCostGuide.com
          </h2>
          <p className="mt-3.5 text-[1.02rem] leading-relaxed text-slate-700">
            If you have questions about our commercial ice machine payback assumptions, want to flag
            a manufacturer specification update, suggest a new brand comparison, or send a business or
            legal inquiry regarding IceCostGuide.com, please email the publisher directly:
          </p>
          <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-[#f6f9fc] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Verified Publisher Email
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block text-xl font-bold text-[#0369a1] underline decoration-emerald-500 decoration-2 underline-offset-4 hover:text-[#0284c7]"
              >
                info@charlielingan.com
              </a>
            </div>
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#0284c7] hover:text-[#0369a1]"
            >
              Visit Contact Page →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
