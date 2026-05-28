# @tenfoldmarc Creator Dashboard

## Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 14 (App Router) | `/dashboard` subdirectory inside this repo |
| Styling | Tailwind CSS + shadcn-style components | Hand-rolled components in `components/ui/` |
| Charts | Recharts | Sparklines only — lightweight, no canvas issues |
| Date handling | date-fns | Content calendar date math |
| Icons | Lucide React | Consistent stroke-icon set |
| Type | TypeScript | Strict mode off; `any` avoided |

## Design decisions

**Dark mode only.** The `<html>` tag has `class="dark"` hardcoded. No light-mode toggle needed — this is a personal creator tool.

**Terracotta accent (#C84B31).** Defined as `terra-500` in the Tailwind config (`tailwind.config.ts`). Use `terra-400` for text on dark backgrounds (better contrast), `terra-500` for icon fills and button backgrounds.

**Surface tokens.** Three surface levels avoid arbitrary hex values in JSX:
- `surface-muted` (#141414) — sidebar, inputs, code blocks
- `surface` (#1A1A1A) — cards
- `surface-raised` (#222222) — hover states
- `surface-border` (#2E2E2E) — dividers and card borders

**Sidebar fixed at 224px (`w-56`).** Main content scrolls independently (`overflow-y-auto` on `<main>`).

**All data is mocked.** Real integrations are stubbed — wire up real APIs by replacing the exports in `lib/mock-data.ts`.

## Pages

| Route | File | Description |
|---|---|---|
| `/hook-vault` | `app/hook-vault/page.tsx` | Saved hooks — searchable by niche, type, view count |
| `/analytics` | `app/analytics/page.tsx` | IG metrics + sparklines + heaters |
| `/competitor-tracker` | `app/competitor-tracker/page.tsx` | Top reels from 8 tracked creators |
| `/scheduler` | `app/scheduler/page.tsx` | Post queue + AI caption generation |
| `/content-calendar` | `app/content-calendar/page.tsx` | Monthly grid with click-to-preview side panel |
| `/trending` | `app/trending/page.tsx` | AI news feed from 12 sources, tagged for hook potential |

## Real API integration points

| Feature | Where to wire it | API / service |
|---|---|---|
| IG metrics | `lib/mock-data.ts → ANALYTICS_METRICS` | Instagram Graph API |
| Competitor reels | `lib/mock-data.ts → COMPETITOR_REELS` | Apify Instagram scraper or RapidAPI |
| Auto captions | `app/scheduler/page.tsx → generateCaption()` | Anthropic Claude API |
| Posting | `app/scheduler/page.tsx → Post now` | Zernio MCP |
| Trend feed | `lib/mock-data.ts → TREND_ITEMS` | RSS + Anthropic/OpenAI blog APIs |
| Slack digest | `app/trending/page.tsx → Send highlights` | Slack Incoming Webhook |

## Running locally

```bash
cd dashboard
npm install
npm run dev   # http://localhost:3000
```

## Git branch

All dashboard work lives on `claude/stoic-bohr-dUM2i`.
