"use client";

import { useState } from "react";
import { MaterialIcon } from "@/components/MaterialIcon";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#why-kvr", label: "Why KVR" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-carbon bg-tertiary">
      <div className="mx-auto flex max-w-container items-center justify-between px-margin py-4 md:px-margin-md">
        <a
          href="#"
          className="font-display text-headline-sm font-bold uppercase tracking-wider text-on-tertiary"
        >
          KVR Electric
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-wide text-on-tertiary/80 transition-colors hover:text-secondary-container"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PHONE_HREF}
            className="font-mono text-xs font-bold uppercase tracking-wide text-secondary-container"
          >
            {PHONE}
          </a>
        </nav>

        <button
          type="button"
          className="text-on-tertiary md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MaterialIcon name={menuOpen ? "close" : "menu"} />
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={cn(
          "border-t border-white/10 bg-tertiary md:hidden",
          menuOpen ? "block" : "hidden"
        )}
        aria-label="Mobile"
      >
        <ul className="flex flex-col">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="border-b border-white/10">
              <a
                href={link.href}
                className="block px-margin py-4 font-mono text-sm uppercase tracking-wide text-on-tertiary"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={PHONE_HREF}
              className="block px-margin py-4 font-mono text-sm font-bold uppercase tracking-wide text-secondary-container"
            >
              Call {PHONE}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
