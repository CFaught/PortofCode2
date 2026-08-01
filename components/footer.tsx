import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-sm sm:grid-cols-2 sm:px-8">
        <div>
          <p className="font-bold text-navy">Port of Code</p>
          <p className="mt-2 max-w-sm text-blue">Practical technology for people who want more control over their digital lives.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 sm:justify-end">
          <Link href="/articles#self-hosting">Self-Hosting</Link>
          <Link href="/articles#local-ai">Local AI</Link>
          <Link href="/articles#hardware">Hardware</Link>
          <Link href="/rss.xml">RSS</Link>
        </div>
        <p className="text-xs text-blue sm:col-span-2">© {new Date().getFullYear()} Port of Code. Built to be fast, useful, and yours.</p>
      </div>
    </footer>
  );
}
