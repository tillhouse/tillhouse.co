import { Metadata } from "next";
import { Section, SectionHeader } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";
import { AskOnView } from "@/components/feedback/AskOnView";
import { TrackOnView } from "@/components/feedback/TrackOnView";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services | Jeremy Tillman | NYC Product Leadership",
  description:
    "NYC-based product advisory, Rapid Builds, and fractional, interim, and full-time product leadership for founders and startups.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Section className="pt-32">
        <SectionHeader
          as="h1"
          title="Services"
          subtitle="NYC-based product leadership and hands-on builds for founders in New York City, Manhattan, and beyond."
          className="!mb-4"
        />
        <div className="mb-12">
          <a href="#contact" className="font-medium text-accent underline underline-offset-4">
            Get in touch
          </a>
        </div>

        <TrackOnView event="services_list_viewed">
          <AskOnView slug="services_missing" className="space-y-6">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </AskOnView>
        </TrackOnView>
        {/* Asked once the prices have been seen, before the contact form. */}
        <AskOnView slug="pricing_clarity" options={{ threshold: 0 }} className="h-px">
          {null}
        </AskOnView>
      </Section>

      {/* Contact Section */}
      <Section background="gray" id="contact" className="scroll-mt-20">
        <div className="max-w-2xl mx-auto">
          <SectionHeader
            title="Let's Talk"
            subtitle="Send a message and I'll get back to you."
            centered
          />
          <ContactForm
            askInterest
            viewedEvent="contact_form_viewed"
            submittedEvent="contact_submitted"
          />
        </div>
      </Section>
    </>
  );
}

