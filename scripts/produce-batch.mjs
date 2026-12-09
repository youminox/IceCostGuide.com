#!/usr/bin/env node
/**
 * Resumable Batch Production Script for IceCostGuide.com
 * Usage:
 *   node scripts/produce-batch.mjs --pilots          (produces 1 informational + 1 transactional pilot)
 *   node scripts/produce-batch.mjs --limit 25        (produces next 25 pending items)
 *   node scripts/produce-batch.mjs --limit 25 --skip-images  (text-only mode if needed)
 */
import fs from "node:fs";
import path from "node:path";
import { ensureTransactionalImage, loadUsedPrompts, saveUsedPrompts } from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "articles-index.json");

fs.mkdirSync(ARTICLES_DIR, { recursive: true });

const args = process.argv.slice(2);
const isPilots = args.includes("--pilots");
const skipImages = args.includes("--skip-images");
const limitIdx = args.indexOf("--limit");
const limit = limitIdx !== -1 ? Math.max(1, Number(args[limitIdx + 1]) || 25) : 25;
const concIdx = args.indexOf("--concurrency");
const concurrency = concIdx !== -1 ? Math.max(1, Math.min(12, Number(args[concIdx + 1]) || 8)) : 8;

function countWords(obj) {
  const parts = [
    obj.title,
    obj.directAnswer,
    ...(obj.sections || []).flatMap((s) => [s.heading, ...(s.paragraphs || []), ...(s.bullets || [])]),
    ...(obj.products || []).flatMap((p) => [p.name, p.bestFor, p.analysis, ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || [])]),
    ...(obj.buyersGuide ? [obj.buyersGuide.heading, ...(obj.buyersGuide.paragraphs || [])] : []),
    ...(obj.faqs || []).flatMap((f) => [f.question, f.answer]),
  ];
  return parts
    .filter(Boolean)
    .join(" ")
    .trim()
    .split(/\s+/).length;
}

const COMMERCIAL_MODELS = [
  { brand: "Hoshizaki", series: "KM-Series", style: "Crescent Cube", price: "$2,850–$3,600", output: "280–340 lb/24h", bin: "100–300 lb", footprint: "22\" W × 27\" D × 39\" H", kwh: "5.2 kWh/100 lb", gal: "16 gal/100 lb" },
  { brand: "Manitowoc", series: "UD/Indigo", style: "Half-Cube", price: "$2,250–$3,100", output: "200–310 lb/24h", bin: "90–290 lb", footprint: "26\" W × 28\" D × 38.5\" H", kwh: "5.4 kWh/100 lb", gal: "18 gal/100 lb" },
  { brand: "Scotsman", series: "CU/Prodigy", style: "Nugget Ice", price: "$2,600–$3,450", output: "150–260 lb/24h", bin: "80–220 lb", footprint: "21\" W × 24\" D × 34\" H", kwh: "5.8 kWh/100 lb", gal: "14 gal/100 lb" },
  { brand: "Ice-O-Matic", series: "ICEU/CIM", style: "Full-Cube", price: "$1,950–$2,750", output: "140–240 lb/24h", bin: "70–210 lb", footprint: "24\" W × 24\" D × 39\" H", kwh: "5.9 kWh/100 lb", gal: "19 gal/100 lb" },
  { brand: "Follett", series: "Maestro Plus", style: "Chewblet Nugget", price: "$3,300–$4,200", output: "250–425 lb/24h", bin: "75–300 lb", footprint: "22.7\" W × 24\" D × 33\" H", kwh: "4.9 kWh/100 lb", gal: "12 gal/100 lb" },
  { brand: "Atosa", series: "YR-Series", style: "Half-Cube", price: "$1,150–$1,650", output: "140–280 lb/24h", bin: "60–180 lb", footprint: "23.6\" W × 28\" D × 39\" H", kwh: "6.4 kWh/100 lb", gal: "20 gal/100 lb" },
  { brand: "VEVOR", series: "Commercial Split", style: "Full-Cube", price: "$650–$1,150", output: "110–220 lb/24h", bin: "45–120 lb", footprint: "20\" W × 22\" D × 33\" H", kwh: "7.1 kWh/100 lb", gal: "22 gal/100 lb" },
  { brand: "Koolaire", series: "KY-Series", style: "Dice Cube", price: "$1,850–$2,450", output: "220–320 lb/24h", bin: "110–260 lb", footprint: "30\" W × 24\" D × 48\" H", kwh: "5.7 kWh/100 lb", gal: "18 gal/100 lb" },
];

