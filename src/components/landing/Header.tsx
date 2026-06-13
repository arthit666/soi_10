import Link from "next/link";
import { navLinks } from "@/lib/site";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-warm-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-[family-name:var(--font-cormorant)] text-xl font-semibold tracking-wide text-foreground">
            SOi 10
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted">
            GuestHouse
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-accent-deep"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full bg-accent-deep px-5 py-2 text-sm font-medium text-warm-white transition-opacity hover:opacity-90"
        >
          Book a Stay
        </a>
      </div>
    </header>
  );
}
