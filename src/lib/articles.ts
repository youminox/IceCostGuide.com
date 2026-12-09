import fs from "node:fs";
import path from "node:path";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleProduct {
  name: string;
  badge?: string;
  bestFor: string;
  keySpecs: string[];
  pros: string[];
  cons: string[];
  analysis: string;
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  priceRange?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleData {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  wordCount: number;
  image?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  directAnswer: string;
  comparisonTable?: ArticleTable;
  products?: ArticleProduct[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedSlugs?: string[];
}

export interface ArticleIndexEntry {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  targetTransactionalSlug: string;
  wordCount: number;
  image?: string | null;
  readTime: string;
  updatedAt: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");
const INDEX_PATH = path.join(process.cwd(), "data", "articles-index.json");

export function getAllArticleSlugs(): string[] {
  const index = getAllArticleIndex();
  if (index.length > 0) return index.map((a) => a.slug);
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

let cachedIndex: ArticleIndexEntry[] | null = null;
let cachedIndexMtime = 0;

export function getAllArticleIndex(): ArticleIndexEntry[] {
  if (fs.existsSync(INDEX_PATH)) {
    try {
      const stat = fs.statSync(INDEX_PATH);
      if (cachedIndex && cachedIndexMtime === stat.mtimeMs) {
        return cachedIndex;
      }
      const parsed = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8")) as ArticleIndexEntry[];
      cachedIndex = parsed;
      cachedIndexMtime = stat.mtimeMs;
      return parsed;
    } catch {
      // fall through
    }
  }
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const entries: ArticleIndexEntry[] = [];
  for (const file of fs.readdirSync(ARTICLES_DIR)) {
    if (!file.endsWith(".json")) continue;
    try {
      const data = JSON.parse(
        fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8")
      ) as ArticleData;
      entries.push({
        slug: data.slug,
        type: data.type,
        cluster: data.cluster,
        title: data.title,
        metaDescription: data.metaDescription,
        primaryKeyword: data.primaryKeyword,
        targetTransactionalSlug: data.targetTransactionalSlug,
        wordCount: data.wordCount,
        image: data.type === "transactional" ? data.image || null : null,
        readTime: data.readTime,
        updatedAt: data.updatedAt,
      });
    } catch {
      // skip invalid
    }
  }
  return entries;
}

export function getArticlesByCluster(cluster: string, limit?: number): ArticleIndexEntry[] {
  const filtered = getAllArticleIndex().filter((a) => a.cluster === cluster);
  return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
}

export function getArticlesByType(
  type: "informational" | "transactional",
  limit?: number
): ArticleIndexEntry[] {
  const filtered = getAllArticleIndex().filter((a) => a.type === type);
  return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
}

export function getRelatedArticles(
  article: ArticleData,
  limit = 4
): ArticleIndexEntry[] {
  const all = getAllArticleIndex();
  const results: ArticleIndexEntry[] = [];
  const seen = new Set<string>([article.slug]);

  if (article.targetTransactionalSlug && !seen.has(article.targetTransactionalSlug)) {
    const target = all.find((a) => a.slug === article.targetTransactionalSlug);
    if (target) {
      results.push(target);
      seen.add(target.slug);
    }
  }

  for (const rSlug of article.relatedSlugs || []) {
    if (results.length >= limit) break;
    if (seen.has(rSlug)) continue;
    const found = all.find((a) => a.slug === rSlug);
    if (found) {
      results.push(found);
      seen.add(found.slug);
    }
  }

  for (const a of all) {
    if (results.length >= limit) break;
    if (!seen.has(a.slug) && a.cluster === article.cluster) {
      results.push(a);
      seen.add(a.slug);
    }
  }

  return results.slice(0, limit);
}
