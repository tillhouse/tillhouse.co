import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/Button";
import { BuildLoop } from "@/components/ai-lab/BuildLoop";
import { TrackLinkClicks } from "@/components/feedback/TrackLinkClicks";
import { TrackOnView } from "@/components/feedback/TrackOnView";
import {
  BUILDS_CONTACT_HREF,
  buildFaqs,
  buildPackages,
  buildProof,
  buildSteps,
} from "@/data/builds";
import { pageMetadata } from "@/lib/seo";
import { ArrowRight, ArrowUpRight, Check, Lightbulb, Users, X } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Rapid Builds | Prototypes and custom software in weeks | Jeremy Tillman",
  description:
    "Pilot apps, prototypes and custom tools for founders and teams, built by a product executive with AI coding tools. Fixed price, from $7,500.",
  path: "/builds",
});

const audiences = [
  {
    icon: Lightbulb,
    title: "Have an idea to test?",
    description:
      "I take one customer problem from idea to a hosted web app your first customers can use, with feedback built in so you learn what to build next.",
  },
  {
    icon: Users,
    title: "Need a tool nobody sells?",
    description:
      "I build software for your team alone, around your data and your workflow. I take on a few of these, so tell me about yours first.",
  },
];

const youGet = [
  "You own the code and the accounts. I build on Next.js, Supabase and Vercel.",
  "Web apps that work well on phones.",
  "Built for your first users, with one core workflow done well.",
];

const thisIsnt = [
  "Native iOS or Android apps.",
  "Built for scale. There's no uptime guarantee or on-call support. If you need a production-grade product and a team, I'll point you to the right one.",
  "For products that hold health records, move money or need compliance sign-off.",
];

export default function BuildsPage() {
  return (
    <>
      <TrackLinkClicks
        event="builds_contact_clicked"
        selector={`a[href="${BUILDS_CONTACT_HREF}"]`}
      />

      {/* Hero */}
      <Section className="pt-32">
        <TrackOnView event="builds_viewed" options={{ threshold: 0 }} className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Rapid Builds
          </h1>
          <p className="mt-6 text-xl text-gray-600">
            Working software in weeks. Pilot apps, prototypes and custom tools
            for founders and teams who&apos;d rather not build it themselves.
          </p>
          <div className="mt-8">
            <Button href={BUILDS_CONTACT_HREF} size="lg">
              Tell me what you want to build
              <ArrowRight size={20} className="ml-2 shrink-0" />
            </Button>
            <p className="mt-4 text-sm text-gray-500">I take on one build at a time.</p>
          </div>
        </TrackOnView>
      </Section>

      {/* Who it's for */}
      <Section background="gray">
        <SectionHeader title="Who it's for" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {audiences.map(({ icon: Icon, title, description }) => (
            <div key={title} className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="w-12 h-12 flex items-center justify-center bg-accent/10 rounded-lg">
                <Icon size={24} className="text-accent" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">{title}</h3>
              <p className="mt-2 text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Packages */}
      <Section id="packages" className="scroll-mt-16">
        <SectionHeader
          title="Packages and pricing"
          subtitle="Small scope, agreed up front, so it ships."
        />
        <TrackOnView event="builds_packages_viewed" options={{ threshold: 0.2 }}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {buildPackages.map((pkg) => (
              <div
                key={pkg.title}
                className={`flex flex-col rounded-lg p-6 bg-white ${
                  pkg.featured
                    ? "border-2 border-accent shadow-lg"
                    : "border border-gray-200"
                }`}
              >
                <h3 className="text-xl font-semibold text-gray-900">{pkg.title}</h3>
                <p className="mt-1 text-sm text-gray-600 lg:min-h-[2.5rem]">{pkg.audience}</p>
                <p className="mt-4 text-3xl font-bold text-gray-900">{pkg.price}</p>
                <p className="mt-1 text-sm font-medium text-accent">{pkg.timeline}</p>
                <ul className="mt-6 mb-8 space-y-2">
                  {pkg.included.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-gray-600">
                      <Check
                        size={18}
                        className="mt-1 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  href={BUILDS_CONTACT_HREF}
                  variant={pkg.featured ? "primary" : "outline"}
                  className="mt-auto w-full text-center"
                >
                  {pkg.cta}
                </Button>
              </div>
            ))}
          </div>
        </TrackOnView>
        <p className="mt-6 text-sm text-gray-500 max-w-3xl">
          Fixed price, agreed after a scoping call. 50% to start, 50% at
          handoff. The timeline starts once we&apos;ve agreed the scope and I
          have what I need from you. A prototype&apos;s fee counts toward a
          pilot if you go ahead within 4 weeks.
        </p>

        <div className="mt-12 rounded-lg bg-gray-50 border border-gray-200 p-6 md:p-8">
          <h3 className="text-xl font-semibold text-gray-900">After the build</h3>
          <ul className="mt-4 space-y-3 text-gray-600">
            <li>Keep me on as your product advisor: from $2,500/month.</li>
            <li>
              Add maintenance (hosting, updates and small changes, up to 5
              hours a month): $2,500/month with advisory, or $3,500/month on
              its own.
            </li>
            <li>Or take the code and run with it. You own it either way.</li>
          </ul>
        </div>
      </Section>

      {/* How it works */}
      <Section background="gray">
        <SectionHeader
          title="How it works"
          subtitle="The same loop I use on my own products."
        />
        <BuildLoop steps={buildSteps} />
      </Section>

      {/* Proof */}
      <Section>
        <SectionHeader title="Things I've built" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {buildProof.map((item) => (
            <Link
              key={item.slug}
              href={`/work/${item.slug}`}
              className="group flex flex-col bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg hover:border-primary-200 transition"
            >
              <div className="relative h-40 bg-gray-100">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                  <ArrowUpRight
                    size={18}
                    className="text-gray-400 group-hover:text-accent transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-sm text-gray-600">{item.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* What you get, and what this isn't */}
      <Section background="gray">
        <SectionHeader title="What you get, and what this isn't" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">What you get</h3>
            <ul className="mt-4 space-y-3">
              {youGet.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-600">
                  <Check size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">What this isn&apos;t</h3>
            <ul className="mt-4 space-y-3">
              {thisIsnt.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-600">
                  <X size={18} className="mt-1 shrink-0 text-gray-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeader title="Common questions" />
        <dl className="max-w-3xl divide-y divide-gray-200 border-y border-gray-200">
          {buildFaqs.map((faq) => (
            <div key={faq.question} className="py-6">
              <dt className="text-lg font-semibold text-gray-900">{faq.question}</dt>
              <dd className="mt-2 text-gray-600">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Closing CTA */}
      <Section background="accent" className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Have something in mind?
        </h2>
        <p className="mt-4 text-xl text-white/80 max-w-2xl mx-auto">
          Send me a few lines about the problem and who has it.
        </p>
        <div className="mt-8">
          <Button
            href={BUILDS_CONTACT_HREF}
            variant="secondary"
            size="lg"
            className="bg-white text-accent hover:bg-gray-100"
          >
            Tell me what you want to build
            <ArrowRight size={20} className="ml-2 shrink-0" />
          </Button>
        </div>
      </Section>
    </>
  );
}
