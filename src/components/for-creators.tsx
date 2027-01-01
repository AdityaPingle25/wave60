"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, CreditCard, ShieldCheck, Users } from "lucide-react";
import { hasCustomCreatorForm, SITE_CONFIG } from "@/lib/config";
import { Reveal } from "./motion-primitives";

export function ForCreators() {
  const [xHandle, setXHandle] = useState("");
  const [niche, setNiche] = useState("AI & Agents");
  const [payout, setPayout] = useState("Wise");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [highlightForm, setHighlightForm] = useState(false);
  const customFormReady = hasCustomCreatorForm();

  const handleApplyClick = () => {
    const input = document.getElementById("cr-handle") as HTMLInputElement | null;
    if (input) {
      input.scrollIntoView({ behavior: "smooth", block: "center" });
      input.focus();
      setHighlightForm(true);
      setTimeout(() => setHighlightForm(false), 1800);
    }
  };

  const handleQuickApply = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!xHandle.trim()) return;
    const cleanHandle = xHandle.trim().startsWith("@")
      ? xHandle.trim()
      : `@${xHandle.trim()}`;
    setSubmitted(
      [
        `WAVE60 CREATOR APPLICATION`,
        `──────────────────────────`,
        `X Handle: ${cleanHandle}`,
        `Primary Niche: ${niche}`,
        `Preferred Payout: ${payout}`,
        `Applying to join the vetted Wave60 builder roster.`,
      ].join("\n")
    );
  };

  const copyAndOpenDMs = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // noop
    }
    window.open(SITE_CONFIG.xProfileUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="for-creators"
      className="border-b border-[#222226] bg-[#09090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-2xl border border-[#222226] bg-[#111114] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          {/* Left Framing */}
          <Reveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#222226] bg-[#09090B] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#06B6D4]">
              <Users className="h-3 w-3" />
              For Creators
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.08] text-[#FAFAFA] sm:text-4xl">
              Tech &amp; AI Creators Wanted.
            </h2>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[#A1A1AA]">
              Startups pay vetted X builders to test products and share honest
              launch reactions. We match briefs to your audience; you approve
              every draft and get paid fast via{" "}
              <span className="font-semibold text-[#FAFAFA]">Wise or UPI</span>.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#222226] bg-[#09090B] p-4">
                <ShieldCheck className="h-4 w-4 text-[#06B6D4]" />
                <div className="mt-2 font-display text-sm font-semibold text-[#FAFAFA]">
                  You approve every draft
                </div>
                <div className="mt-1 text-xs text-[#71717A]">
                  Zero forced scripts or off-brand shills.
                </div>
              </div>
              <div className="rounded-xl border border-[#222226] bg-[#09090B] p-4">
                <CreditCard className="h-4 w-4 text-[#06B6D4]" />
                <div className="mt-2 font-display text-sm font-semibold text-[#FAFAFA]">
                  Fast Wise or UPI payouts
                </div>
                <div className="mt-1 text-xs text-[#71717A]">
                  Paid promptly once your wave post is live.
                </div>
              </div>
              <div className="rounded-xl border border-[#222226] bg-[#09090B] p-4">
                <Users className="h-4 w-4 text-[#06B6D4]" />
                <div className="mt-2 font-display text-sm font-semibold text-[#FAFAFA]">
                  Early product access
                </div>
                <div className="mt-1 text-xs text-[#71717A]">
                  Test AI &amp; DevTools before public launch.
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {customFormReady ? (
                <a
                  href={SITE_CONFIG.creatorFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#06B6D4] px-6 text-[13.5px] font-semibold text-[#09090B] transition-colors hover:bg-[#22D3EE]"
                >
                  Apply via Creator Form
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleApplyClick}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#06B6D4] px-6 text-[13.5px] font-semibold text-[#09090B] transition-colors hover:bg-[#22D3EE]"
                >
                  Apply via Creator Form
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              )}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                  "Wave60 Creator Roster Application"
                )}`}
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#222226] bg-[#09090B] px-5 text-[13px] font-medium text-[#FAFAFA] hover:border-[#06B6D4]"
              >
                Email {SITE_CONFIG.contactEmail}
              </a>
            </div>
          </Reveal>

          {/* Right Instant Creator Quick-Apply Card */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div
              className={`rounded-xl border bg-[#09090B] p-6 transition-all duration-300 ${
                highlightForm
                  ? "border-[#06B6D4] ring-2 ring-[#06B6D4]/30"
                  : "border-[#222226]"
              }`}
            >
              <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#06B6D4]">
                Quick Roster Check · 15 sec
              </div>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#FAFAFA]">
                Send your X handle directly
              </h3>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Prefer DMing directly? Generate a quick creator card below.
              </p>

              {submitted ? (
                <div className="mt-4 space-y-3">
                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-[#222226] bg-[#111114] p-3.5 font-mono text-[11.5px] text-[#FAFAFA]">
                    {submitted}
                  </pre>
                  <button
                    type="button"
                    onClick={copyAndOpenDMs}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#06B6D4] text-xs font-semibold text-[#09090B] hover:bg-[#22D3EE]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied — Opening @wavesixty" : "Copy & DM @wavesixty"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="w-full text-center font-mono text-[11px] text-[#71717A] hover:text-[#FAFAFA]"
                  >
                    Edit details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickApply} className="mt-4 space-y-3.5">
                  <div>
                    <label
                      htmlFor="cr-handle"
                      className="mb-1 block font-mono text-[10px] uppercase text-[#71717A]"
                    >
                      Your X Handle *
                    </label>
                    <input
                      id="cr-handle"
                      type="text"
                      required
                      placeholder="@yourhandle"
                      value={xHandle}
                      onChange={(e) => setXHandle(e.target.value)}
                      className="h-10 w-full rounded-lg border border-[#222226] bg-[#111114] px-3 font-mono text-xs text-[#FAFAFA] placeholder-[#71717A] focus:border-[#06B6D4] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="cr-niche"
                        className="mb-1 block font-mono text-[10px] uppercase text-[#71717A]"
                      >
                        Niche
                      </label>
                      <select
                        id="cr-niche"
                        value={niche}
                        onChange={(e) => setNiche(e.target.value)}
                        className="h-10 w-full rounded-lg border border-[#222226] bg-[#111114] px-2.5 font-mono text-xs text-[#FAFAFA] focus:border-[#06B6D4] focus:outline-none"
                      >
                        <option value="AI & Agents">AI &amp; Agents</option>
                        <option value="B2B SaaS">B2B SaaS</option>
                        <option value="DevTools & Design">DevTools &amp; Design</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="cr-payout"
                        className="mb-1 block font-mono text-[10px] uppercase text-[#71717A]"
                      >
                        Payout
                      </label>
                      <select
                        id="cr-payout"
                        value={payout}
                        onChange={(e) => setPayout(e.target.value)}
                        className="h-10 w-full rounded-lg border border-[#222226] bg-[#111114] px-2.5 font-mono text-xs text-[#FAFAFA] focus:border-[#06B6D4] focus:outline-none"
                      >
                        <option value="Wise">Wise</option>
                        <option value="UPI">UPI</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-[#222226] bg-[#111114] text-xs font-semibold text-[#FAFAFA] transition-colors hover:border-[#06B6D4] hover:text-[#06B6D4]"
                  >
                    Generate Creator DM Card
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
