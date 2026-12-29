import { Metadata } from "next";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/Button";
import { ClosingBand } from "@/components/ClosingBand";
import { InteractiveResume } from "@/components/InteractiveResume";
import { TrackLinkClicks } from "@/components/feedback/TrackLinkClicks";
import { TrackOnView } from "@/components/feedback/TrackOnView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Resume | Jeremy Tillman",
  description:
    "Jeremy Tillman’s resume: Head of Product at Analog, co-founder of Moonfoot Labs and former President of Ghostery.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <>
      <TrackLinkClicks
        event="resume_services_clicked"
        selector='[data-closing-band] a[href^="/services"]'
      />
      <Section padding="page">
        <TrackOnView event="resume_viewed" options={{ threshold: 0 }}>
          <SectionHeader
            as="h1"
            title="Resume"
            subtitle="My full record. You can also ask it questions in the interactive version."
          />
        </TrackOnView>

        <div className="flex flex-wrap gap-4 mb-8">
          <Button href="https://claude.ai/artifact/4yLExh6NJUfxW7nxQGhLik" external>
            Open the interactive resume
          </Button>
          <Button href="/resume.pdf" external variant="outline">
            Download the PDF
          </Button>
        </div>

        <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          <InteractiveResume />
        </div>
      </Section>

      <ClosingBand />
    </>
  );
}
