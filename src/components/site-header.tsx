"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo, Mark } from "@/components/brand/marks";
import type { ProductSlug } from "@/data/ecosystem";

const links: { href: string; label: string; product?: ProductSlug }[] = [
  { href: "/alma", label: "ALMA", product: "alma" },
  { href: "/elma", label: "ELMA", product: "elma" },
  { href: "/aetheris", label: "Aetheris", product: "aetheris" },
  { href: "/evidence", label: "Evidence" },
  { href: "/accessibility", label: "Sign language" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="site-header">
      <div className="shell bar">
        <Link href="/" aria-label="Rieraa, home" className="logo -ml-1 rounded-sm p-1" onClick={() => setOpen(false)}>
          <Logo height={30} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              data-nav={link.product}
              className="nav-link"
            >
              {link.product ? <Mark name={link.product} size={20} /> : null}
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="icon-btn lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <div id="mobile-nav" className="mobile-nav lg:hidden" data-open={open}>
        <div>
          <nav aria-label="Primary, mobile" className="shell pb-3">
            <Link href="/" aria-current={isActive("/") ? "page" : undefined} onClick={() => setOpen(false)}>
              <Mark name="rieraa" size={26} />
              Hub
            </Link>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.product ? <Mark name={link.product} size={26} /> : <span className="w-[26px]" aria-hidden="true" />}
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
