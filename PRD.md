# StartupSignalBoard — PRD
## Funding, Valuations & Startup Signals Dashboard

---

## 1. Overview

**StartupSignalBoard** is a public aggregator dashboard for startup funding rounds, layoff events, hiring surges, and valuation signals. It gives founders, investors, journalists, and job seekers a free, ad-supported dashboard to track the startup ecosystem in near real-time.

Data is sourced from Crunchbase public data (limited free), Google Sheets curated from TechCrunch/Bloomberg, and GitHub Trending API. The site is fully SSG, SEO-first, mobile-first, and monetized via Adsterra.

---

## 2. Target Users

- Startup founders benchmarking fundraising conditions
- Angel investors and VCs scouting early signals
- Job seekers monitoring hiring vs. layoffs
- Financial journalists and startup reporters
- Students studying startup ecosystems

---

## 3. Core Features

1. **Funding Round Feed** — Recent funding rounds, filterable by series/sector/amount
2. **Layoff Tracker** — Startup layoff events with headcount and timing
3. **Hiring Signal Board** — Companies with recent job spikes (via GitHub/static data)
4. **Startup Detail Pages** — SEO-optimized page per startup with funding history
5. **Round Series Pages** — All startups by series (Seed, A, B, C, D+, Pre-IPO)
6. **Sector Pages** — Fintech, AI, HealthTech, CleanTech, etc.
7. **Investor Pages** — VC firms with portfolio snapshot
8. **Trending on GitHub** — Weekly trending repos linked to funded startups
9. **Visitor Counter** — Today + total in footer
10. **i18n** — 8 languages
11. **Adsterra Ads** — Social Bar + Native Banner + Display Banner
12. **Google Sheets Webhook** — Log filter interactions and page views

---

## 4. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router, SSG) | Fast builds, full SEO control |
| Styling | Tailwind CSS | Mobile-first utility classes |
| Charts | Chart.js + react-chartjs-2 | Funding trend charts |
| i18n | next-intl | App Router compatible |
| Data | Google Sheets + static JSON | Free, curator-friendly |
| GitHub API | REST API v3 (unauthenticated, 60 req/h) | Trending repos signal |
| Deploy | Vercel (free tier) | SSG + ISR |
| Ads | Adsterra | Monetization |
| Webhook | Google Apps Script | Event logging |

---

## 5. Data Sources

### 5.1 Google Sheets (Primary — Curated Data)
- **Sheet 1**: `funding_rounds` — columns: company, slug, series, amount_usd, date, sector, investors, source_url
- **Sheet 2**: `layoffs` — columns: company, slug, headcount, percent, date, source_url
- **Sheet 3**: `startups` — columns: slug, name, sector, founded, hq, description, total_raised, last_round
- **Sheet 4**: `investors` — columns: slug, name, type, focus, portfolio_count, notable_investments
- Export each sheet as CSV via `https://docs.google.com/spreadsheets/d/{SHEET_ID}/export?format=csv&gid={GID}`
- Fetch at build time via `generateStaticParams`; revalidate daily

### 5.2 Crunchbase (Public/Free Tier)
- Use Crunchbase Basic API (free, 200 req/month) for startup lookup enrichment only
- Store in `public/data/crunchbase-cache.json` to avoid repeated API calls
- `CRUNCHBASE_API_KEY` env var

### 5.3 GitHub Trending (Public API / Scrape)
- Endpoint: `https://api.github.com/search/repositories?q=created:>YYYY-MM-DD&sort=stars&order=desc`
- Filter repos associated with funded startups by matching org names
- Unauthenticated: 60 req/h; authenticated: 5,000 req/h (`GITHUB_TOKEN` env var)
- Revalidate every 6 hours

### 5.4 Static JSON (Fallback & Enrichment)
- `public/data/sectors.json` — sector definitions and descriptions
- `public/data/series-definitions.json` — what each funding series means
- `public/data/investor-profiles.json` — enriched VC firm data

---

## 6. Page Structure

### 6.1 `/` — Homepage
- Hero: "The Startup Signal Dashboard — Free & Open"
- KPI bar: Total rounds this month | Total layoffs this month | Avg round size | Top sector
- Recent funding feed (last 20 rounds, card grid)
- Layoff alert strip (red-tinted, last 5 layoff events)
- Trending GitHub repos linked to startups
- Top sectors by deal count (donut chart)
- Adsterra Social Bar + Native Banner

### 6.2 `/startups/[slug]` — Startup Detail
- Company name, logo (placeholder SVG if none), sector badge
- Funding history timeline (Chart.js bar)
- All rounds table (date, series, amount, lead investor)
- Layoff history (if any)
- GitHub repos owned by the company
- Related startups in same sector
- Schema.org: `Organization` structured data
- hreflang all 8 locales

