"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

const NAV_LINKS = [
  { label: "Works", href: "/#works" },
  { label: "Philosophy", href: "/#philosophy" },
  { label: "Approach", href: "/#materials" },
  { label: "Studio", href: "/#studio" },
  { label: "Services", href: "/#services" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          scrolled
            ? "bg-obsidian border-b rule-dark text-ivory"
            : "bg-transparent border-b border-transparent text-ivory"
        }`}
      >
        <div className="editorial-container flex h-[64px] md:h-[76px] items-center justify-between gap-6">
          <Link
            href="/"
            className="type-nav tracking-[0.2em] whitespace-nowrap min-h-[44px] inline-flex items-center"
          >
            ATELIER FORME
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative type-nav text-ivory/85 transition-colors duration-300 hover:text-ivory py-1"
              >
                {item.label}
                <span
                  className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ivory transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <Link
              href="/#contact"
              className="hidden sm:inline-flex items-center min-h-[44px] type-nav text-ivory group relative"
            >
              <span className="border-b border-ivory/45 pb-1 transition-colors duration-300 [@media(hover:hover)]:group-hover:border-ivory">
                Inquire
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-end type-nav text-ivory cursor-pointer"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.4, ease: ARCHITECTURAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian text-ivory editorial-container py-5"
            style={{
              paddingTop: "max(1.25rem, env(safe-area-inset-top))",
              paddingBottom: "max(1.75rem, env(safe-area-inset-bottom))",
            }}
          >
            <div className="flex h-[56px] items-center justify-between border-b rule-dark">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="type-nav tracking-[0.2em]"
              >
                ATELIER FORME
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-end type-nav text-ivory cursor-pointer"
              >
                Close
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto py-10">
              <ul className="space-y-4">
                {[...NAV_LINKS, { label: "Inquire", href: "/#contact" }].map(
                  (item, idx) => (
                    <li
                      key={item.href}
                      className="border-b rule-dark pb-4 flex items-baseline justify-between"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="type-display text-ivory transition-colors hover:text-stone"
                      >
                        {item.label}
                      </Link>
                      <span className="type-label text-stone">
                        0{idx + 1}
                      </span>
                    </li>
                  )
                )}
              </ul>
            </nav>

            <div className="border-t rule-dark pt-5 flex flex-col gap-2">
              <p className="type-label text-stone">
                HYD · INDIA / INTERNATIONAL PRACTICE
              </p>
              <p className="type-body text-stone text-sm">
                Conceptual architecture &amp; interiors portfolio showcase.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
