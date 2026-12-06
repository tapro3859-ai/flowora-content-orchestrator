import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  index,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  index?: string;
  className?: string;
}) {
  return (
    <div className={cn("reveal max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("eyebrow flex items-center gap-3 min-w-0", align === "center" && "justify-center")}>
        {index ? <span className="text-muted-foreground">({index})</span> : null}
        <span>{eyebrow}</span>
      </p>
      <h2 className="text-display mt-5 text-[1.875rem] leading-[1.12] sm:text-5xl lg:text-6xl">{title}</h2>
      {description ? <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p> : null}
    </div>
  );
}

export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-page relative pb-10 pt-10 sm:pb-16 sm:pt-20">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="text-display text-heading-gradient mt-5 max-w-5xl animate-fade-up text-[2.125rem] leading-[1.1] sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-8 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
        <div className="reveal">
          <p className="eyebrow">Tailored proposals</p>
          <h2 className="text-display mt-5 text-[2rem] leading-[1.1] sm:text-5xl lg:text-6xl">
            Solutions Built Around <span className="text-primary">Your Business.</span>
          </h2>
        </div>
        <div className="lg:pb-3">
          <p className="max-w-md text-muted-foreground">
            Every business has different needs. Tell us about your workflow, goals, and requirements, and FLOZERA will help identify the right automation approach.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/contact">Discuss Your Project <ArrowRight /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/demo">Explore the Live Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
