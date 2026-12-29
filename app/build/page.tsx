import { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/Button";
import { CheckList } from "@/components/CheckList";
import { ClosingBand } from "@/components/ClosingBand";
import { AskOnView } from "@/components/feedback/AskOnView";
import { TrackLinkClicks } from "@/components/feedback/TrackLinkClicks";
import { TrackOnView } from "@/components/feedback/TrackOnView";
import { afterBuild, everyBuild, notIncluded, packages, questions } from "@/data/build";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Build | Jeremy Tillman",
  description:
    "Working software in weeks, for a fixed price. Prototypes, first versions and team tools, scoped, designed and built by Jeremy Tillman.",
  path: "/build",
});

const linkStyle = "text-accent font-medium hover:underline";

export default function BuildPage() {
  return (
    <>
      <TrackLinkClicks
        event="build_contact_clicked"
        selector={'a[href^="/contact?interest=build"]'}
      />

      <Section padding="none" className="pt-28 pb-10 md:pt-32">
        <TrackOnView event="build_viewed" options={{ threshold: 0 }}>
          <nav aria-label="Breadcrumb" className="mb-3">
            <Link href="/services" className="inline-block py-0.5 text-gray-600 hover:text-accent">
              Services
            </Link>{" "}
            <span className="text-gray-500" aria-hidden="true">
              /
            </span>{" "}
            <span className="text-gray-900" aria-current="page">
              Build
            </span>
          </nav>
          <SectionHeader
            as="h1"
            title="Build"
            subtitle="Working software in weeks. We agree the scope and a fixed price after one call. I scope it, design it and build it myself."
            className="mb-4"
          />
          <p className="text-gray-700 max-w-2xl">
            Two I&apos;ve built:{" "}
            <Link href="/work/verdancy" className={linkStyle}>
              Verdancy
            </Link>
            , a user feedback tool made at Moonfoot Labs, and{" "}
            <Link href="/work/ship-it" className={linkStyle}>
              Ship It!
            </Link>
            , a browser game I made with Claude Code.
          </p>
        </TrackOnView>
      </Section>

      <Section padding="none" className="pb-14 md:pb-20">
        <h2 className="sr-only">Packages and prices</h2>
        <div className="grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-gray-300 border-y border-gray-300 lg:py-10">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col py-8 lg:py-0 lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <h3 className="text-2xl font-bold text-gray-900">{pkg.name}</h3>
              <p className="mt-1 text-gray-600 lg:min-h-[3rem]">{pkg.fit}</p>
              <p className="mt-4 text-2xl font-bold text-accent">{pkg.price}</p>
              <p className="text-gray-700">{pkg.time}</p>
              <div className="mt-5 mb-7 flex-1">
                <CheckList items={pkg.items} />
              </div>
              <Button href={`/contact?interest=build&package=${pkg.id}`} variant="outline">
                Ask about a {pkg.name}
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-10 max-w-3xl space-y-4 text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900">Price, payment and dates</h2>
          <p>You pay half to start and half at handoff.</p>
          <p>
            I take one build at a time, so we agree a start date along with the scope and
            price. The weeks count from that date, once I have what I need from you.
          </p>
          <p>
            If you decide on a First Version within 4 weeks of getting your Prototype, the
            $7,500 counts toward it.
          </p>
          <p>
            If something we agreed on breaks in the first two weeks after handoff, I fix it
            for free.
          </p>
        </div>

        {/* Asked once the packages, prices and terms have been seen. */}
        <AskOnView slug="build_package_fit" options={{ threshold: 0 }} className="h-px">
          <span />
        </AskOnView>
      </Section>

      <Section background="gray">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-5">Every build</h2>
            <CheckList items={everyBuild} />
            <Button href="/how-i-work" variant="outline" className="mt-7">
              See how I work
            </Button>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-5">Not included</h2>
            <CheckList items={notIncluded} mark="cross" />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader title="After the build" className="mb-6" />
        <div className="border-b border-gray-300 max-w-3xl">
          {afterBuild.map((option) => (
            <div
              key={option.name}
              className="grid sm:grid-cols-[1fr_auto] gap-x-8 gap-y-1 py-5 border-t border-gray-300"
            >
              <div>
                <h3 className="font-semibold text-gray-900">{option.name}</h3>
                <p className="text-gray-600">{option.text}</p>
              </div>
              <p className="font-semibold text-gray-900">{option.price}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="gray">
        <SectionHeader title="Common questions" className="mb-6" />
        <dl className="max-w-3xl space-y-6">
          {questions.map(({ q, a }) => (
            <div key={q}>
              <dt className="font-semibold text-gray-900">{q}</dt>
              <dd className="mt-1 text-gray-600">{a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <ClosingBand
        title="Have something in mind?"
        text="Send me a few lines about the problem and who has it."
        contactHref="/contact?interest=build"
        second={null}
      />
    </>
  );
}
