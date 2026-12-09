import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="wrap prose prose-slate max-w-3xl py-12">
      <h1>Amazon Affiliate Disclosure</h1>
      <p>
        {SITE_DOMAIN}, owned and operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}), is a participant in the Amazon Services LLC Associates Program and the Amazon EU Associates Programme, affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and Amazon.es.
      </p>
      <p>
        <strong>As an Amazon Associate, we earn from qualifying purchases.</strong> Clicking an Amazon link on {SITE_DOMAIN} does not increase the price you pay.
      </p>
      <p>
        Questions? Email <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
      </p>
    </div>
  );
}
