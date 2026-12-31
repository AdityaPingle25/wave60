export type WavePhaseId = "t5" | "t45" | "t120";

export interface SimulatedQuoteTweet {
  id: string;
  timestamp: string;
  authorTitle: string;
  authorMeta: string;
  initials: string;
  handle: string;
  body: string;
  views: string;
  likes: string;
  replies: string;
}

export interface WavePhase {
  id: WavePhaseId;
  tabLabel: string;
  shortLabel: string;
  windowLabel: string;
  progressPercent: number;
  statusText: string;
  totalViews: string;
  totalEngagement: string;
  quoteTweetsActive: string;
  founderMetrics: {
    replies: string;
    reposts: string;
    likes: string;
    views: string;
  };
  quotes: SimulatedQuoteTweet[];
}

export const WAVE_PHASES: WavePhase[] = [
  {
    id: "t5",
    tabLabel: "T+5m First Wave",
    shortLabel: "T+5m",
    windowLabel: "Initial Ignition · 0–25m",
    progressPercent: 28,
    statusText: "Wave 1 live · Seeded to early tech feeds",
    totalViews: "6.4K",
    totalEngagement: "4.8% ER",
    quoteTweetsActive: "3 / 9",
    founderMetrics: {
      replies: "38",
      reposts: "74",
      likes: "312",
      views: "6.4K",
    },
    quotes: [
      {
        id: "q1",
        timestamp: "T+5m",
        authorTitle: "Dev Builder",
        authorMeta: "AI Tools",
        initials: "DB",
        handle: "@dev_builder_ai",
        body: "Tested PulseAI before launch—cut our ticket triage from 2 hours to 10 mins. Worth checking out.",
        views: "2.1K",
        likes: "64",
        replies: "9",
      },
      {
        id: "q2",
        timestamp: "T+18m",
        authorTitle: "Indie Hacker",
        authorMeta: "SaaS",
        initials: "IH",
        handle: "@indie_shipper",
        body: "Cleanest onboarding I’ve seen in an AI workflow tool this quarter.",
        views: "1.7K",
        likes: "48",
        replies: "6",
      },
      {
        id: "q3",
        timestamp: "T+25m",
        authorTitle: "Applied ML Lead",
        authorMeta: "Agents",
        initials: "ML",
        handle: "@applied_ml_ops",
        body: "The routing logic actually handles multi-turn edge cases without breaking tone. Solid v2.",
        views: "2.6K",
        likes: "81",
        replies: "11",
      },
    ],
  },
  {
    id: "t45",
    tabLabel: "T+45m Peak Velocity",
    shortLabel: "T+45m",
    windowLabel: "Algorithmic Pickup · 25–90m",
    progressPercent: 64,
    statusText: "Wave 2 live · Trending in AI & SaaS circles",
    totalViews: "24.8K",
    totalEngagement: "5.4% ER",
    quoteTweetsActive: "6 / 9",
    founderMetrics: {
      replies: "142",
      reposts: "318",
      likes: "1.4K",
      views: "24.8K",
    },
    quotes: [
      {
        id: "q4",
        timestamp: "T+32m",
        authorTitle: "Dev Builder",
        authorMeta: "AI Tools",
        initials: "DB",
        handle: "@dev_builder_ai",
        body: "Tested PulseAI before launch—cut our ticket triage from 2 hours to 10 mins. Worth checking out.",
        views: "5.8K",
        likes: "194",
        replies: "24",
      },
      {
        id: "q5",
        timestamp: "T+44m",
        authorTitle: "Design Engineer",
        authorMeta: "DevTools",
        initials: "DE",
        handle: "@ui_latency",
        body: "The UI latency on this is wild. Huge ship by @founder_alex.",
        views: "7.2K",
        likes: "268",
        replies: "31",
      },
      {
        id: "q6",
        timestamp: "T+50m",
        authorTitle: "SaaS Operator",
        authorMeta: "B2B Growth",
        initials: "SO",
        handle: "@b2b_operator",
        body: "Replacing two brittle Zapier chains with this today. Bookmarking the demo thread.",
        views: "4.9K",
        likes: "152",
        replies: "17",
      },
    ],
  },
  {
    id: "t120",
    tabLabel: "T+2h Sustained Reach",
    shortLabel: "T+2h",
    windowLabel: "Second-Wave Resurface · 90–240m",
    progressPercent: 100,
    statusText: "Wave complete · Verified live-link report ready",
    totalViews: "41.6K",
    totalEngagement: "5.1% ER",
    quoteTweetsActive: "9 / 9",
    founderMetrics: {
      replies: "219",
      reposts: "486",
      likes: "2.1K",
      views: "41.6K",
    },
    quotes: [
      {
        id: "q7",
        timestamp: "T+95m",
        authorTitle: "AI Demo Creator",
        authorMeta: "Motion & Product",
        initials: "AD",
        handle: "@demo_craft",
        body: "Recorded a quick 40s stress test on PulseAI v2—zero hallucinations on our refund SOPs.",
        views: "11.4K",
        likes: "412",
        replies: "39",
      },
      {
        id: "q8",
        timestamp: "T+118m",
        authorTitle: "OSS Maintainer",
        authorMeta: "DevTools",
        initials: "OM",
        handle: "@oss_weekly",
        body: "Nice to see an AI launch post backed by real latency benchmarks instead of vaporware.",
        views: "6.3K",
        likes: "189",
        replies: "18",
      },
      {
        id: "q9",
        timestamp: "T+145m",
        authorTitle: "Founder & Writer",
        authorMeta: "SaaS",
        initials: "FW",
        handle: "@ship_notes",
        body: "Still showing up on my timeline two hours later—genuinely one of the tightest launches this week.",
        views: "4.8K",
        likes: "147",
        replies: "14",
      },
    ],
  },
];

