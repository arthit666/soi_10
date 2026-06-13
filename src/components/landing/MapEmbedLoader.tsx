"use client";

import dynamic from "next/dynamic";

export const MapEmbed = dynamic(
  () =>
    import("@/components/landing/MapEmbed").then((mod) => ({
      default: mod.MapEmbed,
    })),
  {
    ssr: false,
    loading: () => (
      <div
        className="aspect-square w-full min-h-[320px] bg-accent-soft/40 sm:aspect-[4/3]"
        aria-hidden
      />
    ),
  },
);
