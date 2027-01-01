"use client";

import { useState } from "react";
import { Reveal } from "./motion-primitives";

const TIERS = [
  { id: "indie", label: "Indie · 5 builders", window: "2h", soloViews: 2.1, waveViews: 9.5, price: "$450", qtCount: 5 },
  { id: "growth", label: "Growth · 9 builders", window: "3h", soloViews: 2.1, waveViews: 34, price: "$950", qtCount: 9 },
  { id: "scale", label: "Scale · 14 builders", window: "4h", soloViews: 2.1, waveViews: 82, price: "$1,850", qtCount: 14 },
];

export function WaveCalculator() {
  const [tierId, setTierId] = useState("growth");
  const [hasVideo, setHasVideo] = useState(true);

  const tier = TIERS.find((t) => t.id === tierId) ?? TIERS[1];
  const videoMult = hasVideo ? 1.0 : 0.62;
  const estWaveK = Math.round(tier.waveViews * videoMult);
  const estSoloK = (tier.soloViews * videoMult).toFixed(1);
  const maxBar = 90;

  return (
    <section
      id="wave-calculator"
      className="border-b border-[#222226] bg-[#09090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Controls */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#06B6D4]">
              Reach Estimator
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F8] sm:text-4xl">
              Model your launch window before you commit.
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#949BA6]">
              Compare an isolated launch post against a staggered builder wave
              using median format multipliers from public X launch data.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#646B77]">
                  Wave Size
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {TIERS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTierId(t.id)}
                      className={`rounded-md border px-2.5 py-2.5 font-mono text-[11px] transition-colors ${
                        t.id === tierId
                          ? "border-[#06B6D4] bg-[#06B6D4]/15 font-semibold text-[#06B6D4]"
                          : "border-[#1E222A] bg-[#0F1115] text-[#949BA6] hover:text-[#F4F6F8]"
                      }`}
                    >
                      {t.label.split(" · ")[0]}
                      <span className="mt-0.5 block text-[10px] opacity-75">
                        {t.qtCount} QTs
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#646B77]">
                  Anchor Post Format
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setHasVideo(true)}
                    className={`rounded-md border px-3 py-2.5 font-mono text-[11.5px] transition-colors ${
                      hasVideo
                        ? "border-[#06B6D4] bg-[#06B6D4]/15 font-semibold text-[#F4F6F8]"
                        : "border-[#1E222A] bg-[#0F1115] text-[#949BA6]"
                    }`}
                  >
                    Native Demo Video (1.8×)
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasVideo(false)}
                    className={`rounded-md border px-3 py-2.5 font-mono text-[11.5px] transition-colors ${
                      !hasVideo
                        ? "border-[#06B6D4] bg-[#06B6D4]/15 font-semibold text-[#F4F6F8]"
                        : "border-[#1E222A] bg-[#0F1115] text-[#949BA6]"
                    }`}
                  >
                    Text / Screenshot
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Comparative Bar Output */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-xl border border-[#1E222A] bg-[#0F1115] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E222A] pb-4 font-mono text-[11px]">
                <span className="text-[#949BA6]">
                  EST. 24H TARGETED VIEWS ({tier.window} WAVE)
                </span>
                <span className="rounded bg-[#07080A] px-2.5 py-1 text-[#06B6D4]">
                  {tier.price} flat
                </span>
              </div>

              <div className="mt-7 space-y-6">
                {/* Solo Post Bar */}
                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <span className="text-[13px] text-[#949BA6]">
                      Unassisted founder post
                    </span>
                    <span className="font-mono text-lg font-semibold tabular-nums text-[#949BA6]">
                      ~{estSoloK}K views
                    </span>
                  </div>
                  <div className="h-9 w-full overflow-hidden rounded-md bg-[#07080A] p-1">
                    <div
                      style={{ width: `${Math.max(4, (Number(estSoloK) / maxBar) * 100)}%` }}
                      className="h-full rounded bg-[#2F3542] transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Wave60 Bar */}
                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <span className="text-[13px] font-semibold text-[#F4F6F8]">
                      Wave60 staggered rollout ({tier.qtCount} builders)
                    </span>
                    <span className="font-mono text-2xl font-bold tabular-nums text-[#06B6D4]">
                      ~{estWaveK}K views
                    </span>
                  </div>
                  <div className="h-9 w-full overflow-hidden rounded-md bg-[#07080A] p-1">
                    <div
                      style={{ width: `${Math.min(100, (estWaveK / maxBar) * 100)}%` }}
                      className="h-full rounded bg-gradient-to-r from-[#0891B2] to-[#22D3EE] transition-all duration-300"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#1E222A] pt-5 font-mono text-[11px]">
                <div>
                  <div className="text-[#646B77]">Window</div>
                  <div className="mt-1 font-semibold text-[#F4F6F8]">{tier.window}</div>
                </div>
                <div>
                  <div className="text-[#646B77]">Approval</div>
                  <div className="mt-1 font-semibold text-[#F4F6F8]">24h ahead</div>
                </div>
                <div>
                  <div className="text-[#646B77]">Safety</div>
                  <div className="mt-1 font-semibold text-[#10B981]">Standby backup</div>
                </div>
              </div>
              <p className="mt-4 font-mono text-[10px] text-[#646B77]">
                Illustrative planning estimate—actual reach depends on product
                hook, video quality, and launch-day engagement.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
