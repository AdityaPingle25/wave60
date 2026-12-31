import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wave60 — Staggered X Launch Distribution for AI & SaaS",
  description:
    "Coordinate vetted AI & SaaS builders to test your product and quote-tweet your launch across a controlled 2-to-4 hour window. 100% draft approval. Zero bots.",
  openGraph: {
    title: "Wave60 — Engineered Launch Waves on X",
    description:
      "Staggered 2–4 hour builder launch waves on X with 24-hour draft approval and live-post verification.",
    siteName: "Wave60",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wave60 (@wavesixty) — X Launch Distribution Studio",
    description:
      "Coordinated builder quote-tweet waves across a 2–4 hour window.",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#07080A] text-[#F4F6F8] antialiased">
        {children}
      </body>
    </html>
  );
}
