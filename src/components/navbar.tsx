"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Calendar } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_EDITORIAL, ScrollProgressBar } from "./motion-primitives";

const NAV_LINKS = [
  { label: "Formats", href: "/#launches" },
  { label: "How it works", href: "/#workflow" },
  { label: "For Creators", href: "/#for-creators" },
  { label: "Guides", href: "/guides" },
  { label: "Tracker", href: "/tracker" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between rounded-2xl border border-[#222226] bg-[#09090B]/85 px-4 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:px-6">
        {/* Left: Bigger Wave60 logo + bold wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Wave60 home"
        >
          <img
            src="/logo.png"
            alt="Wave60"
            className="h-9 w-9 rounded-lg border border-[#222226] object-cover transition-colors group-hover:border-[#06B6D4]"
          />
          <span className="font-display text-[21px] font-extrabold tracking-[-0.04em] text-[#FAFAFA] sm:text-[23px]">
            Wave60
          </span>
        </Link>

        {/* Center Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              (link.href === "/guides" && pathname === "/guides") ||
              (link.href === "/tracker" && pathname === "/tracker");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${
                  isActive
                    ? "bg-[#111114] text-[#06B6D4]"
                    : "text-[#A1A1AA] hover:bg-[#111114] hover:text-[#FAFAFA]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Pill CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/#free-lineup"
            className="group inline-flex h-10 items-center gap-1.5 rounded-full border border-[#222226] bg-[#111114] px-4 text-[13px] font-medium text-[#FAFAFA] transition-colors hover:border-[#06B6D4]/60"
          >
            See Who Your Buyers Follow
            <ArrowRight className="h-3.5 w-3.5 text-[#06B6D4] transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/#book-call"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#06B6D4] px-5 text-[13.5px] font-semibold text-[#09090B] shadow-[0_0_24px_rgba(6,182,212,0.25)] transition-colors hover:bg-[#22D3EE]"
          >
            <Calendar className="h-3.5 w-3.5" />
            Book a 15-Min Sync
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/#book-call"
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#06B6D4] px-3.5 text-[12.5px] font-semibold text-[#09090B]"
          >
            Book Sync
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#222226] bg-[#111114] text-[#FAFAFA]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl overflow-hidden rounded-b-full px-4">
        <ScrollProgressBar />
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[#222226] bg-[#09090B]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-[15px] font-medium text-[#A1A1AA] hover:bg-[#111114] hover:text-[#FAFAFA]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 flex flex-col gap-2 border-t border-[#222226] pt-3">
              <Link
                href="/#free-lineup"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#222226] bg-[#111114] text-sm font-medium text-[#FAFAFA]"
              >
                See Who Your Buyers Follow
                <ArrowRight className="h-3.5 w-3.5 text-[#06B6D4]" />
              </Link>
              <Link
                href="/#book-call"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#06B6D4] text-sm font-semibold text-[#09090B]"
              >
                <Calendar className="h-3.5 w-3.5" />
                Book a 15-Min Sync
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
