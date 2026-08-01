import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";

export function ArticleCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className={featured ? "rounded-2xl border border-line bg-white p-7 shadow-soft sm:p-10" : "border-t border-line py-7"}>
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue">
        <span className="text-amber">{post.category}</span><span aria-hidden>·</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time><span aria-hidden>·</span><span>{post.readingTime}</span>
      </div>
      <h3 className={`${featured ? "mt-4 text-3xl sm:text-4xl" : "mt-3 text-xl sm:text-2xl"} font-bold tracking-tight text-navy`}>
        <Link href={`/articles/${post.slug}`} className="hover:text-blue">{post.title}</Link>
      </h3>
      <p className="mt-3 max-w-2xl leading-7 text-blue">{post.description}</p>
      <Link href={`/articles/${post.slug}`} className="mt-5 inline-block text-sm font-bold text-navy">Read article <span aria-hidden>→</span></Link>
    </article>
  );
}