### 6.3 `/rounds/[series]` — Round Series Page
- Series = `seed`, `series-a`, `series-b`, `series-c`, `series-d-plus`, `pre-ipo`
- All startups that raised this series (sortable by amount, date, sector)
- Average round size, median, trend chart
- Notable rounds callout cards

### 6.4 `/sectors/[sector]` — Sector Page
- Sector = `fintech`, `ai-ml`, `healthtech`, `cleantech`, `edtech`, `proptech`, etc.
- Total funding in sector (all time + last 12 months)
- Top 10 funded startups in sector
- Recent rounds in sector
- Funding trend chart (monthly, last 24 months)
- Schema.org: `ItemList`

### 6.5 `/investors/[slug]` — Investor Page
- VC name, type (seed, growth, corporate), focus areas
- Portfolio startups list (cards)
- Total disclosed portfolio value
- Notable exits and IPOs
- Recent activity (last 5 rounds participated in)

### 6.6 `/sitemap.xml` — Generated
- All startup slugs, series pages, sector pages, investor slugs
- All i18n variants

### 6.7 `/robots.txt`
- Allow all

---

## 7. UI/UX Design

### 7.1 Color Palette (Soft Pastels)
```
Background:  #F5F0FF  (soft lavender)
Card:        #FFFFFF  with shadow-sm border border-purple-50
Accent:      #8B7EC8  (muted violet)
Series/Seed: #A8D5BA  (soft mint green)
Series/A:    #A8C8E8  (soft sky)
Series/B:    #D4B8E0  (soft lilac)
Series/C+:   #F0C8A0  (soft peach)
Layoff:      #F0A0A0  (soft rose warning)
Text:        #2D3748
Footer BG:   #EDE8F5
```

### 7.2 Typography
- Font: `Plus Jakarta Sans` via next/font
- Headings: `font-bold`, sizes 2xl–4xl
- Data labels: `font-mono text-sm` for numbers

### 7.3 Key Components
- `<FundingCard>` — company, series badge (color-coded), amount, date, investors
- `<LayoffAlert>` — red-tinted card, company, headcount, date
- `<SeriesBadge>` — pill badge with series-appropriate color
- `<SectorTag>` — small tag for sector categorization
- `<TrendChart>` — Chart.js bar/line for funding trends
- `<InvestorCard>` — VC name, focus, portfolio count
- `<AdPlaceholder>` — marked div for Adsterra
- `<FilterBar>` — client-side filter by series, sector, date range

### 7.4 Mobile-First
- Cards: single column on mobile, 2-col at md, 3-col at lg
- Filter bar: horizontal scroll on mobile
- Charts: responsive container, min-height 200px

---

## 8. SEO Requirements

### 8.1 Metadata per Page
- Dynamic titles: `[Company] Funding History — StartupSignalBoard`
- Descriptions pull from startup description field
- OG image: dynamic card with company name + latest round amount

### 8.2 Schema.org
- Homepage: `WebSite` + `SearchAction`
- Startup pages: `Organization` with `foundingDate`, `numberOfEmployees`, `funding`
- Sector pages: `ItemList` of `Organization`
- Investor pages: `Organization` with `memberOf`

### 8.3 Sitemap
- `next-sitemap` with all dynamic routes
- Priority: startup pages 0.8, sector/investor 0.7, homepage 1.0
- `changefreq: daily` for homepage, `weekly` for static pages

### 8.4 Programmatic Pages
- Every startup in the Google Sheet gets a unique SEO-optimized page
- Every sector gets a dedicated page (targeting "X startups funding 2025" queries)
- Every investor gets a dedicated page (targeting "[VC name] portfolio" queries)

---

## 9. i18n

### 9.1 Locales
`en`, `ko`, `ja`, `zh`, `es`, `fr`, `de`, `pt`

### 9.2 Keys (sample)
```json
{
  "nav.startups": "Startups",
  "nav.rounds": "Rounds",
  "nav.sectors": "Sectors",
  "nav.investors": "Investors",
  "hero.title": "The Startup Signal Dashboard",
  "hero.subtitle": "Free funding data, layoff alerts, and hiring signals.",
  "filter.series": "Series",
  "filter.sector": "Sector",
  "filter.sort": "Sort by",
  "card.raised": "Raised",
  "card.lead": "Lead investor",
  "layoff.employees": "employees affected",
  "footer.visitors_today": "Visitors today: {count}",
  "footer.visitors_total": "Total: {count}"
}
```

---

## 10. Ads (Adsterra)

