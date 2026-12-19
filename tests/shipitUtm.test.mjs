// Run with `npm test` (Node's own test runner; Node 23.6+ reads the .ts directly).
import assert from "node:assert/strict";
import { test } from "node:test";
import { OTHER, UTM_MAX_LEN, UTM_MAX_PER_EVENT, applyCaps, cleanUtmKey, cleanUtmValue, pairId, parseUtm, sortKeys, splitPair } from "../lib/shipitUtm.ts";

const fresh = (n = 0) => ({ keyCount: n, keyKnown: false, valueCount: 0, valueKnown: false });
const known = { keyCount: 1, keyKnown: true, valueCount: 1, valueKnown: true };

test("values are lowercased and limited to [a-z0-9._-]", () => {
  assert.equal(cleanUtmValue("Lenny"), "lenny");
  assert.equal(cleanUtmValue("Product Hunt!"), "product-hunt");
  assert.equal(cleanUtmValue("  r/IndieDev  "), "r-indiedev");
  assert.equal(cleanUtmValue("v1.2_beta-x"), "v1.2_beta-x");
  assert.equal(cleanUtmValue("<script>alert(1)</script>"), "script-alert-1-script");
  assert.equal(cleanUtmValue("naïve:café"), "na-ve-caf");
  assert.equal(cleanUtmValue("~other"), "other");
});

test("empty, non-string and junk-only values are dropped", () => {
  for (const v of ["", "   ", "!!!", null, undefined, 3, {}, ["lenny"]]) assert.equal(cleanUtmValue(v), null);
});

test("values are cut to the max length without a trailing dash", () => {
  const long = "a".repeat(100);
  assert.equal(cleanUtmValue(long), "a".repeat(UTM_MAX_LEN));
  assert.equal(cleanUtmValue(`${"a".repeat(UTM_MAX_LEN - 1)} b`), "a".repeat(UTM_MAX_LEN - 1));
});

test("keys must start with utm_ and are cleaned like values", () => {
  assert.equal(cleanUtmKey("utm_source"), "utm_source");
  assert.equal(cleanUtmKey("UTM_Source"), "utm_source");
  assert.equal(cleanUtmKey("utm_foo bar"), "utm_foo-bar");
  for (const k of ["source", "utm_", "utm_-x", "xutm_source", "gclid", ""]) assert.equal(cleanUtmKey(k), null);
});

test("parseUtm keeps clean pairs, one per key", () => {
  assert.deepEqual(parseUtm({ utm_source: "Lenny", utm_medium: "post", ref: "x", utm_campaign: "", UTM_SOURCE: "dup" }), [
    { key: "utm_source", value: "lenny" },
    { key: "utm_medium", value: "post" },
  ]);
  for (const raw of [null, undefined, "utm_source=x", 5, ["utm_source"]]) assert.deepEqual(parseUtm(raw), []);
});

test("parseUtm reads at most UTM_MAX_PER_EVENT tags", () => {
  const raw = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`utm_k${i}`, "v"]));
  assert.equal(parseUtm(raw).length, UTM_MAX_PER_EVENT);
});

test("pair ids round-trip", () => {
  const t = { key: "utm_source", value: "a=b" };
  assert.equal(pairId(t), "utm_source=a=b");
  assert.deepEqual(splitPair(pairId(t)), t);
});

test("known tags pass through the caps untouched", () => {
  const b = applyCaps([{ key: "utm_source", value: "lenny" }], [known]);
  assert.deepEqual(b.tags, [{ key: "utm_source", value: "lenny" }]);
  assert.deepEqual(b.newKeys, []);
  assert.deepEqual(b.newValues, []);
});

test("new tags under the caps are remembered", () => {
  const b = applyCaps([{ key: "utm_source", value: "reddit" }], [fresh()]);
  assert.deepEqual(b.tags, [{ key: "utm_source", value: "reddit" }]);
  assert.deepEqual(b.newKeys, ["utm_source"]);
  assert.deepEqual(b.newValues, [{ key: "utm_source", value: "reddit" }]);
});

test("a new key past the key cap goes to the OTHER bucket", () => {
  const b = applyCaps([{ key: "utm_new", value: "x" }], [fresh(20)], 20, 100);
  assert.deepEqual(b.tags, [{ key: OTHER, value: OTHER }]);
  assert.deepEqual(b.newKeys, [OTHER]);
  assert.deepEqual(b.newValues, [{ key: OTHER, value: OTHER }]);
});

test("a new value past the value cap goes to OTHER under its key", () => {
  const b = applyCaps([{ key: "utm_source", value: "spam123" }], [{ keyCount: 3, keyKnown: true, valueCount: 100, valueKnown: false }], 20, 100);
  assert.deepEqual(b.tags, [{ key: "utm_source", value: OTHER }]);
  assert.deepEqual(b.newKeys, []);
  assert.deepEqual(b.newValues, [{ key: "utm_source", value: OTHER }]);
});

test("new keys and values in one event count against the caps as they're taken", () => {
  const tags = [
    { key: "utm_a", value: "1" },
    { key: "utm_b", value: "1" },
    { key: "utm_c", value: "1" },
  ];
  const b = applyCaps(tags, tags.map(() => fresh(1)), 2, 100);
  assert.deepEqual(b.newKeys, ["utm_a", OTHER]);
  assert.deepEqual(b.tags, [{ key: "utm_a", value: "1" }, { key: OTHER, value: OTHER }]);
  assert.deepEqual(b.mapped, [{ key: "utm_a", value: "1" }, { key: OTHER, value: OTHER }, { key: OTHER, value: OTHER }]);

  const v = [
    { key: "utm_source", value: "a" },
    { key: "utm_source", value: "b" },
  ];
  const c = applyCaps(v, v.map(() => ({ keyCount: 1, keyKnown: true, valueCount: 1, valueKnown: false })), 20, 2);
  assert.deepEqual(c.mapped, [{ key: "utm_source", value: "a" }, { key: "utm_source", value: OTHER }]);
});

test("the same new tag twice in one event (visit and first touch) is taken once", () => {
  const t = { key: "utm_source", value: "lenny" };
  const b = applyCaps([t, t], [fresh(), fresh()]);
  assert.deepEqual(b.newKeys, ["utm_source"]);
  assert.deepEqual(b.newValues, [t]);
  assert.deepEqual(b.tags, [t]);
  assert.deepEqual(b.mapped, [t, t]);
});

test("keys sort with utm_source first and OTHER last", () => {
  assert.deepEqual(sortKeys([OTHER, "utm_foo", "utm_term", "utm_source", "utm_bar", "utm_medium"]), ["utm_source", "utm_medium", "utm_term", "utm_bar", "utm_foo", OTHER]);
});
