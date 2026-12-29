import type { WorkflowStep } from "@/data/aiLab";

/** Opens the contact form with "Rapid Build" already selected. */
export const BUILDS_CONTACT_HREF = "/services?interest=rapid-build#contact";

export interface BuildPackage {
  title: string;
  audience: string;
  timeline: string;
  price: string;
  included: string[];
  cta: string;
  featured?: boolean;
}

// Highest price first, on purpose.
export const buildPackages: BuildPackage[] = [
  {
    title: "Pilot build",
    audience: "For getting a product in front of your first customers",
    timeline: "5 to 6 weeks",
    price: "From $20,000",
    included: [
      "A live web app with sign-in and real data",
      "One core workflow, done well",
      "Analytics and built-in feedback",
      "Help onboarding your first users",
      "One round of changes",
      "Code and handoff docs",
    ],
    cta: "Tell me what you want to build",
    featured: true,
  },
  {
    title: "Custom tool",
    audience: "For one team, by inquiry",
    timeline: "3 to 4 weeks",
    price: "From $15,000",
    included: [
      "Software made for how your team works",
      "Sign-in for your people",
      "Your data and one workflow",
      "Hosted and running",
      "One round of changes",
      "A short guide",
    ],
    cta: "Ask about a custom tool",
  },
  {
    title: "Prototype",
    audience: "For testing one idea",
    timeline: "1 to 2 weeks",
    price: "$7,500",
    included: [
      "A hosted, working prototype",
      "One idea, focused on the riskiest part",
      "Ready to test with users or show investors",
    ],
    cta: "Tell me what you want to build",
  },
];

export const buildSteps: WorkflowStep[] = [
  {
    title: "Frame the job",
    description:
      "A short scoping call and a one-sentence statement of what the software must do.",
    icon: "Compass",
  },
  {
    title: "Prototype to learn",
    description: "The riskiest part first, in front of real users.",
    icon: "FlaskConical",
  },
  {
    title: "Build the working version",
    description:
      "Hosted on Vercel and Supabase, with sign-in and a real database where the package includes them.",
    icon: "Hammer",
  },
  {
    title: "Close the loop",
    description: "Short in-app questions tell us what to change next.",
    icon: "MessageSquareText",
  },
];

// Links to case studies on /work.
export const buildProof: { slug: string; title: string; blurb: string; image: string }[] = [
  {
    slug: "25madison",
    title: "25madison",
    blurb: "Prototypes and customer discovery across 8 AI-first B2B incubations.",
    image: "/images/projects/25madison/25madison Hero.jpg",
  },
  {
    slug: "analog",
    title: "Analog",
    blurb: "Forward-deployed products pilot partners use, built with Claude Code.",
    image: "/images/projects/Analog/Analog Hero.png",
  },
  {
    slug: "verdancy",
    title: "Verdancy.ai",
    blurb: "The feedback agent behind step four, built at Moonfoot Labs.",
    image: "/images/projects/Verdancy/cli/02-analysis.png",
  },
  {
    slug: "ship-it",
    title: "Ship It!",
    blurb: "A 16-bit browser game, designed and built with Claude Code.",
    image: "/images/projects/Ship It/01-key-art.png",
  },
];

export const buildFaqs: { question: string; answer: string }[] = [
  {
    question: "Do I need to be technical?",
    answer:
      "No. You need to know your customers or your team's work. I handle the build.",
  },
  {
    question: "Why not build it myself with AI tools?",
    answer:
      "You can, and for some things you should. Hire me when you want product judgment and a finished, hosted app without learning a stack.",
  },
  {
    question: "Why does it cost more than a freelancer?",
    answer:
      "You're hiring a product executive who also builds. Much of the value is deciding what to leave out.",
  },
  {
    question: "What happens after the build?",
    answer: "Advisory, maintenance or a clean handover. Your choice.",
  },
  {
    question: "How many builds do you take on?",
    answer: "One at a time.",
  },
];
