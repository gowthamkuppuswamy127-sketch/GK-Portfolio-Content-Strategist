// Add verified links here. Leave unset fields empty.
export const email: string =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "gowthamkuppuswamy127@gmail.com";
export const phone = "+91 80736 49779";
export const profiles = {
  LinkedIn: "https://www.linkedin.com/in/gowtham-kuppuswamy-8a0039289/",
};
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
export const study = "#work";
export type Project = {
  title: string;
  category: string;
  description: string;
  angle: string;
  role: string;
  href?: string;
  slides: { src: string; alt: string }[];
};
function snapshot(name: string, alt: string) {
  return { src: "/images/tms/" + name + ".webp", alt };
}

export const milestones = [
  { count: 274, note: "Where I joined", width: 589, height: 1280 },
  { count: 290, note: "10K to go…", width: 1280, height: 921 },
  { count: 300, note: "We hit 300K!", width: 604, height: 1280 },
  { count: 320, note: "46K since I joined", width: 576, height: 1280 },
].map((item) => ({ ...item, src: "/images/tms/" + item.count + "k.jpg" }));
export const dashboard = "/images/tms/account.webp";
const production = "Research, writing, design and publishing by me";
export const projects: Project[] = [
  {
    title: "Beyond Meat",
    category: "Carousel",
    href: study,
    description:
      "I turned a share price decline into a question readers could put a dollar figure on. What would be left of $10,000 invested in Beyond Meat in 2021? At the time of the post, the answer was $41.",
    role: production,
    angle:
      "The carousel recorded 720,052 views, 18,323 interactions and 231 follows.",
    slides: [
      snapshot(
        "cover",
        "Beyond Meat investment carousel cover from the post preview",
      ),
      snapshot(
        "beyond",
        "Post dashboard showing 720,052 views, 454,645 reach, 18,323 interactions and 231 follows",
      ),
    ],
  },
  {
    title: "Oil reserves",
    category: "Market news",
    href: study,
    description:
      "I led with the estimated dollar value of the oil reserves to give readers a sense of the scale of the story.",
    role: production,
    angle:
      "The post recorded 1,208,794 views and 38,867 interactions, including 14K shares.",
    slides: [
      snapshot(
        "post",
        "Instagram insights for the oil reserves post with 1,208,794 views and 38,867 interactions",
      ),
    ],
  },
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
