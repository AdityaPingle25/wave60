"use client";

import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import { Reveal } from "./motion-primitives";

// Sleek dark-mode monogram badges — keeping individual creator identities 100% private until pre-launch approval.
const ORBIT_MONOGRAMS = [
  { label: "AI", role: "AI & Agents", className: "left-[20%] top-[18%] h-14 w-14 sm:h-16 sm:w-16 text-[13px]" },
  { label: "DX", role: "DevTools", className: "right-[18%] top-[24%] h-12 w-12 sm:h-14 sm:w-14 text-[12px]" },
  { label: "OSS", role: "Open Source", className: "left-[24%] bottom-[16%] h-12 w-12 sm:h-14 sm:w-14 text-[11.5px]" },
  { label: "PLG", role: "B2B SaaS", className: "right-[20%] bottom-[18%] h-14 w-14 sm:h-16 sm:w-16 text-[12.5px]" },
];

const DISCIPLINE_BADGES = [
  { label: "ML", pos: "left-[50%] top-[7%] -translate-x-1/2" },
  { label: "UI", pos: "right-[6%] top-[50%] -translate-y-1/2" },
  { label: "GTM", pos: "left-[50%] bottom-[6%] -translate-x-1/2" },
  { label: "API", pos: "left-[6%] top-[50%] -translate-y-1/2" },
];

const NICHE_BARS = [
  { label: "AI & Autonomous Agents", pct: 86, desc: "Engineers, demo builders, model reviewers" },
  { label: "B2B SaaS & GTM", pct: 74, desc: "Founders, operators, indie shippers" },
  { label: "DevTools & Design Eng", pct: 68, desc: "OSS maintainers, UI engineers, DX writers" },
];

const SAMPLE_MATCHED_ROSTER = [
  {
    code: "W60-A1",
    role: "AI Engineer",
    followers: "12.7K followers",
    overlap: "48% Founders & Devs",
    pct: 48,
  },
  {
    code: "W60-R4",
    role: "AI Researcher",
    followers: "122K followers",
    overlap: "41% AI Builders",
    pct: 41,
  },
  {
    code: "W60-S2",
    role: "SaaS Founder",
    followers: "6.8K followers",
    overlap: "52% Indie Hackers",
    pct: 52,
  },
  {
    code: "W60-O7",
    role: "OSS Builder",
    followers: "7.3K followers",
    overlap: "46% Engineers",
    pct: 46,
  },
];

