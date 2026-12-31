import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/Button";
import { productCards } from "@/data/productCards";

/**
 * A card for a product the visitor can try. It holds its own button, so the
 * card itself isn't a link; the name and the case study link are.
 *
 * "h3" is Home, where the parent grid lines the picture, text and buttons up
 * across a row with subgrid. "h2" is Work, where the actions sit at the bottom.
 */
export function ProductCard({ slug, as: Heading = "h3" }: { slug: string; as?: "h2" | "h3" }) {
  const card = productCards[slug];
  const caseStudy = `/work/${slug}`;
  const layout = Heading === "h3" ? "row-span-3 grid grid-rows-subgrid gap-y-0" : "flex flex-col";

  return (
    <div className={`${layout} bg-white border border-gray-200 rounded-lg overflow-hidden`}>
      {/* The name is the same link, so this one is skipped by keyboards and screen readers. */}
      <Link
        href={caseStudy}
        tabIndex={-1}
        aria-hidden="true"
        className="block relative aspect-[2/1] bg-gray-50"
      >
        <Image
          src={card.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 22rem, (min-width: 768px) 50vw, 100vw"
          className={`object-cover ${card.imageClass ?? ""}`}
        />
      </Link>
      <div className="p-6 pb-0">
        <Heading className="text-xl font-semibold text-gray-900">
          <Link href={caseStudy} className="hover:text-accent">
            {card.name}
          </Link>
        </Heading>
        <p className="mt-1 text-sm text-gray-500">{card.credit}</p>
        <p className="mt-3 text-gray-600">{card.description}</p>
        <p className="mt-3 text-gray-900">
          <span className="font-semibold">Yours could be:</span> {card.idea}
        </p>
      </div>
      <div className={`p-6 space-y-3 ${Heading === "h2" ? "mt-auto" : ""}`}>
        {card.button ? (
          <Button href={card.button.href} variant="outline" external className="w-full">
            {card.button.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        ) : (
          <Button href="https://verdancy.ai" variant="outline" external className="w-full">
            Visit site
          </Button>
        )}
        <Link
          href={caseStudy}
          className="flex items-center justify-center py-1 text-accent font-medium hover:underline"
        >
          Read the case study
          <span className="sr-only">: {card.name}</span>
          <ArrowRight size={18} className="ml-1 flex-shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
