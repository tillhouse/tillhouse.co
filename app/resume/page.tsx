import { Metadata } from "next";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/Button";
import { ClosingBand } from "@/components/ClosingBand";
import { InteractiveResume } from "@/components/InteractiveResume";
import { AskOnView } from "@/components/feedback/AskOnView";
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
      <TrackLinkClicks event="resume_pdf_opened" selector='a[href="/resume.pdf"]' />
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

        <AskOnView
          slug="resume_visitor_intent"
          // The resume is several screens tall, so the default 50% threshold
          // is never reached. Fire as soon as any of it is on screen.
          options={{ threshold: 0 }}
          className="border border-gray-200 rounded-xl overflow-hidden shadow-sm"
        >
          <InteractiveResume />
        </AskOnView>
      </Section>

      <ClosingBand />
    </>
  );
}
