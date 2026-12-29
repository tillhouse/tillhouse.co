import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/Button";
import { ProjectCard } from "@/components/ProjectCard";
import { HeadshotImage } from "@/components/HeadshotImage";
import { AskAfterDelay } from "@/components/feedback/AskAfterDelay";
import { AskOnExitIntent } from "@/components/feedback/AskOnExitIntent";
import { AskFollowUp } from "@/components/feedback/AskFollowUp";
import { TrackLinkClicks } from "@/components/feedback/TrackLinkClicks";
import { TrackOnView } from "@/components/feedback/TrackOnView";
import { featuredProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import { Users, MessageSquare, Hammer, ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Jeremy Tillman | NYC Product Executive & AI-Native Leadership",
  description:
    "NYC-based product executive helping founders and teams decide what to build, then get it built. Advisory, fractional leadership and Rapid Builds.",
  path: "/",
});

const services = [
  {
    icon: MessageSquare,
    title: "Advisory",
    description: "A senior sounding board for product and AI decisions.",
    price: "From $2,500/month",
    href: "/services",
  },
  {
    icon: Hammer,
    title: "Rapid Builds",
    description: "Working software in weeks, for founders and teams.",
    price: "From $7,500",
    href: "/builds",
  },
  {
    icon: Users,
    title: "Fractional Leadership",
    description: "Embedded product leadership without a full-time hire.",
    price: "From $15,000/month",
    href: "/services",
  },
];

const logos = [
  { name: "Analog", logo: "/images/logos/analog.png" },
  { name: "Ghostery", logo: "/images/logos/ghostery.svg" },
  { name: "Pavilion", logo: "/images/logos/pavilion.png" },
  { name: "25madison", logo: "/images/logos/25madison.svg" },
  { name: "Moonfoot Labs", logo: "/images/logos/moonfoot.svg" },
];

export default function Home() {
  return (
    <>
      <AskAfterDelay slug="homepage_problem" ms={12000} />
      <AskFollowUp
        after="homepage_problem"
        ask="problem_attempts"
        skipChoices={["Nothing pressing right now"]}
      />
      <AskOnExitIntent slug="homepage_exit" />
      <TrackLinkClicks event="home_services_clicked" selector='a[href^="/services"]' />
      <TrackLinkClicks event="home_builds_clicked" selector='a[href="/builds"]' />

      {/* Hero Section */}
      <Section padding="xl" className="pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <TrackOnView event="home_viewed" options={{ threshold: 0 }} className="max-w-xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-balance">
              Decide what to build. Then get it built.
            </h1>
            <p className="mt-6 text-xl text-gray-600">
              I&apos;m an AI-native product executive: Head of Product at
              Analog, co-founder of Moonfoot Labs and former President of
              Ghostery. I help founders and teams through advisory, fractional
              leadership and Rapid Builds: working software in weeks.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button href="/builds" size="lg">
                See Rapid Builds
                <ArrowRight size={20} className="ml-2" />
              </Button>
              <Button href="/services#contact" variant="outline" size="lg">
                Work with me
              </Button>
            </div>
          </TrackOnView>
          <div className="relative h-72 sm:h-80 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <HeadshotImage
              src="/images/headshots/Tillman-00654-Edit.jpg"
              eightBitSrc="/images/headshots/Tillman-00654-Edit-8bit.png"
              alt="Jeremy Tillman"
              priority
            />
          </div>
        </div>
      </Section>

      {/* What I Do Section */}
      <Section background="gray">
        <SectionHeader
          title="What I Do"
          subtitle="I help startups and growing tech companies turn ideas into shipped products and scalable platforms. My work spans early validation, hands-on execution, and executive-level ownership across product, engineering, design, and growth."
          centered
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                href={service.href}
                className="group flex flex-col bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md hover:border-primary-200 transition"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-accent/10 rounded-lg">
                  <Icon size={24} className="text-accent" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 mb-4 text-gray-600">{service.description}</p>
                <p className="mt-auto flex items-center justify-between text-sm font-medium text-gray-900">
                  {service.price}
                  <ArrowRight size={18} className="text-accent" aria-hidden="true" />
                </p>
              </Link>
            );
          })}
        </div>
        <p className="mt-8 text-center text-sm text-gray-600">
          Hiring a full-time product leader?{" "}
          <Link href="/services" className="text-accent font-medium hover:underline">
            See Services
          </Link>
          .
        </p>
      </Section>

      {/* Proof Signals - Logo Strip */}
      <Section padding="md">
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8">
          I&apos;ve led and shipped products across consumer, B2B, and platform
          businesses — from early-stage startups to scaled products used by millions.
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {logos.map((company) => (
            // brightness-0 turns every logo (color or white) into a flat
            // silhouette so the strip reads as one gray set, like the old text
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={company.name}
              src={company.logo}
              alt={company.name}
              className="h-7 md:h-8 w-auto brightness-0 opacity-40 hover:opacity-60 transition-opacity"
            />
          ))}
        </div>
      </Section>

      {/* Featured Work Section */}
      <Section>
        <SectionHeader
          title="Featured Work"
          subtitle="A selection of products I've helped build and ship"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/work" variant="outline">
            View all work
            <ArrowRight size={18} className="ml-2" />
          </Button>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="accent" className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Let&apos;s build something great
        </h2>
        <p className="mt-4 text-xl text-white/80 max-w-2xl mx-auto">
          If you&apos;re building a product and want an experienced, hands-on
          partner to help you move faster and make better decisions, let&apos;s talk.
        </p>
        <div className="mt-8">
          <Button
            href="/services#contact"
            variant="secondary"
            size="lg"
            className="bg-white text-accent hover:bg-gray-100"
          >
            Get in touch
            <ArrowRight size={20} className="ml-2" />
          </Button>
        </div>
      </Section>
    </>
  );
}

