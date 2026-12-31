import { Metadata } from "next";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { ClosingBand } from "@/components/ClosingBand";
import { HeadshotImage } from "@/components/HeadshotImage";
import { LatestWriting } from "@/components/LatestWriting";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About | Jeremy Tillman",
  description:
    "Jeremy Tillman is Head of Product at Analog, former President of Ghostery and co-founder of Moonfoot Labs, based in New York.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Section padding="page">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Hi, I&apos;m Jeremy</h1>
            <div className="mt-6 space-y-4 text-lg text-gray-600">
              <p>
                I&apos;ve spent more than 15 years building software products and leading the
                teams behind them, in consumer, B2B and privacy. I live in Westchester and work
                in Manhattan.
              </p>
              <p>
                I&apos;m Head of Product at Analog, an early-stage fintech. I lead product
                there, and I also build software our pilot partners use. Earlier, I was
                President of Ghostery, the privacy company, and VP of Product at Pavilion.
                I&apos;ve also coached founders at 25madison, a venture studio.
              </p>
              <p>
                I co-founded Moonfoot Labs, a small studio that launched AuthMonster and
                Verdancy. When a job needs a whole team, that&apos;s often where it goes.
              </p>
              <p>
                Tillhouse is the work I do on my own: advice, small builds and product
                leadership.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/how-i-work">See how I work</Button>
              <Button href="/resume" variant="outline">
                See my resume
              </Button>
            </div>
          </div>
          <div className="relative h-96 lg:h-[32rem] rounded-lg overflow-hidden">
            <HeadshotImage
              src="/images/headshots/Tillman-00693-Edit.jpg"
              eightBitSrc="/images/headshots/Tillman-00693-Edit-8bit.png"
              alt="Jeremy Tillman"
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      </Section>

      <LatestWriting title="What I've written" background="gray" />

      <ClosingBand />
    </>
  );
}
