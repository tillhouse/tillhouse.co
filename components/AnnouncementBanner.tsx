"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { announcement } from "@/data/announcement";

// Decided once per page load. It lives outside the component because
// EightBitProvider remounts the page right after it loads, and the second
// mount would otherwise find the banner already marked as seen.
let showing: boolean | null = null;

function firstVisit(id: string): boolean {
  const key = `announcement-seen-${id}`;
  try {
    if (localStorage.getItem(key)) return false;
    localStorage.setItem(key, "1");
    return true;
  } catch {
    // Storage blocked: we couldn't remember, so don't show it on every page.
    return false;
  }
}

/**
 * Shows the current announcement above the nav, once per visitor. It stays up
 * while they browse, until they dismiss it, follow it or reload the site.
 */
export function AnnouncementBanner() {
  const [visible, setVisible] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    // No need to announce the page they're already on.
    if (!announcement || pathname === announcement.link.href) {
      setVisible(false);
      return;
    }
    if (Date.now() >= Date.parse(announcement.endsAt)) return;
    showing ??= firstVisit(announcement.id);
    setVisible(showing);
  }, [pathname]);

  // The header is fixed, so move the page down by the banner's height to keep
  // the nav off the page headings, including after a jump to a section.
  useEffect(() => {
    const el = bar.current;
    if (!visible || !el) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      document.body.style.paddingTop = `${el.offsetHeight}px`;
      root.style.scrollPaddingTop = `${el.offsetHeight}px`;
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      document.body.style.paddingTop = "";
      root.style.scrollPaddingTop = "";
    };
  }, [visible]);

  if (!announcement || !visible) return null;

  const close = () => {
    showing = false;
    setVisible(false);
  };

  return (
    <div ref={bar} role="region" aria-label="Announcement" className="bg-accent text-white text-sm">
      <div className="max-w-6xl mx-auto pl-4 sm:pl-6 pr-2 flex items-center justify-between gap-2">
        <p className="py-2">
          {announcement.text}{" "}
          {announcement.detail && (
            <span className="hidden sm:inline">{announcement.detail} </span>
          )}
          <Link
            href={announcement.link.href}
            onClick={close}
            className="font-semibold underline underline-offset-2 hover:no-underline focus-visible:outline-white"
          >
            {announcement.link.label}
          </Link>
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
