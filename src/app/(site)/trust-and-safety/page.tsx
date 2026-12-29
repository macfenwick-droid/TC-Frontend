import type { Metadata } from "next";
import Link from "next/link";
import { Banknote, Clock, CreditCard, EyeOff, Headset, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/brand/container";
import { PageGlow } from "@/components/brand/glow";
import { SectionHeading } from "@/components/brand/section-heading";
import { TintCard, type Tint } from "@/components/brand/tint-card";
import { FinalCta } from "@/components/home/final-cta";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { legalUrls } from "@/config/legal";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

/**
 * "Is it safe / how you get paid" page (SEO Phase 1: trust / E-E-A-T, and the "is TicketCricket legit"
 * brand search). Every fact is already stated on the site — FAQ (src/content/faqs.ts), How It Works,
 * Contact and the stats strip. Keep it in sync with the FAQ; don't add claims without the owner's OK.
 */

const path = "/trust-and-safety";

export const metadata: Metadata = pageMetadata({
  title: "Is TicketCricket Legit? How You Get Paid & Stay Safe",
  absoluteTitle: true,
  description:
    "How selling tickets to TicketCricket works: who we are, when and how you get paid (PayPal or Venmo), how transfers work, and what to know before you sell.",
  path,
});

const { contact } = siteConfig;

const facts: { icon: typeof ShieldCheck; title: string; body: string; tint: Tint }[] = [
  {
    icon: MapPin,
    title: "A real team in Seattle",
    body: `TicketCricket is based in ${contact.location}. Call us on ${contact.phone} or email ${contact.generalEmail}.`,
    tint: "mint",
  },
  {
    icon: Headset,
    title: "Live people, every day",
    body: "A team member coordinates every sale with you over live chat, 9am – 9pm Pacific Time, every day.",
    tint: "butter",
  },
  {
    icon: CreditCard,
    title: "No credit card needed",
    body: "We don't ask for a credit card on file. If that ever changes, all users get clear notice first.",
    tint: "sky",
  },
  {
    icon: EyeOff,
    title: "Your sale stays private",
    body: "We never disclose our purchases or our member list unless required by law enforcement or a court order.",
    tint: "peach",
  },
];

const steps: { title: string; body: string }[] = [
  {
    title: "You tell us what you have",
    body: "Create an account and fill in the event, date, section, row and quantity. You get an email confirming we received it.",
  },
  {
    title: "We send you an offer",
    body: "Our offers are based on real-time market data. Each offer may be valid for 24 hours — the countdown in the email shows how long is left. Prices move, so a resubmitted request may get a different offer.",
  },
  {
    title: "You transfer the tickets",
    body: "If you accept, we send instructions on how and where to transfer your tickets. Transfers go through the ticketing platform — Ticketmaster, AXS, SeatGeek and others. PDF tickets must be the original file from the box office; hard tickets get separate instructions by email.",
  },
  {
    title: "We pay you",
    body: "Once we receive the tickets, we pay you via PayPal or Venmo — typically within 5 minutes of the transfer, and we aim to complete every sale the same day.",
  },
];

const payouts = [
  { method: "PayPal", fee: "No seller fee" },
  { method: "Venmo", fee: "3% surcharge" },
];

const goodToKnow: { q: string; a: string }[] = [
  {
    q: "What if the event is cancelled?",
    a: "If an event is cancelled and not rescheduled, we ask for the payment back. If it's rescheduled, the sale stays active.",
  },
  {
    q: "Can I get my tickets back after selling?",
    a: "If we still have them, yes. You pay us back via PayPal, plus a 2.5% surcharge.",
  },
  {
    q: "When can a payment be reversed?",
    a: "If an event is cancelled, or a refund is needed because of an issue with the tickets you sold, we may reverse the transaction to recover our funds.",
  },
  {
    q: "Do you accept scans or photos of tickets?",
    a: "No. We accept PDF tickets only in their original format from the issuing box office.",
  },
];

const link = "font-semibold text-link underline-offset-4 hover:underline";

export default function TrustAndSafetyPage() {
  return (
    <>
      <PageGlow long />
      <JsonLd data={breadcrumbJsonLd("Trust & Safety", path)} />

      <section>
        <Container className="pt-12 pb-10 sm:pt-16">
          <SectionHeading
            as="h1"
            eyebrow="Trust & Safety"
            title={
              <>
                Is TicketCricket <span className="text-link">Legit?</span>
              </>
            }
            description="Selling tickets to someone online should feel safe. Here's who we are, exactly how a sale works, how and when you get paid, and what to know before you sell."
            className="animate-rise"
          />
        </Container>
      </section>

      {/* Who we are */}
      <section>
        <Container className="grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, title, body, tint }) => (
            <TintCard key={title} tint={tint} className="flex flex-col gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-ink text-brand">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="text-xl leading-tight font-extrabold">{title}</h2>
              <p className="leading-relaxed text-ink-2">{body}</p>
            </TintCard>
          ))}
        </Container>
      </section>

      {/* How a sale works */}
      <section>
        <Container className="flex flex-col gap-10 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Step by Step"
            eyebrowTone="butter"
            title="How a Sale Works"
            description={
              <>
                The short version is on{" "}
                <Link href="/how-it-works" className={link}>
                  How It Works
                </Link>
                . Here are the details.
              </>
            }
          />
          <ol className="grid gap-5 md:grid-cols-2">
            {steps.map(({ title, body }, i) => (
              <li key={title} className="flex gap-5 rounded-[1.75rem] border border-line bg-white p-6 sm:p-7">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-brand font-heading text-xl font-extrabold">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl leading-tight font-extrabold">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* How you get paid */}
      <section>
        <Container className="grid gap-6 py-16 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-12">
          <SectionHeading
            eyebrow="Payouts"
            eyebrowTone="peach"
            title="How You Get Paid"
            description="We pay by PayPal or Venmo — your choice. You add your payout method when you accept an offer, and the money is typically in your account within 5 minutes of the transfer."
          />
          <div className="flex flex-col gap-3 rounded-[1.75rem] bg-ink p-7 text-white sm:p-8">
            {payouts.map(({ method, fee }) => (
              <div key={method} className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 p-5">
                <span className="flex items-center gap-3 text-lg font-bold">
                  <Banknote className="size-5 text-brand" aria-hidden="true" />
                  {method}
                </span>
                <span className="font-semibold text-on-dark-muted">{fee}</span>
              </div>
            ))}
            <p className="mt-2 flex items-center gap-2 text-sm text-on-dark-muted">
              <Clock className="size-4 text-brand" aria-hidden="true" />
              Typically paid within 5 minutes of transfer.
            </p>
          </div>
        </Container>
      </section>

      {/* Good to know */}
      <section>
        <Container className="flex flex-col gap-10 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Before You Sell"
            eyebrowTone="lilac"
            title="Good to Know"
            description={
              <>
                We&apos;d rather you know these up front. Full details are in our{" "}
                <a href={legalUrls.terms} target="_blank" rel="noopener noreferrer" className={link}>
                  Terms of Service
                </a>{" "}
                and{" "}
                <Link href="/faq" className={link}>
                  FAQ
                </Link>
                .
              </>
            }
          />
          <dl className="grid gap-5 md:grid-cols-2">
            {goodToKnow.map(({ q, a }, i) => (
              <div
                key={q}
                className={cn("flex flex-col gap-2 rounded-[1.75rem] p-6 sm:p-7", i % 2 ? "bg-sky" : "bg-butter")}
              >
                <dt className="text-xl leading-tight font-extrabold">{q}</dt>
                <dd className="leading-relaxed text-ink-2">{a}</dd>
              </div>
            ))}
          </dl>
          <p className="text-lg text-muted-foreground">
            Still unsure? <Link href="/contact" className={link}>Contact us</Link> or call{" "}
            <a href={contact.phoneHref} className={link}>
              {contact.phone}
            </a>{" "}
            before you sell — we&apos;re happy to walk you through it.
          </p>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
