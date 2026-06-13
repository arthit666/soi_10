import { MapEmbed } from "@/components/landing/MapEmbedLoader";
import { siteConfig } from "@/lib/site";

export function Location() {
  return (
    <section id="location" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-accent-deep">
              Location
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-4xl font-light leading-tight text-foreground sm:text-5xl">
              On Soi Fitness, in the heart of it all
            </h2>
            <p className="mt-6 text-base leading-7 text-muted">
              Find us on {siteConfig.location.area} — {siteConfig.location.city}
              &apos;s famous training strip. Gyms, Muay Thai camps, healthy
              cafes, and everything an active traveler needs, all within walking
              distance.
            </p>

            <address className="mt-8 not-italic">
              <p className="font-medium text-foreground">{siteConfig.name}</p>
              <p className="mt-1 text-muted">
                {siteConfig.location.area}, {siteConfig.location.city},{" "}
                {siteConfig.location.country}
              </p>
            </address>

            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-accent-deep px-7 py-3 text-sm font-medium text-warm-white transition-opacity hover:opacity-90"
            >
              Open in Google Maps
            </a>
          </div>

          <div className="overflow-hidden rounded-sm border border-border">
            <MapEmbed />
          </div>
        </div>
      </div>
    </section>
  );
}
