export const AMAZON_TAG_US = "icecostguide-20";
export const AMAZON_TAG_ES = "icecostguide-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType:
    | "undercounter"
    | "modular"
    | "nugget"
    | "filter"
    | "bin"
    | "accessory";
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US"; // Default SSR fallback for US commercial foodservice audience
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz.startsWith("Europe/Madrid") ||
      tz.startsWith("Atlantic/Canary") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const FEATURED_AMAZON_PRODUCTS: AmazonProductRecommendation[] = [
  {
    id: "undercounter-100lb",
    badge: "Best for Coffee Shops",
    title: "100–140 lb/Day Undercounter Commercial Ice Maker (115V)",
    subtitle: "Front-breathing stainless unit fits under standard 34\" espresso counters",
    features: [
      "100–140 lbs/24h daily ice production",
      "35–55 lb built-in insulated storage bin",
      "Standard 115V plug-in & NSF commercial listing",
    ],
    categoryType: "undercounter",
    queryUS: "commercial undercounter ice maker 100 lb NSF stainless steel",
    queryES: "maquina de hielo comercial bajo mostrador acero inoxidable",
    ctaLabel: "Check Price on Amazon",
  },
  {
    id: "nugget-chewable-250lb",
    badge: "Top Beverage Stand Pick",
    title: "250–350 lb/Day Commercial Nugget / Chewable Ice Machine",
    subtitle: "Ideal for boba tea, iced coffee, smoothies & craft sodas",
    features: [
      "High-displacement nugget ice chills drinks fast",
      "Air-cooled condenser with low water waste",
      "Compatible with standard 22\" or 30\" storage bins",
    ],
    categoryType: "nugget",
    queryUS: "commercial nugget ice maker machine 250 lb stainless steel",
    queryES: "maquina de hielo nugget comercial acero inoxidable",
    ctaLabel: "View Nugget Ice Makers",
  },
  {
    id: "modular-500lb-head",
    badge: "Best for Catering & High Volume",
    title: "450–600 lb/Day Modular Ice Machine Head + Insulated Bin",
    subtitle: "Built for peak weekend rushes, event catering & bulk cooler fills",
    features: [
      "450–600 lbs/24h output in half-cube or full-cube",
      "Pairs with 300–530 lb insulated storage bins",
      "ENERGY STAR & NSF certified foodservice build",
    ],
    categoryType: "modular",
    queryUS: "commercial modular ice machine 500 lb ice maker head",
    queryES: "maquina de hielo modular comercial 200 kg",
    ctaLabel: "Compare 500 lb+ Machines",
  },
  {
    id: "scale-water-filter",
    badge: "Essential Protection",
    title: "Commercial Ice Machine Water Filter & Scale Inhibitor System",
    subtitle: "Protects evaporator plates, reduces descaling & improves ice clarity",
    features: [
      "0.5-micron sediment & chlorine taste/odor reduction",
      "Built-in polyphosphate scale inhibitor",
      "6-to-12 month cartridge life for commercial ice makers",
    ],
    categoryType: "filter",
    queryUS: "commercial ice machine water filter system scale inhibitor",
    queryES: "filtro de agua antical maquina de hielo comercial",
    ctaLabel: "Shop Water Filters",
  },
];