export type RosterCategory =
  | "All Builders"
  | "AI & Agents"
  | "B2B SaaS"
  | "DevTools & Design";

export const ROSTER_CATEGORIES: RosterCategory[] = [
  "All Builders",
  "AI & Agents",
  "B2B SaaS",
  "DevTools & Design",
];

export interface FeaturedCreator {
  name: string;
  handle: string;
  xUrl: string;
  avatar: string;
  portfolioUrl?: string;
}

export const FEATURED_CREATORS: FeaturedCreator[] = [
  {
    name: "K2S",
    handle: "k2sbhai",
    xUrl: "https://x.com/k2sbhai",
    avatar: "/creators/k2sbhai.jpg",
    portfolioUrl: "https://www.k2sbhai.dev/",
  },
  {
    name: "Siddharth",
    handle: "buildwithsid",
    xUrl: "https://x.com/buildwithsid",
    avatar: "/creators/buildwithsid.jpg",
    portfolioUrl: "https://buildwithsid.ai/",
  },
  {
    name: "DroidBuilds",
    handle: "droidbuilds",
    xUrl: "https://x.com/droidbuilds",
    avatar: "/creators/droidbuilds.jpg",
  },
  {
    name: "Harish",
    handle: "Harish_521",
    xUrl: "https://x.com/Harish_521",
    avatar: "/creators/harish_521.jpg",
  },
];

export const K2S_AUDIENCE_PROOF = {
  stats: [
    { value: "23.4K", label: "Followers" },
    { value: "17.1M", label: "3-Month Views" },
    { value: "12.6K", label: "Median / Post" },
    { value: "7.01%", label: "Engagement" },
  ],
  roles: [
    { label: "AI Founders", count: "819", pct: 100 },
    { label: "Startup Founders", count: "612", pct: 75 },
    { label: "AI Creators", count: "523", pct: 64 },
    { label: "AI Engineers", count: "434", pct: 53 },
    { label: "AI Researchers", count: "347", pct: 42 },
    { label: "Product Builders", count: "268", pct: 33 },
    { label: "Investors", count: "141", pct: 17 },
  ],
  companies: [
    { name: "Y Combinator", count: "102" },
    { name: "Google", count: "36" },
    { name: "OpenAI", count: "31" },
    { name: "NVIDIA", count: "27" },
    { name: "Anthropic", count: "18" },
    { name: "a16z Frontier", count: "15" },
    { name: "Meta", count: "9" },
  ],
};

export interface RosterCreator {
  id: string;
  code: string;
  archetype: string;
  handle?: string;
  avatar?: string;
  xUrl?: string;
  portfolioUrl?: string;
  followers: string;
  medianViews: string;
  avgEr: string;
  audienceFit: string;
  samplePost: string;
  categories: Exclude<RosterCategory, "All Builders">[];
  tags: string[];
  recentShipNote: string;
  initials: string;
}

