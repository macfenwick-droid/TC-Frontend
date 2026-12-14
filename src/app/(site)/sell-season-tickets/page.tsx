import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd, serviceJsonLd } from "@/components/seo/json-ld";
import { SeasonTicketForm } from "@/components/sell/season-ticket-form";
import { SellLayout } from "@/components/sell/sell-layout";
import { PageGlow } from "@/components/brand/glow";

const description = "Select the games you want to sell and we'll send you a cash offer for each one.";

const seoDescription =
  "Can't make every game? Pick the NFL season ticket games you want to sell and get a cash offer for each one. No listing fees, no waiting for buyers.";

export const metadata: Metadata = pageMetadata({
  title: "Sell NFL Season Tickets for Cash",
  description: seoDescription,
  path: "/sell-season-tickets",
});

export default function SellSeasonTicketsPage() {
  return (
    <>
      <PageGlow />
      <JsonLd data={breadcrumbJsonLd("Sell Season Tickets", "/sell-season-tickets")} />
      <JsonLd
        data={serviceJsonLd({ name: "Sell NFL season tickets for cash", serviceType: "Season ticket buyback", description: seoDescription, path: "/sell-season-tickets" })}
      />
      <SellLayout
        eyebrow="Sell Season Tickets"
        title={
          <>
            Get Offers on <span className="text-link">Every Game</span>
          </>
        }
        description={description}
      >
        <SeasonTicketForm />
      </SellLayout>
    </>
  );
}
