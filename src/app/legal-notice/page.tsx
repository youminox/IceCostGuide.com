import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Legal ownership and publisher information for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="wrap prose prose-slate max-w-3xl py-12">
      <h1>Legal Notice</h1>
      <p>
        In compliance with international digital publishing transparency standards, {SITE_DOMAIN} ({SITE_URL}) is owned and published by:
      </p>
      <ul>
        <li><strong>Owner / Publisher:</strong> {LEGAL_OWNER.name}</li>
        <li><strong>Domicile:</strong> {LEGAL_OWNER.location}</li>
        <li><strong>Contact Email:</strong> <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a></li>
      </ul>
      <p>
        All commercial product specifications should be verified with the respective manufacturer or Amazon product listing prior to installation.
      </p>
    </div>
  );
}
