// Ship It! play-time and engagement counters, kept in Upstash Redis.
//
// The game (public/shipit, built from the ship-it repo, src/telemetry.ts) posts
// small events to /shipit/api/event:
//   start  on load
//   play   when the player starts or continues a game from the title screen
//          (mode: agency or startup; new or continue; a new startup's concept)
//   beat   once a minute while the tab is visible (with the mode once one is picked)
//   m      when the player reaches a milestone, with the mode it happened in; a
//          "ck_<step>" id is a garage checklist step instead (lib/shipitChecklist.ts)
//   nudge  each time the checklist shows a tip on the control to use next
// 'start' and 'beat' also say where the game ran (src): this site, or a copy
// uploaded to itch.io, Newgrounds or Game Jolt, which posts here from its own domain.
//   promo  a click on a maker link or a Share button (spot: title, menu,
//          end or watermark; target: verdancy, authmonster, moonfoot, tillhouse, share or kofi).
//          spot 'card' is a shareable newspaper or incident card (card: its share id
//          from lib/shipitNews.json): shown once a visit ('seen'), Share opened, or
//          sent to X, Threads, LinkedIn, the clipboard or the phone's share sheet.
//   find   the first time in a visit that the player opens an optional feature or
//          stumbles on an easter egg (FINDS below)
// 'start' can also carry the UTM tags the visit arrived with (utm) and the first
// tags this browser ever arrived with (utm1); see lib/shipitUtm.ts. Builds
// without them still work: their sessions count as untagged.
// Each event bumps a few counters here; /shipit/stats reads them back. It also adds
// to one record per visit (lib/shipitVisits.ts), kept for 400 days, so the stats can be
// split by where people play and show who comes back. No names, emails or IPs are
// stored: sessions and players are random IDs made in the browser. Browsers the owner
// marked "don't count" (setExcluded) are dropped before anything is counted.
//
// Counters from before modes were tracked (milestones in one shared hash) are
// kept and shown separately on the stats page.
//
// Connection: the Upstash integration in Vercel's Marketplace sets
// KV_REST_API_URL / KV_REST_API_TOKEN (older setups: UPSTASH_REDIS_REST_*).
// Without them, events are accepted and dropped, and the stats page says so.

import { checklistField, checklistNudges, checklistSteps, parseChecklist, type ChecklistEvent } from "./shipitChecklist";
import { NEWS } from "./shipitNewsData";
import { applyCaps, pairId, parseUtm, sortKeys, splitPair, type TagState, type UtmTag } from "./shipitUtm";
import { byDay, classify, joinReloads, players as playerRows, quality, tally, toVisit, type Player, type Quality, type Visit } from "./shipitVisits";

const URL_ = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const storeConfigured = Boolean(URL_ && TOKEN);

/** Play-time marks: "sessions that played at least N minutes". */
export const MINUTE_MARKS = [1, 5, 15, 30, 60] as const;

export const MODES = ["agency", "startup"] as const;
export type Mode = (typeof MODES)[number];
export const MODE_LABELS: Record<Mode, string> = { agency: "Agency", startup: "Startup" };

/** Startup concepts the title screen offers (ship-it src/content/startup/concepts.json). */
export const CONCEPTS: { id: string; label: string }[] = [
  { id: "loaf", label: "Loaf (B2C, sourdough social network)" },
  { id: "molar", label: "Molar (B2B, dental office software)" },
  { id: "nod", label: "Nod (prosumer, gesture note-taking)" },
];
const CONCEPT_IDS = new Set(CONCEPTS.map((c) => c.id));

/** Where the game shows maker links and Share, and what can be clicked there (ship-it src/ui/promo.ts). */
export const PROMO_SPOTS = [
  { id: "title", label: "Title screen (returning players)" },
  { id: "menu", label: "Pause menu" },
  { id: "end", label: "Ending / game over" },
  { id: "watermark", label: "Corner watermark" },
] as const;
export const PROMO_TARGETS = [
  { id: "share", label: "Share" },
  { id: "verdancy", label: "Verdancy" },
  { id: "authmonster", label: "AuthMonster" },
  { id: "moonfoot", label: "Moonfoot Labs" },
  { id: "tillhouse", label: "tillhouse.co" },
  { id: "kofi", label: "Ko-fi (tip)" },
] as const;
/** What a shareable card reports (ship-it src/telemetry.ts reportCard). */
export const CARD_TARGETS = [
  { id: "seen", label: "Shown" },
  { id: "share", label: "Share opened" },
  { id: "x", label: "X" },
  { id: "threads", label: "Threads" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "copy", label: "Copy" },
  { id: "native", label: "Phone share sheet" },
] as const;
type CardTarget = (typeof CARD_TARGETS)[number]["id"];
const CARD_TARGET_IDS = new Set<string>(CARD_TARGETS.map((x) => x.id));
const isCardId = (v: unknown): v is string => typeof v === "string" && Object.prototype.hasOwnProperty.call(NEWS.cards, v);
type PromoSpot = (typeof PROMO_SPOTS)[number]["id"];
type PromoTarget = (typeof PROMO_TARGETS)[number]["id"];
const PROMO_SPOT_IDS = new Set<string>(PROMO_SPOTS.map((x) => x.id));
const PROMO_TARGET_IDS = new Set<string>(PROMO_TARGETS.map((x) => x.id));

/** Where a copy of the game runs (ship-it src/telemetry.ts playSource). */
export const SOURCES = [
  { id: "site", label: "tillhouse.co" },
  { id: "itch", label: "itch.io" },
  { id: "newgrounds", label: "Newgrounds" },
  { id: "gamejolt", label: "Game Jolt" },
  { id: "other", label: "Elsewhere" },
] as const;
export type Source = (typeof SOURCES)[number]["id"];
const SOURCE_IDS = new Set<string>(SOURCES.map((x) => x.id));
/** No source: a build from before sources were sent, which only ran on this site. An unknown one: elsewhere. */
const sourceOf = (v: unknown): Source => (v === undefined ? "site" : typeof v === "string" && SOURCE_IDS.has(v) ? (v as Source) : "other");

/**
 * Things to discover in the game (ship-it src/telemetry.ts FIND_IDS). `only`
 * marks the ones that exist in a single mode, so they're measured against that
 * mode's players.
 */
