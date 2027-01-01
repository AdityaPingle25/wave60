"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Mail,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { Reveal } from "./motion-primitives";

interface FreeLineupProps {
  selectedFormat?: string;
}

const LAUNCH_WINDOWS = [
  "This week (urgent 24–48h)",
  "Next 7 days",
  "In 2–4 weeks",
  "Flexible / Planning Q1",
];

export function FreeLineup({ selectedFormat }: FreeLineupProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [startupUrl, setStartupUrl] = useState("");
  const [launchWindow, setLaunchWindow] = useState(LAUNCH_WINDOWS[1]);
  const [error, setError] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !startupUrl.trim()) {
      setError("Please enter your name, work email, and startup URL.");
      return;
    }
    setError(null);
    const brief = [
      `WAVE60 — FREE 5-CREATOR LAUNCH LINEUP REQUEST`,
      `──────────────────────────────────────────────`,
      `Name: ${name.trim()}`,
      `Work Email: ${email.trim()}`,
      `Startup URL: ${startupUrl.trim()}`,
      `Launch Window: ${launchWindow}`,
      selectedFormat ? `Selected Format: ${selectedFormat}` : null,
      ``,
      `Requesting 5 audience-matched X builders + median analytics report.`,
    ]
      .filter(Boolean)
      .join("\n");
    setSubmittedBrief(brief);
  };

  const handleCopyAndOpenDMs = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // clipboard fallback
    }
    window.open(SITE_CONFIG.xProfileUrl, "_blank", "noopener,noreferrer");
  };

  const mailtoHref = submittedBrief
    ? `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
        `Free 5-Creator Lineup Request — ${name.trim()}`
      )}&body=${encodeURIComponent(submittedBrief)}`
    : `mailto:${SITE_CONFIG.contactEmail}`;

  return (
    <section
      id="free-lineup"
      className="border-b border-[#222226] bg-[#09090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-2xl border border-[#222226] bg-[#111114] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          {/* Left Pitch */}
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#222226] bg-[#09090B] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#06B6D4]">
              <Sparkles className="h-3 w-3" />
              20-Second Lead Magnet · $0
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.08] text-[#FAFAFA] sm:text-4xl">
              Get a Free 5-Creator Launch Lineup.
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#A1A1AA]">
              Drop your startup URL and target launch window. Within 24 hours,
              we send a custom shortlist of 5 vetted AI &amp; SaaS builders whose
              followers match your exact buyers—zero obligation to book.
            </p>

            {selectedFormat && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#06B6D4]/40 bg-[#06B6D4]/10 px-3 py-1.5 font-mono text-[11px] text-[#06B6D4]">
                Format pre-selected: {selectedFormat}
              </div>
            )}

            <ul className="mt-6 space-y-2.5 font-mono text-[11.5px] text-[#A1A1AA]">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
                5 vetted builders matched to your ICP
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
                Median organic views &amp; audience overlap %
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
                Custom roster quote (starting from $450)
              </li>
            </ul>
          </Reveal>

          {/* Right Interactive 20-Second Card */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="rounded-xl border border-[#222226] bg-[#09090B] p-6 sm:p-7">
              {submittedBrief ? (
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3 border-b border-[#222226] pb-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#06B6D4]">
                        <Check className="h-3.5 w-3.5" />
                        Lineup Request Ready
                      </div>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#FAFAFA]">
                        Your 5-creator brief is locked in.
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedBrief(null)}
                      className="rounded-md border border-[#222226] px-3 py-1 font-mono text-[11px] text-[#A1A1AA] hover:text-[#FAFAFA]"
                    >
                      Edit
                    </button>
                  </div>

                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-[#222226] bg-[#111114] p-4 font-mono text-[12px] leading-relaxed text-[#FAFAFA]">
                    {submittedBrief}
                  </pre>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleCopyAndOpenDMs}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-4 text-[13px] font-semibold text-[#09090B] transition-colors hover:bg-[#22D3EE]"
                    >
                      {copied ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      {copied
                        ? "Copied — Opening @wavesixty"
                        : "Copy Brief & Open @wavesixty DMs"}
                    </button>
                    <a
                      href={SITE_CONFIG.calComUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#222226] bg-[#111114] px-4 text-[13px] font-semibold text-[#FAFAFA] transition-colors hover:border-[#06B6D4]"
                    >
                      <Calendar className="h-4 w-4 text-[#06B6D4]" />
                      Book 15-Min Lineup Walkthrough
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="text-center">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA] hover:text-[#FAFAFA]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Or send via email ({SITE_CONFIG.contactEmail})
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fl-name"
                        className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#71717A]"
                      >
                        Name *
                      </label>
                      <input
                        id="fl-name"
                        type="text"
                        required
                        placeholder="Alex Chen"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-11 w-full rounded-lg border border-[#222226] bg-[#111114] px-3.5 text-sm text-[#FAFAFA] placeholder-[#71717A] focus:border-[#06B6D4] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="fl-email"
                        className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#71717A]"
                      >
                        Work Email *
                      </label>
                      <input
                        id="fl-email"
                        type="email"
                        required
                        placeholder="alex@yourstartup.ai"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 w-full rounded-lg border border-[#222226] bg-[#111114] px-3.5 text-sm text-[#FAFAFA] placeholder-[#71717A] focus:border-[#06B6D4] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fl-url"
                        className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#71717A]"
                      >
                        Startup URL *
                      </label>
                      <input
                        id="fl-url"
                        type="url"
                        required
                        placeholder="https://yourproduct.ai"
                        value={startupUrl}
                        onChange={(e) => setStartupUrl(e.target.value)}
                        className="h-11 w-full rounded-lg border border-[#222226] bg-[#111114] px-3.5 text-sm text-[#FAFAFA] placeholder-[#71717A] focus:border-[#06B6D4] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="fl-window"
                        className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#71717A]"
                      >
                        Launch Window
                      </label>
                      <select
                        id="fl-window"
                        value={launchWindow}
                        onChange={(e) => setLaunchWindow(e.target.value)}
                        className="h-11 w-full rounded-lg border border-[#222226] bg-[#111114] px-3.5 font-mono text-xs text-[#FAFAFA] focus:border-[#06B6D4] focus:outline-none"
                      >
                        {LAUNCH_WINDOWS.map((w) => (
                          <option key={w} value={w}>
                            {w}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {error && (
                    <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs text-red-300">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-6 text-[13.5px] font-semibold text-[#09090B] transition-colors hover:bg-[#22D3EE]"
                  >
                    <Sparkles className="h-4 w-4" />
                    Get My Free 5-Creator Lineup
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
