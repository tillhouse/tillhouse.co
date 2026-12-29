import { Metadata } from "next";
import Link from "next/link";
import { ReactNode } from "react";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/Button";
import { CheckList } from "@/components/CheckList";
import { ClosingBand } from "@/components/ClosingBand";
import { AskOnView } from "@/components/feedback/AskOnView";
import { TrackLinkClicks } from "@/components/feedback/TrackLinkClicks";
import { TrackOnView } from "@/components/feedback/TrackOnView";
import { services, type Service } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services | Jeremy Tillman",
  description:
    "Three ways to work with Jeremy Tillman: regular advice and coaching, small fixed-price builds, and product leadership. With prices.",
  path: "/services",
});

const notes: Partial<Record<Service["id"], ReactNode>> = {
  advise: (
    <>
      <p>Want less than that? A single one-hour call is $500.</p>
      <p>
        I coached founders and their teams at{" "}
        <Link href="/work/25madison" className="text-accent font-medium hover:underline">
          25madison
        </Link>
        , a New York venture studio, on testing ideas with customers before building them.
      </p>
    </>
  ),
  lead: <p>I can&apos;t always take this on, so ask about timing first.</p>,
};

export default function ServicesPage() {
  return (
    <>
      <TrackLinkClicks
        event="advise_contact_clicked"
        selector={'a[href^="/contact?interest=advise"]'}
      />

      <Section padding="page">
        <SectionHeader
          as="h1"
          title="Services"
          subtitle="Three ways to work with me."
          className="mb-10"
        />

        <TrackOnView
          event="services_list_viewed"
          options={{ threshold: 0 }}
          className="border-b border-gray-300"
        >
          {services.map((service) => (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-name`}
              className="scroll-mt-16 grid lg:grid-cols-[17rem_1fr] gap-x-12 gap-y-5 py-10 border-t border-gray-300"
            >
              <div>
                <h2 id={`${service.id}-name`} className="text-3xl font-bold text-accent">
                  {service.name}
                </h2>
                <p className="mt-3 text-xl font-semibold text-gray-900">{service.price}</p>
                <p className="text-gray-600">{service.terms}</p>
              </div>
              <div className="max-w-2xl">
                <p className="text-lg text-gray-900 mb-5">{service.intro}</p>
                <CheckList
                  items={service.items.map((item) =>
                    item.name ? (
                      <>
                        <strong>{item.name}:</strong> {item.text}
                      </>
                    ) : (
                      item.text
                    )
                  )}
                />
                {notes[service.id] && (
                  <div className="mt-5 space-y-2 text-gray-600">{notes[service.id]}</div>
                )}
                <Button href={service.button.href} variant="outline" className="mt-7">
                  {service.button.label}
                </Button>
              </div>
            </section>
          ))}
        </TrackOnView>

        {/* Asked once all three services and their prices have been seen. */}
        <AskOnView slug="services_undecided" options={{ threshold: 0 }} className="h-px">
          <span />
        </AskOnView>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="text-lg text-gray-700">Want my full background?</p>
          <Button href="/resume" variant="outline">
            See my resume
          </Button>
        </div>
      </Section>

      {/* id="contact" keeps old /services#contact links working. */}
      <ClosingBand
        id="contact"
        title="Not sure which one fits?"
        text="Tell me what you're stuck on and I'll say which one fits, or if none do."
        second={null}
      />
    </>
  );
}