export const FIND_GROUPS: { title: string; note: string; finds: { id: string; label: string; only?: Mode }[] }[] = [
  {
    title: "Opened it",
    note: "Optional parts of the game that nothing forces you to open.",
    finds: [
      { id: "desk", label: "Founder's desk" },
      { id: "hollr", label: "Hollr team chat" },
      { id: "demo", label: "App preview (product demo)", only: "startup" },
    ],
  },
  {
    title: "Then poked around inside",
    note: "Went further than opening it.",
    finds: [
      { id: "deskPoke", label: "Tapped something on the desk" },
      { id: "hollrChannel", label: "Switched Hollr channels" },
      { id: "demoClick", label: "Clicked around the app preview", only: "startup" },
      { id: "deskMoonfoot", label: "Desk: the bigfoot in the moon" },
      { id: "deskGhosty", label: "Desk: the little ghost" },
      { id: "deskAuthMonster", label: "Desk: the friendly monster" },
    ],
  },
  {
    title: "Clicked things in the office",
    note: "Clicks on the thing itself in the office, not on its button in the side panel. Some have to be bought first.",
    finds: [
      { id: "officeCat", label: "The cat" },
      { id: "officeDuck", label: "The rubber duck" },
      { id: "officeCoffee", label: "The coffee maker" },
      { id: "officeDrink", label: "The fridge" },
      { id: "officeBunny", label: "The bunny" },
      { id: "officeGumball", label: "The gumball machine" },
      { id: "officePingPong", label: "The ping-pong table" },
      { id: "officeNap", label: "The nap pod" },
      { id: "officePodcast", label: "The podcast booth" },
    ],
  },
  {
    title: "Secrets and silly moments",
    note: "Test mode counts when someone turns it on with Shift+T. Nothing they do while it's on is counted.",
    finds: [
      { id: "testMode", label: "Found test mode" },
      { id: "dance", label: "Threw a dance party" },
      { id: "passout", label: "Drank until they passed out" },
      { id: "musicTrack", label: "Changed the music" },
    ],
  },
];
export const FINDS = FIND_GROUPS.flatMap((g) => g.finds);
const FIND_IDS = new Set(FINDS.map((f) => f.id));

type Milestone = { id: string; label: string };

/** Milestones each mode may report, in rough order of progress, with labels. */
export const MILESTONES: Record<Mode, Milestone[]> = {
  agency: [
    { id: "week_1", label: "Finished week 1" },
    { id: "firstShip", label: "Shipped a first project" },
    { id: "bank5k", label: "Banked $5k" },
    { id: "week_4", label: "Finished week 4" },
    { id: "firstHire", label: "Made a first hire" },
    { id: "garageDone", label: "Outgrew the garage" },
    { id: "studio", label: "Moved into the studio" },
    { id: "week_12", label: "Finished week 12" },
    { id: "team4", label: "Team of 4" },
    { id: "rep3", label: "3-star reputation" },
    { id: "firstProduct", label: "Launched an own product" },
    { id: "bank100k", label: "Banked $100k" },
    { id: "week_26", label: "Finished week 26" },
    { id: "empire", label: "Took the whole building" },
    { id: "enterpriseShip", label: "Shipped an enterprise project" },
    { id: "productHit", label: "Had a product hit ($10k/week)" },
    { id: "week_52", label: "Finished week 52" },
    { id: "bank1m", label: "Banked $1m" },
    { id: "agencyOfYear", label: "Agency of the Year" },
    { id: "ending_allAi", label: "Ending: all-AI agency" },
    { id: "ending_sold", label: "Ending: sold the agency" },
    { id: "ending_agencyOfYear", label: "Ending: Agency of the Year" },
    { id: "gameOver", label: "Went bust (game over)" },
  ],
  startup: [
    { id: "week_1", label: "Finished week 1" },
    { id: "suLaunched", label: "Shipped a first feature (launched)" },
    { id: "suSignups", label: "First signups" },
    { id: "suFirstPaying", label: "First paying customer" },
    { id: "firstHire", label: "Made a first hire" },
    { id: "week_4", label: "Finished week 4" },
    { id: "suPreSeed", label: "Raised a pre-seed" },
    { id: "suIncubator", label: "Moved into the Incubator" },
    { id: "suSeed", label: "Raised a seed round" },
    { id: "suGarageExit", label: "Default alive" },
    { id: "week_12", label: "Finished week 12" },
    { id: "suBridge", label: "Took a bridge round" },
    { id: "suSeriesA", label: "Raised a Series A" },
    { id: "suHq", label: "Moved into an HQ" },
    { id: "week_26", label: "Finished week 26" },
    { id: "suAddOn", label: "Launched an add-on product" },
    { id: "suSeriesB", label: "Raised a Series B" },
    { id: "week_52", label: "Finished week 52" },
    { id: "ending_ipo", label: "Ending: IPO" },
    { id: "ending_acquired", label: "Ending: acquired" },
    { id: "ending_acquihire", label: "Ending: acqui-hired" },
    { id: "ending_ramen", label: "Ending: ramen profitable for good" },
    { id: "ending_aiTakeover", label: "Ending: the copilot took over" },
    { id: "ending_ousted", label: "Ending: ousted by the board" },
    { id: "ending_shutDown", label: "Ending: shut down" },
    { id: "gameOver", label: "Game over" },
  ],
};
const MILESTONE_IDS: Record<Mode, Set<string>> = {
  agency: new Set(MILESTONES.agency.map((m) => m.id)),
  startup: new Set(MILESTONES.startup.map((m) => m.id)),
};

