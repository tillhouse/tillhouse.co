// The Ship It! garage checklist and its nudges (ship-it src/ui/checklist.ts): four
// steps shown during a player's first game in each mode, and one tip at a time on
// the control to use next. The game reports a ticked step as { t: "m", id: "ck_<step>", mode }
// and a shown nudge as { t: "nudge", id, mode }. No imports, so tests can read this file directly.

type ChecklistMode = "agency" | "startup";

const STEP_LABELS = {
  agency: { ship: "Ship a gig", break: "Take a break", call: "Counter an offer", grow: "Ship 2 gigs" },
  startup: { ship: "Ship a feature", break: "Take a break", call: "Try MVP or Delight", grow: "Ship a money feature" },
} as const;

const STEPS = ["ship", "break", "call", "grow"] as const;

/** The steps of a mode's checklist, in the order the game lists them. */
export const checklistSteps = (mode: ChecklistMode) => STEPS.map((id) => ({ id: id as string, label: STEP_LABELS[mode][id] as string }));

/** What a nudge can point at: each step, then the first hire. */
export const checklistNudges = (mode: ChecklistMode) => [...checklistSteps(mode), { id: "hire", label: "Make a first hire" }];

export interface ChecklistEvent {
  t: "checklist";
  kind: "step" | "nudge";
  id: string;
  mode: ChecklistMode;
}

/** Reads a checklist event from an untrusted body, or null if it isn't a valid one. */
export function parseChecklist(b: Record<string, unknown>): ChecklistEvent | null {
  if ((b.mode !== "agency" && b.mode !== "startup") || typeof b.id !== "string") return null;
  const { id, mode } = b;
  if (b.t === "m" && id.startsWith("ck_")) {
    const step = id.slice(3);
    return checklistSteps(mode).some((x) => x.id === step) ? { t: "checklist", kind: "step", id: step, mode } : null;
  }
  if (b.t === "nudge") return checklistNudges(mode).some((x) => x.id === id) ? { t: "checklist", kind: "nudge", id, mode } : null;
  return null;
}

/** The counter field for a step or nudge, e.g. "step_agency_ship". Also its id on the Trends tab, with "ck_" in front. */
export const checklistField = (kind: ChecklistEvent["kind"], mode: ChecklistMode, id: string) => `${kind}_${mode}_${id}`;
