import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClosingBand } from "@/components/ClosingBand";
import { Section, SectionHeader } from "@/components/Section";
import { WritingRows } from "@/components/WritingRows";
import { posts } from "@/data/writing";
import { pageMetadata } from "@/lib/seo";

const subtitle =
  "What I've learned running product and building it, at more length than LinkedIn allows.";

export const metadata: Metadata = pageMetadata({
  title: "Writing | Jeremy Tillman",
  description: subtitle,
  path: "/writing",
});

export default function WritingPage() {
  if (posts.length === 0) notFound();

  return (
    <>
      <Section padding="page">
        <SectionHeader as="h1" title="Writing" subtitle={subtitle} />
        <WritingRows posts={posts} summaries as="h2" />
      </Section>
      <ClosingBand />
    </>
  );
}
