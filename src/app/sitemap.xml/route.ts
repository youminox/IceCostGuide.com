import { getAllArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const CHUNK_SIZE = 2000;

export function GET() {
  const articles = getAllArticleIndex();
  const totalChunks = Math.max(1, Math.ceil((articles.length + 20) / CHUNK_SIZE));
  const now = new Date().toISOString();

  const items = Array.from({ length: totalChunks }, (_, id) => {
    return `  <sitemap>\n    <loc>${SITE_URL}/sitemap/${id}.xml</loc>\n    <lastmod>${now}</lastmod>\n  </sitemap>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
