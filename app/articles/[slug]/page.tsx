import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { getAllPosts, getPost, getRelatedPosts } from "@/lib/posts";
import client from "@/tina/__generated__/client";
import { ArticleClient } from "./client-page";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return getAllPosts().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug, { includeDrafts: process.env.NODE_ENV === "development" });
  if (!post) return {};
  return { title: post.title, description: post.description, alternates: { canonical: `/articles/${post.slug}` }, openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, modifiedTime: post.updated, images: post.image ? [post.image] : undefined } };
}

export default async function ArticlePage({ params }: Props) {
  const slug = (await params).slug;
  const post = getPost(slug, { includeDrafts: process.env.NODE_ENV === "development" });
  if (!post) notFound();
  const tinaPost = await client.queries.post({ relativePath: `${slug}.mdx` });
  const related = getRelatedPosts(post);
  return <>
    <ArticleClient {...tinaPost} readingTime={post.readingTime} />
    {related.length > 0 && <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8"><h2 className="text-2xl font-bold text-navy">Read next</h2>{related.map((item) => <ArticleCard key={item.slug} post={item} />)}</section>}
    <section className="mx-auto max-w-4xl px-5 sm:px-8"><NewsletterForm compact /></section>
  </>;
}
