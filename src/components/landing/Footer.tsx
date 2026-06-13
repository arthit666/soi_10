import { navLinks, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-warm-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:flex-row lg:justify-between lg:px-8">
        <div>
          <p className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-foreground">
            SOi 10 GuestHouse
          </p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
            Rest. Train. Recover. — on Soi Fitness, Phuket.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-accent-deep"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors hover:text-accent-deep"
          >
            Google Maps
          </a>
        </nav>
      </div>

      <div className="border-t border-border px-6 py-6 lg:px-8">
        <p className="mx-auto max-w-6xl text-center text-xs text-muted">
          © {new Date().getFullYear()} {siteConfig.name}. {siteConfig.location.city},{" "}
          {siteConfig.location.country}.
        </p>
      </div>
    </footer>
  );
}