export function SignalPool() {
  return (
    <section
      id="pool"
      className="border-b border-[#222226] bg-[#09090B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy & Cohort Balance */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#06B6D4]">
              Private Builder Pool
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-[#FAFAFA] sm:text-4xl">
              Matched quietly by buyer overlap—never blasted publicly.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1AA]">
              We keep individual handles private on the homepage so creators
              aren’t spammed by cold DMs. You inspect every real profile, metric,
              and draft inside your 24-hour pre-launch approval sheet.
            </p>

            <div className="mt-8 space-y-5">
              {NICHE_BARS.map((bar) => (
                <div key={bar.label}>
                  <div className="flex items-baseline justify-between text-[13px]">
                    <span className="font-medium text-[#FAFAFA]">{bar.label}</span>
                    <span className="font-mono text-[11px] text-[#71717A]">
                      {bar.desc}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#222226]">
                    <div
                      style={{ width: `${bar.pct}%` }}
                      className="h-full rounded-full bg-[#06B6D4]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#for-creators"
                className="group inline-flex h-10 items-center gap-1.5 rounded-md border border-[#222226] bg-[#111114] px-4 text-[13px] font-medium text-[#FAFAFA] transition-colors hover:border-[#06B6D4]"
              >
                Apply to join the pool
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#06B6D4]" />
                Manually vetted · Zero pods
              </span>
            </div>
          </Reveal>

          {/* Right: Concentric Radar Canvas with Private Monogram Badges */}
          <Reveal delay={0.08} className="flex justify-center lg:col-span-7">
            <div className="relative aspect-square w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#222226] bg-[#111114]">
              {/* Concentric rings */}
              <div className="absolute inset-[10%] rounded-full border border-[#222226]" />
              <div className="absolute inset-[25%] rounded-full border border-[#222226]" />
              <div className="absolute inset-[40%] rounded-full border border-[#222226]" />

              {/* Axis lines */}
              <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#222226]/70" />
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#222226]/70" />

              {/* Rotating subtle cyan radar sweep wedge */}
              <div
                aria-hidden="true"
                className="animate-radar-sweep pointer-events-none absolute inset-0"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, transparent 300deg, rgba(6, 182, 212, 0.14) 355deg, rgba(6, 182, 212, 0.35) 360deg)",
                }}
              />

              {/* Center Wave60 Core */}
              <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-[#06B6D4]/50 bg-[#09090B] shadow-[0_0_30px_rgba(6,182,212,0.18)]">
                <img
                  src="/logo.png"
                  alt="Wave60"
                  className="h-11 w-11 rounded-md object-cover"
                />
              </div>

              {/* Sleek Dark-Mode Monogram Badges on Orbital Nodes */}
              {ORBIT_MONOGRAMS.map((node) => (
                <div
                  key={node.label}
                  title={node.role}
                  className={`absolute flex items-center justify-center rounded-full border border-[#34343B] bg-[#09090B] font-mono font-semibold tracking-wider text-[#FAFAFA] ring-1 ring-[#06B6D4]/40 shadow-[0_0_24px_rgba(6,182,212,0.12)] ${node.className}`}
                >
                  {node.label}
                </div>
              ))}

              {/* Anonymous Niche Badges */}
              {DISCIPLINE_BADGES.map((b) => (
                <div
                  key={b.label}
                  className={`absolute flex h-9 w-9 items-center justify-center rounded-full border border-[#222226] bg-[#09090B] font-mono text-[10px] font-semibold text-[#A1A1AA] ${b.pos}`}
                >
                  {b.label}
                </div>
              ))}

              {/* Caption */}
              <div className="absolute inset-x-0 bottom-3 text-center font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#71717A]">
                Active wave sample · Full handles unlocked pre-launch
              </div>
            </div>
          </Reveal>
        </div>

        {/* Sample Audience-Matched Roster Preview (Hypeman Evidence Card) */}
        <Reveal delay={0.12} className="mt-14">
          <div className="overflow-hidden rounded-2xl border border-[#222226] bg-[#111114]">
            <div className="flex flex-col justify-between gap-3 border-b border-[#222226] bg-[#09090B]/60 px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#06B6D4]">
                  Evidence Preview
                </p>
                <h3 className="mt-0.5 font-display text-lg font-bold text-[#FAFAFA]">
                  Sample Matched Roster (AI &amp; DevTool Launch)
                </h3>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 px-3 py-1 font-mono text-[10.5px] text-[#06B6D4]">
                <Lock className="h-3 w-3" />
                Full handles &amp; median analytics shared in your free report
              </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#222226] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {SAMPLE_MATCHED_ROSTER.map((item) => (
                <div key={item.code} className="p-6">
                  <div className="flex items-center justify-between font-mono text-[10.5px] text-[#71717A]">
                    <span>{item.code}</span>
                    <span className="text-[#06B6D4]">Verified</span>
                  </div>
                  <div className="mt-3 font-display text-lg font-bold text-[#FAFAFA]">
                    {item.role}
                  </div>
                  <div className="mt-1 font-mono text-[12px] text-[#A1A1AA]">
                    {item.followers}
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[#71717A]">Audience overlap</span>
                      <span className="font-semibold text-[#FAFAFA]">
                        {item.overlap}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#222226]">
                      <div
                        style={{ width: `${item.pct}%` }}
                        className="h-full rounded-full bg-[#06B6D4]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
