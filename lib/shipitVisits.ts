// One record per Ship It! visit (page load), and the sums the stats page makes from them.
// Pure helpers, no Redis: lib/shipitStats.ts reads and writes the records.
//
// A record is a flat hash. Text fields: pid, src, d (UTC day it started), utm. Times in
// ms: t (started), last (latest event), at_<mode> (first picked that mode). Flags: resumed,
// v2, cf (can report finds), again, ret. Everything else is a counter:
//   min, min_<mode>            minutes
//   new_<mode>, cont_<mode>    games started, continued
//   over_<mode>                new games in a mode the player had played before
//   other_<mode>               new games in a mode that was new to them, after playing the other
//   concept_<id>, m_<mode>_<milestone>, find_<id>, promo_<spot>:<target>, card_<id>:<target>
//
// `again` marks a page load within RELOAD_GAP of the player's last activity (a refresh):
// it joins the visit before it. `ret` marks a visit by someone who had played before.

/** A page load this soon after the player's last activity is the same visit, not a return. */
export const RELOAD_GAP = 30 * 60 * 1000;

export interface Visit {
  sid: string;
  pid: string;
  src: string;
  d: string;
  t: number;
  last: number;
  again: boolean;
  ret: boolean;
  /** Counters, flags and times, by field name. Missing means 0. */
  n: Record<string, number>;
}

const TEXT = new Set(["pid", "src", "d", "utm"]);

/** A stored hash (Upstash returns [field, value, …]) as a visit; null if it's gone or has no player. */
export function toVisit(sid: string, raw: unknown): Visit | null {
  const f: Record<string, string> = {};
  if (Array.isArray(raw)) for (let i = 0; i + 1 < raw.length; i += 2) f[String(raw[i])] = String(raw[i + 1]);
  else if (raw && typeof raw === "object") for (const [k, v] of Object.entries(raw)) f[k] = String(v);
  if (!f.pid || !f.d || !f.src) return null;
  const n: Record<string, number> = {};
  for (const [k, v] of Object.entries(f)) if (!TEXT.has(k)) n[k] = Number(v) || 0;
  const t = n.t ?? 0;
  return { sid, pid: f.pid, src: f.src, d: f.d, t, last: Math.max(t, n.last ?? 0), again: n.again === 1, ret: n.ret === 1, n };
}

/** What a new page load is, from the player's previous one (null: none on record) and whether they're known from before records began. */
export function classify(now: number, prev: { last: number; ret: boolean } | null, knownBefore: boolean): { again: boolean; ret: boolean } {
  if (!prev) return { again: false, ret: knownBefore };
  if (now - prev.last < RELOAD_GAP) return { again: true, ret: prev.ret };
  return { again: false, ret: true };
}

/** Joins refreshes to the visit they continue. Oldest first. */
export function joinReloads(visits: Visit[]): Visit[] {
  const out: Visit[] = [];
  const latest = new Map<string, Visit>();
  for (const v of [...visits].sort((a, b) => a.t - b.t)) {
    const prev = v.again ? latest.get(v.pid) : undefined;
    if (!prev) {
      const copy = { ...v, n: { ...v.n } };
      out.push(copy);
      latest.set(v.pid, copy);
      continue;
    }
    for (const [k, x] of Object.entries(v.n)) {
      if (k === "t" || k === "again" || k === "ret") continue;
      if (k === "last") prev.n.last = Math.max(prev.n.last ?? 0, x);
      else if (k.startsWith("at_")) prev.n[k] = prev.n[k] ? Math.min(prev.n[k], x) : x;
      else if (k === "resumed" || k === "v2" || k === "cf") prev.n[k] = Math.max(prev.n[k] ?? 0, x);
      else prev.n[k] = (prev.n[k] ?? 0) + x;
    }
    prev.last = Math.max(prev.last, v.last);
  }
  return out;
}

export interface Tally {
  sessions: number;
  players: number;
  /** Total of a counter. */
  sum: (field: string) => number;
  /** Visits where any of these counters is above 0. */
  visitsWith: (...fields: string[]) => number;
  /** Unique players with any of these counters above 0 in some visit. */
  playersWith: (...fields: string[]) => number;
  /** Visits that lasted at least this many minutes. */
  reached: (minutes: number) => number;
}

