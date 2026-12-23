export const SITE_NAME = "IceCostGuide";
export const SITE_DOMAIN = "IceCostGuide.com";
export const SITE_URL = "https://icecostguide.com";
export const SITE_TAGLINE =
  "Bagged Ice vs. Commercial Ice Machine Cost Calculator & Equipment Guide";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "capacity-ice-type-footprint",
    name: "Capacity, Ice Type & Footprint Comparisons",
    shortName: "Capacity & Footprint",
    description:
      "Commercial ice machine comparisons by daily lb/24h output, ice style (nugget, half-cube, full-cube, flake, crescent, gourmet), and undercounter or narrow-width installation space.",
    transactionalTarget: 2000,
    informationalTarget: 20,
  },
  {
    id: "business-budget-storage",
    name: "Cafe, Beverage Stand & Catering Buying Guides",
    shortName: "By Business & Budget",
    description:
      "Tailored commercial ice maker buyer guides for US coffee shops, boba stands, smoothie bars, food trucks, and catering operations by budget tier and storage bin capacity.",
    transactionalTarget: 2000,
    informationalTarget: 20,
  },
  {
    id: "brand-vs-brand",
    name: "Commercial Brand vs. Brand Showdowns",
    shortName: "Brand vs. Brand",
    description:
      "Head-to-head commercial ice maker comparisons across Hoshizaki, Manitowoc, Scotsman, Ice-O-Matic, Koolaire, Atosa, Follett, VEVOR, Euhomy, and more.",
    transactionalTarget: 2000,
    informationalTarget: 20,
  },
  {
    id: "brand-cooling-voltage",
    name: "Brand Series, Cooling & Electrical Reviews",
    shortName: "Cooling & Voltage",
    description:
      "Deep-dive reviews by brand series, air-cooled vs. water-cooled vs. remote condensers, 115V plug-in vs. 208-230V hardwired models, and NSF / ENERGY STAR ratings.",
    transactionalTarget: 1500,
    informationalTarget: 20,
  },
  {
    id: "filters-bins-accessories",
    name: "Water Filters, Storage Bins & Drain Kits",
    shortName: "Filters, Bins & Kits",
    description:
      "Commercial scale-inhibitor water filtration systems, insulated ice storage bins, drain pumps, sanitary ice scoops, transport carts, and food-safe descalers.",
    transactionalTarget: 1500,
    informationalTarget: 10,
  },
  {
    id: "climate-space-seasonal",
    name: "Hot Kitchens, No-Drain & Seasonal Setups",
    shortName: "Space & Seasonal",
    description:
      "Commercial ice makers engineered for 90°F+ kitchens, tight front-breathing bar alcoves, gravity vs. pump drain constraints, and 4-to-9 month seasonal operators.",
    transactionalTarget: 1000,
    informationalTarget: 10,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
