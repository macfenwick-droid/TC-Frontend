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
  // Verbatim from the current site's index.html (secondary-market disclosure).
  description:
    "TicketCricket is a secondary ticket marketplace. Prices are set by sellers and may be above or below face value.",
  twitterHandle: "@TicketCricket",
  logo: "/logo.png",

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

  sellerRating: "4.9",

  blogUrl: "https://blogs.ticketcricket.co/",

  /** Off unless explicitly enabled, so test deployments never get indexed. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
} as const;

export type SiteConfig = typeof siteConfig;
