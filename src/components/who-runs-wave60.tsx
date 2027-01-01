"use client";

import { Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { Reveal } from "./motion-primitives";

export function WhoRunsWave60() {
  return (
    <section className="border-b border-[#222226] bg-[#09090B] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#222226] bg-[#111114] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#06B6D4]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Who Runs Wave60
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#FAFAFA] sm:text-3xl">
                Human-operated launch coordination. Zero automated bots.
              </h2>
              <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-[#A1A1AA]">
                Every cast, brief, draft review, and 2–4 hour launch wave is
                personally managed by Wave60’s founding team—not outsourced to
                automated engagement software or anonymous reseller panels. You
                have a direct line to the operators running your launch day.
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-xl border border-[#222226] bg-[#09090B] p-5 font-mono text-xs lg:col-span-4">
              <div className="text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                Direct Founding Team Contact
              </div>
              <a
                href={SITE_CONFIG.xProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FAFAFA] transition-colors hover:text-[#06B6D4]"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#06B6D4]" />
                {SITE_CONFIG.handle} on X
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-2 text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
              >
                <Mail className="h-3.5 w-3.5 text-[#06B6D4]" />
                {SITE_CONFIG.contactEmail}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
