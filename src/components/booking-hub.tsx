"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MessageSquare,
  Send,
  Video,
} from "lucide-react";
import { getCalEmbedUrl, SITE_CONFIG } from "@/lib/config";
import { PACKAGE_OPTIONS } from "@/lib/data";
import { Reveal } from "./motion-primitives";

interface BookingHubProps {
  selectedPackage: string;
  onPackageChange: (value: string) => void;
}

export function BookingHub({
  selectedPackage,
  onPackageChange,
}: BookingHubProps) {
  const [tab, setTab] = useState<"cal" | "brief">("cal");
  const [copied, setCopied] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    handle: "",
    productUrl: "",
    launchDate: "",
    goal: "",
  });

  const calEmbedUrl = getCalEmbedUrl();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.handle.trim() || !form.productUrl.trim()) {
      setError("Enter your name, X handle, and product URL to generate the brief.");
      return;
    }
    setError(null);
    const handle = form.handle.trim().startsWith("@")
      ? form.handle.trim()
      : `@${form.handle.trim()}`;
    setSubmittedBrief(
      [
        `WAVE60 LAUNCH BRIEF`,
        `────────────────────────`,
        `Founder: ${form.name.trim()}`,
        `X Handle: ${handle}`,
        `Product URL: ${form.productUrl.trim()}`,
        `Target Date: ${form.launchDate || "Flexible"}`,
        `Package: ${selectedPackage}`,
        `Notes: ${form.goal.trim() || "Staggered X launch wave inquiry."}`,
      ].join("\n")
    );
  };

  const copyAndOpenX = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // noop
    }
    window.open(SITE_CONFIG.xProfileUrl, "_blank", "noopener,noreferrer");
  };

  const mailtoHref = submittedBrief
    ? `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
        `Wave60 Brief — ${form.name.trim()} (${selectedPackage})`
      )}&body=${encodeURIComponent(submittedBrief)}`
    : `mailto:${SITE_CONFIG.contactEmail}`;

  return (
    <section
      id="book-call"
      className="border-b border-[#1E222A] bg-[#0B0D11] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Studio Desk Info & Mode Controls */}
          <Reveal className="flex flex-col justify-between lg:col-span-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#06B6D4]">
                Dispatch Desk
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-[#F4F6F8] sm:text-4xl">
                Reserve your launch window.
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#949BA6]">
                Grab a quick 15-minute Google Meet to lock your date and builder
                cohort—or skip the call and send an async launch brief.
              </p>

              <div className="mt-6 space-y-3 rounded-xl border border-[#1E222A] bg-[#0F1115] p-5 font-mono text-[11.5px]">
                <div className="flex items-center justify-between">
                  <span className="text-[#646B77]">Selected Tier</span>
                  <span className="font-semibold text-[#F4F6F8]">{selectedPackage}</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#1E222A] pt-3">
                  <span className="inline-flex items-center gap-1.5 text-[#646B77]">
                    <Clock className="h-3.5 w-3.5" /> Duration
                  </span>
                  <span className="text-[#F4F6F8]">15 min sync</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#1E222A] pt-3">
                  <span className="inline-flex items-center gap-1.5 text-[#646B77]">
                    <Video className="h-3.5 w-3.5" /> Format
                  </span>
                  <span className="text-[#06B6D4]">Google Meet (auto)</span>
                </div>
              </div>

              {/* Mode Switch */}
              <div className="mt-6 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTab("cal")}
                  className={`h-10 rounded-md border font-mono text-[11px] font-medium transition-colors ${
                    tab === "cal"
                      ? "border-[#06B6D4] bg-[#06B6D4] font-semibold text-[#07080A]"
                      : "border-[#1E222A] bg-[#0F1115] text-[#949BA6] hover:text-[#F4F6F8]"
                  }`}
                >
                  Live Calendar
                </button>
                <button
                  type="button"
                  onClick={() => setTab("brief")}
                  className={`h-10 rounded-md border font-mono text-[11px] font-medium transition-colors ${
                    tab === "brief"
                      ? "border-[#06B6D4] bg-[#06B6D4] font-semibold text-[#07080A]"
                      : "border-[#1E222A] bg-[#0F1115] text-[#949BA6] hover:text-[#F4F6F8]"
                  }`}
                >
                  Async Brief
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 border-t border-[#1E222A] pt-5 font-mono text-[11px]">
              <a
                href={SITE_CONFIG.calComUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#949BA6] hover:text-[#F4F6F8]"
              >
                cal.com/wave60/15min
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={SITE_CONFIG.xProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#06B6D4] hover:text-[#22D3EE]"
              >
                <MessageSquare className="h-3 w-3" />
                DM {SITE_CONFIG.handle}
              </a>
            </div>
          </Reveal>

          {/* Right Panel: Real Cal.com Dark Embed OR Async Brief */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-[#1E222A] bg-[#07080A]">
              {tab === "cal" ? (
                <iframe
                  title="Wave60 15-Min Strategy Call — Cal.com"
                  src={calEmbedUrl}
                  className="h-[640px] w-full border-0 bg-[#07080A]"
                  loading="lazy"
                  allow="camera; microphone; fullscreen; payment"
                />
              ) : (
                <div className="p-6 sm:p-8">
                  {submittedBrief ? (
                    <div className="space-y-5">
                      <div className="flex items-center justify-between border-b border-[#1E222A] pb-4">
                        <h3 className="font-display text-xl font-bold text-[#F4F6F8]">
                          Your formatted launch brief
                        </h3>
                        <button
                          type="button"
                          onClick={() => setSubmittedBrief(null)}
                          className="rounded border border-[#1E222A] px-3 py-1 font-mono text-[11px] text-[#949BA6] hover:text-[#F4F6F8]"
                        >
                          Edit
                        </button>
                      </div>
                      <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-[#1E222A] bg-[#0F1115] p-5 font-mono text-[12.5px] leading-relaxed text-[#F4F6F8]">
                        {submittedBrief}
                      </pre>
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <button
                          type="button"
                          onClick={copyAndOpenX}
                          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#06B6D4] px-5 text-[13px] font-semibold text-[#07080A] hover:bg-[#22D3EE]"
                        >
                          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                          {copied ? "Copied — Opening X DMs" : `Copy & DM ${SITE_CONFIG.handle}`}
                        </button>
                        <a
                          href={mailtoHref}
                          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-[#1E222A] bg-[#0F1115] px-5 text-[13px] font-medium text-[#F4F6F8] hover:border-[#2F3542]"
                        >
                          <Mail className="h-4 w-4" />
                          Send via Email
                        </a>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="b-name" className="mb-1.5 block font-mono text-[10.5px] uppercase text-[#646B77]">
                            Founder Name *
                          </label>
                          <input
                            id="b-name"
                            type="text"
                            placeholder="Alex Chen"
                            value={form.name}
                            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                            className="h-11 w-full rounded-md border border-[#1E222A] bg-[#0F1115] px-3.5 text-sm text-[#F4F6F8] placeholder-[#646B77] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="b-handle" className="mb-1.5 block font-mono text-[10.5px] uppercase text-[#646B77]">
                            X Handle *
                          </label>
                          <input
                            id="b-handle"
                            type="text"
                            placeholder="@founder_alex"
                            value={form.handle}
                            onChange={(e) => setForm((p) => ({ ...p, handle: e.target.value }))}
                            className="h-11 w-full rounded-md border border-[#1E222A] bg-[#0F1115] px-3.5 font-mono text-sm text-[#F4F6F8] placeholder-[#646B77] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="b-url" className="mb-1.5 block font-mono text-[10.5px] uppercase text-[#646B77]">
                            Product URL *
                          </label>
                          <input
                            id="b-url"
                            type="url"
                            placeholder="https://yourproduct.ai"
                            value={form.productUrl}
                            onChange={(e) => setForm((p) => ({ ...p, productUrl: e.target.value }))}
                            className="h-11 w-full rounded-md border border-[#1E222A] bg-[#0F1115] px-3.5 text-sm text-[#F4F6F8] placeholder-[#646B77] focus:border-[#06B6D4] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="b-date" className="mb-1.5 block font-mono text-[10.5px] uppercase text-[#646B77]">
                            Target Launch Date
                          </label>
                          <input
                            id="b-date"
                            type="date"
                            value={form.launchDate}
                            onChange={(e) => setForm((p) => ({ ...p, launchDate: e.target.value }))}
                            className="h-11 w-full rounded-md border border-[#1E222A] bg-[#0F1115] px-3.5 font-mono text-sm text-[#F4F6F8] focus:border-[#06B6D4] focus:outline-none [color-scheme:dark]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="b-pkg" className="mb-1.5 block font-mono text-[10.5px] uppercase text-[#646B77]">
                          Package Tier
                        </label>
                        <select
                          id="b-pkg"
                          value={selectedPackage}
                          onChange={(e) => onPackageChange(e.target.value)}
                          className="h-11 w-full rounded-md border border-[#1E222A] bg-[#0F1115] px-3.5 font-mono text-sm text-[#F4F6F8] focus:border-[#06B6D4] focus:outline-none"
                        >
                          {PACKAGE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="b-goal" className="mb-1.5 block font-mono text-[10.5px] uppercase text-[#646B77]">
                          Goal / Notes
                        </label>
                        <textarea
                          id="b-goal"
                          rows={4}
                          placeholder="What are you shipping, who is your buyer, and what timezone window should we target?"
                          value={form.goal}
                          onChange={(e) => setForm((p) => ({ ...p, goal: e.target.value }))}
                          className="w-full rounded-md border border-[#1E222A] bg-[#0F1115] p-3.5 text-sm text-[#F4F6F8] placeholder-[#646B77] focus:border-[#06B6D4] focus:outline-none"
                        />
                      </div>

                      {error && (
                        <p className="rounded border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#06B6D4] px-6 text-[13px] font-semibold text-[#07080A] hover:bg-[#22D3EE]"
                      >
                        Generate Brief
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
