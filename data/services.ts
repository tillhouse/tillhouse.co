/** One bullet. With a `name`, it starts in bold. */
export interface ServiceItem {
  name?: string;
  text: string;
}

export interface Service {
  /** Also the anchor: /services#advise */
  id: "advise" | "build" | "lead";
  name: string;
  price: string;
  terms: string;
  intro: string;
  items: ServiceItem[];
  button: { href: string; label: string };
}

export const services: Service[] = [
  {
    id: "advise",
    name: "Advise",
    price: "From $2,500 a month",
    terms: "5 hours a month",
    intro: "A regular call with someone who has made these decisions before.",
    items: [
      { text: "One-on-one coaching for founders, product leaders and product managers" },
      { text: "A second opinion on strategy, priorities and hard calls" },
      { text: "Roadmap and document reviews" },
      { text: "Help bringing AI into how your team works" },
      { text: "Questions by Slack or email between calls" },
    ],
    button: { href: "/contact?interest=advise", label: "Ask about advice" },
  },
  {
    id: "build",
    name: "Build",
    price: "From $7,500",
    terms: "Fixed price, 1 to 6 weeks",
    intro:
      "I design and build it myself, so the person you talk to is the person doing the work.",
    items: [
      { name: "First Version", text: "a live app for your first customers. From $20,000" },
      { name: "Team Tool", text: "software for one team's way of working. From $15,000" },
      { name: "Prototype", text: "one idea, working well enough to test. $7,500" },
    ],
    button: { href: "/build", label: "See build packages" },
  },
  {
    id: "lead",
    name: "Lead",
    price: "From $15,000 a month",
    terms: "Starts at 40 hours a month, by request",
    intro: "I join your leadership team and run product.",
    items: [
      { text: "Own the product strategy and roadmap" },
      { text: "Lead and hire the team" },
      { text: "Work with your founders, board and customers" },
      { text: "Set up how the team decides and ships" },
    ],
    button: { href: "/contact?interest=lead", label: "Ask about leadership" },
  },
];
