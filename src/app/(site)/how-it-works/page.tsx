import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/content/categories";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { Banknote, Check, DollarSign, FileText, Send } from "lucide-react";
import { Container } from "@/components/brand/container";
import { SectionHeading } from "@/components/brand/section-heading";
import { tintClasses, type Tint } from "@/components/brand/tint-card";
import { FinalCta } from "@/components/home/final-cta";
import { cn } from "@/lib/utils";
import { PageGlow } from "@/components/brand/glow";

export const metadata: Metadata = pageMetadata({
  title: "How to Sell Your Tickets for Cash in 4 Steps",
  description:
    "Enter your ticket details, get an instant cash offer, transfer your tickets and get paid. Here's how TicketCricket turns unused tickets into cash in minutes.",
  path: "/how-it-works",
});

// Copy from the current site's How It Works page.
const steps: { icon: typeof FileText; title: string; body: string; detail: string; tint: Tint; label: string }[] = [
  {
    icon: FileText,
    title: "Enter Your Ticket Details",
    body: "Tell us about your event — the name, date, venue, and seat information. It only takes about 60 seconds to fill out our simple form.",
    detail: "Event name, date, section, row & quantity",
    tint: "mint",
    label: "text-link",
  },
  {
    icon: DollarSign,
    title: "Receive Your Instant Offer",
    body: "Our team quickly evaluates your tickets and sends you a competitive offer. No haggling, no lowball offers — just a fair price.",
    detail: "Usually within minutes, often seconds",
    tint: "butter",
    label: "text-amber-fg",
  },
  {
    icon: Send,
    title: "Accept & Transfer",
    body: "If you accept our offer, simply transfer your tickets to us. We'll guide you through the process step by step.",
    detail: "Works with Ticketmaster, AXS, SeatGeek & more",
    tint: "sky",
    label: "text-blue-fg",
  },
  {
    icon: Banknote,
    title: "Get Paid Instantly",
    body: "Once we receive your tickets, we pay you immediately via PayPal or Venmo (3% surcharge applies). No waiting, no delays.",
    detail: "Typically paid within 5 minutes of transfer",
    tint: "peach",
    label: "text-[#9A3412]",
  },
];

const checklist = [
  {
    title: "Your seat details",
    body: "The event, date, section, row and number of tickets, as shown on your order.",
  },
  {
    title: "Access to the account",
    body: "Only the account that holds the tickets can transfer them. If a friend bought them, ask them to send the tickets to you first.",
  },
  {
    title: "A ticket that can be transferred",
    body: "Look for the Transfer button. If it's missing, ask us on live chat before you accept an offer. If the tickets are listed for resale somewhere, take the listing down.",
  },
  {
    title: "A PayPal or Venmo account",
    body: "PayPal has no seller fees. Venmo has a 3% surcharge. You don't need to put a credit card on file.",
  },
];

const guarantees = [
  "Zero seller fees — for PayPal payments.",
  "Fair, competitive pricing",
  "Real human support",
  "Works for last-minute tickets",
  "Multiple payout options",
  "Secure ticket transfers",
];

export default function HowItWorksPage() {
  return (
    <>
      <PageGlow long />
      <JsonLd data={breadcrumbJsonLd("How It Works", "/how-it-works")} />
      {/* Hero + step timeline */}
      <section>
        <Container className="flex flex-col gap-14 pt-12 pb-20 sm:pt-16">
          <SectionHeading
            as="h1"
            eyebrow="The Process"
            title="How TicketCricket Works"
            description="Selling your tickets has never been easier. Here's how we turn your unused tickets into cash in minutes."
            className="animate-rise"
          />

          <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <span aria-hidden="true" className="absolute top-[1.6875rem] right-[calc((100%-72px)/4-29px)] left-7 hidden h-1 rounded-full bg-ink lg:block" />
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex flex-col gap-3.5">
                <span
                  className={cn(
                    "grid size-[3.625rem] animate-pop place-items-center rounded-full border-[3px] border-ink font-heading text-[1.375rem] font-extrabold",
                    tintClasses[s.tint]
                  )}
                  style={{ animationDelay: `${0.2 + i * 0.15}s` }}
                >
                  {i + 1}
                </span>
                <a href={`#step-${i + 1}`} className="font-heading text-[1.375rem] leading-tight font-bold hover:text-link">
                  {s.title}
                </a>
                <span className="text-muted-foreground">{s.detail}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Step details */}
      <section>
        <Container className="flex flex-col gap-16 py-20 sm:gap-[4.5rem] sm:py-24">
          {steps.map(({ icon: Icon, title, body, detail, tint, label }, i) => (
            <div
              key={title}
              id={`step-${i + 1}`}
              className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <div className={cn("flex flex-col gap-4", i % 2 === 1 && "lg:order-2")}>
                <span className={cn("font-heading text-lg font-extrabold", label)}>
                  STEP {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="text-4xl leading-[1.05] font-extrabold sm:text-[2.75rem]">{title}</h2>
                <p className="text-lg leading-relaxed text-muted-foreground">{body}</p>
              </div>
              <div className={cn("flex justify-center rounded-[2rem] p-8 sm:p-10", tintClasses[tint])}>
                <div className="flex w-full max-w-[23.75rem] animate-float flex-col items-center gap-4 rounded-[1.375rem] bg-white p-7 text-center shadow-[0_24px_48px_-24px_rgba(22,19,31,0.3)]">
                  <span className="grid size-16 place-items-center rounded-2xl bg-ink text-brand">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <p className="font-semibold">{detail}</p>
                </div>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section>
        <Container className="flex flex-col gap-8">
          <div className="flex max-w-3xl flex-col gap-4">
            <h2 className="text-4xl leading-[1.05] font-extrabold sm:text-5xl">What to Have Ready</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Four things that make selling your tickets quicker. Our team is on live chat from 9 AM to 9 PM Pacific
              Time, every day, if something isn&apos;t clear.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {checklist.map((c, i) => (
              <li key={c.title} className={cn("flex flex-col gap-2 rounded-[1.75rem] p-6 sm:p-7", tintClasses[steps[i].tint])}>
                <h3 className="text-xl font-extrabold">{c.title}</h3>
                <p className="leading-relaxed text-ink-2">{c.body}</p>
              </li>
            ))}
          </ul>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Selling for a certain sport or show? See our guides for{" "}
            {categories.map((c, i) => (
              <span key={c.slug}>
                <Link href={`/sell/${c.slug}`} className="font-semibold text-link underline-offset-4 hover:underline">
                  {c.noun} tickets
                </Link>
                {i < categories.length - 2 ? ", " : i === categories.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>
        </Container>
      </section>

      {/* Every sale includes */}
      <section>
        <Container className="flex flex-col items-center gap-8 py-20 sm:py-24">
          <h2 className="text-sm font-bold tracking-[0.12em] text-muted-foreground uppercase">
            Every sale includes
          </h2>
          <ul className="grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {guarantees.map((g) => (
              <li key={g} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 font-semibold">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {g}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FinalCta title="Ready to Sell Your Tickets?" body={null} cta="Get My Instant Offer" />
    </>
  );
}
