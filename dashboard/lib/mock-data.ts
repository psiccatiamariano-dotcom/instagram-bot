// ─── Types ──────────────────────────────────────────────────────────────────

export type Hook = {
  id: string;
  original: string;
  template: string;
  hookType: HookType;
  niche: string;
  creator: string;
  viewCount: number;
  savedAt: string;
};

export type HookType =
  | "contrast"
  | "number"
  | "call-out"
  | "myth-bust"
  | "story"
  | "question"
  | "warning";

export type MetricPoint = { date: string; value: number };
export type Metric = { label: string; value: number; change: number; series: MetricPoint[] };

export type Reel = {
  id: string;
  creator: string;
  handle: string;
  followers: number;
  thumbnail: string;
  viewCount: number;
  hook: string;
  onScreenText: string;
  transcript: string;
  postedAt: string;
  savedToVault: boolean;
};

export type ScheduledPost = {
  id: string;
  hook: string;
  angle: string;
  cta: string;
  caption: string;
  platform: ("instagram" | "tiktok")[];
  scheduledAt: string;
  status: "queued" | "posted" | "failed";
  thumbnail?: string;
};

export type TrendItem = {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  tag: "hook potential" | "explainer" | "skip";
  summary: string;
};

// ─── Helper ─────────────────────────────────────────────────────────────────

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
}

function series(days: number, base: number, variance: number): MetricPoint[] {
  return Array.from({ length: days }, (_, i) => ({
    date: daysAgo(days - i),
    value: Math.max(0, Math.round(base + (Math.random() - 0.5) * variance)),
  }));
}

// ─── Hook Vault ─────────────────────────────────────────────────────────────

export const HOOKS: Hook[] = [
  {
    id: "h1",
    original: "OpenAI just killed Midjourney",
    template: "[BIG PLAYER] just killed [COMPETITOR]",
    hookType: "contrast",
    niche: "AI",
    creator: "@aiartisanx",
    viewCount: 2_400_000,
    savedAt: daysAgo(2),
  },
  {
    id: "h2",
    original: "Stop using ChatGPT like this",
    template: "Stop using [TOOL] like [X]",
    hookType: "call-out",
    niche: "AI",
    creator: "@promptpro",
    viewCount: 1_800_000,
    savedAt: daysAgo(3),
  },
  {
    id: "h3",
    original: "5 AI tools I wish I knew 2 years ago",
    template: "[NUMBER] [things/tools/hacks] I wish I knew [TIME] ago",
    hookType: "number",
    niche: "AI",
    creator: "@techwithtony",
    viewCount: 3_100_000,
    savedAt: daysAgo(5),
  },
  {
    id: "h4",
    original: "Nobody is talking about this Claude feature",
    template: "Nobody is talking about [X]",
    hookType: "myth-bust",
    niche: "AI",
    creator: "@claudefan99",
    viewCount: 980_000,
    savedAt: daysAgo(7),
  },
  {
    id: "h5",
    original: "I made $10K in 30 days using AI — here's exactly how",
    template: "I made $[AMOUNT] in [TIMEFRAME] using [X] — here's exactly how",
    hookType: "story",
    niche: "Business",
    creator: "@solobizpro",
    viewCount: 5_200_000,
    savedAt: daysAgo(10),
  },
  {
    id: "h6",
    original: "Are you still manually editing your reels?",
    template: "Are you still [doing X] manually?",
    hookType: "question",
    niche: "Creators",
    creator: "@creatorhacks",
    viewCount: 720_000,
    savedAt: daysAgo(12),
  },
  {
    id: "h7",
    original: "Warning: this AI tool will replace your entire team",
    template: "Warning: [X] will replace [Y]",
    hookType: "warning",
    niche: "AI",
    creator: "@futurework_",
    viewCount: 1_500_000,
    savedAt: daysAgo(14),
  },
  {
    id: "h8",
    original: "This is what 90% of creators get wrong about hooks",
    template: "This is what [X]% of [audience] get wrong about [Y]",
    hookType: "myth-bust",
    niche: "Creators",
    creator: "@hookmaster",
    viewCount: 2_100_000,
    savedAt: daysAgo(16),
  },
  {
    id: "h9",
    original: "The one prompt that 10x'd my productivity",
    template: "The one [thing] that [METRIC]x'd my [outcome]",
    hookType: "story",
    niche: "Productivity",
    creator: "@deepworkdan",
    viewCount: 870_000,
    savedAt: daysAgo(18),
  },
  {
    id: "h10",
    original: "3 AI tools that print money while you sleep",
    template: "[NUMBER] [tools/systems] that [outcome] while you [X]",
    hookType: "number",
    niche: "Business",
    creator: "@passivewithAI",
    viewCount: 4_400_000,
    savedAt: daysAgo(20),
  },
  {
    id: "h11",
    original: "I tested every AI video tool so you don't have to",
    template: "I tested every [category] so you don't have to",
    hookType: "story",
    niche: "AI",
    creator: "@aireviewer",
    viewCount: 1_300_000,
    savedAt: daysAgo(22),
  },
  {
    id: "h12",
    original: "Your content strategy is broken — here's the fix",
    template: "Your [X] is broken — here's the fix",
    hookType: "call-out",
    niche: "Creators",
    creator: "@contentfix",
    viewCount: 660_000,
    savedAt: daysAgo(25),
  },
];

