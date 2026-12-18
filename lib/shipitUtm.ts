// UTM tags that Ship It! players arrive with (?utm_source=lenny&utm_medium=post…).
// Pure helpers, no Redis: lib/shipitStats.ts stores what these return.
//
// The game sends every utm_* query param on its 'start' event, as `utm` (this
// visit's tags) and `utm1` (the first tags this browser ever arrived with, kept
// in localStorage). Both are untrusted, so keys and values are cleaned here and
// the number of distinct keys and values is capped, so junk links can't fill
// Redis with new keys: past the cap, a tag counts in the OTHER bucket.

/** Longest key or value kept, after cleaning. */
export const UTM_MAX_LEN = 40;
/** Distinct utm_* keys ever stored; later new keys go to OTHER. */
export const UTM_MAX_KEYS = 20;
/** Distinct values ever stored per key; later new values go to OTHER. */
export const UTM_MAX_VALUES = 100;
/** Tags read from one event's `utm` or `utm1`; the rest are ignored. */
export const UTM_MAX_PER_EVENT = 10;
/**
 * The overflow bucket, as a key or a value. "~" can't survive cleaning, so no
 * real tag can collide with it.
 */
export const OTHER = "~other";

export interface UtmTag {
  key: string;
  value: string;
}

/** "utm_source=lenny": how a tag is named in Redis fields, metric ids and URLs. */
export const pairId = (t: UtmTag) => `${t.key}=${t.value}`;

export function splitPair(id: string): UtmTag {
  const i = id.indexOf("=");
  return { key: id.slice(0, i), value: id.slice(i + 1) };
}

/** Lowercase, runs of anything outside [a-z0-9._-] become one "-", trimmed, cut to UTM_MAX_LEN. Null if nothing is left. */
export function cleanUtmValue(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const v = raw
    .slice(0, 200)
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, UTM_MAX_LEN)
    .replace(/-+$/, "");
  return v || null;
}

/** A utm_* key, cleaned like a value. Null unless it starts with "utm_" and has a name after it. */
export function cleanUtmKey(raw: unknown): string | null {
  const k = cleanUtmValue(raw);
  return k && /^utm_[a-z0-9]/.test(k) ? k : null;
}

/** Cleans an untrusted { utm_source: "Lenny", … } object. Bad keys and values are dropped; one tag per key. */
export function parseUtm(raw: unknown): UtmTag[] {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return [];
  const out: UtmTag[] = [];
  const seen = new Set<string>();
  for (const [k, v] of Object.entries(raw as Record<string, unknown>).slice(0, 50)) {
    const key = cleanUtmKey(k);
    const value = cleanUtmValue(v);
    if (!key || !value || seen.has(key)) continue;
    seen.add(key);
    out.push({ key, value });
    if (out.length >= UTM_MAX_PER_EVENT) break;
  }
  return out;
}

/** What Redis already holds, as read just before storing a tag. */
export interface TagState {
  /** Distinct keys stored so far. */
  keyCount: number;
  keyKnown: boolean;
  /** Distinct values stored so far under this tag's key. */
  valueCount: number;
  valueKnown: boolean;
}

export interface Bucketed {
  /** The tags to count, after the caps: known tags as they are, overflow as OTHER. Deduplicated. */
  tags: UtmTag[];
  /** Each input tag as counted (same order as the input, not deduplicated). */
  mapped: UtmTag[];
  /** Keys and values to remember (SADD), so the stats page can find them. Includes OTHER once it's used. */
  newKeys: string[];
  newValues: UtmTag[];
}

/**
 * Applies the caps to tags, given what Redis held for each one (same order).
 * New keys and values within one call count against the caps as they're taken.
 */
export function applyCaps(tags: UtmTag[], state: TagState[], maxKeys = UTM_MAX_KEYS, maxValues = UTM_MAX_VALUES): Bucketed {
  const out: Bucketed = { tags: [], mapped: [], newKeys: [], newValues: [] };
  const seen = new Set<string>();
  let keyCount = state[0]?.keyCount ?? 0;
  const valueCounts = new Map<string, number>();
  const push = (t: UtmTag) => {
    out.mapped.push(t);
    const id = pairId(t);
    if (!seen.has(id)) {
      seen.add(id);
      out.tags.push(t);
    }
  };
  // OTHER itself is stored past the caps (only once each), so the stats page finds the bucket.
  const overflow = (t: UtmTag) => {
    if (t.key === OTHER && !out.newKeys.includes(OTHER)) out.newKeys.push(OTHER);
    if (!out.newValues.some((x) => x.key === t.key && x.value === t.value)) out.newValues.push(t);
    push(t);
  };
  tags.forEach((t, i) => {
    const s = state[i];
    if (!s.keyKnown && !out.newKeys.includes(t.key)) {
      if (keyCount >= maxKeys) return overflow({ key: OTHER, value: OTHER });
      keyCount++;
      out.newKeys.push(t.key);
    }
    if (!s.valueKnown && !out.newValues.some((x) => x.key === t.key && x.value === t.value)) {
      const n = valueCounts.get(t.key) ?? s.valueCount;
      if (n >= maxValues) return overflow({ key: t.key, value: OTHER });
      valueCounts.set(t.key, n + 1);
      out.newValues.push(t);
    }
    push(t);
  });
  return out;
}

/** Keys in display order: utm_source first, then the standard ones, then the rest by name, OTHER last. */
const ORDER = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
export function sortKeys(keys: string[]): string[] {
  const rank = (k: string) => (k === OTHER ? 99 : ORDER.includes(k) ? ORDER.indexOf(k) : 50);
  return [...keys].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}
