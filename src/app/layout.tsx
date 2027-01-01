import type { Metadata, Viewport } from "next";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import { FAQ_ITEMS } from "@/lib/data";
import "./globals.css";

const SITE_URL = "https://wave60-nu.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Wave60 — Staggered X Launch Distribution for AI & SaaS Startups",
    template: "%s | Wave60",
  },
  description:
    "Get a free 5-creator launch lineup. Wave60 coordinates vetted AI & SaaS builders on X (Twitter) to test your product and quote-tweet your launch across a 2-to-4 hour window. Starting at $450 with 24h draft approval.",
  keywords: [
    "X launch agency",
    "Twitter creator launch marketing",
    "AI startup launch distribution",
    "SaaS launch X quote tweets",
    "Product Hunt X launch wave",
    "vetted tech creators X",
    "Wave60",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    title: "Wave60 — Vetted X Launch Distribution for AI & SaaS",
    description:
      "Get a free 5-creator launch lineup. Staggered 2–4 hour builder quote-tweet waves on X with 24h draft approval and zero bot accounts.",
    url: SITE_URL,
    siteName: "Wave60",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Wave60 Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wave60 (@wavesixty) — X Launch Distribution Studio",
    description:
      "Coordinated AI & SaaS builder quote-tweet waves across a 2–4 hour window. 100% draft approval.",
    images: ["/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Wave60 X Launch Distribution",
  alternateName: "Wave60 (@wavesixty)",
  url: SITE_URL,
  description:
    "Vetted X (Twitter) creator launch distribution studio for AI, SaaS, and DevTools startups. Builders test your product beforehand and quote-tweet your announcement across a staggered 2-to-4 hour window with 24-hour pre-launch draft approval.",
  serviceType: "X (Twitter) Product Launch Distribution",
  areaServed: "Worldwide",
  provider: {
    "@type": "Organization",
    name: "Wave60 Studio",
    url: SITE_URL,
    email: "wave60.launch@gmail.com",
    sameAs: ["https://cal.com/wave60/15min"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Wave60 Launch Packages",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Indie Starter",
        price: "450",
        priceCurrency: "USD",
        description:
          "5 vetted micro-builders (3k–15k followers), staggered 2-hour quote-tweet wave, 24h draft approval sheet, and standby replacement buffer.",
      },
      {
        "@type": "Offer",
        name: "Growth Wave",
        price: "950",
        priceCurrency: "USD",
        description:
          "8 vetted micro-builders + 1 high-reach AI creator (20k+ followers), staggered 3-hour wave, launch hook & copy polish, and 24h draft approval sheet.",
      },
      {
        "@type": "Offer",
        name: "Scale Blitz",
        price: "1850",
        priceCurrency: "USD",
        description:
          "12 vetted micro-builders + 2 high-reach AI creators, staggered 4-hour timeline takeover, custom screen-recorded product demo post, and priority live report.",
      },
    ],
  },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#09090B] text-[#FAFAFA] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
