// Ship It! share cards (/shipit/news/<id>). The game shares a link that carries
// only a card id and, optionally, a name (n), a lead id (l) and a week (w). This
// rebuilds the card from the catalog the game publishes (lib/shipitNews.json,
// written by the ship-it repo's `npm run publish:site`), so no free text from a
// link is ever shown except the cleaned name.
//
// Pure functions over a catalog: lib/shipitNewsData.ts loads the real one.

export interface NewsCard {
  mode: "agency" | "startup";
  kind: "milestone" | "scene" | "incident";
  paper: string;
  headline: string;
  body: string;
}

export interface NewsCatalog {
  v: 1;
  cards: Record<string, NewsCard>;
  leads: Record<string, { company: string; contact: string }>;
}

/** A card ready to show. */
export interface ResolvedCard {
  id: string;
  known: boolean;
  kind: NewsCard["kind"];
  paper: string;
  headline: string;
  body: string;
  name: string | null;
  week: number | null;
  /** "Breaking: Loaf, week 4" or "Breaking: week 4". */
  kicker: string;
}

export const NAME_MAX = 24;

/** The name from a link: printable, single-spaced, at most NAME_MAX characters. */
export function cleanName(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const s = v
    .normalize("NFC")
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff<>{}]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, NAME_MAX)
    .trim();
  return s ? s : null;
}

/** A week from a link: a whole number from 1 to 9999. */
export function cleanWeek(v: unknown): number | null {
  if (typeof v !== "string" || !/^\d{1,4}$/.test(v)) return null;
  const n = Number(v);
  return n >= 1 ? n : null;
}

/** {COMPANY}: the company in caps, cut at 24 characters on a word boundary (as the game does). */
export function companyCaps(company: string): string {
  const up = company.toUpperCase();
  if (up.length <= 24) return up;
  const cut = up.slice(0, 25);
  const sp = cut.lastIndexOf(" ");
  return (sp > 0 ? cut.slice(0, sp) : up.slice(0, 24)).replace(/[\s,&.-]+$/, "");
}

const GENERIC: NewsCard = {
  mode: "agency",
  kind: "milestone",
  paper: "The Daily Commit",
  headline: "LOCAL FOUNDER BUILDS SOMETHING IN A GARAGE",
  body: "Sources confirm a desk, a laptop, a cat, and an alarming amount of coffee. More as it ships.",
};

/** The card for an id and its link's query. Unknown ids get the generic card. */
export function resolveCard(cat: NewsCatalog, id: string, q: { n?: unknown; l?: unknown; w?: unknown }): ResolvedCard {
  const card = Object.prototype.hasOwnProperty.call(cat.cards, id) ? cat.cards[id] : null;
  const c = card ?? GENERIC;
  const name = cleanName(q.n);
  const week = cleanWeek(q.w);
  const lead = typeof q.l === "string" && Object.prototype.hasOwnProperty.call(cat.leads, q.l) ? cat.leads[q.l] : null;
  const fallbackName = c.mode === "startup" ? "The startup" : "The site";
  const company = lead?.company ?? "A client";
  const contact = lead?.contact ?? "The client";
  const fill = (t: string) =>
    t
      .replace(/\{NAME\}/g, (name ?? fallbackName).toUpperCase())
      .replace(/\{name\}/g, name ?? fallbackName)
      .replace(/\{COMPANY\}/g, companyCaps(company))
      .replace(/\{company\}/g, company)
      .replace(/\{contact\}/g, contact)
      // Anything the page can't fill (an older or newer catalog) is dropped, never shown raw.
      .replace(/\{\w+\}/g, "")
      .replace(/ {2,}/g, " ")
      .trim();
  const wk = week ? `week ${week}` : null;
  const kicker = ["Breaking:", [card ? name : null, wk].filter(Boolean).join(", ")].filter(Boolean).join(" ");
  return { id, known: !!card, kind: c.kind, paper: c.paper, headline: fill(c.headline), body: fill(c.body), name, week, kicker: kicker === "Breaking:" ? "Breaking news" : kicker };
}

/** The query string for the card image, carrying only the cleaned values. */
export function cardQuery(r: ResolvedCard, lead: unknown): string {
  const q = new URLSearchParams();
  if (r.name) q.set("n", r.name);
  if (typeof lead === "string" && /^[a-zA-Z0-9_-]{1,40}$/.test(lead)) q.set("l", lead);
  if (r.week) q.set("w", String(r.week));
  const s = q.toString();
  return s ? `?${s}` : "";
}
