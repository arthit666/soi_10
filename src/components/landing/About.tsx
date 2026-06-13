import { amenities, siteConfig } from "@/lib/site";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

const aboutSrcSet =
  "/images/about-480w.webp 480w, /images/about.webp 560w";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-warm-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-sm lg:max-w-lg">
          <ResponsiveImage
            src="/images/about.webp"
            srcSet={aboutSrcSet}
            sizes="(max-width: 1024px) 100vw, 512px"
            alt="Relaxing in a hammock at SOi 10 GuestHouse outdoor garden"
            width={560}
            height={375}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-accent-deep">
            Welcome
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-4xl font-light leading-tight text-foreground sm:text-5xl">
            Your calm corner on Phuket&apos;s fitness street
          </h2>
          <p className="mt-6 text-base leading-7 text-muted">
            {siteConfig.description}
          </p>
          <p className="mt-4 text-base leading-7 text-muted">
            Nestled on {siteConfig.location.area} in {siteConfig.location.city},
            SOi 10 is where training days meet slow evenings — fresh air, soft
            linens, and the quiet you need after a hard session.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {amenities.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-foreground"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
