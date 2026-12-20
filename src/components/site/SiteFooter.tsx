import { Link } from "@tanstack/react-router";

import { NAV_LINKS } from "./nav";
import { OrbitalMark } from "./OrbitalMark";

export function SiteFooter() {
  return (
    <footer className="border-t bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="max-w-md">
          <div className="flex items-center gap-2.5">
            <OrbitalMark />
            <span className="font-serif text-xl">Quantum Chemistry Notes</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            A personal learning project dedicated to understanding quantum chemistry through
            mathematical foundations, scientific explanations and visual learning.
          </p>
        </div>
        <nav aria-label="Footer" className="md:justify-self-end">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
            Explore
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-foreground/80 transition-colors hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Quantum Chemistry Notes</p>
          <p>Built for learning, understanding and exploring the quantum world.</p>
        </div>
      </div>
    </footer>
  );
}
