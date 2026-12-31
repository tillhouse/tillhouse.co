import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate, type Post } from "@/lib/writing";

/** Posts as ruled rows. Each row is one link. */
export function WritingRows({
  posts,
  summaries = false,
  as: Heading = "h3",
}: {
  posts: Post[];
  summaries?: boolean;
  as?: "h2" | "h3";
}) {
  return (
    <ul className="border-b border-gray-300">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/writing/${post.slug}`}
            className="group grid md:grid-cols-[11rem_1fr_auto] gap-x-8 gap-y-1 items-baseline py-6 border-t border-gray-300 hover:border-accent"
          >
            <span className="text-gray-600">{formatDate(post.date)}</span>
            <span>
              <Heading className="text-xl font-semibold text-gray-900 group-hover:text-accent">
                {post.title}
              </Heading>
              {summaries && <span className="block mt-1 text-gray-600">{post.summary}</span>}
            </span>
            <span className="inline-flex items-center text-accent font-medium group-hover:underline">
              Read
              <ArrowRight size={18} className="ml-1 flex-shrink-0" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
