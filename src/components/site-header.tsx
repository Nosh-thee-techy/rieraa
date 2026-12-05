"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Hub" },
  { href: "/alma", label: "ALMA" },
  { href: "/elma", label: "ELMA" },
  { href: "/aetheris", label: "Aetheris" },
  { href: "/evidence", label: "Evidence" },
  { href: "/accessibility", label: "Sign language" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Link href="/" className="font-serif text-lg text-ink no-underline">
          ALMA <span className="text-muted">/</span> ELMA <span className="text-muted">/</span> Aetheris
        </Link>
        <nav aria-label="Primary" className="flex gap-1 overflow-x-auto">
          {links.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`px-2.5 py-1.5 text-sm no-underline ${
                  active ? "bg-ink text-paper" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
