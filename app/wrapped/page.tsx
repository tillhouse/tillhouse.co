import { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/Section";
import { ClosingBand } from "@/components/ClosingBand";
import { pageMetadata } from "@/lib/seo";

const VIDEO = "/images/projects/2026 Wrapped/wrapped-2026.mp4";
const POSTER = "/images/projects/2026 Wrapped/wrapped-2026-poster.jpg";
const SUMMARY =
  "My year in 60 seconds: joining Analog full-time, and a few things I made on the side.";

export const metadata: Metadata = pageMetadata({
  title: "2026 Wrapped | Jeremy Tillman",
  description: SUMMARY,
  path: "/wrapped",
  image: {
    url: POSTER,
    width: 1920,
    height: 1080,
    alt: "Opening frame of Jeremy Tillman’s 2026 Wrapped video",
  },
});

export default function WrappedPage() {
  return (
    <>
      <Section padding="page">
        <SectionHeader as="h1" title="2026 Wrapped" subtitle={SUMMARY} />

        <div className="max-w-5xl">
          <div className="relative w-full overflow-hidden rounded-lg bg-black aspect-video">
            <video
              className="absolute inset-0 h-full w-full"
              src={VIDEO}
              poster={POSTER}
              aria-label="2026 Wrapped video"
              controls
              playsInline
              preload="metadata"
            />
          </div>
          <p className="mt-6">
            <Link
              href="/wrapped/2025"
              className="text-accent font-medium hover:underline"
            >
              See 2025 Wrapped
            </Link>
          </p>
        </div>
      </Section>
      <ClosingBand />
    </>
  );
}
