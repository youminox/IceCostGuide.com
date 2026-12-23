import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const CHUNK_SIZE = 2000;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function generateStaticParams() {
  const articles = getAllArticleIndex();
  const totalChunks = Math.max(1, Math.ceil((articles.length + 20) / CHUNK_SIZE));
  return Array.from({ length: totalChunks }, (_, i) => ({ id: `${i}.xml` }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: rawId } = await params;
  const match = /^(\d+)\.xml$/.exec(rawId);
  if (!match) {
    return new Response("Not Found", { status: 404 });
  }

  const chunkIndex = Number(match[1]);
  const articles = getAllArticleIndex();
  const totalChunks = Math.max(1, Math.ceil((articles.length + 20) / CHUNK_SIZE));
  if (chunkIndex < 0 || chunkIndex >= totalChunks) {
    return new Response("Not Found", { status: 404 });
  }

  const now = new Date().toISOString();
  const urls: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [];

  const staticPaths = [
    { path: "/", changefreq: "daily", priority: "1.0" },
    { path: "/calculator/", changefreq: "weekly", priority: "0.9" },
    { path: "/reviews/", changefreq: "daily", priority: "0.9" },
    { path: "/guides/", changefreq: "daily", priority: "0.85" },
    { path: "/privacy-policy/", changefreq: "yearly", priority: "0.3" },
    { path: "/terms-of-service/", changefreq: "yearly", priority: "0.3" },
    { path: "/affiliate-disclosure/", changefreq: "yearly", priority: "0.3" },
    { path: "/legal-notice/", changefreq: "yearly", priority: "0.3" },
    { path: "/carlos-eden-lingan-borja/", changefreq: "yearly", priority: "0.7" },
    { path: "/contact/", changefreq: "yearly", priority: "0.3" },
    ...CLUSTERS.map((c) => ({
      path: `/category/${c.id}/`,
      changefreq: "weekly",
      priority: "0.8",
    })),
  ];

  if (chunkIndex === 0) {
    for (const s of staticPaths) {
      urls.push({
        loc: `${SITE_URL}${s.path}`,
        lastmod: now,
        changefreq: s.changefreq,
        priority: s.priority,
      });
    }
    const firstSlice = articles.slice(0, CHUNK_SIZE - staticPaths.length);
    for (const a of firstSlice) {
      urls.push({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt || now,
        changefreq: "monthly",
        priority: a.type === "transactional" ? "0.8" : "0.75",
      });
    }
  } else {
    const start = chunkIndex * CHUNK_SIZE - staticPaths.length;
    const slice = articles.slice(Math.max(0, start), Math.max(0, start + CHUNK_SIZE));
    for (const a of slice) {
      urls.push({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt || now,
        changefreq: "monthly",
        priority: a.type === "transactional" ? "0.8" : "0.75",
      });
    }
  }

  const body = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${escapeXml(u.lastmod)}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
