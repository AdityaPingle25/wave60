"use client";

import { useState } from "react";
import { ArrowRight, Rocket, Sparkles, TrendingDown, Video } from "lucide-react";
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
  tierLabel: string;
  quoteLabel: string;
  window: string;
  estViews: string;
  deliverables: string[];
  icon: typeof Rocket;
}

const BLUEPRINTS: LaunchBlueprint[] = [
  {
    id: "indie-v1",
    tag: "Product Drop",
    title: "v1 / Feature Release Wave",
    subtitle: "Tight peer validation right after your founder announcement tweet.",
    tierLabel: "Indie Starter ($450)",
    quoteLabel: "Custom Roster Quote (From $450)",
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
    tierLabel: "Growth Wave ($950)",
    quoteLabel: "Custom Roster Quote (From $450)",
    window: "3-hour wave",
    estViews: "25K–45K views",
    deliverables: [
      "8 builders + 1 high-reach AI creator",
      "Hook & copy polish",
      "Live-link report",
    ],
    icon: Video,
  },
  {
    id: "ph-sync",
    tag: "PH Launch Day",
    title: "Product Hunt + X Sync",
    subtitle: "Sustains feed presence across US/EU/IST hours while voting is live.",
    tierLabel: "Scale Blitz ($1,850)",
    quoteLabel: "Custom Roster Quote (From $450)",
    window: "4-hour takeover",
    estViews: "60K–110K views",
    deliverables: [
      "12 builders + 2 AI creators",
      "Screen-recorded demo post",
      "Priority coordination",
    ],
    icon: Sparkles,
  },
];

interface LaunchBlueprintsProps {
  onRequestLineup: (formatName: string, tierValue: string) => void;
  onSelectEnterprise: () => void;
}

export function LaunchBlueprints({
  onRequestLineup,
  onSelectEnterprise,
}: LaunchBlueprintsProps) {
  const [filter, setFilter] = useState<BlueprintCategory>("All");

  const visible =
    filter === "All" ? BLUEPRINTS : BLUEPRINTS.filter((b) => b.tag === filter);

  return (
    <section
      id="launches"
      className="border-b border-[#222226] bg-[#09090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#06B6D4]">
              Outcome-First Launch Formats
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#FAFAFA] sm:text-4xl">
              Pick the wave built for your release.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
              Every format includes full 24h pre-launch draft approval and our
              standby replacement guarantee. Request a free 5-creator lineup
              first before you commit a dollar.
            </p>
          </Reveal>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                  filter === c
                    ? "border-[#06B6D4] bg-[#06B6D4]/15 font-semibold text-[#06B6D4]"
                    : "border-[#222226] bg-[#111114] text-[#A1A1AA] hover:text-[#FAFAFA]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Outcome-First Launch Format Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {visible.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={idx * 0.05} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#222226] bg-[#111114] p-6 transition-colors hover:border-[#06B6D4]/60">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#222226] bg-[#09090B] px-2.5 py-1 font-mono text-[10px] text-[#06B6D4]">
                        <Icon className="h-3 w-3" />
                        {item.tag}
                      </span>
                      <span className="font-mono text-[10.5px] text-[#A1A1AA]">
                        {item.window}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-[#FAFAFA]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                      {item.subtitle}
                    </p>

                    <div className="mt-4 inline-flex rounded-md border border-[#06B6D4]/30 bg-[#06B6D4]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#06B6D4]">
                      {item.quoteLabel}
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#222226] bg-[#09090B] p-3.5 font-mono">
                      <div>
                        <div className="text-[9.5px] uppercase text-[#71717A]">
                          Est. Reach
                        </div>
                        <div className="mt-0.5 text-[12.5px] font-semibold text-[#06B6D4]">
                          {item.estViews}
                        </div>
                      </div>
                      <div className="border-l border-[#222226] pl-3">
                        <div className="text-[9.5px] uppercase text-[#71717A]">
                          Pacing
                        </div>
                        <div className="mt-0.5 text-[12.5px] font-semibold text-[#FAFAFA]">
                          {item.window}
                        </div>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2 text-[13px] text-[#A1A1AA]">
                      {item.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestLineup(item.title, item.tierLabel)}
                    className="mt-6 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-[#222226] bg-[#09090B] text-[12.5px] font-semibold text-[#FAFAFA] transition-colors hover:border-[#06B6D4] hover:text-[#06B6D4]"
                  >
                    Request Lineup &amp; Quote
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Cost-Efficiency Anchor Block (Wave60 vs Enterprise Agencies) */}
        <Reveal delay={0.1} className="mt-8">
          <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#222226] bg-[#111114] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#06B6D4]">
                <TrendingDown className="h-3.5 w-3.5" />
                Cost-Efficiency Anchor
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#FAFAFA]">
                Built for agile AI &amp; SaaS budgets—not $25K+ agency retainers.
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#A1A1AA]">
                Enterprise X agencies charge $25,000–$100,000 per launch for
                high-volume impression blasts. Wave60 delivers targeted,
                product-tested builder waves starting at $450–$1,850 so early
                and growth-stage teams keep their runway.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-xl border border-[#222226] bg-[#09090B] p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                  Enterprise Agencies
                </div>
                <div className="mt-2 font-mono text-2xl font-bold text-[#71717A] line-through decoration-[#71717A]/60">
                  $25,000 – $100,000
                </div>
                <div className="mt-1.5 text-[12px] text-[#71717A]">
                  Heavy retainers &amp; slow onboarding cycles
                </div>
              </div>

              <div className="rounded-xl border border-[#06B6D4]/50 bg-[#09090B] p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#06B6D4]">
                  Wave60 Agile Waves
                </div>
                <div className="mt-2 font-mono text-2xl font-bold text-[#FAFAFA]">
                  $450 – $1,850
                </div>
                <div className="mt-1.5 text-[12px] text-[#A1A1AA]">
                  Product-tested builders · 24h draft control
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Custom Enterprise Blitz ($3,500+) Banner */}
        <Reveal delay={0.12} className="mt-6">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#222226] bg-[#111114] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#06B6D4]">
                Custom Enterprise Blitz · $3,500+
              </div>
              <p className="mt-1.5 font-display text-xl font-bold text-[#FAFAFA]">
                Launching a Seed or Series A product with 25–50+ creators?
              </p>
              <p className="mt-1 text-[13.5px] text-[#A1A1AA]">
                Multi-day wave sequencing, dedicated Slack war room, and
                category-exclusive cohorts.
              </p>
            </div>
            <button
              type="button"
              onClick={onSelectEnterprise}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-[#222226] bg-[#09090B] px-5 text-[13px] font-semibold text-[#FAFAFA] transition-colors hover:border-[#06B6D4] hover:text-[#06B6D4]"
            >
              Scope Custom Wave
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </Reveal>

        {/* Bottom Wave Calculator CTA */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#222226] bg-[#111114] px-6 py-4 sm:flex-row sm:items-center">
          <p className="text-[13.5px] text-[#A1A1AA]">
            <span className="font-semibold text-[#FAFAFA]">
              Performance Safeguard:
            </span>{" "}
            Standby replacement buffer included on every launch.
          </p>
          <a
            href="#wave-calculator"
            className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium text-[#06B6D4] hover:text-[#22D3EE]"
          >
            Model Your Launch Wave
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
