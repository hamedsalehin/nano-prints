import type { Metadata, Viewport } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { ClientBody } from "./ClientBody";
import Script from "next/script";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
  adjustFontFallback: false,
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
  display: "swap",
  adjustFontFallback: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ff2d78",
};

export const metadata: Metadata = {
  title: "Nano Signs | Custom Business Signs, Banners & Neon Signs FL",
  description:
    "Fort Lauderdale & Oakland Park's premier print and sign company: custom business signs, vinyl banner printing, LED displays & neon signs. Call (305) 967-1005.",
  icons: {
    icon: "/images/nano logo O.png",
    apple: "/images/nano logo O.png",
  },
  metadataBase: new URL("https://nano-signs.com"),
  alternates: {
    canonical: "https://nano-signs.com/",
    languages: {
      en: "https://nano-signs.com/",
      es: "https://nano-signs.com/es",
      "x-default": "https://nano-signs.com/",
    },
  },
  openGraph: {
    title: "Nano Signs | Custom Business Signs, Banners & Neon Signs FL",
    description:
      "Fort Lauderdale & Oakland Park's premier print and sign company: custom business storefront signs, vinyl banner printing, LED displays & neon signs. Call (305) 967-1005.",
    url: "https://nano-signs.com/",
    type: "website",
    siteName: "Nano Signs",
    images: [
      {
        url: "https://nano-signs.com/images/nano%20logo%20complete.png",
        width: 1200,
        height: 630,
        alt: "Nano Signs — Custom Business Signs & Printing in Fort Lauderdale FL",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nano Signs | Custom Business Signs, Banners & Neon Signs FL",
    description: "Fort Lauderdale & Oakland Park's premier print & sign company. Custom business storefront signs, banner printing, LED displays & neon signs. Call (305) 967-1005.",
    images: [
      "https://nano-signs.com/images/nano%20logo%20complete.png",
    ],
  },
  verification: {
    other: {
      "msvalidate.01": "c4922da6ab454f97bab83b29ef869898",
    },
  },
};


type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default async function RootLayout({
  children,
}: RootLayoutProps) {
  const headerList = await headers();
  const locale = headerList.get("x-locale") || "en";

  return (
    <html lang={locale} className={openSans.variable + " " + poppins.variable}>
      <head>
        {/* Guard against third-party ad-blocker / Safari ITP readonly property errors before analytics execute */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (typeof window !== "undefined") {
                  window.addEventListener("error", function(e) {
                    if (e && e.message && (
                      e.message.indexOf("readonly property") !== -1 ||
                      e.message.indexOf("read only property") !== -1 ||
                      (e.filename && (e.filename.indexOf("fbevents") !== -1 || e.filename.indexOf("clarity") !== -1))
                    )) {
                      e.preventDefault && e.preventDefault();
                      e.stopPropagation && e.stopPropagation();
                      return true;
                    }
                  }, true);
                }
              } catch(err) {}
            `,
          }}
        />
        {/* Google Analytics dataLayer stub — no network, runs before GA script loads */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                window.dataLayer = window.dataLayer || [];
                function gtag(){try{dataLayer.push(arguments);}catch(e){}}
                gtag('js', new Date());
                gtag('config', 'G-8N8L6WV8RE');
              } catch(e) {}
            `,
          }}
        />
        {/* Local Business Schema Markup — validated against schema.org/LocalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://nano-signs.com/#localbusiness",
              "name": "Nano Signs",
              "alternateName": "Nano Signs & Custom Print Shop",
              "description": "Fort Lauderdale's premier custom sign shop and commercial print shop. We specialize in custom business signs, banners, LED displays, neon signs, vehicle wraps, channel letters, and marketing materials in Fort Lauderdale FL.",
              "url": "https://nano-signs.com",
              "telephone": "305-967-1005",
              "email": "info@nano-signs.com",
              "image": "https://nano-signs.com/images/nano%20logo%20complete.png",
              "logo": {
                "@type": "ImageObject",
                "url": "https://nano-signs.com/images/nano%20logo%20complete.png"
              },
              "priceRange": "$$",
              "currenciesAccepted": "USD",
              "paymentAccepted": "Cash, Credit Card, Check",
              "naics": "541890",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "4567 Powerline Rd",
                "addressLocality": "Fort Lauderdale",
                "addressRegion": "FL",
                "postalCode": "33309",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 26.1835062,
                "longitude": -80.1554943
              },
              "hasMap": "https://maps.google.com/?q=Nano+Signs+4567+Powerline+Rd+Fort+Lauderdale+FL+33309",
              "areaServed": [
                {"@type": "City", "name": "Fort Lauderdale", "addressRegion": "FL"},
                {"@type": "City", "name": "Oakland Park", "addressRegion": "FL"},
                {"@type": "City", "name": "Pompano Beach", "addressRegion": "FL"},
                {"@type": "City", "name": "Deerfield Beach", "addressRegion": "FL"},
                {"@type": "City", "name": "Hollywood", "addressRegion": "FL"},
                {"@type": "County", "name": "Broward County", "addressRegion": "FL"}
              ],
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
                  "opens": "10:00",
                  "closes": "19:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Sunday"],
                  "opens": "11:00",
                  "closes": "17:00"
                }
              ],
              "sameAs": [
                "https://facebook.com/signsnano",
                "https://nano-signs.com"
              ]
            })
          }}
        />
      </head>
      <ClientBody>{children}</ClientBody>
    </html>
  );
}
