#!/usr/bin/env node
/**
 * Generates data/seo-plan.json (10,100 unique entries: 100 informational + 10,000 transactional)
 * with 0% keyword cannibalization using orthogonal semantic combinations.
 * Format: 1 compact JSON object per line inside a JSON array for low-memory streaming/editing.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// ==========================================
// 1. 100 INFORMATIONAL ARTICLES (NO IMAGES)
// ==========================================
const INFO_TOPICS = [
  // Cluster 1: capacity-ice-type-footprint (20)
  ...[
    ["estimate peak day ice demand coffee shop", "How to Estimate Peak-Day Ice Demand for a Coffee Shop", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["calculate ice lbs per iced latte and cold brew", "How Many Pounds of Ice Does an Iced Latte or Cold Brew Use?", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["boba tea shop daily ice consumption formula", "Boba & Milk Tea Shop Daily Ice Consumption Formula for Peak Hours", "boba-stand-250-lb-nugget-ice-maker-review"],
    ["smoothie bar ice per drink sizing chart", "Smoothie & Juice Bar Ice Sizing Chart: Pounds per Blended Drink", "smoothie-stand-200-lb-flake-ice-maker-review"],
    ["food truck peak weekend ice demand guide", "How to Size Daily Ice Demand for a High-Volume Food Truck", "food-truck-80-lb-undercounter-half-cube-ice-maker-review"],
    ["catering event ice pounds per guest formula", "Catering Event Ice Formula: How Many Pounds per 100 Guests?", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["cocktail bar ice consumption per cover", "Cocktail Bar & Beverage Cart Ice Demand per Cover on Busy Nights", "cocktail-bar-150-lb-gourmet-clear-ice-maker-review"],
    ["summer heatwave ice demand spike multiplier", "Summer Heatwave Ice Demand: Why Cafes Need a 35% Peak Buffer", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["ice machine storage bin sizing vs 24h output", "How to Match Storage Bin Capacity to 24-Hour Ice Production", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["half cube vs full cube ice displacement and melt rate", "Half-Cube vs. Full-Cube Ice: Displacement, Melt Rate & Drink Yield", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["nugget ice vs crescent ice for iced coffee", "Nugget Ice vs. Crescent Ice: Cooling Speed and Dilution in Iced Coffee", "boba-stand-250-lb-nugget-ice-maker-review"],
    ["flake ice vs cube ice for catering displays", "Flake Ice vs. Cube Ice for Seafood, Salad Bars & Catering Displays", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["ambient 90f kitchen ice production derating", "Why 90°F Kitchens Cut Rated Ice Machine Output by Up to 25%", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["water temperature effect on commercial ice harvest", "How Incoming Water Temperature Affects Daily Ice Harvest Speed", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["undercounter vs modular ice machine footprint", "Undercounter vs. Modular Ice Machines: Counter Space & Bin Trade-Offs", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["15 inch vs 22 inch slim commercial ice maker sizing", "15-Inch vs. 22-Inch Commercial Ice Makers for Tight Espresso Bars", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["30 inch commercial ice head bin compatibility", "30-Inch Modular Ice Head & Bin Sizing Guide for Growing Cafes", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["ice melt loss in insulated bins vs coolers", "Measuring Ice Melt Loss: Insulated Commercial Bins vs. Catering Coolers", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["peak hour recovery rate commercial ice maker", "Peak-Hour Recovery Rate: How Fast Can Your Bin Refill Between Rushes?", "boba-stand-250-lb-nugget-ice-maker-review"],
    ["multi-station beverage stand ice distribution", "Planning Ice Distribution Across Two Beverage Stations Without Bottlenecks", "boba-stand-250-lb-nugget-ice-maker-review"],
  ].map((t) => ({ cluster: "capacity-ice-type-footprint", kw: t[0], title: t[1], target: t[2] })),

  // Cluster 2: business-budget-storage (20)
  ...[
    ["bagged ice vs ice machine cost per pound breakdown", "Bagged Ice vs. Commercial Ice Machine: True Cost Per Pound Breakdown", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["how many months to break even on commercial ice machine", "How Many Months Does It Take to Break Even on a Commercial Ice Machine?", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["seasonal 6 month beverage stand ice machine roi", "Is a Commercial Ice Machine Worth It for a 6-Month Seasonal Stand?", "boba-stand-250-lb-nugget-ice-maker-review"],
    ["4 month summer pop up bagged ice vs buying", "4-Month Summer Pop-Up Ice Economics: Bagged Delivery vs. Buying", "food-truck-80-lb-undercounter-half-cube-ice-maker-review"],
    ["hidden costs of bagged ice delivery and labor", "The Hidden Costs of Bagged Ice: Delivery Fees, Freezer Space & Staff Runs", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["buying vs leasing commercial ice machine 5 year cost", "Buying vs. Leasing a Commercial Ice Machine: 5-Year Cash Flow Comparison", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["used vs new commercial ice machine maintenance risk", "New vs. Used Commercial Ice Machine: Repair Risk & Payback Math", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["small coffee shop ice budget 50 to 120 lbs day", "Ice Economics for Small Coffee Shops Using 50 to 120 lbs per Day", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["medium cafe ice budget 150 to 300 lbs day", "Ice Cost Analysis for Busy Cafes Using 150 to 300 lbs per Day", "boba-stand-250-lb-nugget-ice-maker-review"],
    ["high volume catering ice budget 400 to 800 lbs day", "High-Volume Catering Ice ROI: 400 to 800 lbs/Day Cost Model", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["catering ice transport cooler vs mobile bin cost", "Catering Ice Logistics: Transport Coolers vs. Rolling Insulated Bins", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["section 179 tax deduction commercial ice machine", "Section 179 Tax Deduction Basics for US Cafe Ice Equipment Purchases", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["commercial ice machine depreciation and resale value", "Commercial Ice Machine Useful Life, Depreciation & Resale Value", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["ice machine warranty coverage parts labor compressor", "Understanding Commercial Ice Maker Warranties: Evaporator vs. Compressor", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["how to budget annual ice machine preventative maintenance", "How to Budget Annual Preventative Maintenance for a Commercial Ice Maker", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["emergency bagged ice backup plan for cafes", "Why Every Cafe Needs an Emergency Bagged Ice Backup Plan", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
    ["shared kitchen commissary ice machine cost split", "Splitting Commercial Ice Machine Costs in a Shared Commissary Kitchen", "catering-500-lb-modular-half-cube-ice-maker-review"],
    ["drive thru coffee stand ice throughput bottlenecks", "Eliminating Drive-Thru Coffee Ice Bottlenecks During Morning Peaks", "boba-stand-250-lb-nugget-ice-maker-review"],
    ["mobile espresso cart ice supply economics", "Mobile Espresso Cart Ice Supply: Portable Bins vs. On-Site Makers", "food-truck-80-lb-undercounter-half-cube-ice-maker-review"],
    ["cold brew kegging and flash chill ice consumption", "Flash-Chilling Cold Brew: How Much Extra Ice Should Your Cafe Budget?", "coffee-shop-100-lb-undercounter-nugget-ice-maker-review"],
  ].map((t) => ({ cluster: "business-budget-storage", kw: t[0], title: t[1], target: t[2] })),

  // Cluster 3: brand-vs-brand (20)
  ...[
    ["commercial ice machine electricity cost kwh per 100 lb", "Commercial Ice Machine Electricity Cost: kWh per 100 lbs Explained", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["commercial ice machine water consumption gallons per 100 lb", "Water & Sewer Cost per 100 lbs of Ice: Air-Cooled vs. Water-Cooled", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["energy star commercial ice maker utility savings", "How Much Does an ENERGY STAR Commercial Ice Maker Save Annually?", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["air cooled vs water cooled ice machine utility bill", "Air-Cooled vs. Water-Cooled Condensers: Monthly Utility Bill Comparison", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["remote condenser ice machine heat and noise savings", "Remote Condenser Ice Machines: Lowering Kitchen AC Load and Noise", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["evaporator plate stainless steel vs nickel plated", "Stainless Steel vs. Nickel-Plated Evaporator Plates: Longevity & Cleaning", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["front breathing vs side breathing ice machine airflow", "Front-Breathing vs. Side-Breathing Airflow: Clearance Rules for Bars", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["hoshizaki crescent cube vs manitowoc dice cube", "Hoshizaki Crescent Cube vs. Manitowoc Dice Cube: Which Fits Cafes Best?", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["scotsman nugget ice vs follett chewblet ice", "Scotsman Nugget Ice vs. Follett Chewblet Ice: Density & Chewability", "scotsman-vs-follett-nugget-ice-machine-comparison"],
    ["budget import ice makers vs tier 1 commercial brands", "Budget Commercial Ice Makers vs. Tier-1 US Brands: 5-Year TCO Truth", "vevor-vs-manitowoc-commercial-ice-machine-comparison"],
    ["nsf and ul commercial certification requirements health inspector", "NSF & UL Listing Requirements: Passing Your Local Health Inspection", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["r290 hydrocarbon refrigerant in commercial ice makers", "R290 Refrigerant in Modern Ice Makers: Efficiency & Service Notes", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["smart diagnostics and harvest sensors in commercial ice makers", "Smart Harvest Sensors & Diagnostics: Do They Cut Service Calls?", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["ice machine decibel noise levels for front counter cafes", "Commercial Ice Machine Noise Levels: Keeping Espresso Bars Quiet", "scotsman-vs-follett-nugget-ice-machine-comparison"],
    ["auger style vs vertical evaporator ice machine reliability", "Auger-Style Nugget Makers vs. Vertical Cube Evaporators: Repair Frequency", "scotsman-vs-follett-nugget-ice-machine-comparison"],
    ["commercial ice dispenser vs open bin sanitation", "Touchless Ice Dispensers vs. Open Storage Bins: Cost & Hygiene", "scotsman-vs-follett-nugget-ice-machine-comparison"],
    ["dual evaporator vs single evaporator ice machines", "Dual vs. Single Evaporators: Redundancy for Busy Catering Kitchens", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["clean in place cic cycles commercial ice machines", "Built-In Clean-In-Place Cycles: How Much Labor Do They Actually Save?", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["condenser coil cleaning frequency grease and flour dust", "Condenser Coil Cleaning in Bakeries and Cafes: Preventing Compressor Failure", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
    ["replacement parts availability by commercial ice brand", "Commercial Ice Machine Parts Availability: Avoiding 2-Week Downtime", "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison"],
  ].map((t) => ({ cluster: "brand-vs-brand", kw: t[0], title: t[1], target: t[2] })),

  // Cluster 4: brand-cooling-voltage (20)
  ...[
    ["115v plug in vs 208 230v hardwired commercial ice machine", "115V Plug-In vs. 208–230V Hardwired Ice Machines: Electrician Costs", "115v-commercial-ice-maker-buyers-guide"],
    ["nema 5 15p vs 5 20p outlet requirements ice maker", "NEMA 5-15P vs. 5-20P Outlets for Commercial Undercounter Ice Makers", "115v-commercial-ice-maker-buyers-guide"],
    ["dedicated circuit breaker sizing commercial ice machine", "Dedicated Circuit Sizing for 115V and 208V Commercial Ice Machines", "115v-commercial-ice-maker-buyers-guide"],
    ["gravity drain vs condensate drain pump installation", "Gravity Drain vs. Built-In Drain Pump: Plumbing Rules & Costs", "115v-commercial-ice-maker-buyers-guide"],
    ["air gap plumbing code commercial ice machine bin", "Air Gap Plumbing Codes for Commercial Ice Machine Bins Explained", "115v-commercial-ice-maker-buyers-guide"],
    ["water supply psi pressure regulator ice machine", "Incoming Water Pressure (PSI) & Flow Requirements for Ice Machines", "115v-commercial-ice-maker-buyers-guide"],
    ["pex vs copper water line commercial ice maker", "PEX vs. Copper Supply Lines for Commercial Ice Maker Hookups", "115v-commercial-ice-maker-buyers-guide"],
    ["floor drain placement undercounter ice machine", "Floor Drain & Indirect Waste Placement Under Coffee Shop Counters", "115v-commercial-ice-maker-buyers-guide"],
    ["ventilation clearance undercounter ice machine cabinet", "Cabinet Ventilation Clearance: Preventing Overheating Under Counters", "115v-commercial-ice-maker-buyers-guide"],
    ["leveling commercial ice machine legs water distribution", "Why Leveling Your Commercial Ice Machine Prevents Thin Cubes & Leaks", "115v-commercial-ice-maker-buyers-guide"],
    ["winterizing seasonal ice machine 4 to 8 months", "How to Winterize and Store a Commercial Ice Machine for Off-Season", "115v-commercial-ice-maker-buyers-guide"],
    ["spring startup sanitization checklist seasonal ice maker", "Spring Startup & Sanitization Checklist for Seasonal Beverage Stands", "115v-commercial-ice-maker-buyers-guide"],
    ["gfci outlet tripping commercial ice machine troubleshooting", "Why Commercial Ice Machines Trip GFCI Outlets & Code Solutions", "115v-commercial-ice-maker-buyers-guide"],
    ["high ambient kitchen exhaust airflow placement", "Where to Place an Ice Machine Away from Espresso Steam and Ovens", "115v-commercial-ice-maker-buyers-guide"],
    ["low water pressure slow ice harvest diagnosis", "Diagnosing Slow Ice Harvest Caused by Low Supply Pressure or Clogged Filters", "115v-commercial-ice-maker-buyers-guide"],
    ["drain line slope and trap rules ice bin", "Drain Line Slope, Check Valves & Trap Rules to Prevent Bin Flooding", "115v-commercial-ice-maker-buyers-guide"],
    ["food truck generator wattage surge commercial ice maker", "Running a Small Commercial Ice Maker on a Food Truck Inverter or Generator", "115v-commercial-ice-maker-buyers-guide"],
    ["commercial ice machine compressor startup amperage", "Understanding Compressor Locked-Rotor Amps (LRA) vs. Running Amps", "115v-commercial-ice-maker-buyers-guide"],
    ["how to read commercial ice machine spec sheet", "How to Read a Commercial Ice Machine Spec Sheet Before Buying", "115v-commercial-ice-maker-buyers-guide"],
    ["commercial ice machine installation cost checklist", "Total Commercial Ice Machine Installation Cost: Plumber, Electrician & Kit", "115v-commercial-ice-maker-buyers-guide"],
  ].map((t) => ({ cluster: "brand-cooling-voltage", kw: t[0], title: t[1], target: t[2] })),

  // Cluster 5: filters-bins-accessories (10)
  ...[
    ["commercial ice machine water filter micron and scale cost", "Commercial Ice Machine Water Filters: Micron Rating, Scale Inhibitors & Annual Cost", "commercial-ice-machine-water-filter-buyers-guide"],
    ["how often to replace ice machine water filter cartridge", "How Often Should Cafes Replace Commercial Ice Machine Water Filters?", "commercial-ice-machine-water-filter-buyers-guide"],
    ["nickel safe vs standard ice machine descaler cleaner", "Nickel-Safe vs. Standard Acid Ice Machine Cleaners: Don't Ruin Your Plate", "commercial-ice-machine-water-filter-buyers-guide"],
    ["fda food safety ice scoop holder sanitation rules", "FDA Food Code Ice Scoop & Storage Bin Sanitation Rules for US Cafes", "commercial-ice-machine-water-filter-buyers-guide"],
    ["slime and pink mold prevention commercial ice bin", "Preventing Biofilm, Slime & Pink Mold in Commercial Ice Storage Bins", "commercial-ice-machine-water-filter-buyers-guide"],
    ["hard water scale buildup evaporator repair cost", "How Hard Water Scale Ruins Evaporators (and How a $140 Filter Saves $1,200)", "commercial-ice-machine-water-filter-buyers-guide"],
    ["reverse osmosis ro water for commercial ice machines", "Should You Use Reverse Osmosis (RO) Water for a Commercial Ice Maker?", "commercial-ice-machine-water-filter-buyers-guide"],
    ["insulated ice transport cart vs tote bucket food safety", "Insulated Ice Transport Carts vs. Sanitary Totes for Catering Venues", "commercial-ice-machine-water-filter-buyers-guide"],
    ["uv sanitization and ozone kits for ice bins", "Do UV and Ozone Sanitation Kits Reduce Manual Ice Bin Scrubbing?", "commercial-ice-machine-water-filter-buyers-guide"],
    ["testing water hardness tds before buying ice maker", "Testing Water Hardness (GPG & TDS) Before Installing an Ice Machine", "commercial-ice-machine-water-filter-buyers-guide"],
  ].map((t) => ({ cluster: "filters-bins-accessories", kw: t[0], title: t[1], target: t[2] })),

  // Cluster 6: climate-space-seasonal (10)
  ...[
    ["no floor drain ice machine pump kit guide", "Installing a Commercial Ice Machine Without a Nearby Floor Drain", "no-drain-undercounter-ice-maker-with-pump-guide"],
    ["outdoor patio beverage stand ice machine enclosure", "Protecting an Outdoor Beverage Stand Ice Machine from Sun and Dust", "no-drain-undercounter-ice-maker-with-pump-guide"],
    ["high altitude commercial ice machine capacity loss", "Does High Altitude Affect Commercial Air-Cooled Ice Machine Output?", "no-drain-undercounter-ice-maker-with-pump-guide"],
    ["humid coastal kitchen ice bin condensation control", "Controlling Ice Bin Condensation and Clumping in Humid Coastal Cafes", "no-drain-undercounter-ice-maker-with-pump-guide"],
    ["narrow 15 inch coffee bar layout ice maker fit", "Fitting a Commercial Ice Maker into a 15-Inch Narrow Espresso Bar", "no-drain-undercounter-ice-maker-with-pump-guide"],
    ["low ceiling basement commissary modular ice height", "Measuring Vertical Clearance for Modular Ice Heads in Low-Ceiling Kitchens", "no-drain-undercounter-ice-maker-with-pump-guide"],
    ["noise isolation pads undercounter ice maker", "Reducing Vibration and Compressor Hum Under Front-of-House Counters", "no-drain-undercounter-ice-maker-with-pump-guide"],
    ["shutting down ice machine for 2 week vacation", "Short-Term Shutdown Protocol for Cafes Closing 1–3 Weeks", "no-drain-undercounter-ice-maker-with-pump-guide"],
    ["cloudiness and white ice cubes troubleshooting", "Why Commercial Ice Turns Cloudy or Hollow (and How to Fix It)", "no-drain-undercounter-ice-maker-with-pump-guide"],
    ["ice bridge thickness adjustment harvest failure", "Adjusting Ice Bridge Thickness to Stop Harvest Jams and Thin Cubes", "no-drain-undercounter-ice-maker-with-pump-guide"],
  ].map((t) => ({ cluster: "climate-space-seasonal", kw: t[0], title: t[1], target: t[2] })),
];

// ==========================================
// 2. 10,000 TRANSACTIONAL ARTICLES (WITH WEBP < 100KB)
// ==========================================
const VISUAL_ANGLES = [
  "35mm eye-level commercial kitchen shot",
  "50mm shallow depth-of-field close-up on stainless control panel and ice chute",
  "three-quarter wide shot beside a commercial espresso bar",
  "diagonal candid framing inside a bright US cafe prep area",
  "low-angle architectural shot highlighting stainless steel legs and floor clearance",
  "40mm clean prep-station view with natural daylight from storefront window",
  "tight 85mm detail of crystal-clear ice cubes and sanitary stainless scoop",
  "overhead three-quarter view of an open insulated ice bin filled with fresh ice",
];

const VISUAL_LIGHTINGS = [
  "crisp morning sunlight through a coffee shop storefront window",
  "neutral 4500K commercial kitchen LED overhead lighting",
  "warm late-afternoon sun across a brushed stainless counter",
  "bright clean daylight inside a modern beverage prep station",
];

function makeVisualBrief(idx, title, focus) {
  const angle = VISUAL_ANGLES[idx % VISUAL_ANGLES.length];
  const light = VISUAL_LIGHTINGS[Math.floor(idx / VISUAL_ANGLES.length) % VISUAL_LIGHTINGS.length];
  return `${angle} of ${focus} for "${title}", lit by ${light}, photorealistic US commercial foodservice interior, no text or logos`;
}

const entries = [];
const seenSlugs = new Set();
const seenKeywords = new Set();

function addEntry(item) {
  let slug = slugify(item.slug);
  if (seenSlugs.has(slug)) {
    throw new Error(`Duplicate slug detected: ${slug}`);
  }
  const kwLower = item.primaryKeyword.toLowerCase();
  if (seenKeywords.has(kwLower)) {
    throw new Error(`Duplicate primaryKeyword detected: ${kwLower}`);
  }
  seenSlugs.add(slug);
  seenKeywords.add(kwLower);
  entries.push({ ...item, slug, primaryKeyword: kwLower });
}

// Add 100 informational
INFO_TOPICS.forEach((t, i) => {
  addEntry({
    id: `info-${String(i + 1).padStart(3, "0")}`,
    type: "informational",
    cluster: t.cluster,
    slug: t.kw,
    primaryKeyword: t.kw,
    searchIntentSummary: `Educational cost/sizing guide answering: ${t.title}`,
    title: t.title,
    targetTransactionalSlug: t.target,
    amazonProductFocus: "Commercial Ice Maker & Scale Water Filter",
    targetWords: "900-1300",
    minWords: 850,
    requiresImage: false,
    uniqueVisualBrief: null,
    status: "pending",
  });
});

// Build 10,000 orthogonal transactional entries across 6 clusters:
// C1: 2,000 | C2: 2,000 | C3: 2,000 | C4: 1,500 | C5: 1,500 | C6: 1,000

let txIdx = 0;

// Helper to push transactional
function pushTx(cluster, slug, kw, title, focus, intent) {
  txIdx++;
  addEntry({
    id: `tx-${String(txIdx).padStart(5, "0")}`,
    type: "transactional",
    cluster,
    slug,
    primaryKeyword: kw,
    searchIntentSummary: intent,
    title,
    targetTransactionalSlug: slug,
    amazonProductFocus: focus,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage: true,
    uniqueVisualBrief: makeVisualBrief(txIdx, title, focus),
    status: "pending",
  });
}

// --- Cluster 1: Capacity x Ice Type x Footprint (2,000) ---
// Ensure pilot slug exists first!
pushTx(
  "capacity-ice-type-footprint",
  "coffee-shop-100-lb-undercounter-nugget-ice-maker-review",
  "best 100 lb undercounter nugget ice maker for coffee shops",
  "Best 100 lb/Day Undercounter Nugget Ice Makers for Coffee Shops (2026 Comparison)",
  "100 lb/day stainless undercounter commercial nugget ice maker in a coffee shop",
  "Commercial comparison of 100 lb/day undercounter nugget ice machines for espresso bars"
);

const C1_CAPS = ["50 lb", "80 lb", "100 lb", "120 lb", "150 lb", "200 lb", "250 lb", "300 lb", "350 lb", "400 lb", "450 lb", "500 lb", "600 lb", "700 lb", "800 lb", "1000 lb"];
const C1_TYPES = ["Nugget Ice", "Half-Cube Ice", "Full-Cube Ice", "Flake Ice", "Crescent Ice"];
const C1_FORMATS = [
  "Undercounter",
  "15-Inch Slim",
  "22-Inch Compact",
  "30-Inch Modular Head",
  "Front-Breathing",
  "Countertop Dispenser",
  "Air-Cooled Bin Combo",
  "Heavy-Duty Stainless",
  "Low-Profile",
  "Quiet Front-Counter",
  "High-Recovery",
  "NSF Listed",
  "ENERGY STAR",
  "115V Plug-In",
  "208V Commercial",
  "ADA-Height",
  "Gravity-Drain",
  "Built-In Drain Pump",
  "Dual-Zone",
  "Wide-Bin 36-Inch",
  "Narrow-Alcove",
  "Back-Bar",
  "Prep-Line",
  "High-Capacity",
  "Compact-Depth",
];

outerC1: for (const cap of C1_CAPS) {
  for (const ice of C1_TYPES) {
    for (const fmt of C1_FORMATS) {
      if (txIdx >= 2000) break outerC1;
      const slug = `best-${cap}-${fmt}-${ice}-machine-review`;
      const kw = `best ${cap} ${fmt.toLowerCase()} ${ice.toLowerCase()} machine`;
      const title = `Best ${cap}/Day ${fmt} ${ice} Machines: Price, Storage & Footprint Guide`;
      pushTx(
        "capacity-ice-type-footprint",
        slug,
        kw,
        title,
        `${cap}/day ${fmt} ${ice} commercial ice maker`,
        `Compare ${cap}/day ${fmt} ${ice} commercial ice machines by price, bin size, and clearance`
      );
    }
  }
}

// --- Cluster 2: Business Type x Budget x Storage Bin (2,000) ---
pushTx(
  "business-budget-storage",
  "boba-stand-250-lb-nugget-ice-maker-review",
  "best 250 lb nugget ice maker for boba tea stands",
  "Best 250 lb/Day Commercial Nugget Ice Makers for Boba & Beverage Stands",
  "250 lb/day commercial nugget ice machine for boba tea shop",
  "Commercial buyer guide for 250 lb/day nugget ice makers for boba and iced beverage stands"
);
pushTx(
  "business-budget-storage",
  "smoothie-stand-200-lb-flake-ice-maker-review",
  "best 200 lb flake ice maker for smoothie stands",
  "Best 200 lb/Day Commercial Flake & Soft Ice Makers for Smoothie Stands",
  "200 lb/day commercial flake ice machine at a smoothie bar",
  "Commercial comparison of 200 lb/day flake ice makers for smoothie and juice bars"
);
pushTx(
  "business-budget-storage",
  "food-truck-80-lb-undercounter-half-cube-ice-maker-review",
  "best 80 lb undercounter ice maker for food trucks",
  "Best 80 lb/Day Undercounter Half-Cube Ice Makers for Food Trucks & Trailers",
  "80 lb/day compact commercial undercounter ice maker inside a food truck",
  "Commercial review of 80 lb/day 115V ice makers built for food trucks and mobile kitchens"
);
pushTx(
  "business-budget-storage",
  "catering-500-lb-modular-half-cube-ice-maker-review",
  "best 500 lb modular commercial ice machine for catering",
  "Best 500 lb/Day Modular Commercial Ice Machines for Catering & Events",
  "500 lb/day modular commercial ice machine head on an insulated storage bin for catering",
  "Commercial comparison of 500 lb/day modular ice heads and bins for catering operations"
);
pushTx(
  "business-budget-storage",
  "cocktail-bar-150-lb-gourmet-clear-ice-maker-review",
  "best 150 lb gourmet clear ice maker for cocktail bars",
  "Best 150 lb/Day Gourmet Clear Ice Makers for Cocktail Bars & Lounges",
  "150 lb/day commercial clear gourmet ice maker behind a cocktail bar",
  "Commercial comparison of 150 lb/day clear gourmet ice machines for bars"
);

const C2_BIZ = [
  "Coffee Shops",
  "Espresso Bars",
  "Boba Tea Shops",
  "Smoothie Stands",
  "Juice Bars",
  "Food Trucks",
  "Mobile Catering",
  "Event Bartenders",
  "Bakery Cafes",
  "Delis & Sandwich Shops",
  "Patio Beverage Carts",
  "Drive-Thru Coffee Stands",
  "Cold Brew Taprooms",
  "Matcha Bars",
  "Concession Stands",
  "Wedding Catering",
  "Corporate Catering",
  "Pop-Up Beverage Bars",
  "Roastery Tasting Rooms",
  "Hotel Breakfast Bars",
];
const C2_BUDGETS = [
  "Under $600",
  "Under $1,000",
  "$1,000–$1,800",
  "$1,800–$2,800",
  "$2,800–$4,000",
  "$4,000–$5,500",
  "Over $5,500",
  "Entry-Level Commercial",
  "Mid-Tier Commercial",
  "High-ROI Commercial",
];
const C2_BINS = [
  "25 lb Bin",
  "40 lb Bin",
  "60 lb Bin",
  "80 lb Bin",
  "100 lb Bin",
  "150 lb Bin",
  "200 lb Bin",
  "300 lb Bin",
  "400 lb Bin",
  "500 lb Bin",
];

outerC2: for (const biz of C2_BIZ) {
  for (const bud of C2_BUDGETS) {
    for (const bin of C2_BINS) {
      if (txIdx >= 4000) break outerC2;
      const slug = `best-ice-machine-${biz}-${bud}-${bin}`;
      const kw = `best commercial ice machine for ${biz.toLowerCase()} ${bud.toLowerCase()} ${bin.toLowerCase()}`;
      const title = `Best Commercial Ice Machines for ${biz} (${bud}, ${bin} Storage)`;
      pushTx(
        "business-budget-storage",
        slug,
        kw,
        title,
        `commercial ice machine with ${bin} storage for ${biz}`,
        `Buying guide for ${biz} comparing ${bud} ice machines with ${bin} storage`
      );
    }
  }
}

// --- Cluster 3: Brand vs Brand Comparisons (2,000) ---
pushTx(
  "brand-vs-brand",
  "hoshizaki-vs-manitowoc-300-lb-commercial-ice-maker-comparison",
  "hoshizaki vs manitowoc 300 lb commercial ice maker",
  "Hoshizaki vs. Manitowoc 300 lb/Day Commercial Ice Makers: Full Comparison",
  "Hoshizaki vs Manitowoc 300 lb stainless commercial ice machines side by side",
  "Head-to-head comparison of Hoshizaki and Manitowoc 300 lb commercial ice machines"
);
pushTx(
  "brand-vs-brand",
  "scotsman-vs-follett-nugget-ice-machine-comparison",
  "scotsman vs follett commercial nugget ice machine",
  "Scotsman vs. Follett Commercial Nugget Ice Machines: Reliability & Cost",
  "Scotsman vs Follett commercial nugget ice maker in a beverage prep area",
  "Head-to-head comparison of Scotsman and Follett chewable nugget ice machines"
);
pushTx(
  "brand-vs-brand",
  "vevor-vs-manitowoc-commercial-ice-machine-comparison",
  "vevor vs manitowoc commercial ice machine",
  "VEVOR vs. Manitowoc Commercial Ice Machines: Budget vs. Tier-1 ROI",
  "budget commercial ice maker compared to Tier-1 stainless ice machine",
  "Cost-per-pound and longevity comparison between VEVOR and Manitowoc ice machines"
);

const BRANDS = [
  "Hoshizaki", "Manitowoc", "Scotsman", "Ice-O-Matic", "Koolaire",
  "Atosa", "VEVOR", "Euhomy", "Follett", "Kold-Draft",
  "Brema", "Avantco", "Maxx Ice", "Whynter", "EdgeStar",
  "NewAir", "KoolMore", "Silonn", "Commercial Cool", "Blue Air",
];
const C3_CLASSES = [
  "80 lb Undercounter",
  "140 lb Undercounter",
  "200 lb Modular",
  "300 lb Half-Cube",
  "400 lb Full-Cube",
  "500 lb Catering",
  "600 lb High-Volume",
  "Nugget Ice",
  "Flake Ice",
  "115V Plug-In",
  "Front-Breathing",
];

outerC3: for (let i = 0; i < BRANDS.length; i++) {
  for (let j = i + 1; j < BRANDS.length; j++) {
    for (const cls of C3_CLASSES) {
      if (txIdx >= 6000) break outerC3;
      const b1 = BRANDS[i];
      const b2 = BRANDS[j];
      const slug = `${b1}-vs-${b2}-${cls}-ice-machine`;
      const kw = `${b1.toLowerCase()} vs ${b2.toLowerCase()} ${cls.toLowerCase()} ice machine`;
      const title = `${b1} vs. ${b2} ${cls} Ice Machines: Price, Output & Footprint`;
      pushTx(
        "brand-vs-brand",
        slug,
        kw,
        title,
        `${b1} and ${b2} ${cls} commercial ice machines`,
        `Compare ${b1} vs ${b2} ${cls} commercial ice makers on price, daily output, and space`
      );
    }
  }
}

// --- Cluster 4: Brand Series, Cooling & Voltage Reviews (1,500) ---
pushTx(
  "brand-cooling-voltage",
  "115v-commercial-ice-maker-buyers-guide",
  "best 115v plug in commercial ice maker",
  "Best 115V Plug-In Commercial Ice Makers for Small Cafes (No Hardwiring)",
  "115V plug-in commercial stainless ice maker under a cafe counter",
  "Buyer guide to 115V plug-in commercial ice machines for coffee shops and stands"
);

const C4_COOLING = ["Air-Cooled", "Water-Cooled", "Remote-Condenser"];
const C4_VOLT = ["115V Plug-In", "208-230V Single-Phase", "Energy Star", "NSF Commercial", "R290 Eco"];
const C4_TIERS = ["Compact 60-120 lb", "Midsize 150-250 lb", "Cafe 300-400 lb", "Catering 500-700 lb", "High-Output 800-1200 lb"];

outerC4: for (const brand of BRANDS) {
  for (const cool of C4_COOLING) {
    for (const volt of C4_VOLT) {
      for (const tier of C4_TIERS) {
        if (txIdx >= 7500) break outerC4;
        const slug = `${brand}-${cool}-${volt}-${tier}-ice-maker-review`;
        const kw = `${brand.toLowerCase()} ${cool.toLowerCase()} ${volt.toLowerCase()} ${tier.toLowerCase()} ice maker`;
        const title = `${brand} ${cool} ${volt} (${tier}) Commercial Ice Maker Review`;
        pushTx(
          "brand-cooling-voltage",
          slug,
          kw,
          title,
          `${brand} ${cool} ${volt} commercial ice machine`,
          `Detailed review of ${brand} ${cool} ${volt} ${tier} commercial ice machines`
        );
      }
    }
  }
}

// --- Cluster 5: Water Filters, Storage Bins & Drain Kits (1,500) ---
pushTx(
  "filters-bins-accessories",
  "commercial-ice-machine-water-filter-buyers-guide",
  "best commercial ice machine water filter system",
  "Best Commercial Ice Machine Water Filter Systems & Scale Inhibitors (2026)",
  "commercial ice machine scale-inhibitor water filtration cartridge mounted on wall",
  "Commercial comparison of water filter systems and scale inhibitors for ice machines"
);

const C5_ITEMS = [
  "Scale-Inhibitor Water Filter",
  "Twin-Cartridge Sediment Filter",
  "Insulated Ice Storage Bin",
  "Rolling Catering Ice Transport Cart",
  "Condensate Drain Pump Kit",
  "Nickel-Safe Ice Machine Descaler",
  "Sanitary Ice Scoop & Holder Kit",
  "Stainless Bin Ice Baffle",
  "Quick-Connect Supply Line Kit",
  "Commercial Ice Crusher & Bagging Station",
];
const C5_TARGETS = [
  "Hoshizaki", "Manitowoc", "Scotsman", "Ice-O-Matic", "Follett",
  "Koolaire", "Atosa", "VEVOR", "Euhomy", "Brema",
  "Coffee Shops", "Boba Stands", "Smoothie Bars", "Food Trucks", "Catering Kitchens",
];
const C5_SIZES = [
  "50-150 lb/Day", "150-300 lb/Day", "300-500 lb/Day", "500-800 lb/Day", "800+ lb/Day",
  "22-Inch Width", "30-Inch Width", "36-Inch Width", "48-Inch Width", "Hard-Water Areas",
];

outerC5: for (const item of C5_ITEMS) {
  for (const tgt of C5_TARGETS) {
    for (const sz of C5_SIZES) {
      if (txIdx >= 9000) break outerC5;
      const slug = `best-${item}-for-${tgt}-${sz}`;
      const kw = `best ${item.toLowerCase()} for ${tgt.toLowerCase()} ${sz.toLowerCase()}`;
      const title = `Best ${item} for ${tgt} (${sz}): Compatibility & Cost Guide`;
      pushTx(
        "filters-bins-accessories",
        slug,
        kw,
        title,
        `${item} installed with commercial ice equipment for ${tgt}`,
        `Compare ${item} options for ${tgt} (${sz}) by price, lifespan, and compatibility`
      );
    }
  }
}

// --- Cluster 6: Climate, Space & Seasonal Scenarios (1,000) ---
pushTx(
  "climate-space-seasonal",
  "no-drain-undercounter-ice-maker-with-pump-guide",
  "best commercial ice maker with built in drain pump",
  "Best Commercial Undercounter Ice Makers with Built-In Drain Pump (No Floor Drain)",
  "undercounter commercial ice maker with drain pump beside espresso counter",
  "Buyer guide for commercial ice machines with built-in drain pumps for spaces without floor drains"
);

const C6_SCENARIOS = [
  "No Floor Drain",
  "90F Hot Kitchen",
  "Narrow 15-Inch Bar",
  "Low-Ceiling Commissary",
  "Humid Coastal Patio",
  "6-Month Seasonal Stand",
  "4-Month Summer Pop-Up",
  "Quiet Front-of-House Counter",
  "Shared Commissary Kitchen",
  "Outdoor Food Cart",
];
const C6_EQUIP = [
  "Undercounter Nugget Ice Maker",
  "Undercounter Half-Cube Maker",
  "Slim 22-Inch Modular Head",
  "30-Inch High-Output Head",
  "Countertop Ice Dispenser",
  "Flake Ice Machine",
  "Gourmet Clear Ice Maker",
  "Crescent Cube Machine",
  "115V Compact Ice Maker",
  "High-Capacity Bin Combo",
];
const C6_TIERS = [
  "Under 100 lb/Day",
  "100–200 lb/Day",
  "200–350 lb/Day",
  "350–500 lb/Day",
  "500–700 lb/Day",
  "700–1000 lb/Day",
  "Budget Under $1,500",
  "Midrange $1,500–$3,000",
  "Pro $3,000–$5,000",
  "Heavy-Duty $5,000+",
];

outerC6: for (const scen of C6_SCENARIOS) {
  for (const eq of C6_EQUIP) {
    for (const tier of C6_TIERS) {
      if (txIdx >= 10000) break outerC6;
      const slug = `best-${eq}-for-${scen}-${tier}`;
      const kw = `best ${eq.toLowerCase()} for ${scen.toLowerCase()} ${tier.toLowerCase()}`;
      const title = `Best ${eq} for ${scen} (${tier}): Sizing & Space Guide`;
      pushTx(
        "climate-space-seasonal",
        slug,
        kw,
        title,
        `${eq} configured for ${scen}`,
        `Compare ${eq} models for ${scen} (${tier}) by clearance, cooling, and ROI`
      );
    }
  }
}

// Write compact 1-line-per-object JSON array
const lines = entries.map((e, i) => JSON.stringify(e) + (i < entries.length - 1 ? "," : ""));
fs.writeFileSync(OUT_PATH, "[\n" + lines.join("\n") + "\n]\n", "utf8");

if (!fs.existsSync(USED_PROMPTS_PATH)) {
  fs.writeFileSync(USED_PROMPTS_PATH, "[]\n", "utf8");
}

const infoCount = entries.filter((e) => e.type === "informational").length;
const txCount = entries.filter((e) => e.type === "transactional").length;
console.log(`Generated ${OUT_PATH}: ${infoCount} informational + ${txCount} transactional = ${entries.length} total.`);