const K = {
  totals: "shipit:totals", // hash: sessions, resumed, minutes, sessions_v2, picked
  players: "shipit:players", // HyperLogLog of player IDs
  reached: "shipit:reached", // hash: minute mark -> sessions
  legacyMilestones: "shipit:milestones", // hash: milestone id -> count (before modes were tracked)
  mode: (m: Mode) => `shipit:mode:${m}`, // hash: new, continue, sessions, minutes
  modePlayers: (m: Mode) => `shipit:players:mode:${m}`, // HyperLogLog
  modeMilestones: (m: Mode) => `shipit:milestones:${m}`, // hash: milestone id -> count
  concepts: "shipit:concepts", // hash: concept id -> new startups
  promo: "shipit:promo", // hash: "<spot>:<target>" -> clicks
  cards: "shipit:cards", // hash: "<card id>:<card target>" -> count
  sources: "shipit:sources", // hash: "<src>:sessions" / "<src>:minutes"
  sourcePlayers: (src: string) => `shipit:players:src:${src}`, // HyperLogLog
  checklist: "shipit:checklist", // hash: new_<mode> (new games since checklistSince), step_<mode>_<id>, nudge_<mode>_<id>
  checklistSince: "shipit:checklist-since", // first day checklist events were counted
  finds: "shipit:finds", // hash: find id -> visits it was found in
  findPlayers: (id: string) => `shipit:players:find:${id}`, // HyperLogLog
  // HyperLogLog: players who started a game in a build that reports finds (all, and by mode)
  finders: (m: Mode | "all") => `shipit:players:canfind:${m}`,
  // First day every field below was recorded daily (sessions, minutes, new_* and min_* go back further)
  dailySince: "shipit:daily-since",
  // hash: sessions, minutes, new_<mode>, min_<mode>; since dailySince also resumed, picked, cont_<mode>,
  // concept_<id>, src_<src>, find_<id>, promo_<target> and m_<mode>_<milestone>; since checklistSince
  // also ck_step_<mode>_<id> and ck_nudge_<mode>_<id>
  day: (d: string) => `shipit:day:${d}`,
  dayPlayers: (d: string) => `shipit:players:${d}`, // HyperLogLog
  beatLock: (sid: string) => `shipit:s:${sid}:lb`,
  minutes: (sid: string) => `shipit:s:${sid}:min`,
  picked: (sid: string) => `shipit:s:${sid}:picked`,
  sessionMode: (sid: string, m: Mode) => `shipit:s:${sid}:mode:${m}`,
  // UTM tags (lib/shipitUtm.ts). A tag is "<key>=<value>", e.g. utm_source=lenny. In the day hash:
  // v:<tag> sessions that arrived with it, p:<tag> of those, sessions that picked a mode,
  // f:<tag> sessions from players who first arrived with it; utm_tagged and utm_tagged_picked
  // the same for sessions with any tag.
  utmSince: "shipit:utm-since", // first day tags were recorded
  utmKeys: "shipit:utm:keys", // set: keys seen (capped, see shipitUtm.ts)
  utmValues: (key: string) => `shipit:utm:vals:${key}`, // set: values seen for a key (capped)
  utmPlayers: (tag: string, d: string) => `shipit:players:utm:${tag}:${d}`, // HyperLogLog
  utmFirstPlayers: (tag: string, d: string) => `shipit:players:utm1:${tag}:${d}`, // HyperLogLog
  untaggedPlayers: (d: string) => `shipit:players:untagged:${d}`, // HyperLogLog
  sessionUtm: (sid: string) => `shipit:s:${sid}:utm`, // this session's tags, comma-separated
  // Visit records (fields: lib/shipitVisits.ts). Only sessions whose 'start' was seen are in a day's
  // set; a record without one (a tab open since before a deploy) is never read and expires.
  visitsSince: "shipit:visits-since", // first day visits were recorded
  visit: (sid: string) => `shipit:v:${sid}`, // hash
  visits: (d: string) => `shipit:visits:${d}`, // set of session IDs
  player: (pid: string) => `shipit:p:${pid}`, // hash: sid (latest visit), <mode> (1 once played)
  excluded: "shipit:excluded", // set: player IDs not to count
  skip: (sid: string) => `shipit:s:${sid}:skip`, // set for sessions of an excluded player
};

const DAY_TTL = 60 * 60 * 24 * 400;
const SESSION_TTL = 60 * 60 * 24;
const SKIP_TTL = SESSION_TTL * 7;
/**
 * For this long after visit records began, a player without one is looked up in the all-time
 * HyperLogLogs instead, so people from before aren't taken for new. The lookup is approximate and
 * gets worse as players add up, which is why it ends.
 */
const LOOKBACK_DAYS = 60;

type Cmd = (string | number)[];

