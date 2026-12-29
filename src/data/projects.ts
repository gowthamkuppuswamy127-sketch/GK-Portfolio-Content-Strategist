// Add verified links here. Leave unset fields empty.
export const email: string = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
export const profiles: Record<string, string> = {};
export const aosNote = "";
export const site =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "");
export const links = [
  ["Work", "#work"],
  ["Thinking", "#thinking"],
  ["About", "#about"],
  ["Contact", "#contact"],
];
export const study = "#case-study";
export type Project = {
  title: string;
  category: string;
  description: string;
  angle: string;
  role: string;
  href?: string;
  slides: { src: string; alt: string }[];
};
// Replace archive categories with published titles and populate slides from public/images.
export const projects: Project[] = [
  ...[
    [
      "Earnings reports",
      "Finance",
      "What did investors expect, and where did the numbers surprise them?",
    ],
    [
      "Market moves",
      "Markets",
      "Which piece of news changed the way people valued the business?",
    ],
    [
      "Stock crashes",
      "Equities",
      "What changed between yesterday’s close and today’s sell-off?",
    ],
    [
      "Financial news",
      "Business",
      "Who feels the impact of a change in policy first?",
    ],
  ].map(([title, category, angle]) => ({
    title,
    category,
    angle,
    description:
      "Trust My Stocks archive slot. The question illustrates my approach to this topic. Original published material is pending.",
    role: "Head of Content",
    href: study,
    slides: [],
  })),
  {
    title: "The accidental developer",
    category: "AI & Tech",
    description:
      "Follow an operations lead who turns a weekly spreadsheet ritual into a small app using AI.",
    angle: "What happens when anyone at work can build their own software?",
    role: "Concept and narrative",
    slides: [],
  },
  {
    title: "Inside a $50M bet",
    category: "Startups",
    description:
      "Work backwards from a funding headline. Estimate how many paying customers a startup would need to justify the investment, then test the assumptions.",
    angle: "What’s the business investors are betting on?",
    role: "Concept and editorial strategy",
    slides: [],
  },
];
