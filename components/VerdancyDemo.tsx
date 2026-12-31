"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useVerdancy } from "@verdancy/sdk/react";
import { Button } from "@/components/Button";

const QUESTION = "verdancy_demo";

const site = (
  <a
    href="https://verdancy.ai"
    target="_blank"
    rel="noopener noreferrer"
    className="underline"
  >
    verdancy.ai<span className="sr-only"> (opens in a new tab)</span>
  </a>
);

const notes: Record<string, ReactNode> = {
  opened:
    "That's Verdancy in the corner. Your answer goes to me, and to the AI tool I build this site with.",
  answered: (
    <>
      Sent. The AI tool I build this site with reads the answers and suggests what to change. Try
      it on your own app at {site}.
    </>
  ),
  closed: <>See how it works for your own app at {site}.</>,
  unavailable: <>Verdancy isn&apos;t running in your browser right now. You can see it at {site}.</>,
  alreadyAnswered: (
    <>
      You&apos;ve already answered my question, so this is Verdancy&apos;s feedback card. See
      more at {site}.
    </>
  ),
};

/**
 * "See Verdancy here": opens the site's own Verdancy widget and says what
 * happened. `children` are buttons shown beside it, above the note.
 */
export function VerdancyDemo({
  variant = "outline",
  fullWidth = false,
  children,
}: {
  variant?: "primary" | "outline";
  fullWidth?: boolean;
  children?: ReactNode;
}) {
  const { track, config, widget, askQuestion } = useVerdancy();
  const [note, setNote] = useState<keyof typeof notes | null>(null);
  const buttons = useRef<HTMLDivElement>(null);
  const stopListening = useRef<() => void>();

  useEffect(() => () => stopListening.current?.(), []);

  // Report how the question ends: answered, or closed without an answer.
  const listen = (element: NonNullable<typeof widget>) => {
    let answered = false;
    let wasOpen = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const onAnswer = () => {
      answered = true;
      setNote("answered");
    };
    const onChange = (event: Event) => {
      const { isOpen } = (event as CustomEvent<{ isOpen: boolean }>).detail;
      if (wasOpen && !isOpen) {
        // An answer closes the card just before it's announced, so wait a tick.
        timer = setTimeout(() => {
          if (answered || element.snapshot().isOpen) return;
          setNote("closed");
          buttons.current?.querySelector("button")?.focus();
        }, 0);
      }
      wasOpen = isOpen;
    };

    element.addEventListener("verdancy:answer", onAnswer);
    element.addEventListener("verdancy:change", onChange);
    stopListening.current = () => {
      clearTimeout(timer);
      element.removeEventListener("verdancy:answer", onAnswer);
      element.removeEventListener("verdancy:change", onChange);
    };
  };

  const show = () => {
    track("try_verdancy_clicked");
    stopListening.current?.();
    if (!config || !widget || widget.off || config.paused) {
      setNote("unavailable");
      return;
    }
    if (widget.hiddenForVisit) widget.show();
    if (widget.introOpen) widget.closeIntro();

    const asked = askQuestion(QUESTION);
    const { current, pending } = widget.snapshot();

    if (!asked && !current && !pending) {
      // open() only shows questions. The feedback card opens from the widget's
      // own leaf, so press it, unless a card is already showing.
      const card = widget.shadowRoot;
      if (!card?.querySelector(".dialog")) card?.querySelector<HTMLElement>(".bubble")?.click();
      setNote("alreadyAnswered");
      return;
    }

    widget.open();
    if (widget.snapshot().isOpen && widget.snapshot().current) {
      setNote("opened");
      listen(widget);
    }
  };

  return (
    <div>
      <div ref={buttons} className="flex flex-wrap gap-4">
        <Button variant={variant} onClick={show} className={fullWidth ? "w-full" : ""}>
          See Verdancy here
        </Button>
        {children}
      </div>
      {/* Always in the page, so screen readers announce what's put in it. */}
      <p role="status" className={note ? "mt-3 text-gray-700" : ""}>
        {note && notes[note]}
      </p>
    </div>
  );
}
