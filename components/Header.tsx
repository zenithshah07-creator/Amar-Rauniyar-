"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { navLinks, site } from "@/content/site";

export default function Header() {
  const pathname = usePathname();
  // The menu is open only for the route it was opened on, so navigating
  // closes it without needing an effect.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;

  // Escape closes the menu.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenedAt(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="shell flex items-center justify-between gap-6 py-4">
        <Link
          href="/"
          className="font-display text-base uppercase tracking-[0.18em] text-ink transition-colors hover:text-brand sm:text-lg"
        >
          {site.name}
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={
                isActive(link.href)
                  ? "text-brand underline decoration-2 underline-offset-[6px]"
                  : "text-muted transition-colors hover:text-ink"
              }
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-dark">
            Contact me
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpenedAt(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-brand hover:text-brand md:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-line bg-canvas md:hidden"
        >
          <nav
            className="shell flex flex-col gap-1 py-4"
            aria-label="Primary mobile"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={
                  isActive(link.href)
                    ? "rounded-xl bg-sage/70 px-4 py-3 text-brand"
                    : "rounded-xl px-4 py-3 text-ink transition-colors hover:bg-sage/50"
                }
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="btn btn-dark mt-2 w-full">
              Contact me
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