export const ROSTER_CREATORS: RosterCreator[] = [
  {
    id: "r1",
    code: "W60-001",
    archetype: "K2S · AI & Tech Creator",
    handle: "@k2sbhai",
    avatar: "/creators/k2sbhai.jpg",
    xUrl: "https://x.com/k2sbhai",
    portfolioUrl: "https://www.k2sbhai.dev/",
    followers: "23.4K Followers",
    medianViews: "12.6K / post",
    avgEr: "7.01%",
    audienceFit: "AI Founders · YC · OpenAI & NVIDIA replies",
    samplePost:
      "I built a mechanical honeybee in Three.js in one shot—live telemetry panel, cranks spinning at 460 rpm, single HTML file, zero external assets.",
    categories: ["AI & Agents", "DevTools & Design"],
    tags: ["AI Models", "AI Coding", "Design Tools"],
    recentShipNote:
      "17.1M views (Sep 10–Dec 17, 2026), 112 paid partnerships, 58.2% US audience.",
    initials: "K2",
  },
  {
    id: "r2",
    code: "W60-002",
    archetype: "Siddharth · Enterprise AI Engineer",
    handle: "@buildwithsid",
    avatar: "/creators/buildwithsid.jpg",
    xUrl: "https://x.com/buildwithsid",
    portfolioUrl: "https://buildwithsid.ai/",
    followers: "Verified Builder",
    medianViews: "Shared in sheet",
    avgEr: "Vetted",
    audienceFit: "AI Engineers · Full-Stack Builders",
    samplePost:
      "Full-stack agentic AI builds, interactive WebGL experiments, and architecture breakdowns from 20 years of shipping production software.",
    categories: ["AI & Agents", "DevTools & Design"],
    tags: ["Agentic AI", "LangGraph", "Next.js"],
    recentShipNote:
      "Active build-in-public creator focused on agent orchestration & UI systems.",
    initials: "BS",
  },
  {
    id: "r3",
    code: "W60-003",
    archetype: "DroidBuilds · AI & DevTools",
    handle: "@droidbuilds",
    avatar: "/creators/droidbuilds.jpg",
    xUrl: "https://x.com/droidbuilds",
    followers: "Verified Builder",
    medianViews: "Shared in sheet",
    avgEr: "Vetted",
    audienceFit: "SaaS Builders · AI Tool Users",
    samplePost:
      "Covers breaking AI models, autonomous agents, LLMs, developer tools, and startup product demos for technical founders on X.",
    categories: ["AI & Agents", "B2B SaaS"],
    tags: ["AI Tools", "LLMs", "Startups"],
    recentShipNote:
      "Hands-on product commentary and launch coverage across AI & SaaS.",
    initials: "DB",
  },
  {
    id: "r4",
    code: "W60-004",
    archetype: "Harish · Tech & Builder Creator",
    handle: "@Harish_521",
    avatar: "/creators/harish_521.jpg",
    xUrl: "https://x.com/Harish_521",
    followers: "Verified Builder",
    medianViews: "Shared in sheet",
    avgEr: "Vetted",
    audienceFit: "Indie Makers · Early Adopters",
    samplePost:
      "Hands-on builder reactions and launch-day amplification tailored in native voice—full handle analytics included 24h pre-launch.",
    categories: ["B2B SaaS"],
    tags: ["Tech Launches", "SaaS", "Builders"],
    recentShipNote:
      "Part of the Wave60 verified cohort; metrics shared inside approval sheets.",
    initials: "HR",
  },
  {
    id: "r5",
    code: "W60-027",
    archetype: "SaaS Founder & Ghostwriter",
    followers: "12.7K Tier",
    medianViews: "3.2K–7.5K / post",
    avgEr: "5.2%",
    audienceFit: "Seed Founders · B2B Operators",
    samplePost:
      "Most onboarding tools look great in demos and break by step 3. This one actually trimmed our setup time in half.",
    categories: ["B2B SaaS"],
    tags: ["B2B GTM", "PLG", "Positioning"],
    recentShipNote:
      "Anonymized cohort slot — live handle unlocked in your 24h approval sheet.",
    initials: "SF",
  },
  {
    id: "r6",
    code: "W60-031",
    archetype: "DevTools Reviewer",
    followers: "9.4K Tier",
    medianViews: "2.4K–6K / post",
    avgEr: "4.4%",
    audienceFit: "Full-Stack Devs · Tech Leads",
    samplePost:
      "SDK DX audit: zero config drift, sensible TS types out of the box, and docs that actually copy-paste cleanly.",
    categories: ["DevTools & Design"],
    tags: ["CLIs", "APIs", "DX Audits"],
    recentShipNote:
      "Anonymized cohort slot — hands-on SDK & onboarding reviews developers trust.",
    initials: "DR",
  },
];

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  selectionValue: string;
  cadence: string;
  unitBreakdown: string;
  subtitle: string;
  popular?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "indie-starter",
    name: "Indie Starter",
    price: "$450",
    selectionValue: "Indie Starter ($450)",
    cadence: "One-Time",
    unitBreakdown: "$90 / builder · 2h wave",
    subtitle: "Ideal for indie launches, v1 releases & product updates.",
    ctaLabel: "Book Indie Starter",
    features: [
      "5 Vetted Micro-Builders (3k–15k followers)",
      "Staggered 2-Hour Quote-Tweet Wave",
      "24h Pre-Launch Roster & Draft Approval Sheet",
      "Est. 6K–12K Targeted Builder Views",
      "Guaranteed Live-Post Replacement Buffer",
    ],
  },
  {
    id: "growth-wave",
    name: "Growth Wave",
    price: "$950",
    selectionValue: "Growth Wave ($950)",
    cadence: "One-Time",
    unitBreakdown: "~$105 / creator · 3h wave",
    subtitle: "Built for breakout SaaS launches seeking sustained timeline reach.",
    popular: true,
    ctaLabel: "Book Growth Wave",
    features: [
      "8 Vetted Micro-Builders + 1 High-Reach AI Creator (20k+ followers)",
      "Staggered 3-Hour Quote-Tweet Wave",
      "Launch Announcement Hook & Copy Polish",
      "24h Pre-Launch Roster & Draft Approval Sheet",
      "Est. 25K–45K Targeted Views",
    ],
  },
  {
    id: "scale-blitz",
    name: "Scale Blitz",
    price: "$1,850",
    selectionValue: "Scale Blitz ($1,850)",
    cadence: "One-Time",
    unitBreakdown: "~$132 / creator · 4h takeover",
    subtitle: "High-impact distribution for funded AI & developer startups.",
    ctaLabel: "Book Scale Blitz",
    features: [
      "12 Vetted Micro-Builders + 2 High-Reach AI Creators",
      "Staggered 4-Hour Timeline Takeover",
      "Custom Screen-Recorded Product Demo Post",
      "Priority Launch-Day Coordination & Live Report",
      "Est. 60K–110K Targeted Views",
    ],
  },
];

