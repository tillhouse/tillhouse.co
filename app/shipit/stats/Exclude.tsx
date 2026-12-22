"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Leaves a player out of the stats: this browser, or any row in the Returning tab.

/** Where the game keeps its random player ID (ship-it src/telemetry.ts). Same origin as this page. */
const PLAYER_KEY = "shipit:player";

function useExclude() {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");
  const send = async (pid: string, on: boolean) => {
    setState("busy");
    try {
      const res = await fetch("/shipit/stats/exclude", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pid, on }) });
      setState(res.ok ? "idle" : "failed");
      if (res.ok) router.refresh();
    } catch {
      setState("failed");
    }
  };
  return { state, send };
}

const button = "rounded-full border border-gray-300 bg-white px-3 py-1 text-sm text-gray-700 hover:border-gray-400 disabled:opacity-50";

/** "Don't count" for one player. */
export function ExcludePlayer({ pid, on = true }: { pid: string; on?: boolean }) {
  const { state, send } = useExclude();
  return (
    <button type="button" className={`${button} whitespace-nowrap`} disabled={state === "busy"} onClick={() => send(pid, on)}>
      {state === "failed" ? "Failed, try again" : on ? "Don't count" : "Count again"}
    </button>
  );
}

/** "Don't count me": the player this browser is on tillhouse.co. */
export function ExcludeMe({ excluded }: { excluded: string[] }) {
  const { state, send } = useExclude();
  const [pid, setPid] = useState<string | null>(null);
  useEffect(() => {
    try {
      let id = localStorage.getItem(PLAYER_KEY);
      if (!id) {
        // Not played here yet: make the ID the game would, so the first game isn't counted either.
        id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
      }
      setPid(id);
    } catch {
      // Blocked storage: the game can't keep an ID here either, so there's nothing to leave out.
    }
  }, []);
  if (!pid) return null;
  const off = excluded.includes(pid);
  const click = () => {
    try {
      localStorage.setItem(PLAYER_KEY, pid);
    } catch {
      return;
    }
    void send(pid, !off);
  };
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
      <span>{off ? "Your play in this browser on tillhouse.co isn't counted." : "Your own play in this browser on tillhouse.co is being counted."}</span>
      <button type="button" className={button} disabled={state === "busy"} onClick={click}>
        {state === "failed" ? "Failed, try again" : off ? "Count me again" : "Don't count me"}
      </button>
    </div>
  );
}
