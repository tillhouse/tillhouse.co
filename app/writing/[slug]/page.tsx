import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown, { type Components } from "react-markdown";
import { ArrowLeft } from "lucide-react";
import { ClosingBand } from "@/components/ClosingBand";
import { Section, SectionHeader } from "@/components/Section";
import { WritingRows } from "@/components/WritingRows";
import { posts } from "@/data/writing";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { formatDate, readingMinutes } from "@/lib/writing";
import { getPostContent } from "@/lib/writingContent";

// The post's title is the page's h1, so a "#" heading in the words is an h2.
const postComponents: Components = {
  h1: ({ children }) => <h2>{children}</h2>,
};

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Post Not Found | Jeremy Tillman" };

  return pageMetadata({
    title: `${post.title} | Writing | Jeremy Tillman`,
    description: post.summary,
    path: `/writing/${post.slug}`,
    image: post.image ? { url: post.image, width: 1200, height: 630, alt: post.title } : undefined,
    publishedTime: post.date,
  });
}

export default function PostPage({ params }: Props) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const content = getPostContent(post.slug);
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url: `${SITE_URL}/writing/${post.slug}`,
    ...(post.image && { image: `${SITE_URL}${post.image}` }),
    author: { "@type": "Person", name: "Jeremy Tillman", url: `${SITE_URL}/about` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Section padding="page">
        <article className="max-w-3xl">
          <Link
            href="/writing"
            className="inline-flex items-center text-gray-600 hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft size={18} className="mr-2" aria-hidden="true" />
            All writing
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-balance break-words">
            {post.title}
          </h1>
          <div className="mt-6 flex items-center gap-4">
            <Image
              src="/images/headshots/Tillman-00654-Edit - square crop.jpg"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 flex-shrink-0 rounded-full object-cover"
            />
            <p className="text-gray-600">
              <Link
                href="/about"
                className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:text-accent"
              >
                Jeremy Tillman
              </Link>
              <br />
              Head of Product at Analog. Also advises founders and builds first versions.
            </p>
          </div>
          <p className="mt-4 text-gray-600">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingMinutes(content)} min
            read
          </p>
          <div className="mt-10 max-w-none break-words prose prose-gray prose-lg prose-headings:text-gray-900 prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-gray-700 prose-li:text-gray-700">
            <ReactMarkdown components={postComponents}>{content}</ReactMarkdown>
          </div>
        </article>
      </Section>

      {more.length > 0 && (
        <Section background="gray">
          <SectionHeader title="More writing" />
          <WritingRows posts={more} />
        </Section>
      )}

      <ClosingBand
        title="Want a second opinion on your product?"
        contactHref="/contact?interest=advise"
      />
    </>
  );
}