export const HOOK_TYPES: HookType[] = [
  "contrast",
  "number",
  "call-out",
  "myth-bust",
  "story",
  "question",
  "warning",
];

export const NICHES = ["AI", "Business", "Creators", "Productivity"];

// ─── Analytics ──────────────────────────────────────────────────────────────

export const ANALYTICS_METRICS: Metric[] = [
  {
    label: "Views",
    value: 284_000,
    change: 12.4,
    series: series(90, 280_000, 80_000),
  },
  {
    label: "Saves",
    value: 8_200,
    change: 7.1,
    series: series(90, 8_000, 2_500),
  },
  {
    label: "Follows",
    value: 1_140,
    change: -3.2,
    series: series(90, 1_100, 400),
  },
  {
    label: "DMs",
    value: 342,
    change: 22.8,
    series: series(90, 320, 120),
  },
];

export const HEATER_REELS = [
  {
    id: "r1",
    hook: "OpenAI just killed Midjourney — my full breakdown",
    viewCount: 824_000,
    medianMultiple: 4.2,
    postedAt: daysAgo(4),
    note: "First-mover take on the Sora announcement — posted within 2 hours of the news.",
  },
  {
    id: "r2",
    hook: "5 AI tools I use every single day (2025 edition)",
    viewCount: 612_000,
    medianMultiple: 3.1,
    postedAt: daysAgo(9),
    note: "Number hook + 'every day' specificity drove high save rate (9.4%).",
  },
  {
    id: "r3",
    hook: "Stop sleeping on Claude's Projects feature",
    viewCount: 490_000,
    medianMultiple: 2.5,
    postedAt: daysAgo(14),
    note: "Call-out hook targeting ChatGPT loyalists — strong comment engagement.",
  },
  {
    id: "r4",
    hook: "I built a content system that runs itself",
    viewCount: 445_000,
    medianMultiple: 2.3,
    postedAt: daysAgo(18),
    note: "Aspirational story hook; B-roll of Notion dashboard kept watch-through high.",
  },
  {
    id: "r5",
    hook: "The AI tool every creator needs (and nobody mentions)",
    viewCount: 398_000,
    medianMultiple: 2.0,
    postedAt: daysAgo(22),
    note: "Mystery + 'nobody mentions' scarcity frame drove shares from creator accounts.",
  },
];

// ─── Competitor Tracker ──────────────────────────────────────────────────────

const CREATORS = [
  { handle: "@levelsio", name: "Pieter Levels", followers: 410_000 },
  { handle: "@thefutur", name: "Chris Do", followers: 3_800_000 },
  { handle: "@mrbuiltdiff", name: "Built Different", followers: 820_000 },
  { handle: "@aiexplained_", name: "AI Explained", followers: 1_200_000 },
  { handle: "@tibo_maker", name: "Tibo Louis-Lucas", followers: 290_000 },
  { handle: "@growthinreverse", name: "Growth In Reverse", followers: 560_000 },
  { handle: "@nathanbaugh27", name: "Nathan Baugh", followers: 480_000 },
  { handle: "@jasonlevin_", name: "Jason Levin", followers: 340_000 },
];

const REEL_HOOKS = [
  "I made $47K with one post — here's the framework",
  "7 brutal truths about building an audience in 2025",
  "The algorithm changed again — here's what actually works",
  "Stop posting and do THIS instead",
  "Nobody tells you this about going viral",
  "I studied 1,000 viral reels — here are the patterns",
  "The creator economy is lying to you",
  "This AI tool replaced my entire content team",
  "How I went from 0 to 100K in 6 months",
  "3 reasons your views dropped and how to fix them",
];

