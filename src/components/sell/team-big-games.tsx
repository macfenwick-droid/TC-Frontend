import { cacheLife } from "next/cache";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/brand/eyebrow";
import type { Team } from "@/content/teams";
import { eventDateParts } from "@/lib/event-date";

const LIST_DAYS = 30;

/** YYYY-MM-DD where the 30-day event list ends. */
async function listEndDate() {
  "use cache";
  cacheLife("days");
  return new Date(Date.now() + LIST_DAYS * 86_400_000).toISOString().slice(0, 10);
}

/** Key home games later than the event list above. Past ones drop off by themselves. */
export async function TeamBigGames({ team }: { team: Team }) {
  const cutoff = await listEndDate();
  const games = team.bigGames.games.filter((g) => g.date > cutoff);
  if (games.length === 0) return null;

  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Eyebrow tone="mint">Looking ahead</Eyebrow>
        <h2 className="text-3xl leading-[1.05] font-extrabold sm:text-4xl">{team.bigGames.heading}</h2>
        <p className="max-w-2xl text-[1.0625rem] leading-relaxed text-muted-foreground">{team.bigGames.intro}</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((g) => {
          const d = eventDateParts(`${g.date}T00:00`);
          return (
            <li key={g.date}>
              <Link
                href={`/sell/search?q=${encodeURIComponent(`${team.label} ${g.opponent}`)}`}
                prefetch={false}
                className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-4 text-ink transition-colors hover:border-ink"
              >
                <span className="flex w-14 shrink-0 flex-col items-center rounded-xl bg-mint py-2">
                  <span className="text-[0.6875rem] font-bold tracking-[0.08em]">{d?.month}</span>
                  <span className="font-heading text-2xl leading-none font-extrabold">{d?.day}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading leading-snug font-bold">vs {g.opponent}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{g.note}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-subtle transition-colors group-hover:text-ink" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