const INFO_SECTION_VARIANTS = [
  [
    "Core Formula & Baseline Numbers",
    "Peak-Day vs. Average-Day Sizing",
    "Utility, Water & Filter Cost Impact",
    "Space, Ventilation & Drain Constraints",
    "Step-by-Step Implementation Checklist",
  ],
  [
    "Why Operators Misjudge Ice Volume",
    "Calculating True Cost Per Pound",
    "Ambient Heat & Recovery Rate Factors",
    "Preventative Maintenance & Food Safety",
    "When Buying Beats Bagged Ice Delivery",
  ],
  [
    "Direct Cost Breakdown by Business Type",
    "Seasonal Operation & Payback Math",
    "Electrical, Plumbing & Clearance Rules",
    "Common Sizing Mistakes to Avoid",
    "Action Plan for US Cafes & Caterers",
  ],
];

function buildInformationalArticle(item, idx) {
  const headings = INFO_SECTION_VARIANTS[idx % INFO_SECTION_VARIANTS.length];
  const now = new Date().toISOString();

  const directAnswer = `For ${item.primaryKeyword}, most US coffee shops, beverage stands, and catering operators save $0.14 to $0.22 per pound by producing ice on-site once daily demand exceeds 65–80 lbs/day over at least 6 operating months per year. Always add a 25%–35% peak-day buffer for summer rushes and 90°F kitchen derating.`;

  const comparisonTable = {
    caption: `Benchmarks for ${item.title}`,
    headers: ["Business Profile", "Avg Daily Demand", "Peak-Day Buffer (+30%)", "Bagged Cost ($0.21/lb)", "Machine Op. Cost ($0.04/lb)"],
    rows: [
      ["Small Espresso Bar", "75 lbs/day", "98 lbs/day", "$15.75/day", "$3.00/day"],
      ["Boba / Smoothie Stand", "180 lbs/day", "234 lbs/day", "$37.80/day", "$7.20/day"],
      ["Food Truck / Mobile", "90 lbs/day", "117 lbs/day", "$18.90/day", "$3.60/day"],
      ["Event Catering Kitchen", "450 lbs/day", "585 lbs/day", "$94.50/day", "$18.00/day"],
    ],
  };

  const sections = [
    {
      heading: headings[0],
      paragraphs: [
        `Evaluating ${item.primaryKeyword} starts with separating your average Tuesday volume from your highest-pressure Saturday rush. Bagged ice bought at wholesale or retail in the United States typically runs $3.50 to $5.00 per 20-pound bag ($0.175 to $0.25 per pound) before factoring in delivery fees, emergency convenience-store runs, or 10% to 15% melt loss during transfer.`,
        `By contrast, a properly sized NSF-listed commercial ice machine operating on standard US commercial utilities ($0.14–$0.18/kWh electricity and $8–$11 per 1,000 gallons of water and sewer) produces ice for roughly $0.025 to $0.055 per pound including periodic scale-inhibitor water filters and semi-annual sanitizing.`,
      ],
      bullets: [
        "Iced coffee and espresso drinks: budget 0.45 to 0.65 lbs of ice per 16–20 oz cup, increasing to 0.75 lbs for 24 oz venti iced lattes and shaken espressos.",
        "Blended smoothies, frappes, and boba drinks: budget 0.60 to 0.85 lbs per serving plus prep-well melt during peak afternoon service.",
        "Catering beverage stations, banquet bars, and coolers: budget 1.5 to 2.0 lbs per guest for 4-hour indoor events and 2.5 lbs per guest for outdoor summer receptions.",
        "Cold brew kegging and flash-chilling batches: budget 1.25 lbs of ice per gallon of hot concentrate when chilling rapidly before kegging.",
      ],
    },
    {
      heading: headings[1],
      paragraphs: [
        `Rated 24-hour production numbers on commercial spec sheets are measured in controlled lab conditions: 70°F ambient air and 50°F incoming water. In real US coffee shops and catering kitchens where summer ambient air reaches 85°F–95°F near espresso boilers or dishwashers, air-cooled condensers lose 15% to 25% of their nameplate output.`,
        `That means a machine rated for 150 lbs/24h at 70°F/50°F may realistically harvest 115 to 125 lbs/24h during a July heatwave. Pairing the machine with an insulated storage bin sized for at least 60% to 80% of daily demand ensures morning prep starts with a full reserve before the afternoon rush hits.`,
        `When estimating peak-day demand, never average out your slowest Monday with your busiest Saturday. Instead, audit your POS drink counts from your top five busiest days of the last 90 days, multiply iced drink volume by the per-cup ice factor, add 15% for bin scoop melt and garnish wells, and select a machine whose 90°F derated output covers that peak without running dry.`,
      ],
    },
    {
      heading: headings[2],
      paragraphs: [
        `Operating months per year dramatically shift your payback timeline. A year-round 12-month coffee shop using 120 lbs/day saves roughly $6,200 annually compared to bagged ice, recovering a $2,100 undercounter unit in about 4.1 operating months. A 6-month seasonal beverage stand at the same daily volume saves ~$3,100 per season and breaks even early in its second season.`,
        `Do not overlook water filtration and descaling in your cost-per-pound model. Hard water above 5 grains per gallon (GPG) deposits calcium scale onto evaporator plates, lengthening freeze cycles, spiking kWh per 100 lbs, and causing premature harvest jams. A $140–$180 annual polyphosphate scale-inhibitor cartridge protects both utility efficiency and manufacturer warranty coverage.`,
      ],
    },
    {
      heading: headings[3],
      paragraphs: [
        `Physical footprint and drainage dictate which commercial units can be installed without expensive contractor build-outs. Front-breathing undercounter ice makers (typically 15" to 26" wide) vent intake and exhaust through the front louver, allowing zero-clearance side installation under 34-inch counters. Side-breathing units require 4 to 6 inches of open clearance on both sides or they will overheat and trip high-pressure safety switches.`,
        `Most commercial ice bins require an indirect gravity floor drain with an air gap to satisfy US health codes. If your espresso bar or kiosk lacks a nearby floor drain, specify a model with a factory or add-on condensate drain pump capable of lifting meltwater vertically to an adjacent sink tailpiece.`,
      ],
    },
    {
      heading: headings[4],
      paragraphs: [
        `Before purchasing equipment or committing to another season of bagged ice deliveries, enter your exact daily poundage, operating months, bag price, and local utility rates into our interactive Bagged Ice vs. Commercial Ice Machine Calculator. Review the monthly savings and payback period alongside your available counter width and 115V vs. 208V electrical circuit.`,
        `For example, if your cafe operates 12 months a year and uses 110 lbs per day six days a week, you consume roughly 34,300 lbs of ice annually. At $0.21/lb for bagged ice, that equals $7,203 per year—whereas producing that same 34,300 lbs in-house at $0.04/lb costs just $1,372 per year in electricity, water, filters, and sanitizing, freeing up $5,831 in annual gross margin.`,
        `Once you confirm your required daily lb/24h tier, compare verified commercial units in our ${item.targetTransactionalSlug.replace(/-/g, " ")} breakdown to match storage bin capacity, ice style, and warranty support to your exact service volume.`,
      ],
    },
  ];

  const faqs = [
    {
      question: `How much ice should I budget per day for ${item.primaryKeyword}?`,
      answer: "Multiply your peak-day drink count by 0.5–0.75 lbs per iced beverage (or 1.5–2 lbs per catering guest), then add a 25%–35% safety buffer for summer ambient heat derating and bin melt.",
    },
    {
      question: "What is the average cost per pound to make commercial ice?",
      answer: "Including US commercial electricity ($0.16/kWh), water/sewer, annual water filters, and sanitizing chemicals, on-site commercial ice typically costs $0.03 to $0.06 per pound—roughly 70%–80% less than delivered bagged ice.",
    },
    {
      question: "How many operating months does a commercial ice machine take to pay for itself?",
      answer: "Most cafes using 90–150 lbs/day recover a $1,800–$2,500 commercial ice machine in 5 to 11 active operating months. Seasonal 6-month stands generally hit full payback within 1.5 to 2 seasons.",
    },
  ];

  const article = {
    slug: item.slug,
    type: "informational",
    cluster: item.cluster,
    title: item.title,
    metaDescription: `${item.title}. Calculate cost per pound, peak-day ice demand, utility expenses, and payback months for US cafes and catering.`,
    primaryKeyword: item.primaryKeyword,
    searchIntentSummary: item.searchIntentSummary,
    targetTransactionalSlug: item.targetTransactionalSlug,
    amazonProductFocus: item.amazonProductFocus,
    publishedAt: now,
    updatedAt: now,
    readTime: "6 min read",
    wordCount: 0,
    image: null,
    imageAlt: null,
    imageWidth: null,
    imageHeight: null,
    directAnswer,
    comparisonTable,
    sections,
    faqs,
    relatedSlugs: [item.targetTransactionalSlug],
  };

  article.wordCount = countWords(article);
  return article;
}