export const COMPETITOR_REELS: Reel[] = CREATORS.flatMap((creator, ci) =>
  Array.from({ length: 5 }, (_, ri) => ({
    id: `cr${ci}-${ri}`,
    creator: creator.name,
    handle: creator.handle,
    followers: creator.followers,
    thumbnail: "",
    viewCount: Math.round(
      (Math.random() * 2_000_000 + 200_000) * (creator.followers / 500_000)
    ),
    hook: REEL_HOOKS[(ci * 5 + ri) % REEL_HOOKS.length],
    onScreenText: `"${REEL_HOOKS[(ci * 5 + ri + 1) % REEL_HOOKS.length]}"`,
    transcript: `Opening hook. Main insight about the topic. Call to action at the end.`,
    postedAt: daysAgo(ri * 2 + 1),
    savedToVault: false,
  }))
).sort((a, b) => b.viewCount - a.viewCount);

// ─── Scheduler ───────────────────────────────────────────────────────────────

function daysFromNow(n: number, hour = 9): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

export const SCHEDULED_POSTS: ScheduledPost[] = [
  {
    id: "sp1",
    hook: "OpenAI just killed Midjourney — my breakdown",
    angle: "First-mover take with visual comparison",
    cta: "Follow for daily AI breakdowns",
    caption:
      "OpenAI just dropped something that changes everything for creators.\n\nHere's what Midjourney needs to do now 👇\n\n#AI #CreatorEconomy #OpenAI",
    platform: ["instagram", "tiktok"],
    scheduledAt: daysFromNow(1, 9),
    status: "queued",
  },
  {
    id: "sp2",
    hook: "5 AI tools I use every single day",
    angle: "Personal toolkit with B-roll screen recordings",
    cta: "Save this for later",
    caption:
      "My actual daily AI stack — no fluff, just what works.\n\nTools 3 and 5 will surprise you 🔥\n\n#AITools #Productivity #CreatorTools",
    platform: ["instagram"],
    scheduledAt: daysFromNow(3, 12),
    status: "queued",
  },
  {
    id: "sp3",
    hook: "Stop sleeping on Claude's Projects feature",
    angle: "Tutorial with live demo",
    cta: "Link in bio for the full workflow",
    caption:
      "The one Claude feature nobody is using (and it's free).\n\nI walked through it live — watch till the end 👀\n\n#Claude #AI #ContentCreator",
    platform: ["instagram", "tiktok"],
    scheduledAt: daysFromNow(5, 18),
    status: "queued",
  },
  {
    id: "sp4",
    hook: "I built a content system that runs itself",
    angle: "Behind-the-scenes Notion + Claude walkthrough",
    cta: "DM me 'SYSTEM' for the template",
    caption:
      "My content system runs while I sleep. Here's the full setup 🧵\n\n#ContentStrategy #Automation #AI",
    platform: ["instagram"],
    scheduledAt: daysFromNow(-2, 9),
    status: "posted",
  },
];

// ─── Content Calendar ────────────────────────────────────────────────────────

export const CALENDAR_POSTS = SCHEDULED_POSTS.map((p) => ({
  ...p,
  script: `HOOK:\n${p.hook}\n\nANGLE:\n${p.angle}\n\nBODY:\n[Insert 3 key points about ${p.hook.toLowerCase()}]\n\nCTA:\n${p.cta}`,
}));

// ─── What's Trending ─────────────────────────────────────────────────────────

export const TREND_SOURCES = [
  "Anthropic Blog",
  "OpenAI Blog",
  "Google DeepMind",
  "MIT Technology Review",
  "The Verge AI",
  "TechCrunch AI",
  "Hugging Face Blog",
  "Lenny's Newsletter",
  "Every.to",
  "X AI List",
  "Hacker News AI",
  "TLDR AI",
];

