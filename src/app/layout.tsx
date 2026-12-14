import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { RouteChangeTracker } from "@/components/analytics/route-change-tracker";
import { TrackingHeadScripts, TrackingScripts } from "@/components/analytics/tracking-scripts";
import { Providers } from "@/components/providers";
import { siteConfig } from "@/config/site";
import { shareImage } from "@/lib/seo";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    // No `url` here: pages without their own openGraph would claim to be the home page.
    // Public pages set og:url via pageMetadata() in src/lib/seo.ts.
    locale: "en_US",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [shareImage],
  },
  robots: siteConfig.allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#FFF9F1",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable} h-full`}>
      <head>
        <TrackingHeadScripts />
      </head>
      <body className="flex min-h-full flex-col">
        <Providers>
          {children}
          <Suspense fallback={null}>
            <RouteChangeTracker />
          </Suspense>
        </Providers>
        <TrackingScripts />
      </body>
    </html>
  );
}
