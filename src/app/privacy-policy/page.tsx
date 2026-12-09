import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="wrap prose prose-slate max-w-3xl py-12">
      <h1>Privacy Policy</h1>
      <p>
        <strong>Effective Date:</strong> December 2026
      </p>
      <p>
        {SITE_DOMAIN} (&quot;we&quot;, &quot;our&quot;, or &quot;the Site&quot;) is owned and operated by{" "}
        <strong>{LEGAL_OWNER.name}</strong>, domiciled in {LEGAL_OWNER.location}, reachable at{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
      </p>
      <h2>Information We Collect</h2>
      <p>
        Calculator inputs (such as daily ice consumption, electricity rate, and water costs) are processed directly in your browser. If you use our online AI advisor chat, your chat messages and an anonymous visitor identifier are stored to provide support and improve answers.
      </p>
      <h2>Cookies, Advertising &amp; Affiliate Links</h2>
      <p>
        We use Google AdSense to display advertisements and participate in the Amazon Services LLC Associates Program. Third-party vendors, including Google, use cookies to serve ads based on prior visits to this website or other websites.
      </p>
      <h2>Contact</h2>
      <p>
        For privacy inquiries or data deletion requests, please email{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
      </p>
    </div>
  );
}
