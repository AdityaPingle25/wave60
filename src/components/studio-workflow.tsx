"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CheckCircle2, Clock, FileCheck, Radio, Send } from "lucide-react";
import { APPROVAL_SHEET_ROWS } from "@/lib/data";
import { EASE_EDITORIAL, Reveal } from "./motion-primitives";

const STEPS = [
  {
    id: "brief",
    num: "01",
    label: "Launch Brief",
    icon: Send,
    title: "Share URL, launch window & ICP.",
    desc: "Drop your staging link or demo video, target date, and who you want reading the launch. Takes under 3 minutes.",
  },
  {
    id: "casting",
    num: "02",
    label: "Private Casting",
    icon: Radio,
    title: "We match builders who actually fit.",
    desc: "We pull vetted AI, SaaS, and DevTools creators with real human reply graphs and share sandbox access so they test before writing.",
  },
  {
    id: "approval",
    num: "03",
    label: "Approval Sheet",
    icon: FileCheck,
    title: "Edit & approve every draft 24h ahead.",
    desc: "Nothing publishes without your sign-off. Review every handle, time slot, and custom quote-tweet copy inside one shared sheet.",
  },
  {
    id: "broadcast",
    num: "04",
    label: "Wave & Report",
    icon: CheckCircle2,
    title: "Staggered launch + verified live links.",
    desc: "Our dispatch alert triggers creators over 2–4 hours the moment your anchor goes live, followed by a verified link & metrics report.",
  },
];

