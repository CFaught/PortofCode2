import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
export const dynamic = "force-static";
const escapeXml = (value: string) => value.replace(/[<>&'\"]/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", "\"": "&quot;" })[char]!);
export function GET() {
  const items = getAllPosts().map((post) => `<item><title>${escapeXml(post.title)}</title><description>${escapeXml(post.description)}</description><link>${siteConfig.url}/articles/${post.slug}</link><guid>${siteConfig.url}/articles/${post.slug}</guid><pubDate>${new Date(post.date).toUTCString()}</pubDate></item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${siteConfig.name}</title><description>${siteConfig.description}</description><link>${siteConfig.url}</link>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
