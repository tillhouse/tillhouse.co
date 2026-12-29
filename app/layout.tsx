import type { Metadata } from "next";
import { Inter, Press_Start_2P } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { EightBitProvider } from "@/components/EightBitProvider";
import { VerdancyClientProvider } from "@/components/VerdancyClientProvider";
import { SITE_URL } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jeremy Tillman",
  url: SITE_URL,
  jobTitle: "Product Executive",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New York",
    addressRegion: "NY",
    addressCountry: "US",
  },
  sameAs: [
    "https://www.linkedin.com/in/jrtillman/",
    "https://github.com/tillhouse",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Jeremy Tillman | Product executive who also builds",
  description:
    "Head of Product at Analog and former President of Ghostery. I advise founders and product leaders, and I build first versions of new products myself.",
  keywords: [
    "product leadership",
    "product advisor",
    "product coaching",
    "software prototypes",
    "startup advisor",
    "product management",
  ],
  authors: [{ name: "Jeremy Tillman" }],
  icons: {
    icon: "/images/logos/Logo Files/Favicons/Favicon -Rocket_Transparent.png",
    apple: "/images/logos/Logo Files/Favicons/Favicon -Rocket_Transparent.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${pressStart.variable}`}>
      <body className="font-sans antialiased">
        <VerdancyClientProvider>
          <EightBitProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-medium focus:text-accent"
            >
              Skip to content
            </a>
            <Nav />
            <main id="main" tabIndex={-1} className="min-h-screen outline-none">{children}</main>
            <Footer />
          </EightBitProvider>
        </VerdancyClientProvider>
        <Analytics />
        <SpeedInsights />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />
      </body>
    </html>
  );
}

