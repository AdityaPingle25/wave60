"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import launchesRaw from "@/data/launches-sample.json";
import { Navbar } from "./navbar";
import { Footer } from "./footer";

interface LaunchRecord {
  rank: number;
  launch: string;
  company: string;
  category: string;
  date: string;
  post: string;
  account: string;
  followers: number;
  views: number;
  likes: number;
  reposts: number;
  quotes: number;
  replies: number;
  engagementRate: number;
  page: string;
}

const DATASET = launchesRaw as {
  source: string;
  license: string;
  updated: string;
  totalTracked: number;
  launches: LaunchRecord[];
};

type SortKey = "views" | "ratio" | "engagement" | "newest";

function fmt(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 100_000_000 ? 0 : 1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}K`;
  return String(n);
}

export function TrackerPageClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [smallOnly, setSmallOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("views");

  const categories = useMemo(() => {
    const set = new Set(DATASET.launches.map((l) => l.category));
    return ["All", ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = DATASET.launches.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (smallOnly && item.followers >= 100_000) return false;
      if (
        q &&
        !item.launch.toLowerCase().includes(q) &&
        !item.company.toLowerCase().includes(q) &&
        !item.account.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "ratio") {
        return b.views / Math.max(1, b.followers) - a.views / Math.max(1, a.followers);
      }
      if (sortBy === "engagement") return b.engagementRate - a.engagementRate;
      if (sortBy === "newest") return b.date.localeCompare(a.date);
      return b.views - a.views;
    });
  }, [query, category, smallOnly, sortBy]);

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F6F8]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#949BA6] hover:text-[#F4F6F8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Wave60
        </Link>

        <div className="mt-6 flex flex-col justify-between gap-6 border-b border-[#1E222A] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#06B6D4]">
              Open Benchmark Index
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.06] text-[#F4F6F8] sm:text-5xl">
              X Product Launch Benchmarks
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[#949BA6]">
              Explore {DATASET.launches.length} notable &amp; breakout small-account
              launches sampled from a public CC BY 4.0 dataset of{" "}
              {DATASET.totalTracked.toLocaleString()} launches (updated{" "}
              {DATASET.updated}).
            </p>
          </div>
          <a
            href={DATASET.source}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 rounded-md border border-[#1E222A] bg-[#0F1115] px-4 py-2 font-mono text-[11px] text-[#949BA6] hover:border-[#06B6D4] hover:text-[#F4F6F8]"
          >
            Data: Gridd (CC BY 4.0)
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Summary KPIs */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { v: "3,805", l: "Full Dataset Launches" },
            { v: "5.4B", l: "Cumulative Views" },
            { v: "1.8×", l: "Video Format Lift" },
            { v: "56%", l: "Beat Follower Count" },
          ].map((s) => (
            <div
              key={s.l}
              className="rounded-xl border border-[#1E222A] bg-[#0F1115] p-5"
            >
              <div className="font-mono text-2xl font-bold text-[#F4F6F8]">
                {s.v}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#646B77]">
                {s.l}
              </div>
            </div>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-[#1E222A] bg-[#0F1115] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#646B77]" />
              <input
                type="text"
                placeholder="Search launch or @account"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-9 w-56 rounded-md border border-[#1E222A] bg-[#07080A] pl-9 pr-3 text-[12.5px] text-[#F4F6F8] placeholder-[#646B77] focus:border-[#06B6D4] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setSmallOnly((v) => !v)}
              className={`h-9 rounded-md border px-3 font-mono text-[11px] ${
                smallOnly
                  ? "border-[#06B6D4] bg-[#06B6D4]/15 font-semibold text-[#06B6D4]"
                  : "border-[#1E222A] bg-[#07080A] text-[#949BA6] hover:text-[#F4F6F8]"
              }`}
            >
              &lt;100K followers
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-md px-2.5 py-1.5 font-mono text-[10.5px] ${
                    category === cat
                      ? "bg-[#06B6D4] font-semibold text-[#07080A]"
                      : "text-[#949BA6] hover:bg-[#14171D] hover:text-[#F4F6F8]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <select
              aria-label="Sort benchmarks"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="h-8 rounded-md border border-[#1E222A] bg-[#07080A] px-2.5 font-mono text-[11px] text-[#F4F6F8] focus:border-[#06B6D4] focus:outline-none"
            >
              <option value="views">Most views</option>
              <option value="ratio">Reach / follower</option>
              <option value="engagement">Highest ER</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="mt-5 overflow-hidden rounded-xl border border-[#1E222A] bg-[#0F1115]">
          <div className="hidden grid-cols-12 border-b border-[#1E222A] bg-[#0B0D11] px-6 py-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[#646B77] md:grid">
            <div className="col-span-1">#</div>
            <div className="col-span-5">Launch &amp; Account</div>
            <div className="col-span-2 text-right">Views</div>
            <div className="col-span-2 text-right">Reach ×</div>
            <div className="col-span-2 text-right">Date</div>
          </div>

          <div className="divide-y divide-[#1E222A]">
            {filtered.length === 0 ? (
              <div className="px-6 py-12 text-center font-mono text-xs text-[#646B77]">
                No matching launches found.
              </div>
            ) : (
              filtered.map((item) => (
                <a
                  key={`${item.rank}-${item.account}`}
                  href={item.post}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 gap-2 px-5 py-4 transition-colors hover:bg-[#14171D] md:grid-cols-12 md:items-center md:px-6"
                >
                  <div className="font-mono text-[11px] text-[#646B77] md:col-span-1">
                    {item.rank}
                  </div>
                  <div className="md:col-span-5">
                    <div className="flex items-center gap-1.5 font-display text-[14.5px] font-semibold text-[#F4F6F8] group-hover:text-[#06B6D4]">
                      <span className="truncate">{item.launch}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 group-hover:opacity-100" />
                    </div>
                    <div className="mt-0.5 font-mono text-[10.5px] text-[#646B77]">
                      {item.category} · @{item.account} · {fmt(item.followers)} followers
                    </div>
                  </div>
                  <div className="flex items-center justify-between md:col-span-6 md:grid md:grid-cols-6">
                    <div className="font-mono text-[13px] font-semibold text-[#F4F6F8] md:col-span-2 md:text-right">
                      {fmt(item.views)}
                    </div>
                    <div className="font-mono text-[12px] text-[#06B6D4] md:col-span-2 md:text-right">
                      {item.followers > 0
                        ? `${Math.round(item.views / item.followers)}×`
                        : "—"}
                    </div>
                    <div className="font-mono text-[11px] text-[#646B77] md:col-span-2 md:text-right">
                      {item.date}
                    </div>
                  </div>
                </a>
              ))
            )}
          </div>
        </div>

        <p className="mt-5 font-mono text-[11px] text-[#646B77]">
          Open data attribution: sample records sourced under CC BY 4.0 from{" "}
          <a
            href={DATASET.source}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#949BA6] underline underline-offset-4 hover:text-[#F4F6F8]"
          >
            Gridd (gridd.agency/launches)
          </a>
          . Wave60 is an independent launch distribution studio.
        </p>
      </main>
      <Footer />
    </div>
  );
}