export const ENTERPRISE_OPTION = "Custom Enterprise Blitz ($3,500+)";

export const PACKAGE_OPTIONS = [
  "Indie Starter ($450)",
  "Growth Wave ($950)",
  "Scale Blitz ($1,850)",
  ENTERPRISE_OPTION,
];

export const TICKER_ITEMS = [
  "AI & AGENTS",
  "B2B SAAS LAUNCHES",
  "DEVTOOLS & DX",
  "STAGGERED 2–4 HR WAVES",
  "24H DRAFT APPROVAL",
  "ZERO ENGAGEMENT PODS",
  "VERIFIED LIVE-LINK REPORT",
  "PAID PARTNERSHIP COMPLIANT",
  "STANDBY REPLACEMENT BUFFER",
  "FOUNDER-FIRST COORDINATION",
];

export interface ComparisonRow {
  topic: string;
  manual: string;
  wave60: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    topic: "Creator Discovery",
    manual: "Days of cold DMs, ghosted replies & guessing who buys views",
    wave60: "Curated lineup of vetted AI & SaaS builders matched to your ICP",
  },
  {
    topic: "Draft Control",
    manual: "Unreviewed copy goes live off-brand or reads like an ad script",
    wave60: "100% pre-approved drafts in one shared sheet 24 hours ahead",
  },
  {
    topic: "Launch Timing",
    manual: "Random posts scattered over days — zero algorithmic momentum",
    wave60: "Private alert triggers staggered quote-tweets over 2–4 hours",
  },
  {
    topic: "Authenticity",
    manual: "Risk of engagement pods, bots, or copied launch templates",
    wave60: "Real builders who test the product & write in their native voice",
  },
  {
    topic: "Missed Slots",
    manual: "Creators forget launch morning — budget wasted with no backup",
    wave60: "Pre-approved standby replacement buffer covers any missed post",
  },
  {
    topic: "Verification",
    manual: "Manually chasing links in spreadsheets & DMs post-launch",
    wave60: "Verified live-link report with post status, timing & views",
  },
];

