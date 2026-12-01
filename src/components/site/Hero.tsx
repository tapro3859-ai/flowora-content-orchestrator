import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { HeroPreview } from "./HeroPreview";

const FACTS = [
  ["Focus", "AI & Automation"],
  ["Base", "Morocco · International"],
  ["Platforms", "Instagram · Facebook · TikTok · YouTube"],
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="container-page relative pb-16 pt-12 sm:pb-24 sm:pt-20 lg:pt-24">
        <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
          <p className="eyebrow animate-fade-up">(01)&nbsp;&nbsp;AI &amp; Automation Studio</p>
          <p className="hidden font-mono text-xs text-muted-foreground sm:block">Est. Morocco</p>
        </div>

        <h1 className="text-display mt-10 animate-fade-up text-[3rem] leading-[0.95] sm:text-[5.5rem] lg:text-[8.25rem] lg:leading-[0.9]">
          Smarter Solutions.
          <br />
          <span className="text-muted-foreground">Greater</span> <span className="text-primary">Possibilities.</span>
        </h1>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:mt-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="flex flex-col">
            <p className="max-w-md animate-fade-up text-lg leading-relaxed text-muted-foreground">
              FLOZERA helps Moroccan and international businesses simplify work and grow — starting with automated
              content publishing across Instagram, Facebook, TikTok and YouTube, plus AI agents and custom automation.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button asChild size="lg">
                <a href="#demo">
                  See the Live Demo <ArrowRight />
                </a>
              </Button>
              <Link to="/contact" className="group inline-flex items-center gap-1.5 border-b border-border-strong pb-1 text-sm font-medium transition-colors hover:border-primary hover:text-primary">
                Discuss Your Business <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
            <dl className="mt-12 border-t border-border lg:mt-auto">
              {FACTS.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-b border-border py-3 text-sm">
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-muted-foreground">Built around your business. Configured for your workflow. Monitored and maintained.</p>
          </div>
          <HeroPreview />
        </div>
      </div>
    </section>
  );
}
