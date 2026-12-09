import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}, owned by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="wrap prose prose-slate max-w-3xl py-12">
      <h1>Terms of Service</h1>
      <p>
        By accessing {SITE_DOMAIN}, operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}), you agree to these Terms of Service.
      </p>
      <h2>Informational &amp; Financial Estimates</h2>
      <p>
        All cost-per-pound calculations, payback month estimates, and commercial ice machine comparisons are provided for informational and planning purposes. Actual utility costs, local water/sewer rates, ambient kitchen temperatures, and equipment prices may vary.
      </p>
      <h2>Intellectual Property</h2>
      <p>
        All original calculators, guides, tables, and editorial reviews on {SITE_DOMAIN} are the property of {LEGAL_OWNER.name}. Contact{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a> for permissions.
      </p>
    </div>
  );
}
