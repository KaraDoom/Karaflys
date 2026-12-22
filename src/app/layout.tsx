import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { AnalyticsHead, AnalyticsNoScript } from "@/components/Analytics";
import { AttributionCapture } from "@/components/AttributionCapture";
import { CallPopup } from "@/components/CallPopup";
import { ConsentBanner } from "@/components/Consent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HideOnLanding } from "@/components/HideOnLanding";
import { StickyCallBar } from "@/components/StickyCallBar";
import { site } from "@/lib/site";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Karaflys | Cruises, International Flights & Vacation Packages",
    template: "%s | Karaflys",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f3d37",
  width: "device-width",
  initialScale: 1,
};

// Structured data limited to business facts the owner has confirmed.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.name,
  url: site.url,
  telephone: site.phoneE164,
  email: site.email,
  areaServed: { "@type": "Country", name: "United States" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phoneE164,
    contactType: "reservations",
    areaServed: "US",
    availableLanguage: "English",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <AnalyticsHead />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <AnalyticsNoScript />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-teal-900 focus:px-5 focus:py-3 focus:text-cream-50"
        >
          Skip to content
        </a>
        <AttributionCapture />
        <HideOnLanding>
          <Header />
        </HideOnLanding>
        <main id="main">{children}</main>
        <HideOnLanding>
          <Footer />
          <StickyCallBar />
          <CallPopup />
        </HideOnLanding>
        <ConsentBanner />
      </body>
    </html>
  );
}
