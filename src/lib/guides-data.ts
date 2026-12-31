export interface GuideArticle {
  id: string;
  tag: string;
  title: string;
  summary: string;
  readTime: string;
  category: "Playbook" | "Pricing" | "Benchmarks" | "Trust & Safety";
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
  checklist?: string[];
}

export const WAVE60_GUIDES: GuideArticle[] = [
  {
    id: "staggered-vs-burst",
    tag: "Playbook",
    category: "Playbook",
    readTime: "5 min read",
    title: "Staggered 2–4 hour waves vs. all-at-once bursts: how X ranks launch velocity",
    summary:
      "Why spacing vetted builder quote-tweets across a controlled 2–4 hour window keeps your launch resurfaced without triggering spam throttling.",
    keyTakeaways: [
      "Dropping 10+ identical-looking quote-tweets in 90 seconds can cannibalize feed slots and trigger coordinated-activity filters.",
      "Three micro-waves (T+5m ignition, T+45m algorithmic pickup, T+2h cross-timezone resurface) compound impressions on a single anchor post.",
      "Every quote-tweet should add a real product takeaway, benchmark, or 30–45s screen capture rather than generic praise.",
    ],
    sections: [
      {
        heading: "1. The First-Hour Signal vs. Sustained Momentum",
        body: "Early replies, bookmarks, and quote-tweets within the first 45 minutes tell X's ranking system that a post deserves broader 'For You' distribution. However, when every creator posts at the exact same second, their posts compete against each other in the same refresh cycle and fade out rapidly after 20 minutes.",
      },
      {
        heading: "2. How Wave60 Paces a Launch Window",
        body: "We group your matched builders into three staggered cohorts: early ignition (T+5m to T+25m) to establish velocity, mid-wave authority builders (T+35m to T+90m) to capture peak feed overlap, and late-wave demos (T+95m to T+4h) to carry the announcement into US/EU/Asia timezone handoffs.",
      },
      {
        heading: "3. One Anchor Post, Zero Split Attention",
        body: "Avoid posting separate announcement threads across company and founder accounts on the same morning. Pick one anchor post—usually the founder's personal account with a native product video—and route every quote-tweet directly to that URL.",
      },
    ],
    checklist: [
      "Lead with a crisp 30–60s native video demo on the anchor post",
      "Keep external links in the first reply (or clean end-of-post CTA)",
      "Stagger builder quote-tweets across 2–4 hours, not 2 minutes",
      "Reply to every thoughtful technical comment during the first 2 hours",
    ],
  },
  {
    id: "choose-launch-studio",
    tag: "Scorecard",
    category: "Trust & Safety",
    readTime: "6 min read",
    title: "How to choose an X launch distribution studio (12-point scorecard)",
    summary:
      "The exact vetting questions AI and SaaS founders should ask before paying for a coordinated X launch wave.",
    keyTakeaways: [
      "Always require full draft and creator review at least 24 hours before launch day.",
      "Evaluate median organic views across the last 30 posts—never raw follower counts.",
      "Confirm there is a written standby replacement buffer for missed slots or deleted posts.",
    ],
    sections: [
      {
        heading: "1. Audience Overlap Beats Raw Follower Counts",
        body: "A 7K-follower AI engineer whose replies are full of YC founders and senior developers routinely drives more trial signups than a 150K general-news repost account. Ask whether the studio matches creators by buyer persona or just dumps your brief into a broadcast channel.",
      },
      {
        heading: "2. Anti-Pod & Bot Hygiene",
        body: "Warning signs include repetitive one-word comments ('Amazing!', 'Huge!'), sudden follower spikes with zero reply depth, and identical templated copy posted by multiple accounts. Clean studios audit median views and human reply quality manually.",
      },
      {
        heading: "3. Operational Control on Launch Morning",
        body: "You should know exactly who is posting, when their slot fires, and what their draft says 24 hours prior to kickoff. After the wave closes, expect a verified live-link report covering status, timing, and public views.",
      },
    ],
    checklist: [
      "Do I see every creator profile & draft 24h before launch?",
      "Are creators vetted for median organic views (not just follower count)?",
      "Are paid partnership disclosures respected cleanly?",
      "Is there a free standby replacement buffer if someone misses their slot?",
      "Can I reschedule without penalty if my ship date slips 48h?",
    ],
  },
  {
    id: "pricing-benchmarks",
    tag: "Pricing",
    category: "Pricing",
    readTime: "4 min read",
    title: "X launch pricing benchmarks: what indie, growth, and funded waves cost",
    summary:
      "A plain-English breakdown of self-serve micro-builder waves ($450–$1,850) versus large agency 1M-view retainers ($25K–$100K+).",
    keyTakeaways: [
      "Most indie & seed-stage AI startups don't need a $25K+ agency retainer to trigger meaningful launch momentum.",
      "Micro-builder cohorts ($90–$135/creator managed) offer higher reply relevance and lower effective risk for v1/v2 ships.",
      "Reserve $25K+ high-volume campaigns for major Series A/B moments, foundation model drops, or global brand pushes.",
    ],
    sections: [
      {
        heading: "1. Tier 1: Micro-Builder Waves ($450 – $1,850)",
        body: "Designed for indie hackers, bootstrapped SaaS teams, and pre-seed AI launches. Coordinating 5–14 vetted builders (3K–25K followers) gives you credible peer validation, 24h draft control, and targeted technical traffic without burning runway.",
      },
      {
        heading: "2. Tier 2: Custom Series A Blitzes ($3,500 – $10,000+)",
        body: "When launching a major fundraise, open-source repo, or multi-feature platform release, expanding to 25–50+ creators across multiple days compounds momentum and dominates niche timelines.",
      },
      {
        heading: "3. Tier 3: Enterprise Guaranteed-Reach Retainers ($25,000+)",
        body: "Large agency retainers (like Gridd's 1M-view guaranteed package around ~$25K or high-end launch film studios at $100K+) make sense when you have big PR/fundraise budgets and need massive top-of-funnel impression volume.",
      },
    ],
  },
  {
    id: "48-hour-launch-plan",
    tag: "Checklist",
    category: "Playbook",
    readTime: "5 min read",
    title: "The 48-hour AI product launch playbook on X",
    summary:
      "Hour-by-hour execution plan covering your brief, sandbox access, creator casting, draft approval sheet, and launch-day reply loop.",
    keyTakeaways: [
      "T-48h: Lock your anchor post video, UTM tracking link, and staging/sandbox logins for creators.",
      "T-24h: Review and approve every creator profile and custom quote-tweet draft in one sheet.",
      "T+0m to T+4h: Trigger staggered creator wave and actively respond to every technical question.",
    ],
    sections: [
      {
        heading: "Day 1 (T-48h to T-24h): Brief, Video & Access",
        body: "Keep your launch video tight: hook in the first 3 seconds with the exact workflow solved, show the real UI (no fluffy stock transitions), and end with the URL. Give participating builders quick sandbox access so they can quote real details.",
      },
      {
        heading: "T-24h: Lock the Approval Sheet",
        body: "Check tone, accuracy, and timing slots. Fix any product terminology mistakes before kickoff. Confirm the exact UTC launch minute so the staggered alert fires automatically once your anchor post is live.",
      },
      {
        heading: "Launch Day (T+0m to T+4h): Compound the Replies",
        body: "Stay online for the first two hours. Reply fast to questions on pricing, model support, latency, and integrations. Every founder reply extends thread lifespan and lifts conversion rates on incoming quote-tweet traffic.",
      },
    ],
    checklist: [
      "Anchor video exported at 1080p with readable UI captions",
      "UTM-tagged destination URL ready for signup attribution",
      "Pricing / waitlist page stress-tested for traffic spikes",
      "Approval sheet locked 24h before kickoff",
    ],
  },
  {
    id: "video-vs-text-data",
    tag: "Data",
    category: "Benchmarks",
    readTime: "4 min read",
    title: "Video vs. image vs. text: takeaways from 3,805 tracked X launches",
    summary:
      "Key patterns from public CC BY 4.0 launch tracker data showing how small accounts punch far above their follower count.",
    keyTakeaways: [
      "Across 3,805 tracked launches (5.4B total views), 2,437 lead with video—averaging 147.7K median views vs. 80.5K for text/image (1.8× lift).",
      "56% of tracked launches generated more views than the posting account's total follower count thanks to quote-tweets and reposts.",
      "AI launches lead every major category with a 198.1K median view count.",
    ],
    sections: [
      {
        heading: "1. Native Video Carries Distribution",
        body: "Auto-playing product demos stop thumbs in crowded timelines far better than static screenshots. Show the problem, the click, and the output in under 45 seconds—assume 80% of viewers watch on mute.",
      },
      {
        heading: "2. Follower Count Isn't the Ceiling",
        body: "In the public launch dataset, smaller accounts routinely clear 10× to 1,000×+ their follower count when a strong product announcement meets concentrated repost and quote-tweet momentum.",
      },
      {
        heading: "3. Data Credit & Methodology",
        body: "Aggregate benchmark figures cited here come from Gridd's public CC BY 4.0 Launch Tracker dataset (gridd.agency/launches, last read Dec 29, 2026) and reflect public X post metrics.",
      },
    ],
  },
  {
    id: "disclosure-and-safety",
    tag: "Compliance",
    category: "Trust & Safety",
    readTime: "3 min read",
    title: "Paid partnership disclosures & keeping your brand safe on X",
    summary:
      "Why transparent labeling, native creator voice, and zero engagement pods protect long-term founder reputation.",
    keyTakeaways: [
      "Transparent Paid Partnership labels build trust with skeptical developer audiences and satisfy platform rules.",
      "We never operate automated reply rings, forced follow loops, or fake engagement exchanges.",
      "Honest builder impressions convert better than scripted corporate endorsements.",
    ],
    sections: [
      {
        heading: "1. Disclosure Protects Both Sides",
        body: "Developers and founders can smell undisclosed ads from a mile away. Proper disclosure keeps both your startup and participating creators compliant with X policies and advertising guidelines—without hurting performance when the product genuinely holds up.",
      },
      {
        heading: "2. Real Testing Creates Credible Copy",
        body: "When a builder actually runs your tool for 10 minutes before launch, their quote-tweet highlights real UX details, speed, or edge cases. That authenticity is why staggered builder waves outperform banner ads.",
      },
    ],
  },
];
