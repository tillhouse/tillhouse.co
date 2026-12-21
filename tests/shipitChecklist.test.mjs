// Run with `npm test` (Node's own test runner; Node 23.6+ reads the .ts directly).
import assert from "node:assert/strict";
import { test } from "node:test";
import { checklistField, checklistNudges, checklistSteps, parseChecklist } from "../lib/shipitChecklist.ts";

test("every step the game can tick is accepted, in both modes", () => {
  for (const mode of ["agency", "startup"]) {
    assert.deepEqual(checklistSteps(mode).map((x) => x.id), ["ship", "break", "call", "grow"]);
    for (const { id } of checklistSteps(mode)) {
      assert.deepEqual(parseChecklist({ t: "m", id: `ck_${id}`, mode }), { t: "checklist", kind: "step", id, mode });
    }
  }
});

test("every nudge is accepted, including the first hire", () => {
  for (const mode of ["agency", "startup"]) {
    assert.deepEqual(checklistNudges(mode).map((x) => x.id), ["ship", "break", "call", "grow", "hire"]);
    for (const { id } of checklistNudges(mode)) {
      assert.deepEqual(parseChecklist({ t: "nudge", id, mode }), { t: "checklist", kind: "nudge", id, mode });
    }
  }
});

test("unknown ids, missing modes and ordinary milestones are not checklist events", () => {
  for (const b of [
    { t: "m", id: "ck_hire", mode: "agency" },
    { t: "m", id: "ck_", mode: "agency" },
    { t: "m", id: "ck_ship" },
    { t: "m", id: "ck_ship", mode: "other" },
    { t: "m", id: "firstShip", mode: "agency" },
    { t: "nudge", id: "nope", mode: "startup" },
    { t: "nudge", id: "ship" },
    { t: "nudge", mode: "startup" },
    { t: "nudge", id: 3, mode: "startup" },
  ]) assert.equal(parseChecklist(b), null);
});

test("steps, nudges and modes get separate counters", () => {
  assert.equal(checklistField("step", "agency", "ship"), "step_agency_ship");
  assert.equal(checklistField("nudge", "startup", "ship"), "nudge_startup_ship");
});
