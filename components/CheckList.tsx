import { ReactNode } from "react";

/** A list with a check, or a cross for things that aren't included. */
export function CheckList({ items, mark = "check" }: { items: ReactNode[]; mark?: "check" | "cross" }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-gray-700">
          <span
            aria-hidden="true"
            className={`w-3 flex-shrink-0 font-semibold ${
              mark === "check" ? "text-accent" : "text-gray-500"
            }`}
          >
            {mark === "check" ? "\u2713" : "\u00d7"}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
