import { newestFirst, type Post } from "@/lib/writing";

/**
 * The published posts. Each needs its words in content/writing/<slug>.md, and
 * only the ones listed here are published.
 */
const listed: Post[] = [];

export const posts = newestFirst(listed);
