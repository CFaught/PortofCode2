export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const action = process.env.NEXT_PUBLIC_NEWSLETTER_ACTION ?? "#";
  return (
    <section className={compact ? "rounded-xl bg-navy p-6 text-white" : "rounded-2xl bg-navy px-6 py-10 text-white sm:px-10"}>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber">The weekly dispatch</p>
      <h2 className="mt-3 text-2xl font-bold tracking-tight">One practical step toward digital independence each week.</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200">Self-hosting guides, subscription replacements, and useful local AI tips. No noise.</p>
      <form action={action} method="post" className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row">
        <label htmlFor={compact ? "email-compact" : "email"} className="sr-only">Email address</label>
        <input id={compact ? "email-compact" : "email"} name="email" type="email" required placeholder="you@example.com" className="min-w-0 flex-1 rounded-lg border border-white/20 bg-white px-4 py-3 text-sm text-ink outline-none ring-amber focus:ring-2" />
        <button type="submit" className="rounded-lg bg-amber px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-[#d9a044]">Subscribe</button>
      </form>
    </section>
  );
}
