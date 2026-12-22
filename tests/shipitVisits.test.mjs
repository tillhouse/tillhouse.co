// Run with `npm test` (Node's own test runner; Node 23.6+ reads the .ts directly).
import assert from "node:assert/strict";
import { test } from "node:test";
import { RELOAD_GAP, byDay, classify, joinReloads, median, players, quality, returningShare, tally, toVisit } from "../lib/shipitVisits.ts";

const MIN = 60_000;
const T0 = Date.parse("2026-12-22T12:00:00Z");
const MODES = ["agency", "startup"];
let id = 0;
/** A visit `at` minutes after T0. */
const visit = (pid, at, fields = {}, src = "site") => {
  const t = T0 + at * MIN;
  const d = new Date(t).toISOString().slice(0, 10);
  return toVisit(`s${++id}`, Object.entries({ pid, src, d, t, last: t + (fields.min ?? 0) * MIN, ...fields }).flat());
};

test("a stored hash becomes a visit; one with no player is dropped", () => {
  const v = toVisit("s", ["pid", "abc", "src", "itch", "d", "2026-12-22", "t", "1000", "min", "7", "ret", "1"]);
  assert.equal(v.src, "itch");
  assert.equal(v.n.min, 7);
  assert.equal(v.ret, true);
  assert.equal(v.again, false);
  assert.equal(v.last, 1000);
  assert.equal(toVisit("s", ["min", "3"]), null);
  assert.equal(toVisit("s", []), null);
  assert.equal(toVisit("s", null), null);
});

test("a page load is new, a refresh, or a return", () => {
  assert.deepEqual(classify(T0, null, false), { again: false, ret: false });
  assert.deepEqual(classify(T0, null, true), { again: false, ret: true });
  assert.deepEqual(classify(T0, { last: T0 - 1000, ret: false }, false), { again: true, ret: false });
  assert.deepEqual(classify(T0, { last: T0 - 1000, ret: true }, false), { again: true, ret: true });
  assert.deepEqual(classify(T0, { last: T0 - RELOAD_GAP, ret: false }, false), { again: false, ret: true });
});

test("refreshes join the visit before them, whatever order they come in", () => {
  const a = visit("p1", 0, { min: 3, new_agency: 1, at_agency: T0 });
  const b = visit("p1", 5, { again: 1, min: 4, resumed: 1, cont_agency: 1, at_agency: T0 + 5 * MIN });
  const c = visit("p1", 200, { ret: 1, min: 2 });
  const other = visit("p2", 4, { min: 1 });
  const out = joinReloads([c, b, other, a]);
  assert.equal(out.length, 3);
  assert.equal(out[0].n.min, 7);
  assert.equal(out[0].n.at_agency, T0);
  assert.equal(out[0].n.cont_agency, 1);
  assert.equal(out[0].last, T0 + 9 * MIN);
  assert.equal(a.n.min, 3, "the input is left alone");
});

test("a refresh whose first half is out of range stands alone", () => {
  assert.equal(joinReloads([visit("p1", 0, { again: 1 })]).length, 1);
});

test("tally counts sessions, players and marks", () => {
  const t = tally([visit("p1", 0, { min: 6, new_agency: 2 }), visit("p1", 100, { min: 1, cont_agency: 1 }), visit("p2", 0)]);
  assert.equal(t.sessions, 3);
  assert.equal(t.players, 2);
  assert.equal(t.sum("new_agency"), 2);
  assert.equal(t.visitsWith("new_agency", "cont_agency"), 2);
  assert.equal(t.playersWith("new_agency", "cont_agency"), 1);
  assert.equal(t.reached(5), 1);
});

test("the median ignores one heavy player, and topShare shows them", () => {
  assert.equal(median([]), 0);
  assert.equal(median([4, 1, 3, 2]), 2.5);
  const q = quality(players([visit("a", 0, { min: 1 }), visit("b", 0, { min: 2 }), visit("c", 0, { min: 97, at_agency: T0 })], MODES));
  assert.equal(q.medianMinutes, 2);
  assert.equal(q.over15, 1);
  assert.equal(q.topShare, 0.97);
  assert.equal(q.picked, 1);
  assert.equal(quality([]).topShare, 0);
});

test("a player's modes are listed in the order they played them", () => {
  const [p] = players([visit("a", 0, { at_startup: T0, min: 2 }), visit("a", 100, { ret: 1, at_agency: T0 + 100 * MIN, min: 3 })], MODES);
  assert.deepEqual(p.modes, ["startup", "agency"]);
  assert.equal(p.visits, 2);
  assert.equal(p.minutes, 5);
  assert.equal(p.returned, true);
});

test("someone new today is new today, and returning tomorrow", () => {
  const vs = [visit("a", 0), visit("a", 120, { ret: 1 }), visit("a", 24 * 60, { ret: 1 }), visit("b", 24 * 60)];
  assert.deepEqual(byDay(vs, ["2026-12-22", "2026-12-23"]), [
    { date: "2026-12-22", fresh: 1, returning: 0 },
    { date: "2026-12-23", fresh: 1, returning: 1 },
  ]);
});

test("the returning share covers each day and the days before it", () => {
  const d = (fresh, returning) => ({ fresh, returning });
  assert.deepEqual(returningShare([d(3, 1), d(0, 0), d(4, 0), d(0, 4)], 1), [25, 0, 50]);
  assert.deepEqual(returningShare([d(null, null), d(1, 1), d(0, 0), d(0, 0)], 1), [50, 50, null]);
  assert.deepEqual(returningShare([d(null, null), d(null, null)], 1), [null]);
});
