import { site } from "@/data/projects";
export default function sitemap() {
  return site ? [{ url: site }] : [];
}
