"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { navLinks } from "@/data/nav";

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Case studies belong to Work, and the Build page to Services.
  const isCurrent = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === "/services" && pathname === "/build");
  const currentStyle = "underline underline-offset-8 decoration-2";

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-gray-200">
      <AnnouncementBanner />
      <nav
        aria-label="Main"
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3"
      >
        <Link href="/" className="flex-shrink min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logos/Logo Files/svg/Color logo - no background.svg"
            alt="Tillhouse Ventures, home"
            className="h-9 sm:h-12 w-auto max-w-full object-contain object-left"
          />
        </Link>

        <div className="flex items-center gap-2 sm:gap-4 lg:gap-7">
          <ul className="hidden lg:flex items-center gap-7 whitespace-nowrap">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className={`py-2 text-gray-700 hover:text-accent font-medium transition-colors ${
                    isCurrent(link.href) ? currentStyle : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="bg-accent text-white px-3 sm:px-4 py-2 rounded-md font-medium hover:bg-accent/90 whitespace-nowrap transition-colors"
          >
            Get in touch
          </Link>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="lg:hidden px-2 py-2 font-medium text-gray-900"
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <ul
        id="mobile-menu"
        hidden={!isOpen}
        className="lg:hidden bg-white border-t border-gray-200 px-6 py-3"
      >
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={() => setIsOpen(false)}
              aria-current={isCurrent(link.href) ? "page" : undefined}
              className={`block py-3 text-lg text-gray-900 font-medium ${
                isCurrent(link.href) ? currentStyle : ""
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
}
