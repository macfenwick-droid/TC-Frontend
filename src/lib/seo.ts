import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageSeo = {
  /** Page title. Gets the "| TicketCricket" suffix from the root layout unless `absoluteTitle` is set. */
  title: string;
  /** Use `title` as-is, without the site-name suffix (home page). */
  absoluteTitle?: boolean;
  description: string;
  /** Path of the page, e.g. "/sell". Used for the canonical and og:url. */
  path: string;
};

/**
 * Social share card from the design team (public/brand/). Set on the root layout and on every
 * pageMetadata() page, because a page that sets its own `openGraph` replaces the root one entirely.
 */
export const shareImage = {
  url: siteConfig.shareImage,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "TicketCricket — Sell your tickets. Get paid fast.",
};

/**
 * Metadata for a public, indexable page.
 *
 * Next.js replaces the whole `openGraph` / `twitter` object of the root layout when a page sets
 * one, and inherits it unchanged when a page doesn't. Without this helper every page shared the
 * home page's og:title, og:description and og:url, so social shares of /sell showed the home page.
 */
export function pageMetadata({ title, absoluteTitle, description, path }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_US",
      title: fullTitle,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage],
    },
  };
}
