import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/Section";
import { ClosingBand } from "@/components/ClosingBand";
import { ProjectCard } from "@/components/ProjectCard";
import { AskOnView } from "@/components/feedback/AskOnView";
import { experiments, mainWork, workCard } from "@/data/work";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work | Jeremy Tillman",
  description:
    "Products Jeremy Tillman has led, built or both: Analog, Verdancy, AuthMonster, Ghostery, Pavilion and more.",
  path: "/work",
});

const linkStyle = "inline-block py-0.5 text-accent font-medium hover:underline";

export default function WorkPage() {
  return (
    <>
      <Section padding="page">
        <SectionHeader
          as="h1"
          title="Work"
          subtitle="Products I've led, built or both."
          className="mb-10"
        />
        <AskOnView
          slug="work_intent"
          // The grid is taller than a screen (several screens on phones), so
          // the default 50% threshold is rarely or never reached.
          options={{ threshold: 0 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {mainWork.map(({ slug }) => (
            <ProjectCard key={slug} as="h2" {...workCard(slug)} />
          ))}
        </AskOnView>
      </Section>

      <Section background="gray">
        <SectionHeader
          title="Experiments"
          subtitle="Small builds to test an idea. Not all of them became products, which is the point."
        />
        <ul className="border-b border-gray-300">
          {experiments.map((item) => (
            <li
              key={item.title}
              className="flex gap-5 items-center py-5 border-t border-gray-300"
            >
              <div className="relative w-24 h-16 flex-shrink-0 rounded overflow-hidden">
                <Image src={item.image} alt="" fill sizes="6rem" className="object-cover" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
                {item.link &&
                  (item.link.href.startsWith("/") ? (
                    <Link href={item.link.href} className={linkStyle}>
                      {item.link.label}
                    </Link>
                  ) : (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.link.label}: ${item.title} (opens in a new tab)`}
                      className={linkStyle}
                    >
                      {item.link.label}
                    </a>
                  ))}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingBand />
    </>
  );
}
