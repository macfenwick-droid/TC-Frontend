import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/brand/container";
import { NewsDashboard } from "@/components/news/news-dashboard";
import { PageGlow } from "@/components/brand/glow";

const description =
  "Live ESPN results, injuries, headlines and a ticket-demand signal for NFL, college football, NBA and NHL teams.";

export const metadata: Metadata = pageMetadata({
  title: "Sports Team News & Ticket Demand",
  description,
  path: "/news",
});

const linkClass = "font-semibold text-link underline-offset-4 hover:underline";

// Keep in sync with demand() in src/lib/news.ts.
const signalGuide = [
  {
    title: "What goes into it",
    body: "The season record, the last five games, winning or losing streaks, a top-25 ranking and the injury report. A missing quarterback or goalie counts extra.",
    bg: "bg-mint",
  },
  {
    title: "How to read the score",
    body: "Every team starts at 50. At 60 or more, prices are likely firming. At 42 or less, they are likely softening. Anything between suggests they are holding.",
    bg: "bg-butter",
  },
  {
    title: "What it leaves out",
    body: "It looks at the team, not at your game. The opponent, the day of the week and your seats also decide what a ticket is worth.",
    bg: "bg-sky",
  },
];

export default function NewsPage() {
  return (
    <>
      <PageGlow />
      <JsonLd data={breadcrumbJsonLd("News", "/news")} />
      <section>
        <Container className="flex flex-col gap-4 pt-12 pb-10 sm:pt-16">
          <h1 className="animate-rise text-5xl leading-[1.02] font-extrabold sm:text-6xl lg:text-7xl">
            Sports <span className="text-link">News</span> &amp; Insights
          </h1>
          <p className="max-w-2xl animate-rise text-lg leading-relaxed text-muted-foreground [animation-delay:0.1s] sm:text-xl">
            {description}
          </p>
        </Container>
      </section>
      <section className="min-h-[60vh]">
        <Container className="pb-20 sm:pb-24">
          <NewsDashboard />
        </Container>
      </section>
      <section>
        <Container className="flex flex-col gap-8 pb-20 sm:pb-24">
          <div className="flex max-w-3xl flex-col gap-4">
            <h2 className="text-3xl leading-[1.05] font-extrabold sm:text-4xl">What the ticket demand signal tells you</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Fans want tickets more when their team is winning and its best players are healthy. The signal turns that
              into a score from 0 to 100 for each team. It&apos;s a quick guide to where demand may be heading, not a
              price quote.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {signalGuide.map(({ title, body, bg }) => (
              <div key={title} className={`flex flex-col gap-2 rounded-[1.75rem] p-6 sm:p-7 ${bg}`}>
                <h3 className="text-xl font-extrabold">{title}</h3>
                <p className="leading-relaxed text-ink-2">{body}</p>
              </div>
            ))}
          </div>
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Have tickets for a game you can&apos;t make? Get an offer for your{" "}
            <Link href="/sell/nfl-tickets" className={linkClass}>
              NFL tickets
            </Link>
            ,{" "}
            <Link href="/sell/nba-tickets" className={linkClass}>
              NBA tickets
            </Link>{" "}
            or{" "}
            <Link href="/sell/nhl-tickets" className={linkClass}>
              NHL tickets
            </Link>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