```html
<!-- Social Bar -->
<div id="adsterra-social-bar" class="fixed bottom-0 left-0 right-0 z-50">
  <!-- Adsterra Social Bar -->
</div>

<!-- Native Banner (below hero) -->
<div id="adsterra-native-banner" class="w-full my-6 min-h-[90px] bg-purple-50 rounded-lg flex items-center justify-center text-gray-400 text-xs">
  <!-- Adsterra Native Banner -->
</div>

<!-- Display Banner (sidebar / inline 300x250) -->
<div id="adsterra-display-banner" class="w-[300px] h-[250px] bg-purple-50 rounded-lg flex items-center justify-center text-gray-400 text-xs mx-auto my-4">
  <!-- Adsterra 300x250 -->
</div>
```

---

## 11. Google Sheets Webhook

### 11.1 Events to Log
- Funding card clicked (company slug, series)
- Sector filter applied (sector name)
- Series filter applied (series)
- Investor page visited (slug)
- Language changed

### 11.2 Sheet Columns
`timestamp | event_type | value | page | locale | ua`

### 11.3 Apps Script
```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const d = JSON.parse(e.postData.contents);
  sheet.appendRow([d.timestamp, d.event_type, d.value || '', d.page, d.locale, d.ua || '']);
  return ContentService.createTextOutput('ok');
}
```

---

## 12. Visitor Counter

- Vercel KV: keys `visitors:total`, `visitors:YYYY-MM-DD`
- Increment via Edge middleware on non-asset requests
- Display in footer: "Visitors today: N · Total: N"
- Fallback: static JSON updated by ISR if KV unavailable

---

## 13. Milestones & Git Strategy

### Milestone 0 — Repo Init
```bash
cd C:\MakingApps\260413\startup-signal-board
npx create-next-app@latest . --ts --tailwind --app --eslint --src-dir --import-alias "@/*" --yes
gh repo create taeshin11/startup-signal-board --public --source=. --push
```

### Milestone 1 — Scaffold
- Install: `next-intl chart.js react-chartjs-2 next-sitemap @vercel/kv`
- Create folder structure, message stubs, `.env.local`
- `feature_list.json`, `claude-progress.txt`, `init.sh`
- Commit + push: "scaffold: project init"

### Milestone 2 — Data Layer
- Google Sheets CSV fetcher: `src/lib/sheets.ts`
- Parse funding_rounds, layoffs, startups, investors CSVs
- GitHub trending fetcher: `src/lib/github.ts`
- Crunchbase cache loader: `src/lib/crunchbase.ts`
- Static JSON data files created
- Commit + push

### Milestone 3 — Homepage
- Layout with nav, footer, visitor counter
- Hero + KPI bar + funding feed + layoff strip
- Filter bar (client-side, no server round-trip)
- Adsterra placeholders
- Commit + push

### Milestone 4 — Startup & Investor Pages
- `generateStaticParams` from Google Sheets data
- Startup detail: timeline chart, rounds table, layoff history
- Investor detail: portfolio list, recent activity
- Schema.org on both
- Commit + push

### Milestone 5 — Round Series & Sector Pages
- All series pages with sorted tables + trend charts
- All sector pages with top funded list + donut chart
- Commit + push

### Milestone 6 — SEO & i18n
- Complete all 8 locale message files
- Sitemap, robots.txt, all metadata
- hreflang on every page
- Commit + push

### Milestone 7 — Webhook & Polish
- Google Sheets webhook integrated
- Mobile layout tested at 375px/768px/1024px
- Accessibility pass (alt texts, ARIA labels)
- Commit + push

### Milestone 8 — Deploy
```bash
npx vercel --prod
```
- Commit + push: "deploy: Vercel production"

---

## 14. File Structure

```
startup-signal-board/
├── init.sh
├── feature_list.json
├── claude-progress.txt
├── research_history/
├── public/
│   ├── data/
│   │   ├── sectors.json
│   │   ├── series-definitions.json
│   │   ├── investor-profiles.json
│   │   └── crunchbase-cache.json
│   └── robots.txt
├── messages/
│   ├── en.json
│   ├── ko.json
│   ├── ja.json
│   ├── zh.json
│   ├── es.json
│   ├── fr.json
│   ├── de.json
│   └── pt.json
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── startups/[slug]/page.tsx
│   │   │   ├── rounds/[series]/page.tsx
│   │   │   ├── sectors/[sector]/page.tsx
│   │   │   └── investors/[slug]/page.tsx
│   │   ├── api/visitors/route.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── FundingCard.tsx
│   │   ├── LayoffAlert.tsx
│   │   ├── SeriesBadge.tsx
│   │   ├── SectorTag.tsx
│   │   ├── TrendChart.tsx
│   │   ├── FilterBar.tsx
│   │   ├── InvestorCard.tsx
│   │   ├── AdPlaceholder.tsx
│   │   ├── NavBar.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   ├── sheets.ts
│   │   ├── github.ts
│   │   ├── crunchbase.ts
│   │   ├── webhook.ts
│   │   └── visitors.ts
│   └── middleware.ts
├── next.config.ts
├── next-sitemap.config.js
├── tailwind.config.ts
└── package.json
```

