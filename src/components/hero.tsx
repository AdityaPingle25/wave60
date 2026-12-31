"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageSquareQuote, Send } from "lucide-react";
import { EASE_EDITORIAL, MaskLine } from "./motion-primitives";
import { AntigravityField } from "./antigravity-field";

const SIMPLE_STEPS = [
  {
    id: "post",
    time: "9:00 AM",
    title: "You post once",
    desc: "Share your launch tweet or demo video from your founder account.",
    badge: "Anchor Post",
    icon: Send,
    preview: "“PulseAI v2 is live — automate support tickets in 60 seconds.”",
  },
  {
    id: "wave",
    time: "9:05 AM – 12:30 PM",
    title: "Builders quote-tweet you",
    desc: "Vetted AI & SaaS builders share honest, pre-approved reactions over 2–4 hours.",
    badge: "Staggered Wave",
    icon: MessageSquareQuote,
    preview: "3 early builders → 4 peak-hour operators → 2 video demos",
  },
  {
    id: "report",
    time: "Same Day",
    title: "Verified live report",
    desc: "Every live post link, timestamp, and view count delivered in one clean sheet.",
    badge: "9 / 9 Live",
    icon: CheckCircle2,
    preview: "Standby backup covers any missed slot automatically.",
  },
];

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(1);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SIMPLE_STEPS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative -mt-[80px] overflow-hidden border-b border-[#1E222A] bg-[#07080A] pt-[80px]">
      {/* Ambient cyan-to-indigo gradient mesh beneath Antigravity particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 48% at 80% 18%, rgba(56, 189, 248, 0.16) 0%, rgba(99, 102, 241, 0.1) 42%, transparent 72%), radial-gradient(ellipse 50% 45% at 15% 85%, rgba(6, 182, 212, 0.14) 0%, transparent 70%)",
        }}
      />
      {/* Antigravity-inspired interactive floating capsule particle field */}
      <AntigravityField />
      {/* Subtle readability vignette behind hero copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_28%_45%,rgba(7,8,10,0.52)_0%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-22 lg:py-26">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#1E222A] bg-[#0F1115]/90 px-3.5 py-1.5 font-mono text-[11px] text-[#949BA6]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              <span>AI &amp; SaaS Launch Studio</span>
              <span className="text-[#2F3542]">·</span>
              <span className="text-[#F4F6F8]">2–4 hr rollout</span>
            </motion.div>

            <h1 className="font-display text-[42px] font-bold leading-[1.03] tracking-[-0.04em] text-[#F4F6F8] sm:text-[56px] lg:text-[62px]">
              <MaskLine delay={0.04}>Engineered launch</MaskLine>
              <MaskLine delay={0.11}>
                <span className="bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#818CF8] bg-clip-text text-transparent">
                  waves for AI &amp; SaaS.
                </span>
              </MaskLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.2, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-lg text-[16px] leading-[1.65] text-[#949BA6] sm:text-[17px]"
            >
              You build the product. We line up vetted builders to test it
              beforehand and quote-tweet your launch across a clean 2-to-4 hour
              window—so your post actually gets seen.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.28, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#book-call"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#38BDF8] to-[#60A5FA] px-6 text-[13.5px] font-semibold text-[#07080A] shadow-[0_0_28px_rgba(56,189,248,0.22)] transition-all hover:brightness-110"
              >
                Book a 15-min strategy call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/tracker"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#232834] bg-[#0F1115]/90 px-6 text-[13.5px] font-medium text-[#F4F6F8] transition-colors hover:border-[#38BDF8]/60"
              >
                Explore launch tracker
              </Link>
            </motion.div>

            {/* Clear Operational Guarantees */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.36 }}
              className="mt-10 grid max-w-lg grid-cols-3 gap-5 border-t border-[#1E222A] pt-6"
            >
              <div>
                <div className="font-mono text-xl font-semibold text-[#F4F6F8]">
                  24h
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#646B77]">
                  Draft Approval
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-semibold text-[#F4F6F8]">
                  2–4h
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#646B77]">
                  Launch Window
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-semibold text-[#38BDF8]">
                  Zero
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#646B77]">
                  Bot Accounts
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Clean, Instantly Readable 3-Step Launch Preview */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl border border-[#232834] bg-[#0B0D12]/90 p-5 shadow-2xl backdrop-blur-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between border-b border-[#1E222A] pb-3.5">
                <div>
                  <h2 className="font-display text-[15px] font-semibold text-[#F4F6F8]">
                    How launch day works
                  </h2>
                  <p className="text-[12px] text-[#646B77]">
                    Click any step to preview
                  </p>
                </div>
                <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#10B981]">
                  Simple 3-Step Flow
                </span>
              </div>

              <div className="space-y-3">
                {SIMPLE_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`w-full rounded-xl border p-4 text-left transition-all ${
                        isActive
                          ? "border-[#38BDF8]/60 bg-[#111622]"
                          : "border-[#1E222A] bg-[#0F1115]/70 hover:border-[#2F3542]"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isActive
                              ? "border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#38BDF8]"
                              : "border-[#232834] bg-[#07080A] text-[#646B77]"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-display text-[15px] font-semibold text-[#F4F6F8]">
                              {idx + 1}. {step.title}
                            </span>
                            <span className="font-mono text-[10.5px] text-[#38BDF8]">
                              {step.time}
                            </span>
                          </div>
                          <p className="mt-1 text-[13px] leading-snug text-[#949BA6]">
                            {step.desc}
                          </p>
                          {isActive && (
                            <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-[#1E222A] bg-[#07080A] px-3 py-2 font-mono text-[11px] text-[#E2E8F0]">
                              <span className="truncate">{step.preview}</span>
                              <span className="shrink-0 text-[10px] text-[#38BDF8]">
                                {step.badge}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