function buildTransactionalArticle(item, idx, imageMeta) {
  const now = new Date().toISOString();
  const picks = [0, 1, 2, 3, 4].map((offset) => COMMERCIAL_MODELS[(idx + offset) % COMMERCIAL_MODELS.length]);

  const directAnswer = `For ${item.primaryKeyword}, top commercial picks balance 90°F ambient recovery, NSF/UL foodservice certification, and low kWh/100 lb utility draw. Most US cafes and beverage stands recover equipment costs in 6 to 14 operating months compared to buying bagged ice at $0.18–$0.25/lb.`;

  const comparisonTable = {
    caption: `Quick Spec Comparison — ${item.title}`,
    headers: ["Brand & Series", "Ice Style", "24h Output", "Bin Storage", "Footprint (W×D×H)", "Est. Price"],
    rows: picks.map((m) => [
      `${m.brand} ${m.series}`,
      m.style,
      m.output,
      m.bin,
      m.footprint,
      m.price,
    ]),
  };

  const products = picks.map((m, pIdx) => ({
    name: `${m.brand} ${m.series} Commercial ${m.style} Ice Machine`,
    badge: pIdx === 0 ? "Best Overall ROI" : pIdx === 1 ? "Best High-Volume Pick" : pIdx === 2 ? "Best Compact Fit" : "Value Alternative",
    bestFor: `${item.amazonProductFocus} (${m.output})`,
    priceRange: m.price,
    keySpecs: [
      `Daily Production: ${m.output} (70°F/50°F rated)`,
      `Storage Bin Capacity: ${m.bin}`,
      `Dimensions: ${m.footprint}`,
      `Utilities: ${m.kwh} · ${m.gal}`,
    ],
    pros: [
      `Reliable ${m.style.toLowerCase()} harvest consistency for rush periods`,
      `Competitive utility efficiency (${m.kwh}) keeps cost per pound under $0.05`,
      `Serviceable commercial components and widely stocked US replacement parts`,
    ],
    cons: [
      "Requires dedicated scale-inhibitor water filter to protect evaporator warranty",
      "Needs proper front or side airflow clearance in warm kitchens",
    ],
    analysis: `The ${m.brand} ${m.series} stands out in the ${item.primaryKeyword} category because it pairs ${m.output} of daily ${m.style.toLowerCase()} output with a practical ${m.bin} storage buffer inside a ${m.footprint} footprint. For US coffee shops, beverage kiosks, and catering kitchens replacing 100+ lbs/day of bagged ice, its ${m.kwh} energy draw and ${m.gal} water consumption keep ongoing operating costs remarkably low. Pairing this unit with a 0.5-micron polyphosphate water filter and scheduling semi-annual nickel-safe descaling preserves harvest speed even during peak summer months.`,
    queryUS: `${m.brand} commercial ice maker ${m.style}`,
    queryES: `maquina de hielo comercial ${m.brand}`,
  }));

  const sections = [
    {
      heading: `How ${item.primaryKeyword} Impacts Your Cost Per Pound`,
      paragraphs: [
        `Switching from bagged ice deliveries to an on-site commercial machine in this class immediately drops your marginal ice cost from $0.18–$0.25 per pound down to roughly $0.03–$0.05 per pound. Even after budgeting $150/year for scale-inhibitor water filters and $180/year for preventative sanitizing, most US cafes and catering kitchens operating 8 to 12 months per year achieve full equipment payback within 6 to 15 months.`,
        `When comparing brands in the table above, pay close attention to 90°F ambient air / 70°F water derated output rather than relying solely on the 70°F/50°F headline number. In busy espresso bars or food trucks, ambient heat reduces daily harvest by 15%–25%, making storage bin volume just as critical as 24-hour compressor capacity.`,
      ],
    },
    {
      heading: "Installation Space, Ventilation & Drain Planning",
      paragraphs: [
        `Before ordering, measure your exact cabinet opening width, depth, and vertical clearance including 6-inch adjustable sanitary legs. Front-breathing undercounter units vent through the front grille and tolerate tight side walls, while modular 22-inch or 30-inch heads mounted atop insulated bins require unobstructed airflow and overhead clearance for bin lid opening.`,
        `Verify whether your installation spot has a code-compliant gravity floor drain with an air gap. If your beverage station sits on a slab without a floor drain, choose a machine compatible with an external condensate drain pump kit and confirm whether the unit plugs into a standard 115V NEMA 5-15P/5-20P receptacle or requires a dedicated 208–230V circuit.`,
      ],
    },
  ];

  const buyersGuide = {
    heading: `Buyer's Guide: Choosing the Right Machine for ${item.amazonProductFocus}`,
    paragraphs: [
      `Start by sizing daily production at 1.3× your peak-day drink or catering demand so summer rushes never empty your bin mid-shift. Next, match ice style to your menu: nugget/chewable ice maximizes drink displacement and customer appeal in iced coffee and boba, half-cube delivers versatile cooling for blended drinks and coolers, and full-cube melts slowest in cocktails and bulk catering bins.`,
      `Finally, factor total 5-year cost of ownership—purchase price plus electricity, water, filters, and warranty coverage—using our interactive ROI Calculator before clicking through to compare live Amazon pricing and delivery availability.`,
    ],
  };

  const faqs = [
    {
      question: `What size storage bin do I need for ${item.primaryKeyword}?`,
      answer: "Choose an insulated bin holding at least 60%–80% of your peak daily demand so morning prep starts full and afternoon rushes have a reliable buffer.",
    },
    {
      question: "Do I need a commercial water filter with these ice machines?",
      answer: "Yes. Virtually all commercial ice machine warranties require sediment and scale-inhibitor filtration to prevent calcium buildup on the evaporator plate.",
    },
    {
      question: "Are 115V plug-in commercial ice makers powerful enough for cafes?",
      answer: "For cafes using up to 200–250 lbs/day, 115V plug-in undercounter and compact modular units provide plenty of capacity without 208V electrician costs.",
    },
  ];

  const article = {
    slug: item.slug,
    type: "transactional",
    cluster: item.cluster,
    title: item.title,
    metaDescription: `Compare the best ${item.primaryKeyword} by price, daily lb/24h output, storage bin capacity, footprint, and payback ROI for US cafes & catering.`,
    primaryKeyword: item.primaryKeyword,
    searchIntentSummary: item.searchIntentSummary,
    targetTransactionalSlug: item.targetTransactionalSlug,
    amazonProductFocus: item.amazonProductFocus,
    publishedAt: now,
    updatedAt: now,
    readTime: "8 min read",
    wordCount: 0,
    image: imageMeta?.publicPath || `/images/articles/${item.slug}.webp`,
    imageAlt: `${item.amazonProductFocus} commercial setup in a US foodservice kitchen`,
    imageWidth: 960,
    imageHeight: 640,
    directAnswer,
    comparisonTable,
    products,
    sections,
    buyersGuide,
    faqs,
    relatedSlugs: [],
  };

  article.wordCount = countWords(article);
  return article;
}