export interface ApprovalSheetRow {
  id: string;
  slot: string;
  creator: string;
  tier: string;
  draft: string;
  initialStatus: "approved" | "review";
}

export const APPROVAL_SHEET_ROWS: ApprovalSheetRow[] = [
  {
    id: "ap1",
    slot: "T+10m",
    creator: "AI Engineer & OSS Builder",
    tier: "6.8K · AI Agents",
    draft:
      "Tested PulseAI v2 on our real support triage queue—cut manual tagging from 2h/day down to 10 mins. Worth bookmarking.",
    initialStatus: "approved",
  },
  {
    id: "ap2",
    slot: "T+45m",
    creator: "SaaS Founder & Ghostwriter",
    tier: "12.7K · B2B SaaS",
    draft:
      "Most AI support tools stumble on multi-turn refund SOPs. Cleanest workflow onboarding I’ve shipped through this quarter.",
    initialStatus: "review",
  },
  {
    id: "ap3",
    slot: "T+110m",
    creator: "AI Demo & Motion Creator",
    tier: "23.4K · Product Demos",
    draft:
      "Quick 40s screen-recorded stress test below—latency is crisp and human handoff works right out of the box.",
    initialStatus: "approved",
  },
];

export type FaqCategory =
  | "All"
  | "Mechanics"
  | "Trust & Safety"
  | "Pricing & Refunds";

export const FAQ_CATEGORIES: FaqCategory[] = [
  "All",
  "Mechanics",
  "Trust & Safety",
  "Pricing & Refunds",
];

