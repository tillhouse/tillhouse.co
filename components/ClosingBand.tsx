import { Button } from "@/components/Button";

interface ClosingBandProps {
  title?: string;
  text?: string;
  /** Where "Get in touch" goes. Add ?interest= to fill in the form's first question. */
  contactHref?: string;
  /** The second button. Pass null for none. */
  second?: { href: string; label: string } | null;
  id?: string;
}

/** The blue band that ends every page except Get in touch. */
export function ClosingBand({
  title = "Tell me what you're stuck on.",
  text = "A few lines is plenty. I read every message myself.",
  contactHref = "/contact",
  second = { href: "/services", label: "See services" },
  id,
}: ClosingBandProps) {
  return (
    <section id={id} data-closing-band className="bg-accent py-12 md:py-16 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6 md:flex items-center justify-between gap-8">
        <div>
          <h2 className="text-3xl font-bold text-white text-balance">{title}</h2>
          <p className="mt-2 text-primary-100">{text}</p>
        </div>
        <div className="mt-6 md:mt-0 flex flex-wrap gap-4 flex-shrink-0">
          <Button href={contactHref} variant="light">
            Get in touch
          </Button>
          {second && (
            <Button href={second.href} variant="lightOutline">
              {second.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
