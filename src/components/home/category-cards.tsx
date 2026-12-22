import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import concertsPhoto from "@/assets/categories/concerts.jpg";
import mlbPhoto from "@/assets/categories/mlb.jpg";
import nbaPhoto from "@/assets/categories/nba.jpg";
import nflPhoto from "@/assets/categories/nfl.jpg";
import nhlPhoto from "@/assets/categories/nhl.jpg";
import { Container } from "@/components/brand/container";
import { SectionHeading } from "@/components/brand/section-heading";
import { categories, type Category } from "@/content/categories";
import { cn } from "@/lib/utils";

type CardStyle = { subtitle: string; photo: StaticImageData; alt: string; position?: string };

const cardStyles: Record<Category["apiKey"], CardStyle> = {
  nfl: {
    subtitle: "Football",
    photo: nflPhoto,
    alt: "American football on the field in front of the goalposts",
  },
  nba: {
    subtitle: "Basketball",
    photo: nbaPhoto,
    alt: "Basketball hoop against a sunset sky",
    position: "object-[38%_50%]",
  },
  nhl: {
    subtitle: "Hockey",
    photo: nhlPhoto,
    alt: "Hockey players' skates and stick chasing the puck on the ice",
  },
  mlb: {
    subtitle: "Baseball",
    photo: mlbPhoto,
    alt: "Night baseball game in a full stadium",
  },
  concerts: {
    subtitle: "Live music",
    photo: concertsPhoto,
    alt: "Concert stage with blue and red light beams",
  },
};

/** Home: one card per category, linking to its /sell/{slug} page. */
export function CategoryCards() {
  return (
    <section>
      <Container className="flex flex-col gap-10 pb-4">
        <SectionHeading
          align="center"
          eyebrow="Browse by category"
          title="What Are You Selling?"
          description="Pick a category, find your event and get an instant cash offer."
        />
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {categories.map((c) => {
            const { subtitle, photo, alt, position } = cardStyles[c.apiKey];
            return (
              <li key={c.slug} className="group last:odd:col-span-2 lg:last:odd:col-span-1">
                <Link
                  href={`/sell/${c.slug}`}
                  className="relative isolate flex h-52 flex-col justify-between overflow-hidden rounded-[1.75rem] p-4 text-white transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_40px_-24px_rgba(22,19,31,0.35)] sm:h-64 sm:p-5 lg:h-80"
                >
                  <Image
                    src={photo}
                    alt={alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className={cn("-z-20 object-cover transition-transform duration-500 group-hover:scale-105", position)}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/75 via-35% to-transparent to-75%"
                  />
                  <span className="grid size-9 place-items-center self-end rounded-full bg-white text-ink transition-transform duration-300 group-hover:-rotate-45">
                    <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="font-heading text-xl leading-tight font-extrabold sm:text-2xl">{c.label} Tickets</span>
                    <span className="text-sm text-white/85 sm:text-base">{subtitle}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
