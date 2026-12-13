"use client";

import type { Ref, ReactNode } from "react";
import { useTrackOnView, type UseTrackOnViewOptions } from "@verdancy/sdk/react";

/** Reports a Verdancy event when the wrapped content scrolls into view. */
export function TrackOnView({
  event,
  id,
  className,
  options,
  children,
}: {
  event: string;
  id?: string;
  className?: string;
  options?: UseTrackOnViewOptions;
  children: ReactNode;
}) {
  // Same React 18 ref cast as AskOnView.
  const ref = useTrackOnView<HTMLDivElement>(event, options) as Ref<HTMLDivElement>;
  return (
    <div ref={ref} id={id} className={className}>
      {children}
    </div>
  );
}
