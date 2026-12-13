"use client";

import { useEffect } from "react";
import { useVerdancy } from "@verdancy/sdk/react";

/**
 * Reports a Verdancy event when a visitor clicks a link matching `selector`
 * anywhere on the page, nav and footer included. Renders nothing.
 */
export function TrackLinkClicks({ event, selector }: { event: string; selector: string }) {
  const { track } = useVerdancy();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest(selector)) track(event);
    };
    // Capture, so it runs before the link navigates away.
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [event, selector, track]);

  return null;
}
