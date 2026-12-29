import { site } from "@/data/projects";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(site && { sitemap: site + "/sitemap.xml" }),
  };
}
