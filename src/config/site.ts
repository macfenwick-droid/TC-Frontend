/**
 * Site-wide facts. Copy here comes from the current site (sport-spectacle-hub) —
 * change only with the owner's OK, it is business content.
 */

// Canonical host is www: Vercel redirects the apex (ticketcricket.co) to www.ticketcricket.co,
// so canonical/OG/sitemap URLs must point at www or Google sees them as redirecting URLs.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ticketcricket.co").replace(/\/+$/, "");

export const siteConfig = {
  name: "TicketCricket",
  url: siteUrl,
  // Home page, share cards and app manifest. The resale disclosure is in the footer and top bar.
  description:
    "Sell your event tickets for cash. Get an offer, transfer your tickets online, and get paid by PayPal or Venmo, usually within minutes.",
  // No X (Twitter) account yet (2026-12-15). When one exists, add `twitterHandle` and set `twitter.site`
  // in src/app/layout.tsx + src/lib/seo.ts, and add the profile URL to `social`.
  /** Square brand mark (Organization logo in JSON-LD, header/footer). All brand files: public/brand/. */
  logo: "/brand/ticketcricket-mark-512.png",
  /** Social share card (og:image / twitter:image), 1200×630, from the design team. */
  shareImage: "/brand/link-preview-1200x630.png",

  contact: {
    phone: "253-213-0319",
    phoneHref: "tel:+12532130319",
    location: "Seattle, WA",
    generalEmail: "general@ticketcricket.co",
    transfersEmail: "transfers@ticketcricket.co",
  },

  /**
   * Trustpilot profile URL, used only as Organization `sameAs` in JSON-LD.
   * Do NOT show a Trustpilot rating, stars or review count on the site: Trustpilot flagged our homemade
   * badge as an unofficial widget (2026-12-07). Only official TrustBoxes from the Trustpilot Business
   * account ("Share & promote") are allowed; on the free plan that's the Review Collector.
   */
  trustpilot: {
    url: "https://www.trustpilot.com/review/ticketcricket.co",
  },

  /** Official social profiles (from the owner, 2026-12-15). Used as Organization `sameAs` in JSON-LD. */
  social: {
    instagram: "https://www.instagram.com/ticket_cricket/",
    facebook: "https://www.facebook.com/TicketCricketLLC",
    linkedin: "https://www.linkedin.com/company/ticketcricket-llc/",
    tiktok: "https://www.tiktok.com/@ticketcricket.llc",
  },

  sellerRating: "4.9",

  blogUrl: "https://blogs.ticketcricket.co/",

  /** Off unless explicitly enabled, so test deployments never get indexed. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
} as const;

export type SiteConfig = typeof siteConfig;
