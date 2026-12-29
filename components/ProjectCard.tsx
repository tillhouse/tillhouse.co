import Link from "next/link";
import Image from "next/image";

export interface Project {
  slug: string;
  title: string;
  company: string;
  description: string;
  metaDescription?: string;
  role: string;
  image: string;
  gallery?: string[];
  /** Optional trailer or demo video shown on the case study page. */
  video?: { src: string; poster?: string; title?: string };
  technologies: string[];
  link?: string;
  /** Button text for `link`. Default: "Visit site". */
  linkLabel?: string;
}

interface ProjectCardProps {
  project: Project;
  blurb: string;
  /** Match the page's outline: "h2" straight under the page title. */
  as?: "h2" | "h3";
}

export function ProjectCard({ project, blurb, as: Heading = "h3" }: ProjectCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300"
    >
      <div className="h-48 bg-gray-50 p-4">
        <div className="relative h-full">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 22rem, (min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
        </div>
      </div>
      <div className="p-6">
        <Heading className="text-lg font-semibold text-gray-900 group-hover:text-accent transition-colors">
          {project.title}
        </Heading>
        <p className="mt-1 text-sm text-gray-500">{project.role}</p>
        <p className="mt-3 text-sm text-gray-600">{blurb}</p>
      </div>
    </Link>
  );
}
