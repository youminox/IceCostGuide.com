#!/usr/bin/env node
/**
 * Updates data/seo-plan.json to:
 * - Keep all 100 completed informational entries
 * - Keep all 9,251 completed transactional entries + 1 pending transactional entry (= 9,252 transactional)
 * - Add 4,900 new unique informational entries (= 5,000 informational, 14,252 total) with 0% cannibalization.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const existing = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const completedInfo = existing.filter((x) => x.type === "informational" && x.status === "completed");
const completedTx = existing.filter((x) => x.type === "transactional" && x.status === "completed");
const pendingTx = existing.filter((x) => x.type === "transactional" && x.status === "pending");

if (completedInfo.length !== 100) {
  throw new Error(`Expected 100 completed info, got ${completedInfo.length}`);
}
if (completedTx.length !== 9251) {
  throw new Error(`Expected 9251 completed tx, got ${completedTx.length}`);
}
if (pendingTx.length < 1) {
  throw new Error("Expected at least 1 pending transactional item");
}

const keptTx = [...completedTx, pendingTx[0]];
const txByCluster = new Map();
for (const tx of keptTx) {
  if (!txByCluster.has(tx.cluster)) txByCluster.set(tx.cluster, []);
  txByCluster.get(tx.cluster).push(tx.slug);
}

const seenSlugs = new Set([...completedInfo, ...keptTx].map((x) => x.slug));
const seenKeywords = new Set([...completedInfo, ...keptTx].map((x) => x.primaryKeyword.toLowerCase().trim()));

// Orthogonal educational matrix for 4,900 unique informational articles across 6 clusters
const CLUSTERS = [
  "capacity-ice-type-footprint",
  "business-budget-storage",
  "brand-vs-brand",
  "brand-cooling-voltage",
  "filters-bins-accessories",
  "climate-space-seasonal",
];

const BIZ_TYPES = [
  "Coffee Shop",
  "Espresso Bar",
  "Boba Tea Shop",
  "Smoothie Stand",
  "Juice Bar",
  "Food Truck",
  "Mobile Catering",
  "Event Bartending",
  "Bakery Cafe",
  "Sandwich Deli",
  "Drive-Thru Coffee",
  "Cold Brew Taproom",
  "Matcha Bar",
  "Patio Beverage Cart",
  "Concession Stand",
];

const VOLUMES = [
  "40 lb/Day",
  "60 lb/Day",
  "80 lb/Day",
  "100 lb/Day",
  "125 lb/Day",
  "150 lb/Day",
  "200 lb/Day",
  "250 lb/Day",
  "300 lb/Day",
  "400 lb/Day",
  "500 lb/Day",
  "600 lb/Day",
  "750 lb/Day",
  "900 lb/Day",
];

const ANGLES = [
  "Peak-Day Ice Demand Formula",
  "Bagged Ice vs Machine Cost Per Pound",
  "Payback Months & Break-Even Math",
  "6-Month Seasonal vs Year-Round ROI",
  "90F Summer Ambient Derating Guide",
  "Storage Bin Capacity & Recovery Sizing",
  "Electricity kWh Per 100 lb Breakdown",
  "Water & Sewer Gallon Cost Analysis",
  "Hard Water Scale & Filter Lifespan",
  "Gravity Drain vs Pump Plumbing Rules",
  "115V vs 208V Electrical Circuit Guide",
  "Front-Breathing vs Side Clearance Specs",
  "Ice Melt Loss & Cooler Retention Math",
  "FDA Food Code Bin & Scoop Sanitation",
  "Nickel-Safe Descaling & Maintenance Budget",
  "Nugget vs Half-Cube Drink Yield",
  "Full-Cube vs Crescent Melt Rate",
  "Flake Ice vs Cube Cooling Efficiency",
  "Evaporator Harvest Failure Troubleshooting",
  "Low Water Pressure Harvest Diagnosis",
  "Condenser Coil Cleaning Schedule",
  "Shared Commissary Ice Cost Allocation",
  "Weekend Event Ice Buffer Sizing",
  "Off-Season Winterization Checklist",
];

const newInfos = [];
let infoIdx = 100;

outer: for (let aIdx = 0; aIdx < ANGLES.length; aIdx++) {
  for (let bIdx = 0; bIdx < BIZ_TYPES.length; bIdx++) {
    for (let vIdx = 0; vIdx < VOLUMES.length; vIdx++) {
      if (newInfos.length >= 4900) break outer;
      const angle = ANGLES[aIdx];
      const biz = BIZ_TYPES[bIdx];
      const vol = VOLUMES[vIdx];
      const cluster = CLUSTERS[(aIdx + bIdx) % CLUSTERS.length];
      const clusterTx = txByCluster.get(cluster) || keptTx.map((x) => x.slug);
      const targetTransactionalSlug = clusterTx[(infoIdx + vIdx) % clusterTx.length];

      const kw = `${biz.toLowerCase()} ${vol.toLowerCase().replace("/", " ")} ${angle.toLowerCase()}`;
      const slug = slugify(`${biz}-${vol}-${angle}`);
      if (seenSlugs.has(slug) || seenKeywords.has(kw)) continue;
      seenSlugs.add(slug);
      seenKeywords.add(kw);

      infoIdx++;
      newInfos.push({
        id: `info-${String(infoIdx).padStart(4, "0")}`,
        type: "informational",
        cluster,
        slug,
        primaryKeyword: kw,
        searchIntentSummary: `Educational cost, sizing, and operational guide on ${angle} for a ${biz} at ${vol}`,
        title: `${biz} (${vol}): ${angle} & Operating Cost Breakdown`,
        targetTransactionalSlug,
        amazonProductFocus: `Commercial Ice Maker & Water Filtration (${vol})`,
        targetWords: "900-1300",
        minWords: 850,
        requiresImage: false,
        uniqueVisualBrief: null,
        status: "pending",
      });
    }
  }
}

if (newInfos.length !== 4900) {
  throw new Error(`Expected 4900 new info items, generated ${newInfos.length}`);
}

// Put the 1 pending transactional item first so we can run it immediately, then all 4900 informational items
const finalPlan = [...completedInfo, ...completedTx, pendingTx[0], ...newInfos];
const lines = finalPlan.map((e, i) => JSON.stringify(e) + (i < finalPlan.length - 1 ? "," : ""));
fs.writeFileSync(PLAN_PATH, "[\n" + lines.join("\n") + "\n]\n", "utf8");

console.log(`Updated ${PLAN_PATH}: ${completedInfo.length + newInfos.length} informational + ${keptTx.length} transactional = ${finalPlan.length} total.`);
