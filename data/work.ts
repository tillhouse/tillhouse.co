import { projects } from "@/data/projects";

const seeBuild = { href: "/build", label: "See build packages" };
const getAdvice = { href: "/services#advise", label: "Get advice" };

export interface ServiceMatch {
  /** Heading of the closing band. */
  question: string;
  button: { href: string; label: string };
}

interface MainWork {
  slug: string;
  /** One or two sentences for the card. */
  blurb: string;
  /** The service this work is proof of. Leave out to promote none. */
  service?: ServiceMatch;
}

/** The Work page, best proof first. Previous and Next on case studies follow it. */
export const mainWork: MainWork[] = [
  {
    slug: "analog",
    blurb:
      "An early-stage fintech for the regulated movement of money, starting with college athletics. I lead product and build software its pilot partners use.",
  },
  {
    slug: "verdancy",
    blurb:
      "Asks your app's real users short questions, then hands the answers to your coding agent. Built at Moonfoot Labs.",
    service: { question: "Want something like this built?", button: seeBuild },
  },
  {
    slug: "authmonster",
    blurb:
      "A live two-factor authentication app that's simple and approachable. Built at Moonfoot Labs.",
    service: { question: "Want a first version of your product?", button: seeBuild },
  },
  {
    slug: "ship-it",
    blurb:
      "A free 16-bit browser game about building a startup from your garage. I designed and built it with Claude Code.",
    service: { question: "Want something like this built?", button: seeBuild },
  },
  {
    slug: "25madison",
    blurb:
      "Eight AI-first B2B startups at a New York venture studio: customer discovery, prototypes and founder coaching.",
    service: { question: "Want this kind of help?", button: getAdvice },
  },
  {
    slug: "innermap",
    blurb: "An AI therapy app. I led it from first version to its first paying customers.",
    service: { question: "Want a first version of your product?", button: seeBuild },
  },
  {
    slug: "ghostery",
    blurb:
      "A privacy extension with about 7 million monthly users in my time there, plus six more privacy products.",
    service: { question: "Want a second opinion on your product?", button: getAdvice },
  },
  {
    slug: "pavilion",
    blurb:
      "I built and led Pavilion's first product and engineering team, and shipped an early version of its member hub.",
    service: { question: "Building your first product team?", button: getAdvice },
  },
];

/** Shown on the Ghostery case study instead of the Work page. */
export const ghosteryProducts = projects.filter((p) => p.slug.startsWith("ghostery-"));

export function isGhosteryProduct(slug: string) {
  return ghosteryProducts.some((p) => p.slug === slug);
}

export function serviceFor(slug: string): ServiceMatch | undefined {
  const key = isGhosteryProduct(slug) ? "ghostery" : slug;
  return mainWork.find((w) => w.slug === key)?.service;
}

export function workCard(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  const work = mainWork.find((w) => w.slug === slug);
  if (!project || !work) throw new Error(`No work card for "${slug}"`);
  return { project, blurb: work.blurb };
}

interface Experiment {
  title: string;
  description: string;
  image: string;
  link?: { href: string; label: string };
}

export const experiments: Experiment[] = [
  {
    title: "Icarus Lens",
    description: "An AI tool for competitive analysis and market research.",
    image: "/images/projects/Icarus Lens/project_02.png",
  },
  {
    title: "SwimGenie",
    description: "A swim meet simulator for swimmers and coaches.",
    image: "/images/projects/SwimGenie/SwimGenie Hero Page.png",
    link: { href: "https://swimgenie.lovable.app", label: "Open the demo" },
  },
  {
    title: "SwimGuru",
    description: "Writes swim workouts to match your goals and level.",
    image: "/images/projects/SwimGuru/SwimGuru Hero Page.png",
    link: { href: "https://swimguru.lovable.app", label: "Open the demo" },
  },
  {
    title: "2026 Wrapped",
    description: "My year in a 60-second video.",
    image: "/images/projects/2026 Wrapped/wrapped-2026-poster.jpg",
    link: { href: "/wrapped", label: "Watch the video" },
  },
];
