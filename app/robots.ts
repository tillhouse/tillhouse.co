import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// /shipit/stats isn't blocked here: it's marked noindex, and search engines
// have to be able to fetch a page to see that.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
