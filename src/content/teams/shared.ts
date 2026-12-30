import type { Category, CategoryFaq } from "@/content/categories";

export type BigGame = { date: string; opponent: string; note: string };

/** Team landing pages (/sell/{slug}), next to the category pages. */
export type Team = Omit<Category, "apiKey" | "compare" | "transfer" | "lastMinute"> & {
  league: "nba" | "nhl";
  compare: { heading: string; resale: string[]; us: string[]; note: { title: string; text: string } };
  /** Backend key: /api/events/by-team/{league}/{teamSlug} */
  teamSlug: string;
  fullName: string;
  /** Slug of the parent category page */
  parent: string;
  /** teamSlug of the other team that plays in the same arena */
  sameVenue?: string;
  bigGames: { heading: string; intro: string; games: BigGame[] };
};

type Derived =
  | "slug"
  | "parent"
  | "eyebrow"
  | "noun"
  | "listHeading"
  | "eventNoun"
  | "title"
  | "heading"
  | "offseason";

/** Fills the fields that read the same for every team. Any of them can be overridden. */
export function defineTeam(t: Omit<Team, Derived> & Partial<Pick<Team, Derived>>): Team {
  return {
    slug: `${t.teamSlug}-tickets`,
    parent: `${t.league}-tickets`,
    eyebrow: t.fullName,
    noun: t.label,
    listHeading: `Upcoming ${t.label} games`,
    eventNoun: "games",
    title: `Sell ${t.label} Tickets for Cash – Instant Offers`,
    heading: [`Sell Your ${t.label} Tickets`, "for Cash"],
    offseason: `The ${t.label} have no games coming up right now. New games appear here once the schedule is out. You can still search for an event below.`,
    ...t,
  };
}

export const getPaidStep = {
  title: "Get paid",
  text: "We pay via PayPal with no seller fees, or Venmo (3% surcharge). Live chat help is available 9 AM – 9 PM Pacific Time, every day.",
};

export const payoutPoints = ["Paid via PayPal (no fees) or Venmo", "Live chat help 9 AM – 9 PM PT, every day"];

export const privacyNote = {
  title: "Your sale stays private",
  text: "You sell directly to TicketCricket, not to a stranger. We never share our purchases or our member list unless required by law enforcement or a court order.",
};

export const payoutFaq: CategoryFaq = {
  question: "How and when do I get paid?",
  answer:
    "We pay via PayPal (no seller fees) or Venmo (3% surcharge). You accept the offer, transfer the tickets, and we do our best to complete everything the same day. A team member helps you on live chat between 9 AM and 9 PM PT.",
};

export const postponedFaq = (label: string): CategoryFaq => ({
  question: `What if my ${label} game is postponed?`,
  answer:
    "If the game is rescheduled, the sale stays active. If it's cancelled and not rescheduled, we'll ask for the payment back.",
});
