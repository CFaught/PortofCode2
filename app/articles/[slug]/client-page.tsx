"use client";

import { TinaMarkdown, type Components, type TinaMarkdownContent } from "tinacms/dist/rich-text";
import { useTina } from "tinacms/dist/react";
import { Tip } from "@/components/mdx-components";
import type { PostQuery } from "@/tina/__generated__/types";

type ArticleClientProps = {
  data: PostQuery;
  query: string;
  variables: { relativePath: string };
  readingTime: string;
};

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

const richTextComponents: Components<{
  Tip: { children: TinaMarkdownContent };
}> = {
  Tip: ({ children }) => (
    <Tip><TinaMarkdown content={children} components={richTextComponents} /></Tip>
  ),
  a: (props: { url: string; children: React.JSX.Element } | undefined) =>
    props ? <a href={props.url} rel="noreferrer">{props.children}</a> : <></>,
  img: (props: { url: string; alt?: string; caption?: string } | undefined) => props ? (
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={props.url} alt={props.alt || ""} />
        {props.caption && <figcaption>{props.caption}</figcaption>}
      </figure>
    ) : <></>,
  code_block: (props: { lang?: string; value: string } | undefined) => props ? (
      <pre data-language={props.lang}><code className={props.lang ? `language-${props.lang}` : undefined}>{props.value}</code></pre>
    ) : <></>,
};

export function ArticleClient(props: ArticleClientProps) {
  const { data } = useTina({ data: props.data, query: props.query, variables: props.variables });
  const post = data.post;

  return (
    <article className="mx-auto max-w-[750px] px-5 py-16 sm:px-6 sm:py-24">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber">{post.category}</p>
        <h1 className="mt-4 text-4xl font-bold tracking-[-0.03em] text-navy sm:text-6xl">{post.title}</h1>
        <p className="mt-6 text-xl leading-8 text-blue">{post.description}</p>
        <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-sm text-blue">
          <time dateTime={post.date}>{formatDate(post.date)}</time><span>·</span><span>{props.readingTime}</span>
          {post.updated && <><span>·</span><span>Updated {formatDate(post.updated)}</span></>}
        </div>
      </header>
      <div className="prose prose-slate mt-12 max-w-none prose-headings:scroll-mt-8 prose-headings:text-navy prose-a:text-navy prose-blockquote:border-amber prose-blockquote:text-blue prose-img:rounded-xl prose-table:text-sm">
        <TinaMarkdown content={post.body} components={richTextComponents} />
      </div>
    </article>
  );
}
