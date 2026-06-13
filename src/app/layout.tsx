import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "500", "600"],
  display: "swap",
  preload: false,
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: `${siteConfig.name} | Phuket Guesthouse on Soi Fitness`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "SOi 10 GuestHouse",
    "Phuket guesthouse",
    "Soi Fitness accommodation",
    "Muay Thai Phuket stay",
    "fitness hotel Phuket",
    "training camp accommodation",
    "Phuket sport travel",
    "budget guesthouse Phuket",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "travel",
  formatDetection: {
    telephone: false,
  },
  themeColor: "#2d6fad",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Rest. Train. Recover.`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero.webp",
        width: 960,
        height: 720,
        alt: "Comfortable guest room at SOi 10 GuestHouse, Phuket",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Rest. Train. Recover.`,
    description: siteConfig.description,
    images: ["/images/hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en",
    },
    {
      "@type": "LodgingBusiness",
      "@id": `${siteConfig.url}/#lodging`,
      name: siteConfig.name,
      description: siteConfig.description,
      url: siteConfig.url,
      image: `${siteConfig.url}/images/hero.webp`,
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.location.area,
        addressLocality: siteConfig.location.city,
        addressCountry: "TH",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 7.8809561,
        longitude: 98.3923458,
      },
      hasMap: siteConfig.mapsUrl,
      amenityFeature: [
        {
          "@type": "LocationFeatureSpecification",
          name: "Air conditioning",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Free Wi-Fi",
          value: true,
        },
      ],
      priceRange: "$$",
      checkinTime: "14:00",
      checkoutTime: "11:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
