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
- [x] Old `/legal/privacy-policy` + `/legal/terms*` (known to Google, were 404) → Termly.
- [x] Removed `Host:` line from robots.txt (Googlebot ignores it; GSC warning).
- [x] Old site URLs checked: `/`, `/sell`, `/sell-season-tickets`, `/how-it-works`, `/faq`,
      `/contact`, `/news` = 200; `/privacy`, `/terms` → Termly; `/offer/:token/*` → `/offer/:token`.
- [x] 👤 Google Search Console: add a **Domain** property for `ticketcricket.co` (DNS TXT record —
      covers apex + www). Submit `https://www.ticketcricket.co/sitemap.xml`.
- [x] 👤 URL Inspection → Request indexing: `/`, `/sell`, `/sell-season-tickets`, `/how-it-works`, `/faq`.
- [x] 👤 Bing Webmaster Tools: import the site from Search Console, submit the sitemap.
- [x] Baseline audit 2026-12-07: **59/100** — report in `/home/linked/Documents/ticketcricket-seo/www.ticketcricket.co-audit/FULL-AUDIT-REPORT.md`.

## Phase 1 — Foundation (weeks 1–4)

- [x] Keyword-led titles + descriptions per page (home description stays verbatim — PLAN D3). `src/lib/seo.ts`
- [x] Per-page og:title / og:description / og:url / twitter tags (all pages were sharing the home page's).
- [x] Descriptions for `/news` and any page missing one.
- [x] Schema: Organization (+ `@id`, support hours) / WebSite on home, Service on `/`, `/sell`,
      `/sell-season-tickets`, BreadcrumbList on all inner pages, AboutPage on `/about`. `src/components/seo/json-ld.tsx`
- [x] Social share image on every page. Pages with their own `openGraph` were losing the root
      share image — now set explicitly in `src/lib/seo.ts` + root layout.
- [x] New logo from the design team (2026-12-15), all files in `public/brand/`. Organization logo = 512px mark,
      favicon/icon/apple-icon regenerated, web manifest added, share card = designer's 1200×630
      (`public/brand/link-preview-1200x630.png`; replaced the generated `opengraph-image.tsx`).
- [x] `/about` + `/trust-and-safety` ("Is TicketCricket Legit? How You Get Paid & Stay Safe"), linked from the footer.
      Built only from facts already on the site (FAQ, How It Works, Contact). 👤 Owner to review the copy.
- [x] Sitemap: `lastModified` per page (bump the date when a page's content changes), new pages added.
- [x] Removed the unofficial Trustpilot badge (Trustpilot brand-guidelines notice, 2026-12-07). Don't show
      Trustpilot stars/score unless it's an official TrustBox.
- [x] Core Web Vitals — PageSpeed 2026-12-14 (home): mobile 91, desktop 79. LCP 1.1 s / 0.3 s, CLS 0.001 (good).
      Only weak metric: Total Blocking Time 380 ms mobile / 480 ms desktop, ~80% from gtag.js + TikTok pixel.
      Fix: load both after page load/idle (`tracking-scripts.tsx`); events queue on the stubs, nothing lost.
      Local test: TBT ~466 → ~148 ms. Deployed; owner re-ran PageSpeed 2026-12-15 — good.
- [ ] 👤 Brand SERP: "TicketCricket" search shows Trustpilot, not the site.
  - [ ] Google Business Profile (Seattle, WA, same phone / hours as the site).
  - [x] Official social profiles (Instagram, Facebook, LinkedIn, TikTok) added to Organization `sameAs` (`siteConfig.social`).
  - [x] Trustpilot reviews: automated invitations (BCC on the backend "paid" email, 2026-12-17) + official
        Review Collector TrustBox in the footer. Ongoing 👤: reply to reviews.
- [x] After deploy: GSC → URL Inspection → Request indexing for `/about` and `/trust-and-safety` (done 2026-12-15);
      check Rich Results Test for `/` and `/faq`.

## Phase 2 — Landing pages (weeks 3–8)

- [ ] Keyword research: `/seo cluster "sell tickets"`.
- [ ] `/sell-season-tickets/[team]` × 32 NFL teams from `src/data/teams.ts` — unique content per team
      (stadium, games, payout steps, FAQs). Plan with `/seo programmatic` to avoid thin pages.
- [x] Category pages (live 2026-12-22): `/sell/{nfl,nba,nhl,mlb,concert}-tickets` — live event list + guide + FAQs
      (`src/content/categories.ts`), linked from homepage cards and the footer, in the sitemap.
- [x] `/faqs` (old URL, 404) → `/faq`; `/auth` crawlable so Google sees its `noindex` (2026-12-22).
- [ ] Per-team pages (`src/content/teams/`), NBA/NHL first. Season-ticket pages stay as they are for now.
  - [x] First 10 live and all indexed by Google (2026-12-30), linked from the footer on every page. NBA: Knicks, 76ers, Lakers, Warriors, Celtics. NHL: Golden Knights, Rangers,
        Blackhawks, Bruins, Red Wings. Chosen by resale-demand reports, not search volume (no keyword tool connected).
  - [ ] Watch Search Console 3–4 weeks before adding the next 10–15. NFL teams before September (needs a backend team API).
  - [ ] Every August: refresh `bigGames` dates and season-specific copy.
- [x] Content pass (2026-12-28): the five category pages rewritten with sport-specific copy (they shared 50–63% of
      their text), linked to each other; Knicks/Rangers and Celtics/Bruins linked (same arena); `/news` explains the
      demand signal; `/how-it-works` has a checklist; long descriptions on `/sell`, NFL and concerts shortened.
- [x] Marketing team's page docs merged into the five category pages (2026-12-31): "best place to sell" table,
      last-minute section, concert transfer check, hockey / baseball wording, no dated copy. Site-wide: offers are
      "usually" valid 24 hours, "Paid in Minutes" counts from the ticket transfer. Left out: season ticket sections.
  - [ ] 👤 Legal check: Ontario games (resale cap) and Washington, DC concerts (10% cap from 2027-01-01).
  - [x] Home meta description now says what we do (2026-12-31); the resale disclosure stays in the footer and top bar.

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
