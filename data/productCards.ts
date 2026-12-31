/** The products a visitor can try, shown as cards on Home and Work, in Home's order. */
export interface ProductCardData {
  name: string;
  credit: string;
  description: string;
  /** Finishes "Yours could be:". */
  idea: string;
  image: string;
  /** Crop the picture from its bottom right instead of its center. */
  cropFromBottomRight?: boolean;
  /** The main button. Verdancy's opens the widget on this site, so it has none. */
  button?: { href: string; label: string };
}

export const productCards: Record<string, ProductCardData> = {
  "ship-it": {
    name: "Ship It!",
    credit: "Built on my own, with Claude Code",
    description: "A free browser game about building a startup from your garage.",
    idea: "a demo of your product that people play with.",
    image: "/images/projects/Ship It/01-key-art.png",
    button: { href: "/shipit", label: "Play Ship It!" },
  },
  verdancy: {
    name: "Verdancy",
    credit: "Built at Moonfoot Labs",
    description:
      "Asks your app's users short questions, then hands the answers to the AI tool you build with. It's running on this site.",
    idea: "a quick check-in inside your app, so customers tell you what's wrong.",
    image: "/images/projects/Verdancy/widget/01-question-card.png",
    cropFromBottomRight: true,
  },
  authmonster: {
    name: "AuthMonster",
    credit: "Built at Moonfoot Labs",
    description:
      "A two-factor authentication app that's simple and approachable. For iPhone and Android.",
    idea: "the sign-up step your customers give up on, made friendly.",
    image: "/images/projects/AuthMonster/Google Play store feature image.png",
    button: { href: "https://authmonster.app", label: "Get AuthMonster" },
  },
};
