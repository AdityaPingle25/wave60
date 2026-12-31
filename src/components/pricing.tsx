"use client";

import { ArrowRight, Check } from "lucide-react";
import { ENTERPRISE_OPTION, PRICING_TIERS } from "@/lib/data";
import { Reveal } from "./motion-primitives";

interface PricingProps {
  onSelectPackage: (packageValue: string) => void;
}

export function Pricing({ onSelectPackage }: PricingProps) {
  return (
    <section
      id="pricing"
      className="border-b border-[#1E222A] bg-[#07080A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#06B6D4]">
              Flat-Fee Packages
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F8] sm:text-4xl">
              Transparent pricing. One invoice.
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#949BA6]">
            No monthly lock-in and no chasing creators individually. Every tier
            includes 24h pre-launch approval and standby replacement coverage.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => (
            <Reveal key={tier.id} delay={idx * 0.05} className="h-full">
              <div
                className={`relative flex h-full flex-col justify-between overflow-hidden rounded-xl border p-7 ${
                  tier.popular
                    ? "border-[#38BDF8]/60 bg-gradient-to-b from-[#131926] via-[#0F1115] to-[#0B0D11]"
                    : "border-[#1E222A] bg-[#0B0D11]"
                }`}
              >
                {tier.popular && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#06B6D4] via-[#38BDF8] to-[#818CF8]"
                  />
                )}
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold text-[#F4F6F8]">
                      {tier.name}
                    </h3>
                    {tier.popular ? (
                      <span className="rounded bg-[#06B6D4]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#06B6D4]">
                        Recommended
                      </span>
                    ) : (
                      <span className="font-mono text-[10.5px] uppercase text-[#646B77]">
                        {tier.cadence}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-mono text-4xl font-bold tabular-nums text-[#F4F6F8]">
                      {tier.price}
                    </span>
                    <span className="font-mono text-[11px] text-[#646B77]">
                      USD · {tier.unitBreakdown}
                    </span>
                  </div>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#949BA6]">
                    {tier.subtitle}
                  </p>

                  <div className="my-6 h-px bg-[#1E222A]" />

                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#949BA6]"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.popular ? "text-[#06B6D4]" : "text-[#646B77]"
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(tier.selectionValue)}
                  className={`mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md px-4 text-[13px] font-semibold transition-colors ${
                    tier.popular
                      ? "bg-gradient-to-r from-[#06B6D4] via-[#38BDF8] to-[#60A5FA] text-[#07080A] hover:brightness-110"
                      : "border border-[#1E222A] bg-[#0F1115] text-[#F4F6F8] hover:border-[#2F3542]"
                  }`}
                >
                  {tier.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Enterprise Strip */}
        <div className="mt-5 flex flex-col items-start justify-between gap-5 rounded-xl border border-[#1E222A] bg-[#0F1115] p-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#06B6D4]">
              Custom Enterprise Blitz · $3,500+
            </div>
            <p className="mt-1.5 font-display text-lg font-bold text-[#F4F6F8]">
              Seed or Series A launch needing 25–50+ builders?
            </p>
            <p className="mt-1 text-[13px] text-[#949BA6]">
              Multi-day wave sequencing, dedicated Slack war room, and category-exclusive cohorts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectPackage(ENTERPRISE_OPTION)}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md border border-[#2F3542] bg-[#07080A] px-5 text-[13px] font-semibold text-[#F4F6F8] hover:border-[#06B6D4] hover:text-[#06B6D4]"
          >
            Scope Custom Wave
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
