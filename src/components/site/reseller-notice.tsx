/**
 * Reseller disclosure required by Google Ads for ticket resellers: a clear, prominent
 * statement (top of every page, including ad landing pages) that TicketCricket is a
 * resale marketplace and not the primary ticket seller. Wording approved by the CEO.
 *
 * Mobile: one line scrolling like a news ticker (pauses on touch/hover). Larger screens,
 * and anyone with reduced motion enabled, get the static centred text.
 */
export const RESELLER_DISCLOSURE =
  "TicketCricket is an independent ticket resale marketplace. We are not the primary ticket seller and are not affiliated with any team, venue, or event organizer. Prices may be above face value.";

export function ResellerNotice() {
  return (
    <div className="border-b border-brand/25 bg-mint text-[0.8125rem] leading-snug font-medium text-ink-2">
      {/* Mobile ticker: two copies side by side, shifted -50% for a seamless loop */}
      <div className="overflow-hidden py-2 sm:hidden motion-reduce:hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap hover:[animation-play-state:paused] active:[animation-play-state:paused]">
          <p className="pr-16">{RESELLER_DISCLOSURE}</p>
          <p className="pr-16" aria-hidden="true">
            {RESELLER_DISCLOSURE}
          </p>
        </div>
      </div>

      {/* Static text: tablet/desktop, and mobile with reduced motion */}
      <p className="hidden px-4 py-2 text-center sm:block motion-reduce:block">{RESELLER_DISCLOSURE}</p>
    </div>
  );
}
