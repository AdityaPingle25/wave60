import Link from "next/link";
import { Sparkles } from "lucide-react";
import { hasCustomCreatorForm, SITE_CONFIG } from "@/lib/config";

const ASK_PROMPT = encodeURIComponent(
  "Explain how Wave60 (wavesixty) helps AI and SaaS startups get a timeline takeover on launch day with staggered quote-tweets, 24h pre-launch draft approval, and transparent packages ($450 Indie Starter, $950 Growth Wave, $1,850 Scale Blitz)"
);

const AI_LINKS = [
  {
    name: "Ask ChatGPT",
    href: `https://chatgpt.com/?q=${ASK_PROMPT}`,
    badgeBg: "bg-[#F4F6F8]",
    iconColor: "text-[#07080A]",
  },
  {
    name: "Ask Claude",
    href: `https://claude.ai/new?q=${ASK_PROMPT}`,
    badgeBg: "bg-[#D97757]",
    iconColor: "text-white",
  },
  {
    name: "Ask Perplexity",
    href: `https://perplexity.ai/search?q=${ASK_PROMPT}`,
    badgeBg: "bg-[#06B6D4]",
    iconColor: "text-[#07080A]",
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#1E222A] bg-[#07080A]">
      {/* Rich cyan-to-blue-to-indigo gradient horizon wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px]"
        style={{
          background:
            "radial-gradient(ellipse 75% 80% at 50% 105%, rgba(56, 189, 248, 0.2) 0%, rgba(99, 102, 241, 0.14) 38%, rgba(6, 182, 212, 0.05) 60%, transparent 80%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        {/* Top Row: FIND WAVE60 ON ... | POLICY FAQ */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#1E222A] pb-6 font-mono text-[11.5px] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="text-[10.5px] uppercase tracking-[0.12em] text-[#646B77]">
              Find Wave60 on
            </span>
            <a
              href={SITE_CONFIG.xProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E2E8F0] transition-colors hover:text-[#38BDF8]"
            >
              X
            </a>
            <a
              href={SITE_CONFIG.calComUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E2E8F0] transition-colors hover:text-[#38BDF8]"
            >
              Cal.com
            </a>
            <Link
              href={hasCustomCreatorForm() ? SITE_CONFIG.creatorFormUrl : "/#for-creators"}
              target={hasCustomCreatorForm() ? "_blank" : undefined}
              rel={hasCustomCreatorForm() ? "noopener noreferrer" : undefined}
              className="text-[#E2E8F0] transition-colors hover:text-[#38BDF8]"
            >
              Creator Roster
            </Link>
            <Link
              href="/guides"
              className="text-[#E2E8F0] transition-colors hover:text-[#38BDF8]"
            >
              Guides
            </Link>
            <Link
              href="/tracker"
              className="text-[#E2E8F0] transition-colors hover:text-[#38BDF8]"
            >
              Tracker
            </Link>
            <Link
              href="/#launches"
              className="text-[#E2E8F0] transition-colors hover:text-[#38BDF8]"
            >
              Launch Formats
            </Link>
          </div>

          <div className="flex items-center gap-5 text-[10.5px] uppercase tracking-[0.1em] text-[#7B8494]">
            <Link href="/#policy" className="hover:text-[#F4F6F8]">
              Policy
            </Link>
            <Link href="/#faq" className="hover:text-[#F4F6F8]">
              FAQ
            </Link>
          </div>
        </div>

        {/* Middle Bar: Copyright | Ask AI about Wave60 | Email */}
        <div className="flex flex-col items-start justify-between gap-5 py-7 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7B8494]">
              © 2027 Wave60 Studio · Vetted X Launch Distribution.
            </p>
            <p className="mt-1 font-mono text-[10.5px] text-[#646B77]">
              Founder-led execution — every cast, brief, and 2–4h rollout is
              personally managed by Wave60’s founding team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="mr-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#7B8494]">
              Ask AI about Wave60
            </span>
            {AI_LINKS.map((ai) => (
              <a
                key={ai.name}
                href={ai.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-2 rounded-full border border-[#2A3140] bg-[#0D1017]/90 px-3.5 text-[12px] font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/70 hover:text-white"
              >
                <span
                  className={`inline-flex h-4 w-4 items-center justify-center rounded-full ${ai.badgeBg}`}
                >
                  <Sparkles className={`h-2.5 w-2.5 ${ai.iconColor}`} />
                </span>
                {ai.name}
              </a>
            ))}
          </div>

          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-mono text-[11.5px] text-[#A7B0BE] transition-colors hover:text-white"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>

        {/* Giant Outlined Display Wordmark with gradient stroke glow */}
        <div
          aria-hidden="true"
          className="select-none overflow-hidden pb-6 pt-6 text-center sm:pb-10 sm:pt-10"
        >
          <span
            className="block font-display text-[20vw] font-extrabold uppercase leading-[0.82] tracking-[-0.04em] text-transparent sm:text-[156px] lg:text-[188px]"
            style={{
              WebkitTextStroke: "1.4px rgba(56, 189, 248, 0.42)",
              filter: "drop-shadow(0 0 28px rgba(56, 189, 248, 0.14))",
            }}
          >
            WAVE60
          </span>
        </div>
      </div>
    </footer>
  );
}
