import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-obsidian text-ivory border-t rule-dark">
      <div className="editorial-container py-[clamp(4rem,8vw,6.5rem)]">
        <div className="editorial-grid gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <p className="type-nav tracking-[0.22em] text-ivory mb-4">
              ATELIER FORME
            </p>
            <p className="type-quote text-stone max-w-[18ch]">
              Form follows feeling.
            </p>
          </div>

          <div className="col-span-2 md:col-span-2 lg:col-span-2">
            <p className="type-label text-stone mb-5">Index</p>
            <ul className="space-y-3">
              {[
                { label: "Selected Works", href: "/#works" },
                { label: "Philosophy", href: "/#philosophy" },
                { label: "Materiality", href: "/#materials" },
                { label: "The Studio", href: "/#studio" },
                { label: "Services", href: "/#services" },
                { label: "Contact", href: "/#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="type-body text-sm text-ivory/85 hover:text-ivory transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-4 md:col-span-3 lg:col-span-3 min-w-0">
            <p className="type-label text-stone mb-5">Practice Base</p>
            <address className="not-italic space-y-2 type-body text-sm text-ivory/85">
              <p>Hyderabad, Telangana</p>
              <p>India</p>
              <p className="text-stone pt-2 whitespace-nowrap">
                studio@atelierforme.concept
              </p>
            </address>
          </div>

          <div className="col-span-4 md:col-span-3 lg:col-span-3">
            <p className="type-label text-stone mb-5 flex items-center gap-2.5">
              <span
                className="inline-block shrink-0 grow-0 bg-sage"
                style={{ width: "6px", height: "6px" }}
                aria-hidden="true"
              />
              <span>Conceptual Portfolio</span>
            </p>
            <p className="type-body text-sm text-stone leading-relaxed">
              Atelier Forme and all three residences featured on this website
              are fictional conceptual studies created to demonstrate
              architectural web design and engineering craft — not completed
              client commissions.
            </p>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t rule-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="type-label text-stone">
            © 2026 ATELIER FORME · CONCEPTUAL SHOWCASE
          </p>
          <a
            href="#top"
            className="type-label text-ivory/85 hover:text-ivory transition-colors inline-flex items-center gap-2 min-h-[44px] sm:min-h-0"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
