import { siteConfig } from "@/lib/site";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-warm-white py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-accent-deep">
              Contact
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-4xl font-light leading-tight text-foreground sm:text-5xl">
              Book your stay via WhatsApp
            </h2>
            <p className="mt-6 text-base leading-7 text-muted">
              Looking for a comfortable place to stay in Phuket? Scan the QR
              code or message us on WhatsApp to check availability, ask about
              rooms, or plan your visit.
            </p>

            <dl className="mt-10 space-y-5">
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted">
                  Location
                </dt>
                <dd className="mt-1 text-foreground">
                  {siteConfig.location.area}, {siteConfig.location.city},{" "}
                  {siteConfig.location.country}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-accent-deep transition-opacity hover:opacity-80"
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col items-center">
            <div className="rounded-sm border border-border bg-background p-6 lg:p-8">
              <ResponsiveImage
                src="/images/contact.webp"
                sizes="288px"
                alt="WhatsApp QR code to contact SOi 10 GuestHouse"
                width={288}
                height={288}
                className="h-auto w-64 max-w-full object-contain lg:w-72"
              />
            </div>
            <p className="mt-5 text-center text-sm text-muted">
              Scan with your phone camera to open WhatsApp
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
