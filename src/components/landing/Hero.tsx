import { siteConfig } from "@/lib/site";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

const heroSrcSet =
  "/images/hero-480w.webp 480w, /images/hero-640w.webp 640w, /images/hero.webp 960w";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden">
      <ResponsiveImage
        src="/images/hero.webp"
        srcSet={heroSrcSet}
        sizes="100vw"
        alt="Comfortable guest room at SOi 10 GuestHouse, Phuket"
        fetchPriority="high"
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-overlay/50" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-6 pb-20 pt-32 lg:px-8 lg:pb-28">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-warm-white/80">
          Phuket · Soi Fitness
        </p>
        <h1 className="max-w-3xl font-[family-name:var(--font-cormorant)] text-5xl font-light leading-[1.1] text-warm-white sm:text-6xl lg:text-7xl">
          {siteConfig.name}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-warm-white/90 sm:text-xl">
          {siteConfig.tagline} — a relaxed home base for athletes, fighters, and
          anyone who travels to move.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#experience"
            className="rounded-full bg-warm-white px-7 py-3 text-sm font-medium text-accent-deep transition-opacity hover:opacity-90"
          >
            Explore the Experience
          </a>
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-warm-white/60 px-7 py-3 text-sm font-medium text-warm-white transition-colors hover:bg-warm-white/10"
          >
            View on Maps
          </a>
        </div>
      </div>
    </section>
  );
}
