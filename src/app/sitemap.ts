import type { MetadataRoute } from "next";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

const CHUNK_SIZE = 2000;

export async function generateSitemaps() {
  const articles = getAllArticleIndex();
  const totalChunks = Math.max(1, Math.ceil((articles.length + 20) / CHUNK_SIZE));
  return Array.from({ length: totalChunks }, (_, id) => ({ id }));
}

export default async function sitemap({
  id,
}: {
  id: number;
}): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString();
  const articles = getAllArticleIndex();

  if (id === 0) {
    const staticRoutes: MetadataRoute.Sitemap = [
      { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
      { url: `${SITE_URL}/calculator/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/reviews/`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
      { url: `${SITE_URL}/guides/`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
      { url: `${SITE_URL}/privacy-policy/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
      { url: `${SITE_URL}/terms-of-service/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
      { url: `${SITE_URL}/affiliate-disclosure/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
      { url: `${SITE_URL}/legal-notice/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
      { url: `${SITE_URL}/contact/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    ];

    const categoryRoutes: MetadataRoute.Sitemap = CLUSTERS.map((c) => ({
      url: `${SITE_URL}/category/${c.id}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const firstSlice = articles.slice(0, CHUNK_SIZE - staticRoutes.length - categoryRoutes.length).map((a) => ({
      url: `${SITE_URL}/${a.slug}/`,
      lastModified: a.updatedAt || now,
      changeFrequency: "monthly" as const,
      priority: a.type === "transactional" ? 0.8 : 0.75,
    }));

    return [...staticRoutes, ...categoryRoutes, ...firstSlice];
  }

  const staticOffset = 9 + CLUSTERS.length;
  const start = id * CHUNK_SIZE - staticOffset;
  const slice = articles.slice(Math.max(0, start), Math.max(0, start + CHUNK_SIZE));
  return slice.map((a) => ({
    url: `${SITE_URL}/${a.slug}/`,
    lastModified: a.updatedAt || now,
    changeFrequency: "monthly" as const,
    priority: a.type === "transactional" ? 0.8 : 0.75,
  }));
}
