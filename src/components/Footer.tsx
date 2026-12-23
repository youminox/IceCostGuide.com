import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-[#0b192c] text-slate-300">
      <div className="wrap py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-lg font-bold text-white">
              <span>🧊</span>
              <span>{SITE_DOMAIN}</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              Independent US commercial ice cost modeling, peak-day demand sizing guides, and brand comparisons for coffee shops, beverage stands, and catering operators.
            </p>
            <p className="mt-3 text-xs text-slate-300">
              This website is owned by{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-semibold text-white underline decoration-sky-400/80 underline-offset-4 transition-colors hover:text-sky-300"
              >
                CARLOS EDEN LINGAN BORJA
              </Link>
              .
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              {LEGAL_OWNER.location} ·{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Equipment Clusters
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/category/${c.id}/`}
                    className="text-slate-300 hover:text-white"
                  >
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Legal &amp; Policies
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-white">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-400">
          © {new Date().getFullYear()} {SITE_DOMAIN}. As an Amazon Associate, we earn from qualifying purchases.
        </div>
      </div>
    </footer>
  );
}
