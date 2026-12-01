import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/data/apartments";
import { Analytics } from "@vercel/analytics/next";

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  style: "normal",
  display: "swap",
});

const jetbrains = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  style: "normal",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://apartogaraity.com.ar";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${SITE_CONFIG.brandName}`,
    default: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.brandTagline}`,
  },
  description: SITE_CONFIG.hero.subtitle,
  openGraph: {
    title: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.brandTagline}`,
    description: SITE_CONFIG.hero.subtitle,
    locale: "es_AR",
    type: "website",
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: "/images/hero/hero_16x9.jpg",
        width: 1024,
        height: 576,
        alt: SITE_CONFIG.hero.featuredCaption,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.brandTagline}`,
    description: SITE_CONFIG.hero.subtitle,
    images: ["/images/hero/hero_16x9.jpg"],
  },
};

const LODGING_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: SITE_CONFIG.brandName,
  description: SITE_CONFIG.catalogSubtitle,
  url: SITE_URL,
  telephone: `+${SITE_CONFIG.whatsappNumber}`,
  email: SITE_CONFIG.emailDisplay,
  image: `${SITE_URL}/images/hero/hero_16x9.jpg`,
  checkinTime: "14:00",
  checkoutTime: "10:00",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Millán Medina 7410, Puerto Boca",
    addressLocality: "Goya",
    addressRegion: "Corrientes",
    addressCountry: "AR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE_CONFIG.complexCoords.lat,
    longitude: SITE_CONFIG.complexCoords.lng,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: SITE_CONFIG.googleRating,
    reviewCount: SITE_CONFIG.googleReviewsCount,
    bestRating: "5",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-[100dvh] flex flex-col bg-[#F9F8F4] text-[#141512] antialiased selection:bg-[#B0A008]/20"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LODGING_JSON_LD) }}
        />
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#121310] focus:text-white focus:text-xs focus:font-semibold"
        >
          Saltar al contenido principal
        </a>
        <Navbar />
        <div className="flex-1 flex flex-col">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
