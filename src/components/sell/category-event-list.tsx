"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Search } from "lucide-react";
import type { CategoryEvent } from "@/lib/category-events";
import { eventDateParts } from "@/lib/event-date";
import { stashSellEvent } from "@/lib/sell-handoff";
import { cn } from "@/lib/utils";
import { fieldClass } from "./form-bits";

const PAGE = 12;

type Side = "all" | "home" | "away";
const sides: { key: Side; label: string }[] = [
  { key: "all", label: "All games" },
  { key: "home", label: "Home" },
  { key: "away", label: "Away" },
];

/** Upcoming events for a category or team page. Picking one opens /sell with the event already filled in. */
export function CategoryEventList({
  events,
  listHeading,
  eventNoun,
  team,
}: {
  events: CategoryEvent[];
  listHeading: string;
  eventNoun: string;
  /** Team pages: full team name, turns on the Home / Away filter */
  team?: string;
}) {
  const router = useRouter();
  const [filter, setFilter] = useState("");
  const [side, setSide] = useState<Side>("all");
  const [visible, setVisible] = useState(PAGE);

  const shown = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return events.filter(
      (e) =>
        (side === "all" || (side === "home" ? e.home_team : e.away_team) === team) &&
        (!q || [e.name, e.venue, e.city].some((v) => v?.toLowerCase().includes(q)))
    );
  }, [events, filter, side, team]);

  const pick = (ev: CategoryEvent) => {
    stashSellEvent({
      event_id: ev.event_id,
      name: ev.name,
      local_date: ev.local_date,
      utc_date: ev.utc_date,
      venue: ev.venue,
      city: ev.city,
    });
    router.push("/sell");
  };

  return (
    <div className="flex flex-col gap-4">
      <label className="relative">
        <span className="sr-only">Filter {listHeading.toLowerCase()}</span>
        <Search className="pointer-events-none absolute top-1/2 left-4 mt-1 size-4 -translate-y-1/2 text-subtle" aria-hidden="true" />
        <input
          type="search"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setVisible(PAGE);
          }}
          placeholder={
            team
              ? "Filter by opponent, venue or city…"
              : eventNoun === "concerts"
                ? "Filter by artist, venue or city…"
                : "Filter by team, venue or city…"
          }
          className={cn(fieldClass, "bg-white pl-10")}
        />
      </label>

      {team && (
        <div role="group" aria-label="Home or away" className="flex flex-wrap gap-2">
          {sides.map((s) => (
            <button
              key={s.key}
              type="button"
              aria-pressed={side === s.key}
              onClick={() => {
                setSide(s.key);
                setVisible(PAGE);
              }}
              className={cn(
                "min-h-11 rounded-full border-[1.5px] px-5 text-sm font-bold transition-colors",
                side === s.key ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">
          {filter.trim() ? <>No upcoming {eventNoun} match &ldquo;{filter}&rdquo;.</> : <>No {side} {eventNoun} in the next 30 days.</>}
        </p>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {shown.slice(0, visible).map((ev) => {
            const d = eventDateParts(ev.local_date, ev.time_tbd);
            const place = [ev.venue, ev.city, ev.state].filter(Boolean).join(", ");
            return (
              <li key={ev.event_id}>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-line bg-white p-3.5 sm:flex-nowrap sm:p-4">
                  <span className="flex w-14 shrink-0 flex-col items-center rounded-xl bg-ink py-1.5 text-white sm:w-16">
                    {d ? (
                      <>
                        <span className="text-[0.6875rem] font-bold tracking-[0.08em]">{d.month}</span>
                        <span className="font-heading text-2xl leading-none font-extrabold">{d.day}</span>
                        <span className="text-[0.6875rem] text-on-dark-muted">{d.year}</span>
                      </>
                    ) : (
                      <span className="py-2 text-xs font-bold">TBD</span>
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading text-[1.0625rem] leading-snug font-bold">{ev.name}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {d ? [d.weekday, d.time].filter(Boolean).join(" • ") : "Date TBD"}
                    </span>
                    {place && (
                      <span className="mt-0.5 flex items-start gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                        {place}
                      </span>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => pick(ev)}
                    aria-label={`Sell tickets for ${ev.name}`}
                    className="min-h-11 w-full shrink-0 rounded-full bg-ink px-5 text-sm font-bold whitespace-nowrap text-white transition-colors hover:bg-ink-2 sm:w-auto"
                  >
                    Sell Tickets
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {visible < shown.length && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE)}
            className="min-h-12 rounded-full border-[1.5px] border-ink bg-white px-6 font-bold hover:bg-butter"
          >
            Show more {eventNoun} ({shown.length - visible})
          </button>
        </div>
      )}
    </div>
  );
}
