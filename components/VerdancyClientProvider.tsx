"use client";

import type { ReactNode } from "react";
import { VerdancyProvider } from "@verdancy/sdk/react";

// Publishable keys (vpk_...) are client-safe identifiers, not secrets —
// they're scoped to allowed origins and safe to ship in the bundle.
const VERDANCY_PUBLISHABLE_KEY = "vpk_lQEW1bKh6Ar8zOem48dfNVcoBtruXGq5";

// Local copies and preview deployments run in the SDK's test mode: questions and
// events work as usual, but Verdancy saves nothing, so our own testing doesn't
// count. This is the key ?verdancy=test sets. It has to be in place before the
// widget mounts, so it's set here rather than in an effect.
const LIVE_HOSTS = ["tillhouse.co", "www.tillhouse.co"];
if (typeof window !== "undefined" && !LIVE_HOSTS.includes(window.location.hostname)) {
  try {
    window.localStorage.setItem("verdancy:test", new Date().toISOString());
  } catch {
    // Storage is blocked, so this browser can't be put in test mode.
  }
}

export function VerdancyClientProvider({ children }: { children: ReactNode }) {
  return (
    <VerdancyProvider
      publicKey={VERDANCY_PUBLISHABLE_KEY}
      introText="This is Verdancy, a product I built with Moonfoot Labs. It asks visitors a quick question or two so I can improve this site. Skip anytime."
      theme={{ accent: "#1e3a8a", background: "#ffffff", text: "#111827" }}
    >
      {children}
    </VerdancyProvider>
  );
}
