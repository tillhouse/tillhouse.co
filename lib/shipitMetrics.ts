import { OTHER, sortKeys, splitPair } from "./shipitUtm";
import { CONCEPTS, FINDS, MILESTONES, MODES, MODE_LABELS, PROMO_TARGETS, SHARE_LEAD, SOURCES, type History } from "./shipitStats";
import { returningShare } from "./shipitVisits";

// What the Trends tab of /shipit/stats can chart, and its preset choices.
// Server only: the page works out the values and hands them to the chart.

/** Metrics with different units never share a y-axis: each unit gets its own chart. */
export type Unit = "count" | "minutes" | "average" | "percent";

export interface Metric {
  id: string;
  label: string;
  group: string;
  unit: Unit;
  /** Only recorded daily since History.since; earlier days are unknown, not 0. */
  recent: boolean;
}

export interface Series extends Metric {
  /** One per day in the range; null where it wasn't recorded yet. */
  values: (number | null)[];
  /** The whole range in one number: a total, or the average for averages. */
  total: number | null;
}

const m = (id: string, label: string, group: string, recent = true, unit: Unit = "count"): Metric => ({ id, label, group, unit, recent });

const METRICS: Metric[] = [
  m("players", "Players", "Audience", false),
  m("players_new", "New players", "Audience", false),
  m("players_back", "Returning players", "Audience", false),
  m("players_share", "Returning share of players", "Audience", false, "percent"),
  m("sessions", "Sessions", "Audience", false),
  m("picked", "Sessions that started a game", "Audience"),
  m("resumed", "Sessions with a saved game waiting", "Audience"),
  m("utm_tagged", "Sessions from tagged links (utm_*)", "Audience"),
  m("minutes", "Minutes played", "Play time", false, "minutes"),
  ...MODES.map((x) => m(`min_${x}`, `${MODE_LABELS[x]} minutes`, "Play time", false, "minutes")),
  m("avg", "Average minutes per session", "Play time", false, "average"),
  ...MODES.flatMap((x) => [
    m(`new_${x}`, `New ${MODE_LABELS[x]} games`, "Games", false),
    m(`cont_${x}`, `Continued ${MODE_LABELS[x]} games`, "Games"),
  ]),
  ...CONCEPTS.map((c) => m(`concept_${c.id}`, `New startups: ${c.label.split(" (")[0]}`, "Games")),
  ...FINDS.map((f) => m(`find_${f.id}`, f.label, "Discoveries")),
  ...PROMO_TARGETS.map((t) => m(`promo_${t.id}`, `Clicked ${t.label}`, "Links and sharing")),
  ...SOURCES.map((s) => m(`src_${s.id}`, `Sessions on ${s.id === "other" ? "other sites" : s.label}`, "Where people play")),
  ...MODES.flatMap((x) => MILESTONES[x].map((k) => m(`m_${x}_${k.id}`, `${MODE_LABELS[x]}: ${k.label}`, `${MODE_LABELS[x]} progress`))),
];

export interface Preset {
  id: string;
  label: string;
  metrics: string[];
}

export const PRESETS: Preset[] = [
  { id: "audience", label: "Audience", metrics: ["players", "sessions"] },
  { id: "newback", label: "New vs returning", metrics: ["players_new", "players_back", "players_share"] },
  { id: "time", label: "Time played", metrics: ["minutes", "min_agency", "min_startup"] },
  { id: "stick", label: "Session length", metrics: ["avg"] },
  { id: "modes", label: "Agency vs Startup", metrics: ["new_agency", "new_startup"] },
  { id: "eggs", label: "Easter eggs", metrics: ["find_desk", "find_hollr", "find_demo", "find_testMode"] },
  { id: "agency", label: "Agency progress", metrics: ["new_agency", "m_agency_firstShip", "m_agency_garageDone", "m_agency_empire"] },
  { id: "startup", label: "Startup progress", metrics: ["new_startup", "m_startup_suLaunched", "m_startup_suFirstPaying", "m_startup_suSeed"] },
  { id: "return", label: "Coming back", metrics: ["sessions", "cont_agency", "cont_startup"] },
  { id: "links", label: "Links and sharing", metrics: ["promo_share", "promo_verdancy", "promo_authmonster", "promo_moonfoot", "promo_tillhouse", "promo_kofi"] },
  { id: "where", label: "Where people play", metrics: ["src_site", "src_itch", "src_newgrounds", "src_gamejolt", "src_other"] },
];

/** Label for a UTM tag value; OTHER is the overflow bucket. */
export const utmLabel = (v: string) => (v === OTHER ? "other (over the cap)" : v);

