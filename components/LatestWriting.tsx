import { Button } from "@/components/Button";
import { Section, SectionHeader } from "@/components/Section";
import { WritingRows } from "@/components/WritingRows";
import { posts } from "@/data/writing";
import { showWritingLinks } from "@/lib/writing";

/** The three newest posts, on Home and About. Nothing until there are three. */
export function LatestWriting({
  title,
  background,
}: {
  title: string;
  background?: "white" | "gray";
}) {
  if (!showWritingLinks(posts)) return null;

  return (
    <Section background={background}>
      <SectionHeader title={title} />
      <WritingRows posts={posts.slice(0, 3)} />
      <div className="mt-8">
        <Button href="/writing" variant="outline">
          See all writing
        </Button>
      </div>
    </Section>
  );
}
