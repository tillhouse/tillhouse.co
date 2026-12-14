"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const SEEN_KEY = "shipit-banner-seen";

// Decided once per page load. It lives outside the component because
// EightBitProvider remounts the page right after it loads, and the second
// mount would otherwise find the banner already marked as seen.
let showing: boolean | null = null;

function firstVisit(): boolean {
  try {
    if (localStorage.getItem(SEEN_KEY)) return false;
    localStorage.setItem(SEEN_KEY, "1");
    return true;
  } catch {
    // Storage blocked: we couldn't remember, so don't show it on every page.
    return false;
  }
}

/**
 * Announces Ship It! above the nav, once per visitor. It stays up while they
 * browse, until they dismiss it, open the game or reload the site.
 */
export function ShipItBanner() {
  const [visible, setVisible] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    showing ??= firstVisit();
    setVisible(showing);
  }, []);

  // The header is fixed, so move the page down by the banner's height to keep
  // the nav off the page headings.
  useEffect(() => {
    if (!visible || !bar.current) return;
    document.body.style.paddingTop = `${bar.current.offsetHeight}px`;
    return () => {
      document.body.style.paddingTop = "";
    };
  }, [visible]);

  if (!visible) return null;

  const close = () => {
    showing = false;
    setVisible(false);
  };

  return (
    <div ref={bar} role="region" aria-label="Announcement" className="bg-accent text-white text-sm">
      <div className="max-w-6xl mx-auto pl-6 pr-2 flex items-center justify-between gap-2">
        <p className="py-2">
          I made a game.{" "}
          <span className="hidden sm:inline">
            Build a startup from your garage, free in your browser.{" "}
          </span>
          {/* A plain link: the game is a static page, not a Next.js route. */}
          <a
            href="/shipit"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="font-semibold underline underline-offset-2 hover:no-underline"
          >
            Play Ship It!
          </a>
        </p>
        <button
          type="button"
          onClick={close}
          aria-label="Dismiss announcement"
          className="shrink-0 p-3 rounded hover:bg-white/10 focus-visible:outline-white"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
