import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const staticPages = ["", "/start-here", "/articles", "/about"];
  const urls = [
    ...staticPages.map((path) => ({ loc: `${siteConfig.url}${path}`, lastmod: new Date().toISOString() })),
    ...getAllPosts().map((post) => ({ loc: `${siteConfig.url}/articles/${post.slug}`, lastmod: new Date(post.updated ?? post.date).toISOString() })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(({ loc, lastmod }) => `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`).join("")}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
