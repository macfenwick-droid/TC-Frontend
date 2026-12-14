import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/brand/container";
import { PageGlow } from "@/components/brand/glow";
import { SectionHeading } from "@/components/brand/section-heading";
import { TintCard } from "@/components/brand/tint-card";
import { FinalCta } from "@/components/home/final-cta";
import { Stats } from "@/components/home/stats";
import { JsonLd, aboutPageJsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

/**
 * About page (SEO Phase 1: trust / E-E-A-T). Every fact here is already stated elsewhere on the
 * site — FAQ (src/content/faqs.ts), How It Works, Contact, footer and the stats strip.
 * Don't add claims (founding year, team, volume) without the owner's OK.
 */

const path = "/about";

export const metadata: Metadata = pageMetadata({
  title: "About Us – Who Buys Your Tickets",
  description:
    "TicketCricket is a Seattle-based company that buys event tickets directly from fans and pays the same day via PayPal or Venmo. Learn who we are and how we work.",
  path,
});

const { contact } = siteConfig;

const whatWeBuy = ["NFL", "NBA", "MLB", "NHL", "Concerts", "NFL season tickets"];

const contactRows = [
  { icon: MapPin, label: "Based in", value: contact.location },
  { icon: Phone, label: "Phone", value: contact.phone, href: contact.phoneHref },
  { icon: Mail, label: "Email", value: contact.generalEmail, href: `mailto:${contact.generalEmail}` },
  { icon: Clock, label: "Live support", value: "Every day, 9am – 9pm PT" },
];

export default function AboutPage() {
  return (
    <>
      <PageGlow />
      <JsonLd data={breadcrumbJsonLd("About", path)} />
      <JsonLd data={aboutPageJsonLd(path)} />

      <section>
        <Container className="pt-12 pb-10 sm:pt-16">
          <SectionHeading
            as="h1"
            eyebrow="About Us"
            title={
              <>
                We Buy Tickets <span className="text-link">From Fans</span>
              </>
            }
            description="TicketCricket pays you the same day for event tickets you can't use. Tell us what you have, get a cash offer, and get paid via PayPal or Venmo."
            className="animate-rise"
          />
        </Container>
      </section>

      <section>
        <Container className="grid gap-6 pb-16 lg:grid-cols-2 lg:gap-8">
          <TintCard tint="white" className="flex flex-col gap-4 sm:p-9">
            <h2 className="text-3xl leading-tight font-extrabold">What We Do</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              We buy event tickets directly from you, so you don&apos;t have to list them, wait for a buyer or deal
              with strangers. Our goal is to make selling easy: a fair offer, simple transfer instructions and a fast
              payout.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              We only buy tickets on TicketCricket.co — we don&apos;t sell them here. Tickets we purchase are offered on
              secondary marketplaces or to clients who need reliable ticket inventory.
            </p>
          </TintCard>

          <TintCard tint="mint" className="flex flex-col gap-4 sm:p-9">
            <h2 className="text-3xl leading-tight font-extrabold">What We Buy</h2>
            <p className="text-lg leading-relaxed text-ink-2">
              Tickets to sports games and concerts, including full NFL season ticket packages game by game. We work
              with tickets on Ticketmaster, AXS, SeatGeek and more, plus original PDF and hard tickets.
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="Ticket categories we buy">
              {whatWeBuy.map((c) => (
                <li key={c} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-bold">
                  {c}
                </li>
              ))}
            </ul>
          </TintCard>
        </Container>
      </section>

      <Stats />

      <section>
        <Container className="grid gap-6 py-16 sm:py-20 lg:grid-cols-[1fr_420px] lg:gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="text-4xl leading-[1.05] font-extrabold sm:text-5xl">Real People, Real Support</h2>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Every sale is handled by our team, not a bot. Once you accept an offer, a team member coordinates the
              transfer and your payment with you over live chat, and we do our best to complete everything the same
              day.
            </p>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Want the details first? Read{" "}
              <Link href="/how-it-works" className="font-semibold text-link underline-offset-4 hover:underline">
                how it works
              </Link>
              ,{" "}
              <Link href="/trust-and-safety" className="font-semibold text-link underline-offset-4 hover:underline">
                how you get paid and how we keep sales safe
              </Link>
              , or browse the{" "}
              <Link href="/faq" className="font-semibold text-link underline-offset-4 hover:underline">
                FAQ
              </Link>
              .
            </p>
          </div>

          <div className="flex h-fit flex-col gap-3 rounded-[1.75rem] bg-ink p-7 text-white sm:p-8">
            <h2 className="mb-2 text-2xl font-extrabold">Find Us</h2>
            <ul className="flex flex-col gap-3">
              {contactRows.map(({ icon: Icon, label, value, href }) => {
                const body = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-ink">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold tracking-wider text-on-dark-muted uppercase">
                        {label}
                      </span>
                      <span className="mt-0.5 block font-semibold break-all">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 transition-colors hover:bg-white/10"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl bg-white/5 p-4">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
