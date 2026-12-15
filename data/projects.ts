import { Project } from "@/components/ProjectCard";

export const projects: Project[] = [
  {
    slug: "analog",
    title: "Analog",
    company: "Analog",
    description:
      "Leading product at an early-stage fintech building infrastructure for the regulated and conditional movement of money, starting with college athletics, including building forward-deployed products our pilot partners use and give feedback on.",
    metaDescription:
      "Analog: product leadership and hands-on AI-native building at an early-stage fintech serving college athletic programs.",
    role: "Head of Product",
    image: "/images/projects/Analog/Analog Hero.png",
    technologies: ["Fintech", "Platform Strategy", "Claude Code", "Next.js"],
    link: "https://goanalog.com",
    featured: true,
  },
  {
    slug: "verdancy",
    title: "Verdancy.ai",
    company: "Moonfoot Labs",
    description:
      "Embedded user research and analytics agent for Claude Code and other AI coding agents: a widget asks real users short questions tied to product hypotheses, and the coding agent reads the answers and acts on them.",
    metaDescription:
      "Verdancy.ai is an embedded user research and analytics agent for Claude Code and other AI coding agents, built at Moonfoot Labs.",
    role: "Co-Founder & Head of Product",
    image: "/images/projects/Verdancy/cli/02-analysis.png",
    gallery: [
      "/images/projects/Verdancy/cli/02-analysis.png",
      "/images/projects/Verdancy/cli/01-install.png",
      "/images/projects/Verdancy/widget/01-question-card.png",
      "/images/projects/Verdancy/widget/02-answer-selected.png",
      "/images/projects/Verdancy/widget/03-rating.png",
      "/images/projects/Verdancy/widget/04-bubble.png",
      "/images/projects/Verdancy/hero/01-project-overview.png",
      "/images/projects/Verdancy/hero/02-hypothesis-metrics.png",
      "/images/projects/Verdancy/hero/03-analysis.png",
      "/images/projects/Verdancy/hero/04-recommendations.png",
      "/images/projects/Verdancy/hero/05-feedback.png",
    ],
    video: {
      src: "/images/projects/Verdancy/video/verdancy-teaser.mp4",
      poster: "/images/projects/Verdancy/cli/02-analysis.png",
      title: "Teaser trailer",
    },
    technologies: ["AI Agents", "MCP", "Next.js", "Supabase"],
    link: "https://verdancy.ai",
    featured: true,
  },
  {
    slug: "ship-it",
    title: "Ship It!",
    company: "Tillhouse Ventures",
    description:
      "A free 16-bit browser game about building a digital agency or a startup from your garage, playable on a laptop or a phone. Designed and built with Claude Opus 5.5 in Claude Code.",
    metaDescription:
      "Ship It!: a free 16-bit agency and startup sim built with Claude Opus 5.5 and Claude Code, using Phaser 3, TypeScript and Vite.",
    role: "Creator, Designer & Builder",
    image: "/images/projects/Ship It/01-key-art.png",
    gallery: [
      "/images/projects/Ship It/01-key-art.png",
      "/images/projects/Ship It/02-startup-garage.png",
      "/images/projects/Ship It/03-product-demo.png",
      "/images/projects/Ship It/04-startup-hq.png",
      "/images/projects/Ship It/05-hollr.png",
      "/images/projects/Ship It/06-founders-desk.png",
      "/images/projects/Ship It/07-phone-layout.png",
      "/images/projects/Ship It/08-build-board.png",
      "/images/projects/Ship It/09-agency-studio.png",
      "/images/projects/Ship It/10-cloud-down.png",
    ],
    video: {
      src: "/images/projects/Ship It/ship-it-teaser.mp4",
      poster: "/images/projects/Ship It/01-key-art.png",
      title: "Teaser trailer",
    },
    technologies: ["Claude Code", "Claude Opus 5.5", "Phaser 3", "TypeScript"],
    link: "/shipit",
    linkLabel: "Play Ship It!",
    featured: false,
  },
  {
    slug: "authmonster",
    title: "AuthMonster",
    company: "Moonfoot Labs",
    description:
      "Live consumer two-factor authentication app that makes 2FA simple and approachable.",
    metaDescription:
      "AuthMonster is a live consumer two-factor authentication app built and launched by Moonfoot Labs.",
    role: "Co-Founder & Head of Product",
    image: "/images/projects/AuthMonster/Google Play store feature image.png",
    gallery: [
      "/images/projects/AuthMonster/Google Play store feature image.png",
      "/images/projects/AuthMonster/Google Play Store 1.png",
      "/images/projects/AuthMonster/Google Play Store 2.png",
      "/images/projects/AuthMonster/Google Play Store 3.png",
      "/images/projects/AuthMonster/Google Play Store 4.png",
      "/images/projects/AuthMonster/Google Play Store 5.png",
    ],
    technologies: ["Consumer Security", "Mobile", "2FA", "AI-Native Building"],
    link: "https://authmonster.app",
    featured: false,
  },
  {
    slug: "25madison",
    title: "25madison Venture Studio",
    company: "25madison",
    description:
      "Product leadership across 8 AI-first B2B incubations, including Ferra, Mason, Offload, and Jain: problem framing, JTBD discovery, prototypes, and founder coaching.",
    metaDescription:
      "Fractional product leadership at the 25madison venture studio across 8 AI-first B2B incubations.",
    role: "Fractional Product Lead",
    image: "/images/projects/25madison/25madison Hero.jpg",
    technologies: ["Venture Studio", "JTBD", "Prototyping", "B2B SaaS"],
    link: "https://www.25madison.com",
    featured: false,
  },
  {
    slug: "moonfoot-labs",
    title: "Moonfoot Labs",
    company: "Moonfoot Labs",
    description:
      "Independent AI-native product studio that develops, launches, and operates original software products, including AuthMonster and Verdancy.ai.",
    metaDescription:
      "Moonfoot Labs is an independent AI-native product studio that develops, launches, and operates original software products.",
    role: "Co-Founder & Managing Partner",
    image: "/images/projects/Moonfoot Labs/Moonfoot Labs Hero Image.png",
    technologies: ["AI", "LLM Systems", "Rapid Prototyping", "Product Strategy"],
    link: "https://moonfoot.co",
    featured: false,
  },
  {
    slug: "innermap",
    title: "Innermap.ai",
    company: "Innermap",
    description:
      "AI therapy platform delivering Emotion Focused Therapy through an LLM-powered conversational companion. Led MVP development, B2C subscription and onboarding design, and launch to first paying customers.",
    metaDescription:
      "Innermap.ai is an AI therapy platform; fractional product leadership through MVP, subscription design, and launch to first paying customers.",
    role: "Fractional Head of Product",
    image: "/images/projects/Innermap/affi-devices.png",
    gallery: [
      "/images/projects/Innermap/affi-devices.png",
      "/images/projects/Innermap/affi-laptop.png",
    ],
    technologies: ["AI/ML", "React Native", "LLMs", "Mental Health"],
    featured: false,
  },
  {
    slug: "ghostery",
    title: "Ghostery",
    company: "Ghostery",
    description:
      "Led product strategy for privacy-first browser extension serving 7M monthly active users. Drove roadmap prioritization, user research, and cross-functional execution.",
    metaDescription:
      "Ghostery browser extension: privacy-first tracker blocking for 7M monthly active users, with product strategy, research, and roadmap execution.",
    role: "President, Head of Product and Marketing",
    image: "/images/projects/Ghostery 8 - Browser Extension/Simple View.png",
    gallery: [
      "/images/projects/Ghostery 8 - Browser Extension/Simple View.png",
      "/images/projects/Ghostery 8 - Browser Extension/Detailed View.png",
      "/images/projects/Ghostery 8 - Browser Extension/Detailed Expanded Max View.png",
      "/images/projects/Ghostery 8 - Browser Extension/Simple View Ad Block On.png",
      "/images/projects/Ghostery 8 - Browser Extension/Simple View Anti Tracking ON.png",
      "/images/projects/Ghostery 8 - Browser Extension/Simple View Smart Blocking On.png",
      "/images/projects/Ghostery 8 - Browser Extension/Detailed View Ad Block on.png",
      "/images/projects/Ghostery 8 - Browser Extension/Detailed View anti-tracking on.png",
      "/images/projects/Ghostery 8 - Browser Extension/Detailed View Smart Blocking On.png",
      "/images/projects/Ghostery 8 - Browser Extension/Detailed View with blocking options.png",
      "/images/projects/Ghostery 8 - Browser Extension/Detailed Expanded Max View with blocking options.png",
      "/images/projects/Ghostery 8 - Browser Extension/Detailed View Some trackers allowed.png",
      "/images/projects/Ghostery 8 - Browser Extension/Detailed View Some trackers Blocked.png",
    ],
    technologies: ["React", "TypeScript", "Chrome APIs", "Privacy Tech"],
    link: "https://ghostery.com",
    featured: true,
  },
  {
    slug: "ghostery-dawn",
    title: "Ghostery Dawn",
    company: "Ghostery",
    description:
      "Privacy-focused web browser built on Firefox. Led product vision, UX design, and launch strategy for a browser that blocks trackers by default.",
    metaDescription:
      "Ghostery Dawn: a privacy-first Firefox-based browser. Led product vision, UX design, and launch strategy for default tracker blocking.",
    role: "President, Head of Product and Marketing",
    image: "/images/projects/Ghostery Dawn/Ghostery Dawn.png",
    gallery: [
      "/images/projects/Ghostery Dawn/Ghostery Dawn.png",
      "/images/projects/Ghostery Dawn/Ghostery Dawn + icon.png",
      "/images/projects/Ghostery Dawn/Ghostery Dawn Ghostery extension.png",
      "/images/projects/Ghostery Dawn/Ghostery Dawn Stats.png",
      "/images/projects/Ghostery Dawn/Ghostery Dawn Search dropdown.png",
      "/images/projects/Ghostery Dawn/Ghostery Dawn + Glow Search Results.png",
      "/images/projects/Ghostery Dawn/Ghostery-Dawn-1.png",
      "/images/projects/Ghostery Dawn/Ghostery-Glow.png",
    ],
    technologies: ["Firefox", "Browser Development", "Privacy Tech"],
    link: "https://ghostery.com",
    featured: false,
  },
  {
    slug: "ghostery-glow",
    title: "Ghostery Glow",
    company: "Ghostery",
    description:
      "Privacy-first search engine integrated with Ghostery Dawn. Delivers search results without tracking or profiling users.",
    metaDescription:
      "Ghostery Glow: a privacy-first search engine integrated with Ghostery Dawn, delivering results without tracking or profiling.",
    role: "President, Head of Product and Marketing",
    image: "/images/projects/Ghostery Glow/Ghostery Dark Theme - Results Page.jpg",
    gallery: [
      "/images/projects/Ghostery Glow/Ghostery Dark Theme - Results Page.jpg",
      "/images/projects/Ghostery Glow/New Tab Ghostery Dark Theme.jpg",
      "/images/projects/Ghostery Glow/New Tab Ghostery Dark Theme - BG.jpg",
      "/images/projects/Ghostery Glow/New Tab Ghostery Dark Theme - Query Suggestions.jpg",
    ],
    technologies: ["Search", "Privacy Tech", "Web Development"],
    featured: false,
  },
  {
    slug: "ghostery-insights",
    title: "Ghostery Insights",
    company: "Ghostery",
    description:
      "Enterprise analytics platform providing tracker intelligence and privacy insights for businesses and researchers.",
    metaDescription:
      "Ghostery Insights: enterprise analytics for tracker intelligence and privacy insights used by businesses and researchers.",
    role: "President, Head of Product and Marketing",
    image: "/images/projects/Ghostery Insights/Insights Mockup.png",
    gallery: [
      "/images/projects/Ghostery Insights/Insights Mockup.png",
      "/images/projects/Ghostery Insights/Base@2x.png",
      "/images/projects/Ghostery Insights/New trackerlist image x3.png",
      "/images/projects/Ghostery Insights/Screen Shot 2021-01-13 at 8.35.38 AM.png",
      "/images/projects/Ghostery Insights/Screen Shot 2021-01-13 at 8.36.46 AM.png",
      "/images/projects/Ghostery Insights/Screen Shot 2021-01-13 at 8.37.58 AM.png",
    ],
    technologies: ["Analytics", "Enterprise", "Data Visualization"],
    featured: false,
  },
  {
    slug: "ghostery-lite",
    title: "Ghostery Lite",
    company: "Ghostery",
    description:
      "Simplified privacy extension for Safari. Streamlined UX focused on ease-of-use while maintaining powerful tracker blocking.",
    metaDescription:
      "Ghostery Lite: a simplified Safari extension with streamlined UX that keeps tracker blocking powerful and easy to use.",
    role: "President, Head of Product and Marketing",
    image: "/images/projects/Ghostery Lite/hero@3x-1024x647.webp",
    gallery: [
      "/images/projects/Ghostery Lite/hero@3x-1024x647.webp",
      "/images/projects/Ghostery Lite/Main UI.png",
      "/images/projects/Ghostery Lite/Category UI.png",
      "/images/projects/Ghostery Lite/Category UI Saved.png",
      "/images/projects/Ghostery Lite/Settings.png",
      "/images/projects/Ghostery Lite/Settings Custom.png",
      "/images/projects/Ghostery Lite/Trusted Sites.png",
    ],
    technologies: ["Safari", "iOS", "Privacy Tech"],
    featured: false,
  },
  {
    slug: "ghostery-rewards",
    title: "Ghostery Rewards",
    company: "Ghostery",
    description:
      "Privacy-first performance marketing product that surfaced relevant offers without third-party tracking.",
    metaDescription:
      "Ghostery Rewards: privacy-first performance marketing that surfaced relevant offers without third‑party tracking.",
    role: "President, Head of Product and Marketing",
    image: "/images/projects/Ghostery Rewards/Screen Shot 2018-03-12 at 10.33.30 AM.png",
    gallery: [
      "/images/projects/Ghostery Rewards/Screen Shot 2018-03-12 at 10.33.30 AM.png",
      "/images/projects/Ghostery Rewards/Screen Shot 2018-03-12 at 10.39.44 AM.png",
      "/images/projects/Ghostery Rewards/Screen Shot 2018-03-12 at 10.41.29 AM.png",
      "/images/projects/Ghostery Rewards/Screen Shot 2018-03-12 at 10.42.52 AM.png",
      "/images/projects/Ghostery Rewards/Screen Shot 2018-03-12 at 10.55.00 AM (1).png",
    ],
    technologies: ["Privacy Tech", "Performance Marketing", "Product Strategy"],
    featured: false,
  },
  {
    slug: "ghostery-midnight",
    title: "Ghostery Midnight",
    company: "Ghostery",
    description:
      "Desktop privacy application with OS-level tracker blocking, network monitoring, and integrated VPN functionality.",
    metaDescription:
      "Ghostery Midnight: a desktop privacy app with OS-level tracker blocking, network monitoring, and integrated VPN.",
    role: "President, Head of Product and Marketing",
    image: "/images/projects/Ghostery Midnight/Ghostery Midnight - Hero.png",
    gallery: [
      "/images/projects/Ghostery Midnight/Ghostery Midnight - Hero.png",
      "/images/projects/Ghostery Midnight/Ghostery Midnight - 2.png",
      "/images/projects/Ghostery Midnight/Ghostery Midnight - 3.png",
    ],
    technologies: ["Electron", "Desktop App", "VPN", "Privacy Tech"],
    featured: false,
  },
  {
    slug: "pavilion",
    title: "Pavilion Digital",
    company: "Pavilion",
    description:
      "Built and led Pavilion's first product and engineering team to create a centralized digital hub for its membership community of go-to-market leaders.",
    metaDescription:
      "Pavilion Digital: building Pavilion's first product and engineering team and a centralized digital hub for its member community.",
    role: "VP of Product",
    image: "/images/projects/Pavilion Digital/Home dashboard MVP Executive member.png",
    gallery: [
      "/images/projects/Pavilion Digital/Home dashboard MVP Executive member.png",
      "/images/projects/Pavilion Digital/Executive Membership.png",
      "/images/projects/Pavilion Digital/Find your Pavilion Questions cta not active.png",
    ],
    technologies: ["B2B SaaS", "Product Strategy", "User Research"],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
