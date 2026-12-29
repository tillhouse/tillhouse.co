import { Metadata } from "next";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/Button";
import { ClosingBand } from "@/components/ClosingBand";
import { BuildLoop } from "@/components/how-i-work/BuildLoop";
import { StackDiagram } from "@/components/how-i-work/StackDiagram";
import { CommitChart, PricingLoop } from "@/components/how-i-work/SiteBuildHistory";
import {
  AiShareChart,
  ContributionHeatmap,
  GitHubStats,
} from "@/components/how-i-work/GitHubActivity";
import { TrackLinkClicks } from "@/components/feedback/TrackLinkClicks";
import { TrackOnView } from "@/components/feedback/TrackOnView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How I work | Jeremy Tillman",
  description:
    "From first interview to working software in four steps, using AI coding tools: the process, the stack and a year of commits.",
  path: "/how-i-work",
});

const principles = [
  {
    title: "Make decisions easy for the team",
    text: "My job is to make the goal clear, clear the way and let good people work.",
  },
  {
    title: "Use AI, and keep the judgment",
    text: "AI tools make me faster. They don't decide what's worth building.",
  },
];

export default function HowIWorkPage() {
  return (
    <>
      <TrackLinkClicks event="how_i_work_services_clicked" selector="#intro a" />

      <Section padding="none" className="pt-28 pb-10 md:pt-32 md:pb-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <TrackOnView event="how_i_work_viewed" id="intro" options={{ threshold: 0 }}>
            <p className="mb-3 text-lg font-medium text-accent">How I work</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              I don&apos;t stop at specs.
              <br />I ship.
            </h1>
            <p className="mt-5 text-lg text-gray-600">
              I take an idea from first interview to working software in four steps, using AI
              coding tools. I like small scopes, early users and finishing things.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/build">See build packages</Button>
              <Button href="/services#advise" variant="outline">
                Get advice
              </Button>
            </div>
          </TrackOnView>
          <GitHubStats />
        </div>
      </Section>

      <Section background="gray" padding="md">
        <SectionHeader
          title="From idea to production"
          subtitle="The same four-step loop runs whether I'm testing a weekend idea or shipping to paying customers."
        />
        <BuildLoop />
      </Section>

      <Section padding="md">
        <SectionHeader
          title="One real loop"
          subtitle="How this site's Services page got its prices, in October 2026."
        />
        <PricingLoop />
      </Section>

      <Section background="gray" padding="md">
        <SectionHeader title="Two things that don't change" className="mb-6" />
        <dl className="grid md:grid-cols-2 gap-x-12 gap-y-6">
          {principles.map((item) => (
            <div key={item.title}>
              <dt className="text-lg font-semibold text-gray-900">{item.title}</dt>
              <dd className="mt-1 text-gray-600">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <SectionHeader
          title="A product leader who ships"
          subtitle="This is my commit history across work and side projects over the last year, most of it written with AI coding agents."
        />
        <div className="space-y-8">
          <ContributionHeatmap />
          <AiShareChart />
        </div>
      </Section>

      <Section background="gray">
        <SectionHeader
          title="The stack"
          subtitle="What I reach for at each layer, from a disposable prototype to a production app real users rely on."
        />
        <StackDiagram />
      </Section>

      <Section>
        <SectionHeader
          title="This site works the same way"
          subtitle="tillhouse.co was built with Cursor and Claude Code, and it uses Verdancy to ask visitors what's missing. Here's what that looks like in practice."
        />
        <div className="max-w-3xl">
          <CommitChart />
        </div>
        <a
          href="https://github.com/tillhouse/tillhouse.co"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block py-0.5 text-accent font-medium hover:underline"
        >
          See the source on GitHub
        </a>
      </Section>

      <ClosingBand />
    </>
  );
}
