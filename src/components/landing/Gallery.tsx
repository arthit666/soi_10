import { galleryImages } from "@/lib/site";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-warm-white py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-accent-deep">
              Gallery
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-4xl font-light text-foreground sm:text-5xl">
              A look inside
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted">
            Simple spaces, natural light, and the easy comfort of a place that
            feels like home.
          </p>
        </div>

        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryImages.map((image) => (
            <div
              key={image.src}
              className="mb-4 break-inside-avoid overflow-hidden rounded-sm"
            >
              <ResponsiveImage
                src={image.src}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px"
                alt={image.alt}
                width={640}
                height={480}
                className="h-auto w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