export interface FaqItem {
  question: string;
  answer: string;
  category: Exclude<FaqCategory, "All">;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: "Mechanics",
    question: "Why staggered quote-tweets over 2–4 hours instead of all at once?",
    answer:
      "Dropping ten quote-tweets within the same two minutes triggers X's coordinated-activity throttling and forces posts to compete for the exact same feed slot. Staggering verified builders across 2–4 hours feeds sustained velocity signals into the ranking algorithm, resurfaces your launch across multiple timezones, and drives stronger bookmark and signup rates.",
  },
  {
    category: "Mechanics",
    question: "What’s the difference between Wave60 and running X Ads?",
    answer:
      "X Ads buy promoted impressions from a brand handle that users immediately recognize as paid advertising—and often scroll past. Wave60 coordinates real practitioners, engineers, and SaaS founders to share your product from their own trusted accounts. You earn peer validation, technical replies, and organic quote-tweet momentum that compounds long after launch day.",
  },
  {
    category: "Trust & Safety",
    question: "Do I get to review creators and edit their drafts before launch?",
    answer:
      "Yes—100% of them. Exactly 24 hours before your launch window, you receive a shared approval sheet listing every matched creator profile, audience tier, scheduled wave slot, and custom quote-tweet draft. You can suggest edits, tweak product framing, or swap any creator that doesn't match your brand voice before a single post goes live.",
  },
  {
    category: "Mechanics",
    question: "Should creators write in their own voice or use our script?",
    answer:
      "Native creator voice always outperforms cookie-cutter scripts. If twelve accounts post identical marketing copy, audiences spot the campaign instantly and tune it out. We share your structured launch brief, key value props, and sandbox access so each builder writes in their authentic tone—and then you review and approve every word beforehand.",
  },
  {
    category: "Trust & Safety",
    question: "How do you vet creators and protect against bots or engagement pods?",
    answer:
      "Every builder in the Wave60 roster is manually audited before onboarding: we inspect follower graph authenticity, median organic views across their last 30 posts, reply depth, and topical consistency. Accounts showing recycled pod comments, giveaway spikes, or suspicious view-to-follower anomalies are permanently excluded. Zero bot accounts, ever.",
  },
  {
    category: "Trust & Safety",
    question: "How do you handle paid partnership disclosures and platform compliance?",
    answer:
      "We follow clean transparency standards so both your brand and participating creators stay protected. Creators disclose paid sponsorships appropriately (including X's native Paid Partnership label where applicable), and we never run forced follow loops, fake like exchanges, or undisclosed shilling rings.",
  },
  {
    category: "Mechanics",
    question: "Do creators actually test the product before quote-tweeting?",
    answer:
      "Yes. Once your lineup is locked, we distribute early access links, staging credentials, or sandbox API keys alongside your launch brief. That way participating builders comment on real workflows, onboarding speed, or UI details rather than generic 'congrats on the launch!' blurbs.",
  },
  {
    category: "Mechanics",
    question: "What metrics should we track on launch day (beyond views)?",
    answer:
      "Raw impressions tell only half the story. Alongside your verified live-link report and delivered campaign views, we recommend tagging your announcement link with UTMs to measure unique landing-page spikes, demo bookings, waitlist conversions, and qualified reply threads—plus bookmark-to-view ratio on your anchor post.",
  },
  {
    category: "Mechanics",
    question: "How far in advance should we book—can you handle urgent 24–48h launches?",
    answer:
      "Booking 5–7 days ahead gives you the widest creator selection and extra time for hands-on product testing. If you have a tight ship window or a surprise v2 release, we regularly accommodate urgent 24–48 hour launches subject to roster availability—just flag your target date in the booking brief or on our 15-minute call.",
  },
  {
    category: "Trust & Safety",
    question: "What happens if a creator misses their launch slot or deletes a post?",
    answer:
      "Every Wave60 package includes a pre-approved standby replacement buffer. If a scheduled creator misses their window due to a timezone conflict or deletes a live quote-tweet within 7 days, we deploy a matched backup builder at no additional cost and update your verified live-link report.",
  },
  {
    category: "Pricing & Refunds",
    question: "How do pricing, creator payouts, and invoices work?",
    answer:
      "Every package is a single upfront flat fee—no surprise platform subscriptions, hidden agency markups, or juggling separate invoices across a dozen creators. We handle 100% of creator payouts after verifying every agreed post is live, and provide a clean business invoice suitable for startup expense accounting.",
  },
  {
    category: "Pricing & Refunds",
    question: "What if our product launch date slips or we need to cancel?",
    answer:
      "Reschedule free up to 48 hours before launch. All bookings are final and non-refundable in cash once processed; cancellations 7+ days prior to launch receive 100% campaign credit valid for 6 months toward any future release. Any missed slot after standby replacement receives pro-rata credit or extra creator coverage.",
  },
];

export interface PolicyItem {
  code: string;
  title: string;
  summary: string;
  guarantee: string;
}

export const POLICY_ITEMS: PolicyItem[] = [
  {
    code: "POL-01",
    title: "Draft Approval & Brand Safety",
    summary:
      "Nothing is published without explicit founder sign-off. You retain full edit and veto rights on every creator profile and draft inside your 24-hour pre-launch approval sheet.",
    guarantee: "100% pre-approved before kickoff",
  },
  {
    code: "POL-02",
    title: "Zero-Bot & Anti-Pod Standard",
    summary:
      "We do not operate engagement pods, automated reply rings, or farmed theme accounts. Every participating profile is an active AI, SaaS, DevTools, or Design builder vetted for human reply quality.",
    guarantee: "Manual audit on every creator",
  },
  {
    code: "POL-03",
    title: "Live-Post Replacement Buffer",
    summary:
      "Every package reserves standby creators matched to your niche. Any missed window or removed quote-tweet within 7 days is automatically replaced and verified inside your post-launch link report.",
    guarantee: "7-day live-link guarantee",
  },
  {
    code: "POL-04",
    title: "Rescheduling & Campaign Credit",
    summary:
      "Reschedule free up to 48 hours before launch. All bookings are final and non-refundable in cash once processed; cancellations 7+ days prior to launch receive 100% campaign credit valid for 6 months toward any future release. Any missed slot after standby replacement receives pro-rata credit or extra creator coverage.",
    guarantee: "48h free reschedule · 6-mo credit",
  },
];
