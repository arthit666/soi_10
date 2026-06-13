import { experiences } from "@/lib/site";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

const highlights = [
  ["Strength & conditioning gyms", "Expert coaches on the soi", "Train before breakfast"],
  ["Authentic Muay Thai camps", "All levels welcome", "Thailand's fight culture"],
  ["Air-conditioned rooms", "Slow island mornings", "Recover for tomorrow"],
];

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 bg-accent-soft/40 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-accent-deep">
            The Experience
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-4xl font-light leading-tight text-foreground sm:text-5xl">
            Train hard. Rest easy.
          </h2>
          <p className="mt-5 text-base leading-7 text-muted">
            Phuket&apos;s Soi Fitness is legendary among athletes. We keep you
            close to the action — and give you a peaceful place to come back to.
          </p>
        </div>

        <div className="relative mt-20 space-y-20 lg:mt-24 lg:space-y-28">
          <div
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-border lg:block"
            aria-hidden
          />

          {experiences.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <article
                key={item.title}
                className={`relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  isEven ? "" : "lg:[&>*:first-child]:order-2"
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border bg-warm-white">
                  <ResponsiveImage
                    src={item.image}
                    sizes="(max-width: 1024px) 100vw, 576px"
                    alt={item.alt}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>

                <div className="relative lg:px-6">
                  <div
                    className={`absolute -top-6 hidden font-[family-name:var(--font-cormorant)] text-8xl font-light leading-none text-accent/15 lg:block ${
                      isEven ? "right-6" : "left-6"
                    }`}
                    aria-hidden
                  >
                    0{index + 1}
                  </div>

                  <div
                    className={`relative rounded-sm border border-border bg-warm-white p-8 lg:p-10 ${
                      isEven ? "lg:mr-8" : "lg:ml-8"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-xs font-medium text-accent-deep">
                        0{index + 1}
                      </span>
                      <span className="h-px flex-1 bg-border" />
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-cormorant)] text-3xl font-medium text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-base leading-7 text-muted">
                      {item.description}
                    </p>

                    <ul className="mt-6 space-y-2">
                      {highlights[index].map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-3 text-sm text-foreground"
                        >
                          <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`absolute top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-accent bg-warm-white lg:block ${
                      isEven ? "-right-[1.625rem]" : "-left-[1.625rem]"
                    }`}
                    aria-hidden
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
