"use client";

import { ShieldCheck } from "lucide-react";
import { POLICY_ITEMS } from "@/lib/data";
import { Reveal } from "./motion-primitives";

export function Policy() {
  return (
    <section
      id="policy"
      className="border-b border-[#1E222A] bg-[#0B0D11] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#06B6D4]">
              Distribution Policy
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F6F8] sm:text-3xl">
              Written standards on every wave.
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#949BA6]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
            Updated Jan 2027
          </span>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {POLICY_ITEMS.map((p) => (
            <div
              key={p.code}
              className="flex flex-col justify-between rounded-xl border border-[#1E222A] bg-[#0F1115] p-5"
            >
              <div>
                <span className="font-mono text-[10px] text-[#646B77]">{p.code}</span>
                <h3 className="mt-2 font-display text-[15.5px] font-semibold text-[#F4F6F8]">
                  {p.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#949BA6]">
                  {p.summary}
                </p>
              </div>
              <div className="mt-4 border-t border-[#1E222A] pt-3 font-mono text-[10px] text-[#06B6D4]">
                {p.guarantee}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center font-mono text-[11.5px] text-[#71717A]">
          Founder-led execution — every cast, brief, and 2–4h rollout is
          personally managed by Wave60’s founding team.
        </p>
      </div>
    </section>
  );
}
