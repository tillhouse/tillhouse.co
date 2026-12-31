import { Metadata } from "next";
import Image from "next/image";
import { Section, SectionHeader } from "@/components/Section";
import { ClosingBand } from "@/components/ClosingBand";
import { pageMetadata } from "@/lib/seo";

const COVER = "/images/projects/2025 Wrapped/2025 Wrapped.png";
const SUMMARY =
  "A visual recap of my 2025: highlights, milestones, and the work behind the scenes.";

export const metadata: Metadata = pageMetadata({
  title: "2025 Wrapped | Jeremy Tillman",
  description: SUMMARY,
  path: "/wrapped/2025",
  image: { url: COVER, width: 1536, height: 1024, alt: "2025 Wrapped cover" },
});

// Linked rather than embedded: the Gamma embed came up blank on the site.
export default function Wrapped2025Page() {
  return (
    <>
      <Section padding="page">
        <SectionHeader as="h1" title="2025 Wrapped" subtitle={SUMMARY} />

        <a
          href="https://gamma.app/embed/22nietzxsh9t1cc"
          target="_blank"
          rel="noopener noreferrer"
          className="group block max-w-3xl"
        >
          <Image
            src={COVER}
            alt=""
            width={1536}
            height={1024}
            sizes="(min-width: 816px) 48rem, 100vw"
            className="h-auto w-full rounded-lg"
            priority
          />
          <span className="mt-6 inline-block text-accent font-medium group-hover:underline">
            Open the 2025 recap
            <span className="sr-only"> on Gamma (opens in a new tab)</span>
          </span>
        </a>
      </Section>
      <ClosingBand />
    </>
  );
}
