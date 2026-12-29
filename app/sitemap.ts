import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { hasCaseStudy } from "@/lib/caseStudies";
import { SITE_URL } from "@/lib/seo";

const pages = [
  "/",
  "/work",
  "/services",
  "/build",
  "/how-i-work",
  "/about",
  "/resume",
  "/contact",
  "/shipit",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Projects without a written case study only show placeholder text.
  const caseStudies = projects
    .filter((project) => hasCaseStudy(project.slug))
    .map((project) => `/work/${project.slug}`);

  return [...pages, ...caseStudies].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
