"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site";

function MapPinIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-7 w-7 text-warm-white"
      fill="currentColor"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
    </svg>
  );
}

export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);

  if (!loaded) {
    return (
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="group flex aspect-square w-full min-h-[320px] flex-col items-center justify-center gap-4 rounded-sm border border-border bg-accent-soft/60 p-8 text-center transition-colors hover:bg-accent-soft sm:aspect-[4/3]"
        aria-label="Load interactive Google Map for SOi 10 GuestHouse"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-deep">
          <MapPinIcon />
        </span>
        <span className="font-[family-name:var(--font-cormorant)] text-2xl text-foreground">
          View our location
        </span>
        <span className="max-w-xs text-sm leading-6 text-foreground/80">
          Tap to load the interactive map. Google Maps content loads only when
          you choose.
        </span>
      </button>
    );
  }

  return (
    <iframe
      title="SOi 10 GuestHouse location on Google Maps"
      src={siteConfig.mapsEmbedUrl}
      className="aspect-square w-full min-h-[320px] border-0 sm:aspect-[4/3]"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