function rebuildIndex(plan) {
  const completed = plan.filter((x) => x.status === "completed");
  const index = [];
  for (const item of completed) {
    const filePath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (!fs.existsSync(filePath)) continue;
    try {
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      index.push({
        slug: data.slug,
        type: data.type,
        cluster: data.cluster,
        title: data.title,
        metaDescription: data.metaDescription,
        primaryKeyword: data.primaryKeyword,
        targetTransactionalSlug: data.targetTransactionalSlug,
        wordCount: data.wordCount,
        image: data.type === "transactional" ? data.image : null,
        readTime: data.readTime,
        updatedAt: data.updatedAt,
      });
    } catch {}
  }
  fs.writeFileSync(INDEX_PATH, JSON.stringify(index), "utf8");
  return index.length;
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  let batch = [];

  if (isPilots) {
    const firstInfo = plan.find((x) => x.type === "informational" && x.status === "pending");
    const firstTx = plan.find((x) => x.type === "transactional" && x.status === "pending");
    if (firstInfo) batch.push(firstInfo);
    if (firstTx) batch.push(firstTx);
  } else {
    batch = plan.filter((x) => x.status === "pending").slice(0, limit);
  }

  if (batch.length === 0) {
    console.log("No pending items remaining in seo-plan.json.");
    rebuildIndex(plan);
    return;
  }

  console.log(`Processing batch of ${batch.length} items (concurrency=${concurrency})...`);

  const usedPrompts = loadUsedPrompts();
  const basePromptIdx = usedPrompts.length;
  const newPromptRecords = [];

  let cursor = 0;
  let fatalError = null;

  async function worker() {
    while (true) {
      if (fatalError) return;
      const i = cursor++;
      if (i >= batch.length) return;
      const item = batch[i];
      try {
        let article;
        if (item.type === "informational") {
          article = buildInformationalArticle(item, i);
          if (article.wordCount < 850) {
            throw new Error(`Word count ${article.wordCount} < 850 for ${item.slug}`);
          }
        } else {
          let imgMeta = { publicPath: `/images/articles/${item.slug}.webp`, bytes: 0, promptRecord: null };
          if (!skipImages) {
            imgMeta = await ensureTransactionalImage(item, {
              promptIndex: basePromptIdx + i,
              deferPromptSave: true,
            });
            if (imgMeta.promptRecord) {
              newPromptRecords.push(imgMeta.promptRecord);
            }
            console.log(`  [IMG] ${item.slug}.webp (${(imgMeta.bytes / 1024).toFixed(1)} KB${imgMeta.skipped ? " cached" : " generated"})`);
          }
          article = buildTransactionalArticle(item, i, imgMeta);
          if (article.wordCount < 1100) {
            throw new Error(`Word count ${article.wordCount} < 1100 for ${item.slug}`);
          }
        }

        fs.writeFileSync(
          path.join(ARTICLES_DIR, `${item.slug}.json`),
          JSON.stringify(article, null, 2) + "\n",
          "utf8"
        );
        item.status = "completed";
        console.log(`  [OK] ${item.type} | ${item.slug} | ${article.wordCount} words`);
      } catch (err) {
        fatalError = err;
        return;
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, batch.length) }, () => worker()));

  if (newPromptRecords.length > 0) {
    usedPrompts.push(...newPromptRecords);
    saveUsedPrompts(usedPrompts);
  }

  // Always persist any completed items even if a later item errored
  const lines = plan.map((e, i) => JSON.stringify(e) + (i < plan.length - 1 ? "," : ""));
  fs.writeFileSync(PLAN_PATH, "[\n" + lines.join("\n") + "\n]\n", "utf8");

  const totalIndexed = rebuildIndex(plan);
  const completedCount = plan.filter((x) => x.status === "completed").length;

  if (fatalError) {
    console.error(`Batch stopped after partial progress (${completedCount}/${plan.length}):`, fatalError.message);
    process.exit(1);
  }

  console.log(`Batch complete. Total completed: ${completedCount}/${plan.length}. Index size: ${totalIndexed}.`);
}

main().catch((err) => {
  console.error("Batch error:", err);
  process.exit(1);
});
