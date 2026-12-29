import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: "white" | "gray" | "accent";
  /** Use "page" for the first section of a page: it clears the fixed header. */
  padding?: "md" | "lg" | "page" | "none";
}

const backgroundStyles = {
  white: "bg-white",
  gray: "bg-gray-50",
  accent: "bg-accent text-white",
};

const paddingStyles = {
  md: "py-12 md:py-16",
  lg: "py-14 md:py-20",
  page: "pt-28 pb-14 md:pt-32 md:pb-20",
  none: "",
};

export function Section({
  children,
  className = "",
  id,
  background = "white",
  padding = "lg",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${backgroundStyles[background]} ${paddingStyles[padding]} ${className}`}
    >
      <div className="max-w-6xl mx-auto px-6">{children}</div>
    </section>
  );
}

// Section Header component for consistent headings
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  /** Use "h1" for the page's main heading. It's larger. */
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  as: Heading = "h2",
  className = "mb-8",
}: SectionHeaderProps) {
  return (
    <div className={className}>
      <Heading
        className={`font-bold text-gray-900 text-balance ${
          Heading === "h1" ? "text-4xl md:text-5xl" : "text-3xl"
        }`}
      >
        {title}
      </Heading>
      {subtitle && (
        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

