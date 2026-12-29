import { Metadata } from "next";
import Image from "next/image";
import { Section, SectionHeader } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Get in touch | Jeremy Tillman",
  description: "Tell Jeremy Tillman what you're stuck on. A few lines is plenty.",
  path: "/contact",
});

const linkStyle = "inline-block py-0.5 text-accent hover:underline";

export default function ContactPage() {
  return (
    <Section padding="page">
      <div className="grid lg:grid-cols-[1fr_18rem] gap-12">
        <div className="max-w-xl">
          <SectionHeader
            as="h1"
            title="Get in touch"
            subtitle="Tell me what you're stuck on. A few lines is plenty, and I reply within two working days."
          />
          <ContactForm />
        </div>
        <aside aria-label="Other ways to reach me" className="lg:pt-6 text-gray-700">
          <Image
            src="/images/headshots/Tillman-00654-Edit - square crop.jpg"
            alt=""
            width={96}
            height={96}
            className="rounded-full object-cover"
          />
          <p className="mt-4">
            Jeremy Tillman
            <br />
            <span className="text-gray-600">
              Head of Product at Analog, former President of Ghostery
            </span>
          </p>
          <p className="mt-6 font-medium text-gray-900">Prefer email?</p>
          <p>
            <a href="mailto:jeremy@tillhouse.co" className={linkStyle}>
              jeremy@tillhouse.co
            </a>
          </p>
          <p className="mt-3">
            <a
              href="https://www.linkedin.com/in/jrtillman/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkStyle}
            >
              LinkedIn
            </a>
          </p>
        </aside>
      </div>
    </Section>
  );
}
