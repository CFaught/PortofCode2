import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { getAllPosts } from "@/lib/posts";

const topics = [
  ["Self-Hosting", "Run useful services on hardware you control."],
  ["Local AI", "Private, capable AI without sending everything to the cloud."],
  ["Hardware", "Affordable gear chosen for real-world home projects."],
  ["Digital Ownership", "Replace recurring subscriptions with durable tools."],
];

export default function HomePage() {
  const [featured, ...recent] = getAllPosts();
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <p className="font-mono text-sm font-semibold text-amber">A practical guide to technology you control</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-[-0.04em] text-navy sm:text-7xl">Own your digital life.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-blue sm:text-xl">Simple guides to self-hosted software, local AI, and practical technology you control.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/start-here" className="rounded-lg bg-navy px-5 py-3 text-sm font-bold text-white">Start Here</Link>
          <Link href="/articles" className="rounded-lg border border-line bg-white px-5 py-3 text-sm font-bold text-navy">Browse Articles</Link>
        </div>
      </section>

      {featured && <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8"><p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-blue">Featured guide</p><ArticleCard post={featured} featured /></section>}

      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
        <div><div className="flex items-end justify-between"><h2 className="text-3xl font-bold tracking-tight text-navy">Recent articles</h2><Link href="/articles" className="text-sm font-bold text-blue">View all →</Link></div>{recent.slice(0, 4).map((post) => <ArticleCard key={post.slug} post={post} />)}</div>
        <aside><h2 className="text-3xl font-bold tracking-tight text-navy">Explore a topic</h2><div className="mt-6 divide-y divide-line border-y border-line">{topics.map(([topic, description]) => <Link key={topic} href={`/articles#${topic.toLowerCase().replaceAll(" ", "-")}`} className="block py-5"><h3 className="font-bold text-navy">{topic} <span aria-hidden>→</span></h3><p className="mt-1 text-sm leading-6 text-blue">{description}</p></Link>)}</div></aside>
      </section>
      <section className="mx-auto max-w-6xl px-5 sm:px-8"><NewsletterForm /></section>
    </>
  );
}
