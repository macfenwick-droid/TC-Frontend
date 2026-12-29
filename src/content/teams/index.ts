import { nbaTeams } from "./nba";
import { nhlTeams } from "./nhl";
import type { Team } from "./shared";

export type { Team } from "./shared";

export const teams: Team[] = [...nbaTeams, ...nhlTeams];

export const teamBySlug = (slug: string) => teams.find((t) => t.slug === slug);

export const teamsByParent = (categorySlug: string) => teams.filter((t) => t.parent === categorySlug);
