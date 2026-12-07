# TicketCricket — SEO Strategy & Tracker

Seller-side site: people sell tickets to TicketCricket for a cash offer. Target searches are
seller-intent ("sell tickets for cash", "sell [team] season tickets", "where to sell tickets").

Status legend: `[ ]` todo · `[~]` in progress · `[x]` done · 👤 = needs the owner (account access)

---

## Phase 0 — Make Google see the site (week 0)

Found 2026-12-07: production (www.ticketcricket.co) is live on this Next.js app but is
**hidden from Google** and **not tracking** — cutover step 6 in PLAN.md §7 was missed.

| Check (live, 2026-12-07) | Found | Should be |
|---|---|---|
| `<meta name="robots">` | `noindex, nofollow` | `index, follow` |
| `/robots.txt` | `Disallow: /` | allow, private paths blocked, sitemap listed |
| Canonical / og:url | `https://ticketcricket.co` (redirects to www) | `https://www.ticketcricket.co` |
| GA4 / Google Ads / TikTok scripts | not loaded | loaded |

- [x] 👤 Vercel → TC-Frontend project → Settings → Environment Variables → **Production**:
  - `NEXT_PUBLIC_ALLOW_INDEXING` = `true`
  - `NEXT_PUBLIC_ENABLE_TRACKING` = `true`
  - `NEXT_PUBLIC_SITE_URL` = `https://www.ticketcricket.co`
- [x] 👤 Redeploy production (`NEXT_PUBLIC_*` values are baked in at build time).
- [x] Verify live (2026-12-07): no `noindex`, robots.txt allows `/`, canonical is `https://www.ticketcricket.co`,
      tracking scripts present (GA4 DebugView / TikTok Pixel Helper).
- [x] Code default canonical host → `https://www.ticketcricket.co` (`src/config/site.ts`).
- [x] Old `/admin` URLs redirect to `admin.ticketcricket.co` (were 404).
- [x] Old `/legal/privacy-policy` + `/legal/terms*` (known to Google, were 404) → Termly. *(uncommitted)*
- [x] Removed `Host:` line from robots.txt (Googlebot ignores it; GSC warning). *(uncommitted)*
- [x] Old site URLs checked: `/`, `/sell`, `/sell-season-tickets`, `/how-it-works`, `/faq`,
      `/contact`, `/news` = 200; `/privacy`, `/terms` → Termly; `/offer/:token/*` → `/offer/:token`.
- [x] 👤 Google Search Console: add a **Domain** property for `ticketcricket.co` (DNS TXT record —
      covers apex + www). Submit `https://www.ticketcricket.co/sitemap.xml`.
- [~] 👤 URL Inspection → Request indexing: `/`, `/sell`, `/sell-season-tickets`, `/how-it-works`, `/faq`.
- [x] 👤 Bing Webmaster Tools: import the site from Search Console, submit the sitemap.
- [ ] Baseline audit: `/seo audit https://www.ticketcricket.co` (after the redeploy).

## Phase 1 — Foundation (weeks 1–4)

- [ ] Keyword-led titles + descriptions per page (home description stays verbatim — PLAN D3).
- [ ] Descriptions for `/news` and any page missing one.
- [ ] Schema: Organization/WebSite (check existing `json-ld.tsx`), Service, BreadcrumbList.
- [ ] 1200×630 OG image (PLAN D7, owner to supply logo assets).
- [ ] About page + "How we pay you / Is it safe" trust page.
- [ ] Core Web Vitals check: `/seo technical`.
- [ ] Sitemap `lastModified` dates.

## Phase 2 — Landing pages (weeks 3–8)

- [ ] Keyword research: `/seo cluster "sell tickets"`.
- [ ] `/sell-season-tickets/[team]` × 32 NFL teams from `src/data/teams.ts` — unique content per team
      (stadium, games, payout steps, FAQs). Plan with `/seo programmatic` to avoid thin pages.
- [ ] Category pages: `/sell/nfl-tickets`, `/sell/concert-tickets`, …

## Phase 3 — Content (weeks 6–16)

- [ ] Decide: move blog from `blogs.ticketcricket.co` to `/blog` (subfolder builds main-domain authority).
- [ ] 2–4 posts/month (ticket transfer guides, resale laws by state, when to sell). `/seo content-brief`.
- [ ] `/news` (ESPN feed): add original value or `noindex`.

## Phase 4 — Authority (months 3–6+)

- [ ] Trustpilot review requests.
- [ ] Listings in "best places to sell tickets" roundups; Reddit / fan forums; Seattle local PR.
- [ ] AI search visibility: `/seo geo`.

## Ongoing

- Before big deploys: `/seo drift` (catches regressions like the Phase 0 noindex).
- Monthly: Search Console impressions, clicks, indexed pages, top queries.
- Quarterly: `/seo audit`.

## KPIs

| Metric | Baseline | Month 3 | Month 6 |
|---|---|---|---|
| Indexed pages | 0 (noindex) | all public pages | 40+ |
| Organic clicks / month | from GSC after Phase 0 | — | 2–3× baseline |
| Organic sell-form submissions | from GA4 after Phase 0 | tracked | growing MoM |
