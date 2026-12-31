"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Rocket, Sparkles, Video } from "lucide-react";
import { Reveal } from "./motion-primitives";

type BlueprintCategory = "All" | "Product Drop" | "Video Demo" | "PH Launch Day";

const CATEGORIES: BlueprintCategory[] = [
  "All",
  "Product Drop",
  "Video Demo",
  "PH Launch Day",
];

interface LaunchBlueprint {
  id: string;
  tag: Exclude<BlueprintCategory, "All">;
  title: string;
  subtitle: string;
  bestFor: string;
  tier: string;
  price: string;
  window: string;
  estViews: string;
  deliverables: string[];
  icon: typeof Rocket;
}

// Honest, clearly labeled Wave60 launch format blueprints (inspired by GrowthMatrix's #launches clarity — zero fabricated client logos)
const BLUEPRINTS: LaunchBlueprint[] = [
  {
    id: "indie-v1",
    tag: "Product Drop",
    title: "v1 / Feature Release Wave",
    subtitle: "Tight peer validation right after your founder announcement tweet.",
    bestFor: "Indie SaaS & early AI apps",
    tier: "Indie Starter ($450)",
    price: "$450",
    window: "2-hour wave",
    estViews: "6K–12K views",
    deliverables: ["5 micro-builders", "24h draft sheet", "Backup slot buffer"],
    icon: Rocket,
  },
  {
    id: "demo-surge",
    tag: "Video Demo",
    title: "AI Product Demo Push",
    subtitle: "Combines short screen-recorded stress tests with founder quote-tweets.",
    bestFor: "AI agents, DevTools & UI ships",
    tier: "Growth Wave ($950)",
    price: "$950",
    window: "3-hour wave",
    estViews: "25K–45K views",
    deliverables: ["8 builders + 1 high-reach AI creator", "Hook & copy polish", "Live-link report"],
    icon: Video,
  },
  {
    id: "ph-sync",
    tag: "PH Launch Day",
    title: "Product Hunt + X Sync",
    subtitle: "Sustains feed presence across US/EU/IST hours while voting is live.",
    bestFor: "Top-5 Product Hunt pushes",
    tier: "Scale Blitz ($1,850)",
    price: "$1,850",
    window: "4-hour takeover",
    estViews: "60K–110K views",
    deliverables: ["12 builders + 2 AI creators", "Screen-recorded demo post", "Priority coordination"],
    icon: Sparkles,
  },
];

interface LaunchBlueprintsProps {
  onSelectTier: (tierValue: string) => void;
}

export function LaunchBlueprints({ onSelectTier }: LaunchBlueprintsProps) {
  const [filter, setFilter] = useState<BlueprintCategory>("All");

  const visible =
    filter === "All" ? BLUEPRINTS : BLUEPRINTS.filter((b) => b.tag === filter);

  return (
    <section
      id="launches"
      className="border-b border-[#1E222A] bg-[#0B0D11] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]">
              Launch Formats
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F8] sm:text-4xl">
              Pick the wave built for your release.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#949BA6]">
              Whether you’re dropping a v1 changelog, a viral AI demo, or a
              Product Hunt launch day push, every format includes full draft
              approval and guaranteed live-post replacement.
            </p>
          </Reveal>

          {/* Clean filter pills */}
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                  filter === c
                    ? "border-[#38BDF8] bg-[#38BDF8]/15 font-semibold text-[#38BDF8]"
                    : "border-[#1E222A] bg-[#0F1115] text-[#949BA6] hover:text-[#F4F6F8]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Clean Launch Blueprint Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {visible.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={idx * 0.05} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#1E222A] bg-[#0F1115] p-6 transition-colors hover:border-[#38BDF8]/50">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#232834] bg-[#07080A] px-2.5 py-1 font-mono text-[10px] text-[#38BDF8]">
                        <Icon className="h-3 w-3" />
                        {item.tag}
                      </span>
                      <span className="font-mono text-[12px] font-semibold text-[#F4F6F8]">
                        {item.price}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-[#F4F6F8]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#949BA6]">
                      {item.subtitle}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#1E222A] bg-[#07080A] p-3.5 font-mono">
                      <div>
                        <div className="text-[9.5px] uppercase text-[#646B77]">
                          Est. Reach
                        </div>
                        <div className="mt-0.5 text-[12.5px] font-semibold text-[#38BDF8]">
                          {item.estViews}
                        </div>
                      </div>
                      <div className="border-l border-[#1E222A] pl-3">
                        <div className="text-[9.5px] uppercase text-[#646B77]">
                          Pacing
                        </div>
                        <div className="mt-0.5 text-[12.5px] font-semibold text-[#F4F6F8]">
                          {item.window}
                        </div>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2 text-[13px] text-[#949BA6]">
                      {item.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTier(item.tier)}
                    className="mt-6 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-[#2A3140] bg-[#07080A] text-[12.5px] font-semibold text-[#F4F6F8] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
                  >
                    Select {item.tier.split(" (")[0]}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Benchmark + Top-Up Safeguard Callout Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#1E222A] bg-gradient-to-r from-[#0F1115] via-[#101622] to-[#0F1115] p-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#10B981]">
              Performance Safeguard · Standby Buffer Included
            </div>
            <p className="mt-1.5 font-display text-lg font-semibold text-[#F4F6F8]">
              If a creator misses their window or deletes a post within 7 days,
              we add a matched backup builder at zero extra cost.
            </p>
          </div>
          <div className="flex md:col-span-4 md:justify-end">
            <Link
              href="/tracker"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#2A3140] bg-[#07080A] px-4 font-mono text-[11px] font-medium text-[#F4F6F8] hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              See 3,805 launch benchmarks
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