export function tally(visits: Visit[]): Tally {
  const has = (v: Visit, fields: string[]) => fields.some((f) => (v.n[f] ?? 0) > 0);
  return {
    sessions: visits.length,
    players: new Set(visits.map((v) => v.pid)).size,
    sum: (f) => visits.reduce((a, v) => a + (v.n[f] ?? 0), 0),
    visitsWith: (...fields) => visits.filter((v) => has(v, fields)).length,
    playersWith: (...fields) => new Set(visits.filter((v) => has(v, fields)).map((v) => v.pid)).size,
    reached: (m) => visits.filter((v) => (v.n.min ?? 0) >= m).length,
  };
}

export function median(values: number[]): number {
  if (values.length === 0) return 0;
  const s = [...values].sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

export interface Player {
  pid: string;
  src: string;
  first: number;
  last: number;
  visits: number;
  minutes: number;
  /** Modes in the order they first played them. */
  modes: string[];
  returned: boolean;
}

/** One row per player, most minutes first. Pass joined visits, so a refresh isn't another visit. */
export function players(joined: Visit[], modes: readonly string[]): Player[] {
  const by = new Map<string, Visit[]>();
  for (const v of joined) by.set(v.pid, [...(by.get(v.pid) ?? []), v]);
  return Array.from(by, ([pid, vs]): Player => {
    const at = (m: string) => Math.min(...vs.map((v) => v.n[`at_${m}`] || Infinity));
    return {
      pid,
      src: vs[vs.length - 1].src,
      first: Math.min(...vs.map((v) => v.t)),
      last: Math.max(...vs.map((v) => v.last)),
      visits: vs.length,
      minutes: vs.reduce((a, v) => a + (v.n.min ?? 0), 0),
      modes: modes.filter((m) => at(m) < Infinity).sort((a, b) => at(a) - at(b)),
      returned: vs.some((v) => v.ret),
    };
  }).sort((a, b) => b.minutes - a.minutes || b.visits - a.visits || b.last - a.last);
}

export interface Quality {
  players: number;
  minutes: number;
  /** Minutes the middle player played, so one long session can't move it much. */
  medianMinutes: number;
  over5: number;
  over15: number;
  /** Players with at least one visit after their first. */
  returned: number;
  /** Players who started or continued a game. */
  picked: number;
  /** Share of all minutes that came from the single longest-playing person, 0 to 1. */
  topShare: number;
}

export function quality(ps: Player[]): Quality {
  const minutes = ps.reduce((a, p) => a + p.minutes, 0);
  return {
    players: ps.length,
    minutes,
    medianMinutes: median(ps.map((p) => p.minutes)),
    over5: ps.filter((p) => p.minutes >= 5).length,
    over15: ps.filter((p) => p.minutes >= 15).length,
    returned: ps.filter((p) => p.returned).length,
    picked: ps.filter((p) => p.modes.length > 0).length,
    topShare: minutes > 0 ? Math.max(...ps.map((p) => p.minutes)) / minutes : 0,
  };
}

/** New and returning players on one day; null where players weren't counted yet. */
export interface NewBack {
  fresh: number | null;
  returning: number | null;
}

/**
 * For each day after the first `lead`: returning players as a percentage of all players over that
 * day and the `lead` days before it. Someone who plays on three days counts three times. Null when nobody played.
 */
export function returningShare(days: NewBack[], lead: number): (number | null)[] {
  return days.slice(lead).map((_, i) => {
    const win = days.slice(i, i + lead + 1);
    const back = win.reduce((a, d) => a + (d.returning ?? 0), 0);
    const all = back + win.reduce((a, d) => a + (d.fresh ?? 0), 0);
    return all > 0 && days[i + lead].fresh !== null ? (back / all) * 100 : null;
  });
}

/** New and returning players on each date. Someone new that day counts as new, even if they came back later the same day. */
export function byDay(joined: Visit[], dates: string[]): { date: string; fresh: number; returning: number }[] {
  const firstOfDay = new Map<string, Visit>();
  for (const v of joined) {
    const k = `${v.d} ${v.pid}`;
    const seen = firstOfDay.get(k);
    if (!seen || v.t < seen.t) firstOfDay.set(k, v);
  }
  const count = new Map(dates.map((d) => [d, { fresh: 0, returning: 0 }]));
  for (const v of Array.from(firstOfDay.values())) {
    const c = count.get(v.d);
    if (c) c[v.ret ? "returning" : "fresh"]++;
  }
  return dates.map((date) => ({ date, ...count.get(date)! }));
}
