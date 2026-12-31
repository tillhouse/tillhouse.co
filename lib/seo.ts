import type { Metadata } from "next";

/** The site's main address. tillhouse.co redirects here. */
export const SITE_URL = "https://www.tillhouse.co";

interface PreviewImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

const HEADSHOT: PreviewImage = {
  url: "/images/headshots/Tillman-00654-Edit.jpg",
  width: 2048,
  height: 1537,
  alt: "Jeremy Tillman - NYC Product Executive",
};

/**
 * Title, description, canonical address and link preview for one page.
 * Pages that skip this get no canonical or preview, so use it on every page.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = HEADSHOT,
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: PreviewImage;
  /** Set for a post, as YYYY-MM-DD: its link preview is then an article. */
  publishedTime?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Tillhouse",
      locale: "en_US",
      ...(publishedTime ? { type: "article", publishedTime } : { type: "website" }),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
