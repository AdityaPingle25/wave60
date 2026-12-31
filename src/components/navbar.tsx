"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Zap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/config";
import { EASE_EDITORIAL, ScrollProgressBar } from "./motion-primitives";

const NAV_LINKS = [
  { label: "How it works", href: "/#workflow" },
  { label: "Pricing", href: "/#pricing" },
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
      <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between rounded-2xl border border-[#232834]/90 bg-[#0B0D12]/80 px-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6">
        {/* Left: Bigger Wave60 logo + bold wordmark (no @wavesixty handle) */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Wave60 home"
        >
          <img
            src="/logo.png"
            alt="Wave60"
            className="h-9 w-9 rounded-lg border border-[#262C38] object-cover transition-colors group-hover:border-[#06B6D4]"
          />
          <span className="font-display text-[21px] font-extrabold tracking-[-0.04em] text-[#F4F6F8] sm:text-[23px]">
            Wave60
          </span>
        </Link>

        {/* Center Navigation — bigger, airy links */}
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
                    ? "bg-[#161B24] text-[#38BDF8]"
                    : "text-[#A7B0BE] hover:bg-[#141821] hover:text-[#F4F6F8]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Pill CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={SITE_CONFIG.creatorFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#2A3140] bg-[#11151E]/80 px-4 text-[13.5px] font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/60 hover:text-white"
          >
            Join roster
            <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" />
          </a>
          <Link
            href="/#book-call"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#38BDF8] to-[#60A5FA] px-5 text-[13.5px] font-semibold text-[#07080A] shadow-[0_0_24px_rgba(6,182,212,0.28)] transition-all hover:brightness-110"
          >
            <Zap className="h-3.5 w-3.5 fill-current" />
            Book a call
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/#book-call"
            className="inline-flex h-9 items-center justify-center rounded-full bg-gradient-to-r from-[#06B6D4] to-[#38BDF8] px-3.5 text-[12.5px] font-semibold text-[#07080A]"
          >
            Book
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#232834] bg-[#11151E] text-[#F4F6F8]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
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
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[#232834] bg-[#0B0D12]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-[15px] font-medium text-[#A7B0BE] hover:bg-[#141821] hover:text-[#F4F6F8]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 flex flex-col gap-2 border-t border-[#1E222A] pt-3">
              <a
                href={SITE_CONFIG.creatorFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#2A3140] text-sm font-medium text-[#F4F6F8]"
              >
                Join roster
                <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" />
              </a>
              <Link
                href="/#book-call"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#38BDF8] text-sm font-semibold text-[#07080A]"
              >
                <Zap className="h-3.5 w-3.5 fill-current" />
                Book a call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
