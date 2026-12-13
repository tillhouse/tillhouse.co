import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Ship It! isn't blocked here: middleware.ts marks it noindex, and search
// engines have to be able to fetch a page to see that.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
