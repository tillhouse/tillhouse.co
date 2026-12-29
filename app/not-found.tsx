import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/Button";

export const metadata: Metadata = { title: "Page not found | Jeremy Tillman" };

export default function NotFound() {
  return (
    <Section padding="page">
      <SectionHeader
        as="h1"
        title="Page not found"
        subtitle="That page has moved or never existed."
      />
      <div className="flex flex-wrap gap-4">
        <Button href="/">Go home</Button>
        <Button href="/work" variant="outline">
          See my work
        </Button>
      </div>
    </Section>
  );
}
