import Link from "next/link";

const links = [
  ["Home", "/"],
  ["Start Here", "/start-here"],
  ["Articles", "/articles"],
  ["About", "/about"],
];

export function Header() {
  return (
    <header className="border-b border-line bg-canvas/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="text-lg font-bold tracking-tight text-navy" aria-label="Port of Code home">
          <span className="mr-2 text-amber">&gt;_</span>Port of Code
        </Link>
        <nav aria-label="Primary navigation">
          <ul className="flex gap-4 text-sm font-medium text-ink sm:gap-7">
            {links.map(([label, href]) => (
              <li key={href}><Link href={href} className="transition-colors hover:text-blue">{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
