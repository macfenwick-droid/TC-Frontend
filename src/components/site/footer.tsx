import Link from "next/link";
import { cacheLife } from "next/cache";
import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/brand/container";
import { Logo } from "@/components/brand/logo";
import { SocialLinks } from "@/components/brand/social-links";
import { TrustpilotReviewCollector } from "@/components/brand/trustpilot-review-collector";
import { footerNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { categories } from "@/content/categories";

// Reading the clock during prerender needs a cache boundary under Cache Components.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const columnTitle = "text-[0.8125rem] font-bold tracking-[0.14em] text-brand uppercase";
// min-h-6: 24px tap targets (WCAG 2.5.8).
const footerLink = "inline-flex min-h-6 items-center text-white/80 transition-colors hover:text-brand";

/** Site footer. All copy is from the current site's footer. */
export function Footer() {
  const { contact } = siteConfig;
  return (
    <footer className="bg-ink text-white">
      <Container className="flex flex-col gap-12 pt-16 pb-10 sm:pt-[4.5rem]">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-sm flex-col gap-4">
            <Logo tone="dark" />
            <p className="text-[0.9375rem] leading-relaxed text-on-dark-muted">
              The fastest way to sell your tickets. Get instant offers and cash in minutes.
            </p>
            <SocialLinks className="mt-1" />
            <TrustpilotReviewCollector className="w-60" />
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-10">
            <div className="flex flex-col gap-3">
              <h2 className={columnTitle}>Quick Links</h2>
              <ul className="flex flex-col gap-2">
                {footerNav.quickLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={footerLink}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className={columnTitle}>Legal</h2>
              <ul className="flex flex-col gap-2">
                {footerNav.legal.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={footerLink}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className={columnTitle}>Contact</h2>
              <ul className="flex flex-col gap-2">
                <li>
                  <a href={contact.phoneHref} className={`inline-flex items-center gap-2.5 ${footerLink}`}>
                    <Phone className="size-4" aria-hidden="true" />
                    {contact.phone}
                  </a>
                </li>
                <li className="inline-flex items-center gap-2.5 text-on-dark-muted">
                  <MapPin className="size-4" aria-hidden="true" />
                  {contact.location}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-ink-2 pt-8">
          <p className="text-sm leading-relaxed text-on-dark-muted">
            TicketCricket is a ticket reseller and secondary marketplace, not the primary ticket provider. Prices
            are set by sellers and may be higher or lower than face value.
          </p>
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <p className="text-sm text-on-dark-muted">
              © <CopyrightYear /> TicketCricket. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="Ticket categories">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/sell/${c.slug}`}
                    className="inline-flex min-h-7 items-center rounded-full border border-ink-2 px-3 text-xs font-bold tracking-[0.06em] text-white/80 transition-colors hover:border-brand hover:text-brand"
                  >
                    {c.eyebrow}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
