import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Search } from "lucide-react";
import { Container } from "@/components/brand/container";
import { Eyebrow } from "@/components/brand/eyebrow";
import { PageGlow } from "@/components/brand/glow";
import { JsonLd, breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd } from "@/components/seo/json-ld";
import { CategoryEventList } from "@/components/sell/category-event-list";
import { CategoryGuide } from "@/components/sell/category-guide";
import { TeamBigGames } from "@/components/sell/team-big-games";
import { trustPoints } from "@/components/sell/sell-layout";
import { categories, categoryBySlug, type Category } from "@/content/categories";
import { teamBySlug, teams, teamsByParent, type Team } from "@/content/teams";
import { getCategoryEvents, getTeamEvents } from "@/lib/category-events";
import { pageMetadata } from "@/lib/seo";

const landingBySlug = (slug: string): Category | Team | undefined => categoryBySlug(slug) ?? teamBySlug(slug);

export function generateStaticParams() {
  return [...categories, ...teams].map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sell/[category]">): Promise<Metadata> {
  const cat = landingBySlug((await params).category);
  if (!cat) return {};
  return pageMetadata({ title: cat.title, description: cat.metaDescription, path: `/sell/${cat.slug}` });
}

export default async function CategoryPage({ params }: PageProps<"/sell/[category]">) {
  const cat = landingBySlug((await params).category);
  if (!cat) notFound();
  const path = `/sell/${cat.slug}`;
  const team = "teamSlug" in cat ? cat : undefined;
  const parent = team && categoryBySlug(team.parent);
  const parents = [
    { name: "Sell Tickets", path: "/sell" },
    ...(parent ? [{ name: `${parent.label} Tickets`, path: `/sell/${parent.slug}` }] : []),
  ];
  const related = teamsByParent(parent?.slug ?? cat.slug).filter((t) => t.slug !== cat.slug);
  const others: (Category | Team)[] = team
    ? [...teams.filter((t) => t.teamSlug === team.sameVenue), ...related, ...(parent ? [parent] : [])]
    : categories.filter((c) => c.slug !== cat.slug);

  return (
    <>
      <PageGlow />
      <JsonLd data={breadcrumbJsonLd(`${cat.label} Tickets`, path, ...parents)} />
      <JsonLd
        data={serviceJsonLd({
          name: `Sell ${cat.label} tickets for cash`,
          serviceType: "Ticket buyback",
          description: cat.metaDescription,
          path,
        })}
      />
      <JsonLd data={faqPageJsonLd(cat.faqs.map((f) => ({ ...f, category: cat.label })))} />

      <Container className="flex flex-col gap-4 pt-8 sm:pt-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <li className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </li>
            {parents.map((p) => (
              <li key={p.path} className="flex items-center gap-1.5">
                <Link href={p.path} className="hover:text-ink">
                  {p.name}
                </Link>
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </li>
            ))}
            <li aria-current="page" className="font-semibold text-ink">
              {cat.label} Tickets
            </li>
          </ol>
        </nav>
        <div className="flex animate-rise flex-col gap-3">
          <Eyebrow>{cat.eyebrow}</Eyebrow>
          <h1 className="text-[2.625rem] leading-none font-extrabold sm:text-6xl">
            {cat.heading[0]} <span className="text-link">{cat.heading[1]}</span>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-[1.1875rem]">{cat.intro}</p>
        </div>
      </Container>

      <Container className="grid items-start gap-10 pt-8 pb-16 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section aria-labelledby="upcoming" className="flex min-w-0 flex-col gap-5">
          <h2 id="upcoming" className="scroll-mt-28 text-2xl font-extrabold sm:text-3xl">
            {cat.listHeading}
          </h2>
          <Events cat={cat} />
          <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-5">
            <p className="font-semibold">Don&apos;t see your event?</p>
            <EventSearchForm placeholder={cat.searchPlaceholder} />
            <p className="text-sm text-muted-foreground">
              Or{" "}
              <Link href="/sell" className="font-semibold text-link underline underline-offset-2">
                enter your event details by hand
              </Link>
              .
            </p>
          </div>
        </section>

        <aside className="flex flex-col gap-5 lg:sticky lg:top-24">
          <ul className="flex flex-col gap-5 rounded-[1.75rem] bg-ink p-7 text-white">
            {trustPoints.map(({ icon: Icon, title, desc, bg }) => (
              <li key={title} className="flex items-start gap-3.5">
                <span className={`grid size-9 shrink-0 place-items-center rounded-full text-ink ${bg}`}>
                  <Icon className="size-4" strokeWidth={2.4} aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-1">
                  <b className="text-[1.0625rem] leading-snug">{title}</b>
                  <span className="text-[0.9375rem] leading-normal text-on-dark-muted">{desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </Container>

      <Container className="pt-6 pb-20 sm:pb-24">
        <CategoryGuide cat={cat}>{team && <TeamBigGames team={team} />}</CategoryGuide>
        {!team && related.length > 0 && (
          <MoreTickets id="teams" heading={`Sell ${cat.label} tickets by team`} links={related} />
        )}
        <MoreTickets id="more-tickets" heading="Sell other tickets" links={others} />
      </Container>
    </>
  );
}

function MoreTickets({ id, heading, links }: { id: string; heading: string; links: (Category | Team)[] }) {
  return (
    <nav aria-labelledby={id} className="flex flex-col gap-4 pt-16">
      <h2 id={id} className="text-2xl font-extrabold">
        {heading}
      </h2>
      <ul className="flex flex-wrap gap-2.5">
        {links.map((l) => (
          <li key={l.slug}>
            <Link
              href={`/sell/${l.slug}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-bold text-ink transition-colors hover:border-ink hover:bg-mint"
            >
              {"teamSlug" in l ? `${l.fullName} tickets` : `${l.label} tickets`}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

async function Events({ cat }: { cat: Category | Team }) {
  const data = "teamSlug" in cat ? await getTeamEvents(cat.league, cat.teamSlug) : await getCategoryEvents(cat.apiKey);

  if (data && data.events.length > 0) {
    return (
      <CategoryEventList
        events={data.events}
        listHeading={cat.listHeading}
        eventNoun={cat.eventNoun}
        team={"teamSlug" in cat ? cat.fullName : undefined}
      />
    );
  }

  const message =
    data?.phase === "offseason" || (data && "teamSlug" in cat)
      ? cat.offseason
      : `We couldn't load the ${cat.eventNoun} list right now. Search for your event below instead.`;
  return <p className="rounded-2xl border border-line bg-cream px-5 py-4 text-muted-foreground">{message}</p>;
}

/** Plain GET form to the existing search results page, so it works before JavaScript loads. */
function EventSearchForm({ placeholder }: { placeholder: string }) {
  return (
    <form action="/sell/search" role="search" className="flex gap-2">
      <label className="relative flex-1">
        <span className="sr-only">Search events</span>
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-subtle" aria-hidden="true" />
        <input
          type="search"
          name="q"
          minLength={2}
          required
          placeholder={placeholder}
          className="h-12 w-full rounded-[0.875rem] border-[1.5px] border-line bg-white pr-3 pl-10 outline-none focus:border-ink"
        />
      </label>
      <button type="submit" className="h-12 shrink-0 rounded-[0.875rem] bg-ink px-5 font-bold text-white hover:bg-ink-2">
        Search
      </button>
    </form>
  );
}
