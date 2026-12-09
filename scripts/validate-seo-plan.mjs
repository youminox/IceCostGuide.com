#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const info = plan.filter((x) => x.type === "informational");
const tx = plan.filter((x) => x.type === "transactional");

const errors = [];
if (info.length !== 100) errors.push(`Expected 100 informational, got ${info.length}`);
if (tx.length !== 10000) errors.push(`Expected 10000 transactional, got ${tx.length}`);

const slugs = new Set();
const kws = new Set();
const txSlugs = new Set(tx.map((x) => x.slug));

for (const item of plan) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (kws.has(kw)) errors.push(`Duplicate keyword: ${kw}`);
  kws.add(kw);

  if (item.type === "informational") {
    if (item.requiresImage !== false) errors.push(`Info item has requiresImage !== false: ${item.slug}`);
    if (item.minWords !== 850) errors.push(`Info item minWords !== 850: ${item.slug}`);
    if (!txSlugs.has(item.targetTransactionalSlug)) {
      errors.push(`Info item ${item.slug} points to missing targetTransactionalSlug: ${item.targetTransactionalSlug}`);
    }
  } else if (item.type === "transactional") {
    if (item.requiresImage !== true) errors.push(`Tx item has requiresImage !== true: ${item.slug}`);
    if (item.minWords !== 1100) errors.push(`Tx item minWords !== 1100: ${item.slug}`);
  } else {
    errors.push(`Unknown type on ${item.slug}: ${item.type}`);
  }
}

if (errors.length > 0) {
  console.error("SEO PLAN VALIDATION FAILED:\n" + errors.slice(0, 20).join("\n"));
  process.exit(1);
}

console.log(`SEO PLAN VALIDATION PASSED: ${info.length} informational + ${tx.length} transactional = ${plan.length} unique URLs, 0% cannibalization.`);