async function pipeline(cmds: Cmd[]): Promise<unknown[]> {
  const res = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Upstash ${res.status}`);
  const out = (await res.json()) as { result?: unknown; error?: string }[];
  return out.map((r) => {
    if (r.error) throw new Error(`Upstash: ${r.error}`);
    return r.result;
  });
}

const today = () => new Date().toISOString().slice(0, 10);
const ID = /^[A-Za-z0-9_-]{8,64}$/;
const isMode = (v: unknown): v is Mode => v === "agency" || v === "startup";

export type GameEvent =
  | { t: "start"; sid: string; pid: string; resumed: boolean; v2: boolean; src: Source; utm: UtmTag[]; utm1: UtmTag[] }
  | { t: "play"; sid: string; pid: string; mode: Mode; kind: "new" | "continue"; concept?: string; finds: boolean }
  | { t: "beat"; sid: string; mode?: Mode; src: Source }
  | { t: "m"; sid: string; id: string; mode?: Mode }
  | { t: "promo"; sid: string; spot: PromoSpot; target: PromoTarget }
  | { t: "card"; sid: string; card: string; target: CardTarget }
  | { t: "find"; sid: string; pid: string; id: string }
  | (ChecklistEvent & { sid: string });

/** Checks an untrusted request body. Returns null if it isn't a valid event. */
export function parseEvent(body: unknown): GameEvent | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  if (typeof b.sid !== "string" || !ID.test(b.sid)) return null;
  const mode = isMode(b.mode) ? b.mode : undefined;
  const v = typeof b.v === "number" ? b.v : 1;
  if (b.t === "start" && typeof b.pid === "string" && ID.test(b.pid)) {
    return { t: "start", sid: b.sid, pid: b.pid, resumed: b.resumed === true, v2: v >= 2, src: sourceOf(b.src), utm: parseUtm(b.utm), utm1: parseUtm(b.utm1) };
  }
  if (b.t === "play" && mode && typeof b.pid === "string" && ID.test(b.pid) && (b.kind === "new" || b.kind === "continue")) {
    const concept = mode === "startup" && b.kind === "new" && typeof b.concept === "string" && CONCEPT_IDS.has(b.concept) ? b.concept : undefined;
    return { t: "play", sid: b.sid, pid: b.pid, mode, kind: b.kind, finds: v >= 3, ...(concept ? { concept } : {}) };
  }
  if (b.t === "promo" && b.spot === "card" && isCardId(b.card) && typeof b.target === "string" && CARD_TARGET_IDS.has(b.target)) {
    return { t: "card", sid: b.sid, card: b.card, target: b.target as CardTarget };
  }
  if (b.t === "promo" && typeof b.spot === "string" && PROMO_SPOT_IDS.has(b.spot) && typeof b.target === "string" && PROMO_TARGET_IDS.has(b.target)) {
    return { t: "promo", sid: b.sid, spot: b.spot as PromoSpot, target: b.target as PromoTarget };
  }
  if (b.t === "find" && typeof b.pid === "string" && ID.test(b.pid) && typeof b.id === "string" && FIND_IDS.has(b.id)) {
    return { t: "find", sid: b.sid, pid: b.pid, id: b.id };
  }
  const checklist = parseChecklist(b);
  if (checklist) return { ...checklist, sid: b.sid };
  if (b.t === "beat") return { t: "beat", sid: b.sid, src: sourceOf(b.src), ...(mode ? { mode } : {}) };
  if (b.t === "m" && typeof b.id === "string") {
    // With a mode, the id must belong to that mode; without one (older builds), to either.
    const known = mode ? MILESTONE_IDS[mode].has(b.id) : MODES.some((m) => MILESTONE_IDS[m].has(b.id as string));
    if (known) return { t: "m", sid: b.sid, id: b.id, ...(mode ? { mode } : {}) };
  }
  return null;
}

/** Adds to a visit's record. */
const addToVisit = (sid: string, fields: string[]): Cmd[] => [
  ...fields.map((f): Cmd => ["HINCRBY", K.visit(sid), f, 1]),
  ["HSET", K.visit(sid), "last", Date.now()],
  ["EXPIRE", K.visit(sid), DAY_TTL],
];

const inLookback = (since: unknown) => typeof since === "string" && Date.now() - Date.parse(since) < LOOKBACK_DAYS * 86400000;

/** Whether an event comes from a player the owner doesn't want counted. */
async function isExcluded(e: GameEvent): Promise<boolean> {
  const [skip, out] = await pipeline([["GET", K.skip(e.sid)], ...("pid" in e ? [["SISMEMBER", K.excluded, e.pid]] : [])]);
  if (Number(out) !== 1) return skip !== null && skip !== undefined;
  // Later events of this session may only carry its session ID.
  await pipeline([["SET", K.skip(e.sid), 1, "EX", SKIP_TTL]]);
  return true;
}

/** Starts a visit's record. `wasKnown`: the player was already in the all-time count. */
async function startVisit(e: Extract<GameEvent, { t: "start" }>, d: string, wasKnown: boolean): Promise<Cmd[]> {
  const now = Date.now();
  const [, since, prevSid] = await pipeline([["SET", K.visitsSince, d, "NX"], ["GET", K.visitsSince], ["HGET", K.player(e.pid), "sid"]]);
  let prev: { last: number; ret: boolean } | null = null;
  if (typeof prevSid === "string" && prevSid !== e.sid) {
    const [raw] = await pipeline([["HGETALL", K.visit(prevSid)]]);
    const v = toVisit(prevSid, raw);
    if (v) prev = { last: v.last, ret: v.ret };
  }
  const { again, ret } = classify(now, prev, e.resumed || (wasKnown && inLookback(since)));
  const flags = Object.entries({ again, ret, resumed: e.resumed, v2: e.v2 }).flatMap(([k, on]) => (on ? [k, 1] : []));
  return [
    ["HSET", K.visit(e.sid), "pid", e.pid, "src", e.src, "d", d, "t", now, "last", now, ...flags],
    ["EXPIRE", K.visit(e.sid), DAY_TTL],
    ["SADD", K.visits(d), e.sid],
    ["EXPIRE", K.visits(d), DAY_TTL],
    ["HSET", K.player(e.pid), "sid", e.sid],
    ["EXPIRE", K.player(e.pid), DAY_TTL],
  ];
}

export async function record(e: GameEvent): Promise<void> {
  if (!storeConfigured) return;
  if (await isExcluded(e)) return;
  const d = today();

  if (e.t === "start") {
    // PFADD says 1 when the player is new to the all-time count.
    const [added] = await pipeline([["PFADD", K.players, e.pid]]);
    const cmds: Cmd[] = [
      ...(await startVisit(e, d, Number(added) === 0)),
      ["HINCRBY", K.totals, "sessions", 1],
      ["HINCRBY", K.day(d), "sessions", 1],
      ["EXPIRE", K.day(d), DAY_TTL],
      ["PFADD", K.dayPlayers(d), e.pid],
      ["EXPIRE", K.dayPlayers(d), DAY_TTL],
    ];
    cmds.push(["HINCRBY", K.sources, `${e.src}:sessions`, 1], ["PFADD", K.sourcePlayers(e.src), e.pid]);
    cmds.push(["HINCRBY", K.day(d), `src_${e.src}`, 1], ["SET", K.dailySince, d, "NX"]);
    if (e.resumed) cmds.push(["HINCRBY", K.totals, "resumed", 1], ["HINCRBY", K.day(d), "resumed", 1]);
    if (e.v2) cmds.push(["HINCRBY", K.totals, "sessions_v2", 1]);
    cmds.push(...(await utmCommands(e, d)));
    await pipeline(cmds);
    return;
  }

  if (e.t === "play") {
    const other: Mode = e.mode === "agency" ? "startup" : "agency";
    const [firstPick, firstInMode, tags, modeAdded, since, playedThis, playedOther] = await pipeline([
      ["SET", K.picked(e.sid), 1, "NX", "EX", SESSION_TTL],
      ["SET", K.sessionMode(e.sid, e.mode), 1, "NX", "EX", SESSION_TTL],
      ["GET", K.sessionUtm(e.sid)],
      ["PFADD", K.modePlayers(e.mode), e.pid],
      ["GET", K.visitsSince],
      ["HGET", K.player(e.pid), e.mode],
      ["HGET", K.player(e.pid), other],
    ]);
    const fields = [`${e.kind === "new" ? "new" : "cont"}_${e.mode}`];
    if (e.kind === "new") {
      if (playedThis || (Number(modeAdded) === 0 && inLookback(since))) fields.push(`over_${e.mode}`);
      else if (playedOther) fields.push(`other_${e.mode}`);
    }
    if (e.concept) fields.push(`concept_${e.concept}`);
    const cmds: Cmd[] = [
      ["HINCRBY", K.mode(e.mode), e.kind, 1],
      ...addToVisit(e.sid, fields),
      ["HSETNX", K.visit(e.sid), `at_${e.mode}`, Date.now()],
      ["HSET", K.player(e.pid), e.mode, 1],
      ["EXPIRE", K.player(e.pid), DAY_TTL],
    ];
    if (e.finds) cmds.push(["HSET", K.visit(e.sid), "cf", 1]);
    if (e.finds) cmds.push(["PFADD", K.finders("all"), e.pid], ["PFADD", K.finders(e.mode), e.pid]);
    if (firstPick === "OK") cmds.push(["HINCRBY", K.totals, "picked", 1], ["HINCRBY", K.day(d), "picked", 1]);
    if (firstPick === "OK" && typeof tags === "string" && tags) {
      cmds.push(["HINCRBY", K.day(d), "utm_tagged_picked", 1]);
      for (const tag of tags.split(",")) cmds.push(["HINCRBY", K.day(d), `p:${tag}`, 1]);
    }
    if (firstInMode === "OK") cmds.push(["HINCRBY", K.mode(e.mode), "sessions", 1]);
    cmds.push(["HINCRBY", K.day(d), `${e.kind === "new" ? "new" : "cont"}_${e.mode}`, 1], ["EXPIRE", K.day(d), DAY_TTL]);
    if (e.kind === "new") cmds.push(["HINCRBY", K.checklist, `new_${e.mode}`, 1], ["SET", K.checklistSince, d, "NX"]);
    if (e.concept) cmds.push(["HINCRBY", K.concepts, e.concept, 1], ["HINCRBY", K.day(d), `concept_${e.concept}`, 1]);
    await pipeline(cmds);
    return;
  }

  if (e.t === "beat") {
    // At most one counted minute per 50 seconds per session, whatever the client sends.
    const [lock] = await pipeline([["SET", K.beatLock(e.sid), 1, "NX", "EX", 50]]);
    if (lock !== "OK") return;
    const cmds: Cmd[] = [
      ["INCR", K.minutes(e.sid)],
      ["EXPIRE", K.minutes(e.sid), SESSION_TTL],
      ["HINCRBY", K.totals, "minutes", 1],
      ["HINCRBY", K.sources, `${e.src}:minutes`, 1],
      ["HINCRBY", K.day(d), "minutes", 1],
      ["EXPIRE", K.day(d), DAY_TTL],
    ];
    if (e.mode) cmds.push(["HINCRBY", K.mode(e.mode), "minutes", 1], ["HINCRBY", K.day(d), `min_${e.mode}`, 1]);
    cmds.push(...addToVisit(e.sid, e.mode ? ["min", `min_${e.mode}`] : ["min"]));
    const [mins] = (await pipeline(cmds)) as number[];
    if ((MINUTE_MARKS as readonly number[]).includes(mins)) {
      await pipeline([["HINCRBY", K.reached, String(mins), 1]]);
    }
    return;
  }

  if (e.t === "promo") {
    await pipeline([
      ["HINCRBY", K.promo, `${e.spot}:${e.target}`, 1],
      ["HINCRBY", K.day(d), `promo_${e.target}`, 1],
      ...addToVisit(e.sid, [`promo_${e.spot}:${e.target}`]),
      ["EXPIRE", K.day(d), DAY_TTL],
    ]);
    return;
  }

  if (e.t === "card") {
    await pipeline([
      ["HINCRBY", K.cards, `${e.card}:${e.target}`, 1],
      ["HINCRBY", K.day(d), `card_${e.target}`, 1],
      ...addToVisit(e.sid, [`card_${e.card}:${e.target}`]),
      ["EXPIRE", K.day(d), DAY_TTL],
    ]);
    return;
  }

  if (e.t === "find") {
    await pipeline([
      ["HINCRBY", K.finds, e.id, 1],
      ["PFADD", K.findPlayers(e.id), e.pid],
      ["HINCRBY", K.day(d), `find_${e.id}`, 1],
      ...addToVisit(e.sid, [`find_${e.id}`]),
      ["EXPIRE", K.day(d), DAY_TTL],
    ]);
    return;
  }

  if (e.t === "checklist") {
    const field = checklistField(e.kind, e.mode, e.id);
    await pipeline([
      ["HINCRBY", K.checklist, field, 1],
      ["SET", K.checklistSince, d, "NX"],
      ["HINCRBY", K.day(d), `ck_${field}`, 1],
      ["EXPIRE", K.day(d), DAY_TTL],
    ]);
    return;
  }

  const cmds: Cmd[] = [["HINCRBY", e.mode ? K.modeMilestones(e.mode) : K.legacyMilestones, e.id, 1]];
  if (e.mode) cmds.push(["HINCRBY", K.day(d), `m_${e.mode}_${e.id}`, 1], ["EXPIRE", K.day(d), DAY_TTL], ...addToVisit(e.sid, [`m_${e.mode}_${e.id}`]));
  await pipeline(cmds);
}

/** Reads what Redis holds for each tag and applies the caps (lib/shipitUtm.ts). */
async function capTags(tags: UtmTag[]) {
  const out = await pipeline([
    ["SCARD", K.utmKeys],
    ...tags.flatMap((t): Cmd[] => [
      ["SISMEMBER", K.utmKeys, t.key],
      ["SCARD", K.utmValues(t.key)],
      ["SISMEMBER", K.utmValues(t.key), t.value],
    ]),
  ]);
  const n = (i: number) => Number(out[i]) || 0;
  const state = tags.map((_, i): TagState => ({ keyCount: n(0), keyKnown: n(1 + i * 3) === 1, valueCount: n(2 + i * 3), valueKnown: n(3 + i * 3) === 1 }));
  return applyCaps(tags, state);
}

/** Counters for the tags on a 'start' event; untagged sessions only add their player to the day's untagged players. */
async function utmCommands(e: Extract<GameEvent, { t: "start" }>, d: string): Promise<Cmd[]> {
  const cmds: Cmd[] = [["SET", K.utmSince, d, "NX"]];
  if (e.utm.length === 0) cmds.push(["PFADD", K.untaggedPlayers(d), e.pid], ["EXPIRE", K.untaggedPlayers(d), DAY_TTL]);
  if (e.utm.length === 0 && e.utm1.length === 0) return cmds;
  const b = await capTags([...e.utm, ...e.utm1]);
  const uniq = (tags: UtmTag[]) => Array.from(new Set(tags.map(pairId)));
  const visit = uniq(b.mapped.slice(0, e.utm.length));
  const first = uniq(b.mapped.slice(e.utm.length));
  if (b.newKeys.length) cmds.push(["SADD", K.utmKeys, ...b.newKeys]);
  for (const key of Array.from(new Set(b.newValues.map((t) => t.key)))) {
    cmds.push(["SADD", K.utmValues(key), ...b.newValues.filter((t) => t.key === key).map((t) => t.value)]);
  }
  if (visit.length) cmds.push(["HINCRBY", K.day(d), "utm_tagged", 1], ["SET", K.sessionUtm(e.sid), visit.join(","), "EX", SESSION_TTL], ["HSET", K.visit(e.sid), "utm", visit.join(",")]);
  for (const tag of visit) {
    cmds.push(["HINCRBY", K.day(d), `v:${tag}`, 1], ["PFADD", K.utmPlayers(tag, d), e.pid], ["EXPIRE", K.utmPlayers(tag, d), DAY_TTL]);
  }
  for (const tag of first) {
    cmds.push(["HINCRBY", K.day(d), `f:${tag}`, 1], ["PFADD", K.utmFirstPlayers(tag, d), e.pid], ["EXPIRE", K.utmFirstPlayers(tag, d), DAY_TTL]);
  }
  return cmds;
}

function hash(raw: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (Array.isArray(raw)) {
    for (let i = 0; i + 1 < raw.length; i += 2) out[String(raw[i])] = Number(raw[i + 1]) || 0;
  } else if (raw && typeof raw === "object") {
    for (const [k, v] of Object.entries(raw)) out[k] = Number(v) || 0;
  }
  return out;
}

export interface ModeStats {
  mode: Mode;
  label: string;
  newGames: number;
  continued: number;
  sessions: number;
  players: number;
  minutes: number;
  milestones: { id: string; label: string; count: number }[];
  /** The garage checklist: games that ticked each step, and times each nudge was shown. */
  checklist: {
    /** First day it was counted; null before any were. */
    since: string | null;
    /** New games in this mode since then, whether or not they had the checklist. */
    newGames: number;
    steps: { id: string; label: string; count: number }[];
    nudges: { id: string; label: string; count: number }[];
  };
}

export interface Stats {
  sessions: number;
  resumed: number;
  minutes: number;
  players: number;
  /** Sessions from builds that report mode picks, and how many of those picked a mode. */
  sessionsV2: number;
  picked: number;
  reached: { mark: number; sessions: number }[];
  modes: ModeStats[];
  concepts: { id: string; label: string; count: number }[];
  /** Sessions, players and minutes by where the game ran. */
  sources: { id: string; label: string; sessions: number; players: number; minutes: number }[];
  /** Maker-link and Share clicks, by where they were shown. */
  promo: { spot: string; label: string; clicks: { target: string; label: string; count: number }[] }[];
  /** Shareable cards: showings, Share opens and sends, most-shared first. */
  cards: { id: string; headline: string; mode: string; counts: Record<string, number>; sent: number }[];
  /** Milestones recorded before the game reported modes (all labels, both modes). */
  legacy: { id: string; label: string; count: number }[];
}

function cardRows(count: (id: string, target: string) => number): Stats["cards"] {
  return Object.entries(NEWS.cards)
    .map(([id, c]) => {
      const counts = Object.fromEntries(CARD_TARGETS.map((t) => [t.id, count(id, t.id)]));
      const sent = counts.x + counts.threads + counts.linkedin + counts.copy + counts.native;
      return { id, headline: c.headline, mode: c.mode, counts, sent };
    })
    .filter((c) => c.counts.seen > 0 || c.counts.share > 0)
    .sort((a, b) => b.sent - a.sent || b.counts.share - a.counts.share || b.counts.seen - a.counts.seen);
}

export async function readStats(): Promise<Stats> {
  const out = await pipeline([
    ["HGETALL", K.totals],
    ["PFCOUNT", K.players],
    ["HGETALL", K.reached],
    ["HGETALL", K.legacyMilestones],
    ["HGETALL", K.concepts],
    ["HGETALL", K.promo],
    ...MODES.flatMap((m): Cmd[] => [["HGETALL", K.mode(m)], ["PFCOUNT", K.modePlayers(m)], ["HGETALL", K.modeMilestones(m)]]),
    ["HGETALL", K.sources],
    ...SOURCES.map((x): Cmd => ["PFCOUNT", K.sourcePlayers(x.id)]),
    ["HGETALL", K.cards],
    ["HGETALL", K.checklist],
    ["GET", K.checklistSince],
  ]);
  const totals = hash(out[0]);
  const reached = hash(out[2]);
  const legacy = hash(out[3]);
  const concepts = hash(out[4]);
  const promo = hash(out[5]);
  const checklist = hash(out[out.length - 2]);
  const checklistSince = out[out.length - 1];
  const modes = MODES.map((m, i): ModeStats => {
    const base = 6 + i * 3;
    const h = hash(out[base]);
    const ms = hash(out[base + 2]);
    return {
      mode: m,
      label: MODE_LABELS[m],
      newGames: h.new ?? 0,
      continued: h.continue ?? 0,
      sessions: h.sessions ?? 0,
      players: Number(out[base + 1]) || 0,
      minutes: h.minutes ?? 0,
      milestones: MILESTONES[m].map((x) => ({ ...x, count: ms[x.id] ?? 0 })),
      checklist: {
        since: typeof checklistSince === "string" ? checklistSince : null,
        newGames: checklist[`new_${m}`] ?? 0,
        steps: checklistSteps(m).map((x) => ({ ...x, count: checklist[checklistField("step", m, x.id)] ?? 0 })),
        nudges: checklistNudges(m).map((x) => ({ ...x, count: checklist[checklistField("nudge", m, x.id)] ?? 0 })),
      },
    };
  });
  const legacyLabels = new Map<string, string>();
  for (const m of MODES) for (const x of MILESTONES[m]) if (!legacyLabels.has(x.id)) legacyLabels.set(x.id, x.label);
  const srcBase = 6 + MODES.length * 3;
  const srcHash = hash(out[srcBase]);
  const cardHash = hash(out[srcBase + 1 + SOURCES.length]);
  return {
    sessions: totals.sessions ?? 0,
    resumed: totals.resumed ?? 0,
    minutes: totals.minutes ?? 0,
    players: Number(out[1]) || 0,
    sessionsV2: totals.sessions_v2 ?? 0,
    picked: totals.picked ?? 0,
    reached: MINUTE_MARKS.map((m) => ({ mark: m, sessions: reached[String(m)] ?? 0 })),
    modes,
    concepts: CONCEPTS.map((c) => ({ ...c, count: concepts[c.id] ?? 0 })),
    sources: SOURCES.map((x, i) => ({
      id: x.id,
      label: x.label,
      sessions: srcHash[`${x.id}:sessions`] ?? 0,
      minutes: srcHash[`${x.id}:minutes`] ?? 0,
      players: Number(out[srcBase + 1 + i]) || 0,
    })),
    promo: PROMO_SPOTS.map((sp) => ({
      spot: sp.id,
      label: sp.label,
      clicks: PROMO_TARGETS.map((t) => ({ target: t.id, label: t.label, count: promo[`${sp.id}:${t.id}`] ?? 0 })),
    })),
    cards: cardRows((id, target) => cardHash[`${id}:${target}`] ?? 0),
    legacy: Array.from(legacyLabels).filter(([id]) => (legacy[id] ?? 0) > 0).map(([id, label]) => ({ id, label, count: legacy[id] })),
  };
}

export interface FindStats {
  /** Players who started a game in a build that reports finds: everyone, and by mode. */
  eligible: Record<Mode | "all", number>;
  /** By find id: players who found it, and visits it was found in. */
  found: Record<string, { players: number; visits: number }>;
}

export async function readFinds(): Promise<FindStats> {
  const out = await pipeline([
    ["HGETALL", K.finds],
    ["PFCOUNT", K.finders("all")],
    ...MODES.map((m): Cmd => ["PFCOUNT", K.finders(m)]),
    ...FINDS.map((f): Cmd => ["PFCOUNT", K.findPlayers(f.id)]),
  ]);
  const visits = hash(out[0]);
  const n = (i: number) => Number(out[i]) || 0;
  return {
    eligible: { all: n(1), agency: n(2), startup: n(3) },
    found: Object.fromEntries(FINDS.map((f, i) => [f.id, { players: n(4 + i), visits: visits[f.id] ?? 0 }])),
  };
}

export interface DayStats {
  date: string;
  /** Every counter kept for that day (see K.day), plus `players`. Missing means 0. */
  counts: Record<string, number>;
}

export interface History {
  /** Oldest first. */
  days: DayStats[];
  /** Unique players over the whole range (a player who came on three days counts once). */
  players: number;
  /** First day with every daily counter; null before any were recorded. */
  since: string | null;
  /** First day checklist steps and nudges were counted; null before any were. */
  checklistSince: string | null;
}

/** Daily counters for a list of dates (YYYY-MM-DD, oldest first). */
export async function readHistory(dates: string[]): Promise<History> {
  const out = await pipeline([
    ["GET", K.dailySince],
    ["PFCOUNT", ...dates.map(K.dayPlayers)],
    ...dates.flatMap((d): Cmd[] => [["HGETALL", K.day(d)], ["PFCOUNT", K.dayPlayers(d)]]),
    ["GET", K.checklistSince],
  ]);
  const checklistSince = out[out.length - 1];
  return {
    since: typeof out[0] === "string" ? out[0] : null,
    checklistSince: typeof checklistSince === "string" ? checklistSince : null,
    players: Number(out[1]) || 0,
    days: dates.map((date, i) => ({
      date,
      counts: { ...hash(out[2 + i * 2]), players: Number(out[3 + i * 2]) || 0 },
    })),
  };
}

export interface UtmRow {
  key: string;
  value: string;
  /** Sessions that arrived with this tag. */
  visits: number;
  /** Unique players among those sessions. */
  players: number;
  /** Unique players who came back in the range and first arrived with this tag (any visit, tagged or not). */
  firstTouch: number;
  /** Of the visits, sessions that picked a mode on the title screen. */
  picked: number;
}

export interface UtmStats {
  /** First day tags were recorded; null before any were. */
  since: string | null;
  /** By key, utm_source first; rows with the most visits first. */
  keys: { key: string; rows: UtmRow[] }[];
  /** Sessions without tags, from the days since `since` in the range (older builds and itch.io count here). */
  untagged: { visits: number; players: number; picked: number; sessions: number } | null;
}

/** UTM tags over a list of dates (YYYY-MM-DD). Tags are found in the day counters, so a new one shows up by itself. */
export async function readUtm(dates: string[]): Promise<UtmStats> {
  const [sinceRaw, ...days] = await pipeline([["GET", K.utmSince], ...dates.map((d): Cmd => ["HGETALL", K.day(d)])]);
  const since = typeof sinceRaw === "string" ? sinceRaw : null;
  const counts = days.map(hash);
  const tags = new Map<string, { visits: number; picked: number; vDays: string[]; fDays: string[] }>();
  counts.forEach((c, i) => {
    for (const [field, n] of Object.entries(c)) {
      const kind = field.slice(0, 2);
      if ((kind !== "v:" && kind !== "p:" && kind !== "f:") || n <= 0) continue;
      const tag = field.slice(2);
      const t = tags.get(tag) ?? { visits: 0, picked: 0, vDays: [], fDays: [] };
      if (kind === "v:") (t.visits += n), t.vDays.push(dates[i]);
      if (kind === "p:") t.picked += n;
      if (kind === "f:") t.fDays.push(dates[i]);
      tags.set(tag, t);
    }
  });
  const list = Array.from(tags);
  const sinceDays = since ? dates.filter((d) => d >= since) : [];
  const cmds: Cmd[] = list.flatMap(([tag, t]): Cmd[] => [
    t.vDays.length ? ["PFCOUNT", ...t.vDays.map((d) => K.utmPlayers(tag, d))] : ["ECHO", "0"],
    t.fDays.length ? ["PFCOUNT", ...t.fDays.map((d) => K.utmFirstPlayers(tag, d))] : ["ECHO", "0"],
  ]);
  if (sinceDays.length) cmds.push(["PFCOUNT", ...sinceDays.map(K.untaggedPlayers)]);
  const out = cmds.length ? await pipeline(cmds) : [];
  const rows: UtmRow[] = list.map(([tag, t], i) => ({
    ...splitPair(tag),
    visits: t.visits,
    picked: t.picked,
    players: Number(out[i * 2]) || 0,
    firstTouch: Number(out[i * 2 + 1]) || 0,
  }));
  const sum = (field: string) => counts.reduce((a, c, i) => a + (since && dates[i] >= since ? (c[field] ?? 0) : 0), 0);
  return {
    since,
    keys: sortKeys(Array.from(new Set(rows.map((r) => r.key)))).map((key) => ({
      key,
      rows: rows.filter((r) => r.key === key).sort((a, b) => b.visits - a.visits || b.firstTouch - a.firstTouch || a.value.localeCompare(b.value)),
    })),
    untagged: sinceDays.length
      ? {
          sessions: sum("sessions"),
          visits: Math.max(0, sum("sessions") - sum("utm_tagged")),
          picked: Math.max(0, sum("picked") - sum("utm_tagged_picked")),
          players: Number(out[list.length * 2]) || 0,
        }
      : null,
  };
}

/** Most visits one page reads; past this, the oldest in the range are left out. */
const MAX_VISITS = 5000;

export interface VisitLog {
  /** First day visits were recorded; null before any were. */
  since: string | null;
  /** Page loads in the range, without players marked "don't count". Oldest day first. */
  visits: Visit[];
  /** Player IDs not to count. */
  excluded: string[];
  /** Visits left out because the range holds more than MAX_VISITS. */
  dropped: number;
}

/** The visit records for a list of dates (YYYY-MM-DD, oldest first), from one place or everywhere. */
export async function readVisits(dates: string[], src?: Source): Promise<VisitLog> {
  const [sinceRaw, excludedRaw] = await pipeline([["GET", K.visitsSince], ["SMEMBERS", K.excluded]]);
  const since = typeof sinceRaw === "string" ? sinceRaw : null;
  const excluded = Array.isArray(excludedRaw) ? excludedRaw.map(String) : [];
  const days = since ? dates.filter((d) => d >= since) : [];
  if (days.length === 0) return { since, visits: [], excluded, dropped: 0 };
  const all = (await pipeline(days.map((d): Cmd => ["SMEMBERS", K.visits(d)]))).flatMap((x) => (Array.isArray(x) ? x.map(String) : []));
  const sids = all.slice(-MAX_VISITS);
  const chunks: string[][] = [];
  for (let i = 0; i < sids.length; i += 250) chunks.push(sids.slice(i, i + 250));
  const raw = (await Promise.all(chunks.map((c) => pipeline(c.map((sid): Cmd => ["HGETALL", K.visit(sid)]))))).flat();
  const hidden = new Set(excluded);
  const visits = raw.map((h, i) => toVisit(sids[i], h)).filter((v): v is Visit => v !== null && !hidden.has(v.pid) && (!src || v.src === src));
  return { since, visits, excluded, dropped: all.length - sids.length };
}

/** The same numbers as readStats, from visit records. */
export function statsFromVisits(visits: Visit[]): Stats {
  const t = tally(visits);
  return {
    sessions: t.sessions,
    resumed: t.sum("resumed"),
    minutes: t.sum("min"),
    players: t.players,
    sessionsV2: t.sum("v2"),
    picked: t.visitsWith(...MODES.flatMap((m) => [`new_${m}`, `cont_${m}`])),
    reached: MINUTE_MARKS.map((mark) => ({ mark, sessions: t.reached(mark) })),
    modes: MODES.map((m) => ({
      mode: m,
      label: MODE_LABELS[m],
      newGames: t.sum(`new_${m}`),
      continued: t.sum(`cont_${m}`),
      sessions: t.visitsWith(`new_${m}`, `cont_${m}`),
      players: t.playersWith(`new_${m}`, `cont_${m}`),
      minutes: t.sum(`min_${m}`),
      milestones: MILESTONES[m].map((x) => ({ ...x, count: t.sum(`m_${m}_${x.id}`) })),
    })),
    concepts: CONCEPTS.map((c) => ({ ...c, count: t.sum(`concept_${c.id}`) })),
    sources: SOURCES.map((x) => {
      const s = tally(visits.filter((v) => v.src === x.id));
      return { id: x.id, label: x.label, sessions: s.sessions, players: s.players, minutes: s.sum("min") };
    }),
    promo: PROMO_SPOTS.map((sp) => ({
      spot: sp.id,
      label: sp.label,
      clicks: PROMO_TARGETS.map((x) => ({ target: x.id, label: x.label, count: t.sum(`promo_${sp.id}:${x.id}`) })),
    })),
    cards: cardRows((id, target) => t.sum(`card_${id}:${target}`)),
    legacy: [],
  };
}

/** The same numbers as readFinds, from visit records. */
export function findsFromVisits(visits: Visit[]): FindStats {
  const t = tally(visits);
  const able = tally(visits.filter((v) => v.n.cf));
  const inMode = (m: Mode) => able.playersWith(`new_${m}`, `cont_${m}`);
  return {
    eligible: { all: able.players, agency: inMode("agency"), startup: inMode("startup") },
    found: Object.fromEntries(FINDS.map((f) => [f.id, { players: t.playersWith(`find_${f.id}`), visits: t.visitsWith(`find_${f.id}`) }])),
  };
}

export interface SourceQuality extends Quality {
  id: string;
  label: string;
}

/** How long people play in each place, one row per place with any players. */
export function qualityBySource(visits: Visit[]): SourceQuality[] {
  const joined = joinReloads(visits);
  return SOURCES.map((s) => ({ id: s.id, label: s.label, ...quality(playerRows(joined.filter((v) => v.src === s.id), MODES)) })).filter((q) => q.players > 0);
}

export interface Returning {
  players: Player[];
  /** Visits with refreshes joined up: everyone's, and those by people who had played before. */
  visits: number;
  returnVisits: number;
  minutes: number;
  returnMinutes: number;
  /** What return visits did, by mode; one visit can do several. */
  did: { id: string; label: string; count: number }[];
  days: { date: string; fresh: number | null; returning: number | null }[];
}

/** First day players were counted daily. */
const PLAYERS_SINCE = "2026-11-26";

/** Who came back, and what they did. `everywhere`: the visits aren't filtered by place, so days before the log can be worked out too. */
export async function readReturning(log: VisitLog, dates: string[], everywhere: boolean): Promise<Returning> {
  const joined = joinReloads(log.visits);
  const back = joined.filter((v) => v.ret);
  const t = tally(back);
  const did = [
    ...MODES.map((m) => ({ id: `cont_${m}`, label: `Continued ${MODE_LABELS[m]}`, count: t.visitsWith(`cont_${m}`) })),
    ...MODES.map((m) => ({ id: `over_${m}`, label: `Started ${MODE_LABELS[m]} over`, count: t.visitsWith(`over_${m}`) })),
    { id: "other_startup", label: "Tried Startup after Agency", count: t.visitsWith("other_startup") },
    { id: "other_agency", label: "Tried Agency after Startup", count: t.visitsWith("other_agency") },
    {
      id: "first",
      label: "Started their first game",
      count: back.filter((v) => MODES.some((m) => (v.n[`new_${m}`] ?? 0) > (v.n[`over_${m}`] ?? 0) + (v.n[`other_${m}`] ?? 0))).length,
    },
    { id: "left", label: "Left at the title screen", count: back.length - t.visitsWith(...MODES.flatMap((m) => [`new_${m}`, `cont_${m}`])) },
  ];

  // The log's first day is only part of a day, so it comes from the daily player counts, like the days before it.
  const logged = (d: string) => log.since !== null && d > log.since;
  const counted = everywhere ? dates.filter((d) => !logged(d) && d >= PLAYERS_SINCE) : [];
  const upTo = (d: string) => {
    const keys: string[] = [];
    for (let x = Date.parse(PLAYERS_SINCE); x <= Date.parse(d); x += 86400000) keys.push(K.dayPlayers(new Date(x).toISOString().slice(0, 10)));
    return keys;
  };
  // New that day: everyone so far, minus everyone up to the day before.
  const out = counted.length
    ? await pipeline(counted.flatMap((d): Cmd[] => [["PFCOUNT", ...upTo(d)], ["PFCOUNT", "shipit:none", ...upTo(d).slice(0, -1)], ["PFCOUNT", K.dayPlayers(d)]]))
    : [];
  const old = new Map(
    counted.map((d, i) => {
      const [all, before, day] = [0, 1, 2].map((j) => Number(out[i * 3 + j]) || 0);
      const fresh = Math.min(day, Math.max(0, all - before));
      return [d, { fresh, returning: day - fresh }];
    }),
  );
  const fromLog = new Map(byDay(joined, dates).map((x) => [x.date, x]));
  return {
    players: playerRows(joined, MODES),
    visits: joined.length,
    returnVisits: back.length,
    minutes: tally(joined).sum("min"),
    returnMinutes: t.sum("min"),
    did,
    days: dates.map((date) => {
      const x = logged(date) || (!everywhere && date === log.since) ? fromLog.get(date) : old.get(date);
      return { date, fresh: x?.fresh ?? null, returning: x?.returning ?? null };
    }),
  };
}

export const isPlayerId = (v: unknown): v is string => typeof v === "string" && ID.test(v);

/** Stops counting a player from their next page load on, and hides their visit records; or undoes both. */
export async function setExcluded(pid: string, on: boolean): Promise<void> {
  await pipeline([[on ? "SADD" : "SREM", K.excluded, pid]]);
}
