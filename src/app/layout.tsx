import localFont from "next/font/local";
import { site } from "@/data/projects";
import "./style.css";

const sans = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--sans",
});
const serif = localFont({
  src: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  style: "italic",
  variable: "--serif",
});
const title = "Gowtham K. — Content Strategist & Creative Thinker";
const description =
  "Explore the work, ideas, and creative process of Gowtham K., a content strategist specialising in finance media, storytelling, and audience growth.";
export const metadata = {
  title,
  description,
  ...(site && { metadataBase: new URL(site), alternates: { canonical: site } }),
  openGraph: { title, description, images: ["/share.png"] },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/share.png"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={sans.variable + " " + serif.variable}
    >
      <body>{children}</body>
    </html>
  );
}
