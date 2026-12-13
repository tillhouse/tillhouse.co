import { Metadata } from "next";
import { Section, SectionHeader } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { AskOnView } from "@/components/feedback/AskOnView";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work | Jeremy Tillman",
  description:
    "Portfolio of products built and scaled across privacy tech, AI-native tools, and SaaS. Real outcomes and shipped work.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <Section className="pt-32">
      <SectionHeader
        as="h1"
        title="Work"
        subtitle="This is a curated selection of products and platforms I've helped build, launch, and scale. Rather than abstract case studies, the focus here is on real products, real decisions, and real outcomes."
      />
      <AskOnView
        slug="work_intent"
        // The case study grid is taller than a screen (several screens on
        // phones), so the default 50% threshold is rarely or never reached.
        options={{ threshold: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </AskOnView>
    </Section>
  );
}

