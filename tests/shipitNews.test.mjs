// Run with `npm test` (Node's own test runner; Node 23.6+ reads the .ts directly).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { cardQuery, cleanName, cleanWeek, companyCaps, resolveCard } from "../lib/shipitNews.ts";

const NEWS = JSON.parse(readFileSync(new URL("../lib/shipitNews.json", import.meta.url), "utf8"));

test("a milestone card fills the startup name", () => {
  const r = resolveCard(NEWS, "suFirstHire", { n: "Loaf", w: "4" });
  assert.equal(r.known, true);
  assert.equal(r.paper, "The Burn Rate");
  assert.equal(r.headline, "LOAF HIRES EMPLOYEE NO. 1");
  assert.match(r.body, /^The new hire starts Monday/);
  assert.equal(r.kicker, "Breaking: Loaf, week 4");
});

test("an angry-client card fills the client from the lead id", () => {
  const r = resolveCard(NEWS, "scene.angry.4", { l: "crumb", w: "2" });
  assert.equal(r.headline, "CRUMB & CO. BAKERY DECLARES WAR ON THE COLOR GREEN");
  assert.match(r.body, /^Odette: /);
  assert.equal(r.kicker, "Breaking: week 2");
});

test("unknown ids, leads and junk get safe fallbacks, never raw text", () => {
  const r = resolveCard(NEWS, "<script>", { n: "x", w: "abc" });
  assert.equal(r.known, false);
  assert.equal(r.kicker, "Breaking news");
  const a = resolveCard(NEWS, "incident.scope.1", { l: "nope" });
  assert.match(a.body, /^The client saw a competitor/);
  assert.ok(!/[{}]/.test(a.headline + a.body));
  assert.equal(resolveCard(NEWS, "constructor", {}).known, false);
});

test("names are cleaned and capped; weeks are whole numbers 1–9999", () => {
  assert.equal(cleanName("  Loaf\u0000  <b>Co</b> "), "Loaf bCo/b");
  assert.equal(cleanName("x".repeat(40)).length, 24);
  assert.equal(cleanName("   "), null);
  assert.equal(cleanName(["Loaf"]), null);
  assert.equal(cleanWeek("12"), 12);
  for (const w of ["0", "-1", "1.5", "12345", "", undefined]) assert.equal(cleanWeek(w), null);
});

test("{COMPANY} is cut at 24 characters on a word", () => {
  assert.equal(companyCaps("Crumb & Co. Bakery"), "CRUMB & CO. BAKERY");
  assert.equal(companyCaps("Peak Form Fitness and Wellness Collective"), "PEAK FORM FITNESS AND");
});

test("the card image query carries only cleaned values", () => {
  const r = resolveCard(NEWS, "bank5k", { n: "My Shop", w: "3" });
  assert.equal(cardQuery(r, "crumb"), "?n=My+Shop&l=crumb&w=3");
  assert.equal(cardQuery(r, "../etc"), "?n=My+Shop&w=3");
});
