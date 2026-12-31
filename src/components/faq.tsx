"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategory } from "@/lib/data";
import { EASE_EDITORIAL, Reveal } from "./motion-primitives";

export function Faq() {
  const [cat, setCat] = useState<FaqCategory>("All");
  const [openQ, setOpenQ] = useState<string | null>(FAQ_ITEMS[0]?.question ?? null);

  const items = cat === "All" ? FAQ_ITEMS : FAQ_ITEMS.filter((i) => i.category === cat);

  return (
    <section
      id="faq"
      className="border-b border-[#1E222A] bg-[#07080A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#06B6D4]">
              FAQ · {FAQ_ITEMS.length} Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F4F6F8] sm:text-4xl">
              Before you book.
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FAQ_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-md border px-3 py-1.5 font-mono text-[10.5px] transition-colors ${
                  cat === c
                    ? "border-[#06B6D4] bg-[#06B6D4]/15 font-semibold text-[#06B6D4]"
                    : "border-[#1E222A] bg-[#0F1115] text-[#949BA6] hover:text-[#F4F6F8]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-[#1E222A] overflow-hidden rounded-xl border border-[#1E222A] bg-[#0F1115]">
          {items.map((item, idx) => {
            const open = openQ === item.question;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenQ(open ? null : item.question)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#14171D] sm:px-7"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 font-mono text-[11px] text-[#646B77]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[15.5px] font-semibold text-[#F4F6F8] sm:text-[16.5px]">
                      {item.question}
                    </span>
                  </div>
                  <Plus
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      open ? "rotate-45 text-[#06B6D4]" : "text-[#646B77]"
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pl-12 text-[14px] leading-relaxed text-[#949BA6] sm:px-7 sm:pl-16">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