---

## 15. Harness Spec

### `feature_list.json`
```json
{
  "project": "startup-signal-board",
  "version": "1.0.0",
  "features": [
    { "id": "F01", "name": "Google Sheets data fetcher", "status": "pending" },
    { "id": "F02", "name": "GitHub trending integration", "status": "pending" },
    { "id": "F03", "name": "Crunchbase cache loader", "status": "pending" },
    { "id": "F04", "name": "Homepage dashboard", "status": "pending" },
    { "id": "F05", "name": "Startup detail pages", "status": "pending" },
    { "id": "F06", "name": "Round series pages", "status": "pending" },
    { "id": "F07", "name": "Sector pages", "status": "pending" },
    { "id": "F08", "name": "Investor pages", "status": "pending" },
    { "id": "F09", "name": "Client-side filter bar", "status": "pending" },
    { "id": "F10", "name": "i18n (8 locales)", "status": "pending" },
    { "id": "F11", "name": "Adsterra placeholders", "status": "pending" },
    { "id": "F12", "name": "Google Sheets webhook", "status": "pending" },
    { "id": "F13", "name": "Visitor counter (KV)", "status": "pending" },
    { "id": "F14", "name": "SEO metadata + sitemap", "status": "pending" },
    { "id": "F15", "name": "Vercel deployment", "status": "pending" }
  ]
}
```

### `init.sh`
```bash
#!/bin/bash
set -e
echo "=== StartupSignalBoard Init ==="
npx create-next-app@latest . --ts --tailwind --app --eslint --src-dir --import-alias "@/*" --yes
npm install next-intl chart.js react-chartjs-2 next-sitemap @vercel/kv
mkdir -p messages research_history public/data src/components src/lib
cat > .env.local << 'EOF'
GOOGLE_SHEETS_FUNDING_ID=your_sheet_id_here
GOOGLE_SHEETS_FUNDING_GID=0
GOOGLE_SHEETS_LAYOFFS_GID=1
GOOGLE_SHEETS_STARTUPS_GID=2
GOOGLE_SHEETS_INVESTORS_GID=3
GITHUB_TOKEN=your_github_token_here
CRUNCHBASE_API_KEY=your_crunchbase_key_here
NEXT_PUBLIC_WEBHOOK_URL=your_apps_script_url_here
KV_REST_API_URL=your_vercel_kv_url_here
KV_REST_API_TOKEN=your_vercel_kv_token_here
EOF
git init
git add .
git commit -m "scaffold: initial project setup"
gh repo create taeshin11/startup-signal-board --public --source=. --push
echo "=== Init complete ==="
```

---

## 16. Environment Variables

| Variable | Source |
|---|---|
| `GOOGLE_SHEETS_FUNDING_ID` | Google Sheets URL |
| `GOOGLE_SHEETS_*_GID` | Sheet tab GID from URL |
| `GITHUB_TOKEN` | GitHub Personal Access Token (free) |
| `CRUNCHBASE_API_KEY` | Crunchbase Basic (free tier) |
| `NEXT_PUBLIC_WEBHOOK_URL` | Google Apps Script Web App URL |
| `KV_REST_API_URL` | Vercel KV dashboard |
| `KV_REST_API_TOKEN` | Vercel KV dashboard |

---

## 17. Quality Checklist

- [ ] All Google Sheets CSV parsers handle empty rows gracefully
- [ ] `generateStaticParams` returns valid slugs for all entities
- [ ] Filter bar works with 0 results (empty state UI)
- [ ] All 8 locale files complete
- [ ] Schema.org valid (Google Rich Results test)
- [ ] Sitemap includes all startup/sector/investor slugs
- [ ] Mobile layout at 375px, no horizontal scroll
- [ ] Adsterra divs present on all templates
- [ ] Webhook fires without blocking page render
- [ ] Lighthouse SEO > 95, Performance > 80

---

## 18. Notes

- **No user auth**: fully public
- **Data freshness**: SSG rebuild daily via Vercel cron or manual trigger
- **Layoff data**: curate from TechCrunch, Layoffs.fyi, Bloomberg manually into Google Sheets
- **Funding data**: curate from TechCrunch, Crunchbase news (free), VentureBeat
- **Affiliate**: no affiliate links in v1
- **Legal**: only display publicly available, source-attributed data
