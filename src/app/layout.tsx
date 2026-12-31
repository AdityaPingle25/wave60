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
import "./globals.css";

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
    <html lang="en">
      <body className="min-h-screen bg-[#07080A] text-[#F4F6F8] antialiased">
        {children}
      </body>
    </html>
  );
}