export const TREND_ITEMS: TrendItem[] = [
  {
    id: "t1",
    title: "Claude 4 Opus can now run month-long autonomous tasks",
    source: "Anthropic Blog",
    url: "#",
    publishedAt: new Date().toISOString(),
    tag: "hook potential",
    summary:
      "Anthropic released Claude 4 Opus with extended autonomous task support — the model can now maintain context and execute multi-step plans over 30+ day windows.",
  },
  {
    id: "t2",
    title: "OpenAI launches GPT-5 with native video understanding",
    source: "OpenAI Blog",
    url: "#",
    publishedAt: new Date(Date.now() - 2 * 3600_000).toISOString(),
    tag: "hook potential",
    summary:
      "GPT-5 ships with real-time video analysis — paste a YouTube link and ask questions about the content without downloading anything.",
  },
  {
    id: "t3",
    title: "Google Gemini Ultra 2.0 beats humans on MATH benchmarks",
    source: "Google DeepMind",
    url: "#",
    publishedAt: new Date(Date.now() - 4 * 3600_000).toISOString(),
    tag: "explainer",
    summary:
      "DeepMind's latest model achieves 94.7% on MATH-500, surpassing the average PhD student on competition-level problems.",
  },
  {
    id: "t4",
    title: "Meta open-sources its image-to-3D model",
    source: "Hacker News AI",
    url: "#",
    publishedAt: new Date(Date.now() - 6 * 3600_000).toISOString(),
    tag: "hook potential",
    summary:
      "Meta releases Segment Anything 3D, converting any 2D image into a fully textured 3D model in under 10 seconds on consumer hardware.",
  },
  {
    id: "t5",
    title: "AI music tool Suno 4 generates full albums from one sentence",
    source: "The Verge AI",
    url: "#",
    publishedAt: new Date(Date.now() - 8 * 3600_000).toISOString(),
    tag: "hook potential",
    summary:
      "Suno's latest version produces 12-track albums with consistent style, mastered audio, and cover art — all from a single text prompt.",
  },
  {
    id: "t6",
    title: "How transformer attention actually works — an interactive guide",
    source: "MIT Technology Review",
    url: "#",
    publishedAt: new Date(Date.now() - 10 * 3600_000).toISOString(),
    tag: "explainer",
    summary:
      "A deep-dive into scaled dot-product attention with live visualizations showing token relationships in real models.",
  },
  {
    id: "t7",
    title: "Runway Gen-4 turns any image into a cinematic clip",
    source: "TechCrunch AI",
    url: "#",
    publishedAt: new Date(Date.now() - 12 * 3600_000).toISOString(),
    tag: "hook potential",
    summary:
      "Runway's fourth-generation model produces 4K video from a single reference image with consistent character identity across scenes.",
  },
  {
    id: "t8",
    title: "The state of LLM fine-tuning in 2025 — what actually works",
    source: "Hugging Face Blog",
    url: "#",
    publishedAt: new Date(Date.now() - 14 * 3600_000).toISOString(),
    tag: "explainer",
    summary:
      "A comprehensive benchmarking report comparing LoRA, QLoRA, DoRA, and full fine-tuning across seven model families.",
  },
  {
    id: "t9",
    title: "Why AI startups are killing SaaS subscriptions",
    source: "Every.to",
    url: "#",
    publishedAt: new Date(Date.now() - 16 * 3600_000).toISOString(),
    tag: "hook potential",
    summary:
      "Usage-based pricing is replacing subscriptions as AI companies realize per-output billing better aligns with value delivered.",
  },
  {
    id: "t10",
    title: "Nvidia announces Blackwell Ultra GPUs for consumer market",
    source: "X AI List",
    url: "#",
    publishedAt: new Date(Date.now() - 20 * 3600_000).toISOString(),
    tag: "skip",
    summary:
      "Nvidia's next-gen consumer GPU lineup includes an AI-accelerated variant with 48GB VRAM for local model inference.",
  },
  {
    id: "t11",
    title: "Anthropic's economic index tracks AI labor displacement in real time",
    source: "Anthropic Blog",
    url: "#",
    publishedAt: new Date(Date.now() - 22 * 3600_000).toISOString(),
    tag: "explainer",
    summary:
      "A new dashboard tracks which professional roles are most frequently augmented or replaced by Claude across enterprise deployments.",
  },
  {
    id: "t12",
    title: "1,000 solo founders using AI agents — what they learned",
    source: "Lenny's Newsletter",
    url: "#",
    publishedAt: new Date(Date.now() - 26 * 3600_000).toISOString(),
    tag: "hook potential",
    summary:
      "Survey of indie builders reveals agent-powered solo founders are outpacing 5-person teams on shipping speed and revenue per employee.",
  },
  {
    id: "t13",
    title: "AI coding assistants now write 40% of code at major tech firms",
    source: "TLDR AI",
    url: "#",
    publishedAt: new Date(Date.now() - 30 * 3600_000).toISOString(),
    tag: "hook potential",
    summary:
      "GitHub Copilot's annual report shows AI-generated code crossing the 40% threshold at companies with 1,000+ engineers.",
  },
  {
    id: "t14",
    title: "Vector databases explained — when you actually need one",
    source: "Hugging Face Blog",
    url: "#",
    publishedAt: new Date(Date.now() - 34 * 3600_000).toISOString(),
    tag: "skip",
    summary:
      "A practical guide to choosing between Pinecone, Weaviate, and pgvector for RAG applications at different scale points.",
  },
];