export function StudioWorkflow() {
  const [activeId, setActiveId] = useState("approval");
  const [statuses, setStatuses] = useState<Record<string, "approved" | "review">>(
    () =>
      Object.fromEntries(
        APPROVAL_SHEET_ROWS.map((r) => [r.id, r.initialStatus])
      )
  );

  const active = STEPS.find((s) => s.id === activeId) ?? STEPS[0];
  const approvedCount = Object.values(statuses).filter((s) => s === "approved").length;

  return (
    <section
      id="workflow"
      className="border-b border-[#1E222A] bg-[#0B0D11] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#06B6D4]">
            Studio Workflow
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F8] sm:text-4xl">
            Four steps from brief to verified live report.
          </h2>
        </Reveal>

        {/* Horizontal Tab Rail */}
        <div className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {STEPS.map((step) => {
            const Icon = step.icon;
            const isActive = step.id === activeId;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveId(step.id)}
                className={`rounded-lg border p-4 text-left transition-colors ${
                  isActive
                    ? "border-[#06B6D4] bg-[#0F1115]"
                    : "border-[#1E222A] bg-[#07080A] hover:border-[#2F3542]"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10.5px]">
                  <span className={isActive ? "text-[#06B6D4]" : "text-[#646B77]"}>
                    {step.num}
                  </span>
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      isActive ? "text-[#06B6D4]" : "text-[#646B77]"
                    }`}
                  />
                </div>
                <div className="mt-2.5 font-display text-[15px] font-semibold text-[#F4F6F8]">
                  {step.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Preview Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="mt-5 grid grid-cols-1 gap-8 rounded-xl border border-[#1E222A] bg-[#0F1115] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] text-[#06B6D4]">
                Step {active.num} · {active.label}
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F6F8]">
                {active.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#949BA6]">
                {active.desc}
              </p>
            </div>

            <div className="lg:col-span-7">
              {active.id === "approval" ? (
                <div className="overflow-hidden rounded-lg border border-[#1E222A] bg-[#07080A]">
                  <div className="flex items-center justify-between border-b border-[#1E222A] px-4 py-2.5 font-mono text-[10.5px]">
                    <span className="text-[#F4F6F8]">24h Approval Sheet Preview</span>
                    <span className="text-[#06B6D4]">
                      {approvedCount}/{APPROVAL_SHEET_ROWS.length} approved
                    </span>
                  </div>
                  <div className="divide-y divide-[#1E222A]">
                    {APPROVAL_SHEET_ROWS.map((row) => {
                      const ok = statuses[row.id] === "approved";
                      return (
                        <div
                          key={row.id}
                          className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 font-mono text-[10px]">
                              <span className="inline-flex items-center gap-1 text-[#06B6D4]">
                                <Clock className="h-2.5 w-2.5" />
                                {row.slot}
                              </span>
                              <span className="text-[#F4F6F8]">{row.creator}</span>
                            </div>
                            <p className="mt-1 truncate text-[12.5px] text-[#949BA6]">
                              “{row.draft}”
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setStatuses((p) => ({
                                ...p,
                                [row.id]: ok ? "review" : "approved",
                              }))
                            }
                            className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded border px-3 font-mono text-[10.5px] ${
                              ok
                                ? "border-[#06B6D4]/50 bg-[#06B6D4]/10 text-[#06B6D4]"
                                : "border-[#2F3542] text-[#949BA6] hover:text-[#F4F6F8]"
                            }`}
                          >
                            {ok && <Check className="h-3 w-3" />}
                            {ok ? "Approved" : "Approve"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {active.id === "brief" && (
                    <>
                      <div className="rounded-lg border border-[#1E222A] bg-[#07080A] p-4">
                        <div className="font-mono text-[10px] text-[#646B77]">URL</div>
                        <div className="mt-1 font-mono text-xs text-[#F4F6F8]">pulseai.dev/v2</div>
                      </div>
                      <div className="rounded-lg border border-[#1E222A] bg-[#07080A] p-4">
                        <div className="font-mono text-[10px] text-[#646B77]">TARGET</div>
                        <div className="mt-1 font-mono text-xs text-[#F4F6F8]">Tue · 14:00 UTC</div>
                      </div>
                      <div className="rounded-lg border border-[#1E222A] bg-[#07080A] p-4">
                        <div className="font-mono text-[10px] text-[#646B77]">BUYERS</div>
                        <div className="mt-1 font-mono text-xs text-[#06B6D4]">AI Devs · SaaS</div>
                      </div>
                    </>
                  )}
                  {active.id === "casting" && (
                    <>
                      <div className="rounded-lg border border-[#1E222A] bg-[#07080A] p-4">
                        <div className="font-mono text-[10px] text-[#646B77]">VETTING</div>
                        <div className="mt-1 text-sm font-semibold text-[#F4F6F8]">30-post median audit</div>
                      </div>
                      <div className="rounded-lg border border-[#1E222A] bg-[#07080A] p-4">
                        <div className="font-mono text-[10px] text-[#646B77]">ACCESS</div>
                        <div className="mt-1 text-sm font-semibold text-[#F4F6F8]">Early sandbox keys</div>
                      </div>
                      <div className="rounded-lg border border-[#1E222A] bg-[#07080A] p-4">
                        <div className="font-mono text-[10px] text-[#646B77]">BACKUP</div>
                        <div className="mt-1 text-sm font-semibold text-[#10B981]">Standby slots locked</div>
                      </div>
                    </>
                  )}
                  {active.id === "broadcast" && (
                    <>
                      <div className="rounded-lg border border-[#1E222A] bg-[#07080A] p-4">
                        <div className="font-mono text-[10px] text-[#646B77]">DISPATCH</div>
                        <div className="mt-1 font-mono text-xs text-[#06B6D4]">Staggered 2–4 hr</div>
                      </div>
                      <div className="rounded-lg border border-[#1E222A] bg-[#07080A] p-4">
                        <div className="font-mono text-[10px] text-[#646B77]">PROOF</div>
                        <div className="mt-1 font-mono text-xs text-[#F4F6F8]">Verified live links</div>
                      </div>
                      <div className="rounded-lg border border-[#1E222A] bg-[#07080A] p-4">
                        <div className="font-mono text-[10px] text-[#646B77]">GUARANTEE</div>
                        <div className="mt-1 font-mono text-xs text-[#10B981]">7-day replacement</div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
