import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";

const About = dynamic(() =>
  import("@/components/landing/About").then((mod) => ({ default: mod.About })),
);

const Experience = dynamic(() =>
  import("@/components/landing/Experience").then((mod) => ({
    default: mod.Experience,
  })),
);

const Gallery = dynamic(() =>
  import("@/components/landing/Gallery").then((mod) => ({
    default: mod.Gallery,
  })),
);

const Location = dynamic(() =>
  import("@/components/landing/Location").then((mod) => ({
    default: mod.Location,
  })),
);

const Contact = dynamic(() =>
  import("@/components/landing/Contact").then((mod) => ({
    default: mod.Contact,
  })),
);

function DeferredSectionFallback() {
  return <div className="min-h-px" aria-hidden />;
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Suspense fallback={<DeferredSectionFallback />}>
          <About />
        </Suspense>
        <Suspense fallback={<DeferredSectionFallback />}>
          <Experience />
        </Suspense>
        <Suspense fallback={<DeferredSectionFallback />}>
          <Gallery />
        </Suspense>
        <Suspense fallback={<DeferredSectionFallback />}>
          <Location />
        </Suspense>
        <Suspense fallback={<DeferredSectionFallback />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
