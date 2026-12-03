import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, SOCIAL_LINKS, whatsappLink } from "@/lib/site";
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
      <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
        <div className="reveal">
          <p className="eyebrow">Start a conversation</p>
          <h2 className="text-display mt-5 text-[2rem] leading-[1.1] sm:text-5xl lg:text-6xl">
            Let's Build a System That Works for <span className="text-primary">Your Business.</span>
          </h2>
        </div>
        <div className="lg:pb-3">
          <p className="max-w-md text-muted-foreground">
            Tell us what your team does manually today. We'll discuss your requirements and identify what can realistically be automated.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href={whatsappLink("Hello FLOZERA, I'd like to discuss automating my business.")} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> Discuss on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/contact">
                Contact FLOZERA <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a href={CONTACT.emailHref} className="min-h-11 break-all py-2 text-muted-foreground hover:text-primary">{CONTACT.email}</a>
            {SOCIAL_LINKS.map((s) => <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className="min-h-11 py-2 text-muted-foreground hover:text-primary">{s.label}</a>)}
          </div>
        </div>
      </div>
    </section>
  );
}
