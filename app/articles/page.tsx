import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Articles", description: "All Port of Code guides, newest first." };

export default function ArticlesPage() {
  const posts = getAllPosts();
  const categories = [...new Set(posts.map((post) => post.category))];
  return <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24"><h1 className="text-5xl font-bold tracking-tight text-navy">Articles</h1><p className="mt-4 text-lg text-blue">Practical guides, tested ideas, and honest tradeoffs.</p><nav aria-label="Jump to category" className="mt-8 flex flex-wrap gap-2">{categories.map((item) => <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold">{item}</a>)}</nav><div className="mt-10">{posts.map((post) => <div id={post.category.toLowerCase().replaceAll(" ", "-")} key={post.slug} className="scroll-mt-8"><ArticleCard post={post} /></div>)}</div></div>;
}
