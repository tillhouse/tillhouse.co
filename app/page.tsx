import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/Button";
import { ClosingBand } from "@/components/ClosingBand";
import { LatestWriting } from "@/components/LatestWriting";
import { ProductCard } from "@/components/ProductCard";
import { HeadshotImage } from "@/components/HeadshotImage";
import { commitTotals } from "@/components/how-i-work/GitHubActivity";
import { AskAfterDelay } from "@/components/feedback/AskAfterDelay";
import { TrackLinkClicks } from "@/components/feedback/TrackLinkClicks";
import { TrackOnView } from "@/components/feedback/TrackOnView";
import { productCards } from "@/data/productCards";
import { pageMetadata } from "@/lib/seo";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Jeremy Tillman | Product executive who also builds",
  description:
    "Head of Product at Analog and former President of Ghostery. I advise founders and product leaders, and I build first versions of new products myself.",
  path: "/",
});

const logos = [
  { name: "Analog", logo: "/images/logos/analog.png", url: "https://goanalog.com" },
  { name: "Ghostery", logo: "/images/logos/ghostery.svg", url: "https://www.ghostery.com" },
  { name: "Pavilion", logo: "/images/logos/pavilion.png", url: "https://www.joinpavilion.com" },
  { name: "25madison", logo: "/images/logos/25madison.svg", url: "https://www.25madison.com" },
  {
    name: "Moonfoot Labs",
    logo: "/images/logos/moonfoot.svg",
    url: "https://moonfoot.co",
    // Its lettering is small, so it needs more height to match the others.
    size: "h-10 max-w-[11rem]",
  },
];

const services = [
  {
    name: "Advise",
    href: "/services#advise",
    description:
      "A regular call with someone who has made these decisions before. For founders, and for product leaders who want one-on-one coaching.",
    label: "Get advice",
  },
  {
    name: "Build",
    href: "/build",
    description: "A working prototype, first version or team tool, for a fixed price.",
    label: "See build packages",
  },
  {
    name: "Lead",
    href: "/services#lead",
    description: "I join your leadership team and run product. By request.",
    label: "See leadership",
  },
];

const steps = [
  { title: "Frame the job", text: "Who is it for, and what are they trying to get done?" },
  { title: "Prototype to learn", text: "A rough version, in front of real users early." },
  { title: "Build for real", text: "Production code, written with AI coding tools." },
  { title: "Close the loop", text: "What users say decides the next change." },
];

export default function Home() {
  return (
    <>
      <AskAfterDelay slug="home_help_wanted" ms={12000} />
      <TrackLinkClicks
        event="home_services_clicked"
        selector={'a[href^="/services"], a[href="/build"]'}
      />
      <TrackLinkClicks event="home_build_clicked" selector={'a[href="/build"]'} />
      <TrackLinkClicks event="try_ship_it_clicked" selector={'a[href="/shipit"]'} />
      <TrackLinkClicks
        event="try_authmonster_clicked"
        selector={'a[href="https://authmonster.app"]'}
      />

      <Section padding="none" className="pt-28 pb-14 md:pt-32 md:pb-20 lg:pt-36">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <TrackOnView event="home_viewed" options={{ threshold: 0 }}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight md:leading-tight lg:leading-tight">
              I run product.
              <br />I also build it.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-600">
              I&apos;m Jeremy Tillman, Head of Product at Analog and former President of
              Ghostery. I advise founders and product leaders, and I build first versions of
              new products myself.
            </p>
            <p className="mt-3 text-lg md:text-xl text-gray-600">
              You get the software, not just the slides.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/services">See services</Button>
              <Button href="/work" variant="outline">
                See my work
              </Button>
            </div>
          </TrackOnView>
          <div className="relative h-72 md:h-[26rem] rounded-lg overflow-hidden">
            <HeadshotImage
              src="/images/headshots/Tillman-00654-Edit.jpg"
              eightBitSrc="/images/headshots/Tillman-00654-Edit-8bit.png"
              alt="Jeremy Tillman"
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      </Section>

      <Section padding="none" className="pb-14">
        <p className="text-gray-600 text-center">Where I&apos;ve led and built product</p>
        <ul className="mt-4 flex flex-wrap items-center justify-center lg:justify-between gap-x-10 gap-y-3">
          {logos.map((company) => (
            <li key={company.name}>
              <a
                href={company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[2.75rem] items-center rounded"
              >
                {/* brightness-0 turns every logo into a flat silhouette, so the row reads as one set. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={company.logo}
                  alt={`${company.name} (opens in a new tab)`}
                  className={`${
                    company.size ?? "h-8 max-w-[10rem]"
                  } w-auto object-contain brightness-0 opacity-60 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity`}
                />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section background="gray">
        <SectionHeader
          title="Need a second opinion, or a first version?"
          subtitle="I do both, and I lead product teams too."
        />
        <div className="border-b border-gray-300">
          {services.map((service) => (
            <Link
              key={service.name}
              href={service.href}
              className="group grid md:grid-cols-[10rem_1fr_auto] gap-x-8 gap-y-1 items-baseline py-6 border-t border-gray-300 hover:border-accent"
            >
              <h3 className="text-2xl font-bold text-accent">{service.name}</h3>
              <p className="text-lg text-gray-700">{service.description}</p>
              <span className="mt-1 inline-flex items-center text-accent font-medium group-hover:underline">
                {service.label}
                <ArrowRight size={18} className="ml-1 flex-shrink-0" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          title="Try what I've built"
          subtitle="Three products you can use today. See if they give you any ideas."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.keys(productCards).map((slug) => (
            <ProductCard key={slug} slug={slug} />
          ))}
        </div>
        <div className="mt-8">
          <Button href="/work" variant="outline">
            See my work
          </Button>
        </div>
      </Section>

      <Section background="gray">
        <SectionHeader
          title="How I work"
          subtitle="The same four steps, for a weekend idea or a paying customer."
        />
        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-accent pt-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {i + 1}. {step.title}
              </h3>
              <p className="mt-1 text-gray-600">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 md:flex items-center justify-between gap-8">
          <p className="text-lg text-gray-700">
            <strong className="text-gray-900">{commitTotals.commits} commits</strong> in the
            last 12 months, at least {commitTotals.aiShare}% of them co-authored with Claude
            Code.
          </p>
          <Button href="/how-i-work" variant="outline" className="mt-5 md:mt-0 flex-shrink-0">
            See how I work
          </Button>
        </div>
      </Section>

      <LatestWriting title="Latest writing" />

      <ClosingBand />
    </>
  );
}
