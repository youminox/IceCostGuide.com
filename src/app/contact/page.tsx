import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_DOMAIN} and publisher ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="wrap prose prose-slate max-w-3xl py-12">
      <h1>Contact {SITE_DOMAIN}</h1>
      <p>
        {SITE_DOMAIN} is owned and managed by <strong>{LEGAL_OWNER.name}</strong>, domiciled in {LEGAL_OWNER.location}.
      </p>
      <p>
        For editorial corrections, partnership inquiries, or legal/privacy requests, please reach out directly via email:
      </p>
      <p>
        <strong>Email:</strong> <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>
      </p>
      <p>
        You can also use our interactive AI Ice Cost Advisor in the bottom-right corner of any page for instant sizing and payback questions.
      </p>
    </div>
  );
}