/**
 * Visits for each UTM tag that has any in the range ("v:utm_source=lenny"), grouped
 * by key. Found in the day counters, so a new tag needs no code change.
 */
function utmMetrics(h: History): Metric[] {
  const tags = new Set<string>();
  for (const d of h.days) for (const f of Object.keys(d.counts)) if (f.startsWith("v:")) tags.add(f.slice(2));
  const byKey = new Map<string, string[]>();
  for (const tag of Array.from(tags)) {
    const { key } = splitPair(tag);
    byKey.set(key, [...(byKey.get(key) ?? []), tag]);
  }
  return sortKeys(Array.from(byKey.keys())).flatMap((key) =>
    byKey
      .get(key)!
      .sort()
      .map((tag) => m(`v:${tag}`, `Visits: ${key === OTHER ? "other keys" : `${key}=${utmLabel(splitPair(tag).value)}`}`, `Sources (${key === OTHER ? "other keys" : key})`, false)),
  );
}

/** The fixed presets, plus "Sources": the utm_source values with the most visits in the range. */
export function presetsFor(series: Series[]): Preset[] {
  const top = series
    .filter((x) => x.id.startsWith("v:utm_source=") && (x.total ?? 0) > 0)
    .sort((a, b) => (b.total ?? 0) - (a.total ?? 0))
    .slice(0, 6)
    .map((x) => x.id);
  return top.length ? [...PRESETS, { id: "sources", label: "Sources (utm_source)", metrics: top }] : PRESETS;
}

/** Every metric with its daily values over the range. */
export function seriesFor(h: History): Series[] {
  const sum = (id: string) => h.days.reduce((a, d) => a + (d.counts[id] ?? 0), 0);
  return [...METRICS, ...utmMetrics(h)].map((x) => {
    if (x.id === "players_new" || x.id === "players_back" || x.id === "players_share") {
      const days = h.newBack.slice(SHARE_LEAD);
      const fresh = days.map((d) => d.fresh);
      const back = days.map((d) => d.returning);
      const add = (v: (number | null)[]) => v.reduce<number>((a, n) => a + (n ?? 0), 0);
      const [news, backs] = [add(fresh), add(back)];
      if (x.id === "players_share") return { ...x, values: returningShare(h.newBack, SHARE_LEAD), total: news + backs ? (backs / (news + backs)) * 100 : null };
      return { ...x, values: x.id === "players_new" ? fresh : back, total: x.id === "players_new" ? news : backs };
    }
    if (x.id === "avg") {
      const sessions = sum("sessions");
      return {
        ...x,
        values: h.days.map((d) => (d.counts.sessions ? (d.counts.minutes ?? 0) / d.counts.sessions : null)),
        total: sessions ? sum("minutes") / sessions : null,
      };
    }
    const known = (date: string) => !x.recent || (h.since !== null && date >= h.since);
    const values = h.days.map((d) => (known(d.date) ? (d.counts[x.id] ?? 0) : null));
    const anyKnown = values.some((v) => v !== null);
    return { ...x, values, total: x.id === "players" ? h.players : anyKnown ? sum(x.id) : null };
  });
}

const DAY = 86400000;
/** Daily counters are kept for 400 days. */
export const MAX_DAYS = 400;
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
const parse = (v: string | undefined): number | null => {
  if (!v || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return null;
  const t = Date.parse(`${v}T00:00:00Z`);
  // Rejects dates that roll over, like 2026-02-31.
  return Number.isFinite(t) && iso(t) === v ? t : null;
};

export interface Range {
  dates: string[];
  /** 7, 30 or 90 for the ready-made ranges; null for custom dates. */
  days: number | null;
  min: string;
  today: string;
}

/** The days to chart, from the URL (?days=7, or ?from=…&to=…). UTC, like the counters. */
export function readRange(q: { days?: string; from?: string; to?: string }, now = Date.now()): Range {
  const today = Date.parse(iso(now));
  const oldest = today - (MAX_DAYS - 1) * DAY;
  const clamp = (t: number) => Math.min(today, Math.max(oldest, t));
  let days: number | null = null;
  let from = parse(q.from);
  let to = parse(q.to);
  if (from !== null && to !== null) {
    if (from > to) [from, to] = [to, from];
    from = clamp(from);
    to = clamp(to);
  } else {
    days = [7, 30, 90].includes(Number(q.days)) ? Number(q.days) : 30;
    to = today;
    from = today - (days - 1) * DAY;
  }
  const dates: string[] = [];
  for (let t = from; t <= to; t += DAY) dates.push(iso(t));
  return { dates, days, min: iso(oldest), today: iso(today) };
}
