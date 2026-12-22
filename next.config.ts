import path from "node:path";
import type { NextConfig } from "next";
import { apiProxyTarget } from "./src/config/backend";
import { legalUrls } from "./src/config/legal";

// FastAPI backend. Browser calls go to same-origin `/api/*` and are proxied here, so the
// backend's httpOnly auth cookies stay first-party (same as vercel.json in the old app).
const API_PROXY_TARGET = apiProxyTarget();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    // Pin the root: a stray package-lock.json in a parent dir would otherwise be picked.
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${API_PROXY_TARGET}/api/:path*`,
      },
    ];
  },

  async redirects() {
    return [
      // Legacy offer sub-pages from the old app were never wired to the backend.
      // Accept/reject lives on /offer/:token, so send any old link there.
      {
        source: "/offer/:token/:step(accept|transfer|confirm|payment|complete)",
        destination: "/offer/:token",
        permanent: false,
      },
      // Old Google Ads display path; the page never existed in this app (404).
      { source: "/sell/tickets", destination: "/sell", permanent: true },
      // Old FAQ address, still in Google's index.
      { source: "/faqs", destination: "/faq", permanent: true },
      // Privacy Policy and Terms live on Termly (the old app opened them from these routes).
      { source: "/privacy", destination: legalUrls.privacy, permanent: false },
      { source: "/terms", destination: legalUrls.terms, permanent: false },
      // Older legal URLs Google still knows about (Search Console lists /legal/privacy-policy).
      { source: "/legal/privacy-policy", destination: legalUrls.privacy, permanent: false },
      { source: "/legal/:slug(terms|terms-of-service|terms-and-conditions)", destination: legalUrls.terms, permanent: false },
      // The admin portal moved to its own subdomain (D6); old /admin bookmarks would 404.
      { source: "/admin/:path*", destination: "https://admin.ticketcricket.co/admin/:path*", permanent: false },
      { source: "/admin", destination: "https://admin.ticketcricket.co/admin", permanent: false },
    ];
  },
};

export default nextConfig;
