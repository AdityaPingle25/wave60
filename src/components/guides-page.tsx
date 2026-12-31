"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, X } from "lucide-react";
import { WAVE60_GUIDES, type GuideArticle } from "@/lib/guides-data";
import { EASE_EDITORIAL } from "./motion-primitives";
import { Navbar } from "./navbar";
import { Footer } from "./footer";

const CATEGORIES = ["All", "Playbook", "Pricing", "Benchmarks", "Trust & Safety"] as const;

export function GuidesPageClient() {
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [activeGuide, setActiveGuide] = useState<GuideArticle | null>(null);

  const visible =
    selectedCat === "All"
      ? WAVE60_GUIDES
      : WAVE60_GUIDES.filter((g) => g.category === selectedCat);

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F6F8]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#949BA6] hover:text-[#F4F6F8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Wave60
        </Link>

        <div className="mt-6 flex flex-col justify-between gap-6 border-b border-[#1E222A] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#06B6D4]">
              Wave60 Playbooks
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.06] text-[#F4F6F8] sm:text-5xl">
              Practical field guides for shipping on X.
            </h1>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#949BA6]">
              Short, concrete notes on staggered timing, creator vetting, launch
              budgets, video format lifts, and transparent disclosures.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCat(c)}
                className={`rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  selectedCat === c
                    ? "border-[#06B6D4] bg-[#06B6D4]/15 font-semibold text-[#06B6D4]"
                    : "border-[#1E222A] bg-[#0F1115] text-[#949BA6] hover:text-[#F4F6F8]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Guide Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((guide) => (
            <button
              key={guide.id}
              type="button"
              onClick={() => setActiveGuide(guide)}
              className="group flex h-full flex-col justify-between rounded-xl border border-[#1E222A] bg-[#0F1115] p-6 text-left transition-colors hover:border-[#06B6D4]/70"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10.5px]">
                  <span className="text-[#06B6D4]">{guide.category}</span>
                  <span className="inline-flex items-center gap-1 text-[#646B77]">
                    <Clock className="h-3 w-3" />
                    {guide.readTime}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-lg font-bold leading-snug text-[#F4F6F8]">
                  {guide.title}
                </h2>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#949BA6]">
                  {guide.summary}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1 font-mono text-[11px] text-[#949BA6] group-hover:text-[#06B6D4]">
                Open playbook
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Slide-Over Reader */}
      <AnimatePresence>
        {activeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGuide(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          >
            <motion.article
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#1E222A] bg-[#0B0D11] p-6 sm:p-10"
            >
              <div className="flex items-center justify-between border-b border-[#1E222A] pb-4">
                <span className="font-mono text-[11px] text-[#06B6D4]">
                  {activeGuide.category} · {activeGuide.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  aria-label="Close playbook"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1E222A] text-[#949BA6] hover:text-[#F4F6F8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h2 className="mt-6 font-display text-2xl font-bold leading-tight text-[#F4F6F8] sm:text-3xl">
                {activeGuide.title}
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#949BA6]">
                {activeGuide.summary}
              </p>

              <div className="mt-6 rounded-lg border border-[#1E222A] bg-[#0F1115] p-5">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[#06B6D4]">
                  TL;DR Takeaways
                </div>
                <ul className="space-y-2.5 text-[13.5px] text-[#F4F6F8]">
                  {activeGuide.keyTakeaways.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 space-y-6">
                {activeGuide.sections.map((s) => (
                  <div key={s.heading}>
                    <h3 className="font-display text-lg font-semibold text-[#F4F6F8]">
                      {s.heading}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.7] text-[#949BA6]">
                      {s.body}
                    </p>
                  </div>
                ))}
              </div>

              {activeGuide.checklist && (
                <div className="mt-7 rounded-lg border border-[#1E222A] bg-[#07080A] p-5">
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[#F4F6F8]">
                    Launch Checklist
                  </div>
                  <ul className="space-y-2 font-mono text-[12px] text-[#949BA6]">
                    {activeGuide.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#06B6D4]">□</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8 border-t border-[#1E222A] pt-6">
                <Link
                  href="/#book-call"
                  className="inline-flex h-11 w-full items-center justify-center rounded-md bg-[#06B6D4] text-[13px] font-semibold text-[#07080A] hover:bg-[#22D3EE]"
                >
                  Schedule a 15-min strategy sync
                </Link>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
