import type { Metadata } from "next";
import IceCostCalculator from "@/components/IceCostCalculator";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bagged Ice vs. Commercial Ice Machine ROI Calculator",
  description:
    "Calculate your cost per pound of bagged ice vs. owning a commercial ice machine, including electricity, water, filters, sanitizing, and exact payback months.",
  alternates: { canonical: `${SITE_URL}/calculator/` },
};

export default function CalculatorPage() {
  return (
    <div className="wrap py-10 sm:py-14">
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Commercial Ice Cost-Per-Pound &amp; Payback Calculator
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Use the {SITE_DOMAIN} calculator below to model whether your coffee shop, beverage stand, or catering business saves money by switching from bagged ice to an on-site commercial ice maker.
        </p>
      </div>
      <IceCostCalculator />
    </div>
  );
}
