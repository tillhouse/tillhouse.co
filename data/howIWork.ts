// Content for the How I work page: the workflow, the stack and this site's history.

// The idea-to-production loop. `icon` is a lucide-react icon name.
export interface WorkflowStep {
  title: string;
  description: string;
  tools?: string[];
  icon: "Compass" | "FlaskConical" | "Hammer" | "MessageSquareText";
}

export const workflowSteps: WorkflowStep[] = [
  {
    title: "Frame the job",
    description:
      "Jobs-to-be-done discovery before any code: who is this for, and what progress are they trying to make?",
    tools: ["JTBD interviews", "Claude"],
    icon: "Compass",
  },
  {
    title: "Prototype to learn",
    description:
      "A quick, rough version, put in front of real users to test the riskiest assumption.",
    tools: ["Lovable", "Claude Code"],
    icon: "FlaskConical",
  },
  {
    title: "Build for real",
    description:
      "Production code I write and ship myself with AI coding agents, the same way I build the forward-deployed products Analog's pilot partners use.",
    tools: ["Claude Code", "Cursor", "Codex"],
    icon: "Hammer",
  },
  {
    title: "Close the loop",
    description:
      "Short in-app questions tied to hypotheses. The coding agent reads the answers and proposes the next change.",
    tools: ["Verdancy"],
    icon: "MessageSquareText",
  },
];

// Layers of the stack, top (closest to users) to bottom.
export interface StackLayer {
  label: string;
  role: string;
  tools: string[];
}

export const stackLayers: StackLayer[] = [
  {
    label: "Learn",
    role: "Hear from real users and measure what they do",
    tools: ["Verdancy", "Vercel Analytics"],
  },
  {
    label: "Ship",
    role: "Frameworks, data, and hosting for production apps",
    tools: ["Next.js", "Supabase", "Vercel"],
  },
  {
    label: "Build",
    role: "AI coding agents that write production code with me",
    tools: ["Claude Code", "Cursor", "Codex"],
  },
  {
    label: "Prototype",
    role: "Fast, disposable versions to test an idea",
    tools: ["Lovable", "Gamma"],
  },
];

// Commit history of this site (tillhouse.co), by month, as of Dec 29, 2026.
// Counts commits on main, without merges.
// cursor = commits made in Cursor; claude = commits co-authored by Claude Code.
export const siteCommitHistory: { month: string; cursor: number; claude: number }[] = [
  { month: "Jan", cursor: 13, claude: 0 },
  { month: "Feb", cursor: 0, claude: 0 },
  { month: "Mar", cursor: 0, claude: 0 },
  { month: "Apr", cursor: 0, claude: 0 },
  { month: "May", cursor: 0, claude: 0 },
  { month: "Jun", cursor: 0, claude: 2 },
  { month: "Jul", cursor: 0, claude: 0 },
  { month: "Aug", cursor: 0, claude: 0 },
  { month: "Sep", cursor: 0, claude: 0 },
  { month: "Oct", cursor: 0, claude: 5 },
  { month: "Nov", cursor: 0, claude: 17 },
  { month: "Dec", cursor: 0, claude: 38 },
];

// A real loop on this site: Verdancy question -> change -> follow-up question.
export const pricingLoop: { date: string; kind: "ask" | "ship"; text: string }[] = [
  { date: "Oct 10", kind: "ask", text: "Asked Services visitors what pricing info they needed" },
  { date: "Oct 10", kind: "ship", text: "Published pricing on every service card" },
  { date: "Oct 12", kind: "ask", text: "Asked whether the published pricing helped" },
  { date: "Oct 12", kind: "ship", text: "Showed starting prices on the Services page" },
];
