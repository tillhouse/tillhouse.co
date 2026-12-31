import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { posts } from "@/data/writing";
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

  // /writing is a 404 until there's a post.
  const writing = posts.length
    ? ["/writing", ...posts.map((post) => `/writing/${post.slug}`)]
    : [];

  return [...pages, ...caseStudies, ...writing].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
