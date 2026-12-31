// The rules for posts. No imports, so `npm test` can read this file directly.

export interface Post {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  summary: string;
  /** Optional 1200x630 link preview, as a path under public/. */
  image?: string;
}

/** Home, About and the footer link to Writing once there are this many posts. */
export const WRITING_LINKS_FROM = 3;

export function showWritingLinks(posts: unknown[]): boolean {
  return posts.length >= WRITING_LINKS_FROM;
}

export function newestFirst<T extends { date: string }>(posts: T[]): T[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function readingMinutes(markdown: string): number {
  const words = markdown.split(/\s+/).filter((word) => new RegExp("[\\p{L}\\p{N}]", "u").test(word));
  return Math.max(1, Math.ceil(words.length / 200));
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
