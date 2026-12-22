import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Glow } from "@/components/brand/glow";
import { Benefits } from "@/components/home/benefits";
import { CategoryCards } from "@/components/home/category-cards";
import { Comparison } from "@/components/home/comparison";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { OldVsNew } from "@/components/home/old-vs-new";
import { Stats } from "@/components/home/stats";
import { ValueChart } from "@/components/home/value-chart";
import { JsonLd, organizationJsonLd, serviceJsonLd, websiteJsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: "Sell Your Tickets for Cash – Instant Offers | TicketCricket",
  absoluteTitle: true,
  // Verbatim secondary-market disclosure (PLAN D3) — change only with the owner's OK.
  description: siteConfig.description,
  path: "/",
});

/** Home — the current site's sections in the new design, plus the category cards. */
export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <JsonLd
        data={serviceJsonLd({
          name: "Sell tickets for cash",
          serviceType: "Ticket buyback",
          description:
            "TicketCricket buys event tickets directly from fans. Get an instant cash offer for NFL, NBA, MLB, NHL or concert tickets and get paid via PayPal or Venmo.",
          path: "/",
        })}
      />
      {/* Light sections share one backdrop so the hero's colour glows flow down the page. */}
      <div className="relative isolate overflow-hidden">
        <Hero />
        <CategoryCards />
        <OldVsNew />
        <Benefits />
        <Stats />
        <Comparison />
        <ValueChart />
        <FinalCta />
        <Glow tone="lilac" className="-bottom-40 -left-40 size-[35rem]" />
        <Glow tone="sky" className="-right-40 -bottom-24 size-[30rem]" />
      </div>
    </>
  );
}
