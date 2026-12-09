"use client";

import { useEffect, useState } from "react";
import {
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

export default function AmazonCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl(product, region);
  const storeLabel = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <div
      className={`rounded-2xl border border-sky-200 bg-gradient-to-br from-white to-sky-50/70 shadow-sm ${
        compact ? "p-4" : "p-6"
      }`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-0.5 text-xs font-bold uppercase tracking-wide text-sky-800">
          {product.badge}
        </span>
        <span className="text-xs font-medium text-slate-500">
          Store: {storeLabel}
        </span>
      </div>

      <h3 className="font-bold text-slate-900 text-lg leading-snug">
        {product.title}
      </h3>
      <p className="mt-1 text-sm text-slate-600">{product.subtitle}</p>

      {!compact && product.features.length > 0 && (
        <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
          {product.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <a
          href={href}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="btn-amazon text-sm"
        >
          <span>{product.ctaLabel}</span>
          <span aria-hidden="true">→</span>
        </a>
        <span className="text-[11px] text-slate-500">
          Affiliate link · Qualifies for commission
        </span>
      </div>
    </div>
  );
}
