export interface BuildPackage {
  /** Used in links: /contact?interest=build&package=first-version */
  id: "first-version" | "team-tool" | "prototype";
  name: string;
  fit: string;
  price: string;
  time: string;
  items: string[];
}

export const packages: BuildPackage[] = [
  {
    id: "first-version",
    name: "First Version",
    fit: "For putting a product in front of your first customers.",
    price: "From $20,000",
    time: "5 to 6 weeks",
    items: [
      "A live web app with sign-in and real data",
      "One core workflow, done well",
      "Analytics and built-in user feedback",
      "Help onboarding your first users",
      "One round of changes",
      "The code, with handoff notes",
    ],
  },
  {
    id: "team-tool",
    name: "Team Tool",
    fit: "For one team that can't buy what it needs.",
    price: "From $15,000",
    time: "3 to 4 weeks",
    items: [
      "Software made for how your team works",
      "Sign-in for your people",
      "Your data and one workflow",
      "Hosted and running",
      "One round of changes",
      "A short guide",
    ],
  },
  {
    id: "prototype",
    name: "Prototype",
    fit: "For testing one idea before you spend more.",
    price: "$7,500",
    time: "1 to 2 weeks",
    items: [
      "A hosted, working prototype",
      "One idea, focused on the riskiest part",
      "Ready to show users or investors",
    ],
  },
];

export const everyBuild = [
  "You own the code and the accounts.",
  "It works on phones as well as laptops.",
  "It's built for your first users, around one core workflow.",
  "I use the same steps on my own products.",
];

export const notIncluded = [
  "iPhone or Android apps from an app store.",
  "Large scale, guaranteed uptime or on-call support.",
  "Products that hold health records, hold or transfer money, or need compliance sign-off. Taking card payments through a service like Stripe is fine. Not sure if yours counts? Just ask.",
  "Work that needs a whole team. I'll say so early and suggest who to talk to.",
];

export const afterBuild = [
  {
    name: "Take it from here",
    text: "You own the code and the accounts, so any developer can pick it up. Hosting is billed to your accounts.",
    price: "No fee to me",
  },
  {
    name: "Keep it running",
    text: "Hosting, updates and small changes, up to 5 hours a month.",
    price: "$3,500 a month",
  },
  {
    name: "Keep it running, with advice",
    text: "The same upkeep for $2,500 a month, plus an Advise plan from $2,500 a month.",
    price: "From $5,000 a month in total",
  },
];

export const questions = [
  {
    q: "Do I need to be technical?",
    a: "No. You need to know your customers, or your team's work. I handle the rest.",
  },
  {
    q: "Why not build it myself with AI tools?",
    a: "You can, and for some things you should. Hire me when you want product judgment and a finished app without learning the tools.",
  },
  {
    q: "Why does it cost more than a freelancer?",
    a: "You're hiring a product executive who also builds. Much of the value is in what we decide to leave out.",
  },
];
