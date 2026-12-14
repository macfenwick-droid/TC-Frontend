import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd, serviceJsonLd } from "@/components/seo/json-ld";
import { SellLayout } from "@/components/sell/sell-layout";
import { TicketForm } from "@/components/sell/ticket-form";
import { PageGlow } from "@/components/brand/glow";

const description = "Fill in your ticket details and we'll send you a cash offer within minutes.";

const seoDescription =
  "Sell your NFL, NBA, MLB, NHL or concert tickets for cash. Enter your ticket details and get an instant offer within minutes. No listing fees, no waiting for buyers.";

export const metadata: Metadata = pageMetadata({
  title: "Sell Tickets for Cash – Get an Instant Offer",
  description: seoDescription,
  path: "/sell",
});

export default function SellPage() {
  return (
    <>
      <PageGlow />
      <JsonLd data={breadcrumbJsonLd("Sell Tickets", "/sell")} />
      <JsonLd
        data={serviceJsonLd({ name: "Sell tickets for cash", serviceType: "Ticket buyback", description: seoDescription, path: "/sell" })}
      />
      <SellLayout
        eyebrow="Sell Tickets"
        title={
          <>
            Get Your <span className="text-link">Instant Offer</span>
          </>
        }
        description={description}
      >
        <TicketForm />
      </SellLayout>
    </>
  );
}
