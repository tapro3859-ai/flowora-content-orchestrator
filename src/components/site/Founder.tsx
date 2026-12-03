import founderPhoto from "@/assets/founder-portrait.jpg.asset.json";
import { UserRound } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

/** Founder introduction. Replace FOUNDER_PHOTO with the real photo URL and fill in the name. */
const FOUNDER_PHOTO: string | null = founderPhoto.url;
const FOUNDER_NAME = "Founder, FLOZERA";

export function Founder() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="container-page grid items-center gap-7 sm:gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative mx-auto w-full max-w-[18rem] sm:max-w-sm">
                    <div className="panel relative aspect-[4/5] overflow-hidden rounded-lg">
            {FOUNDER_PHOTO ? (
              <img src={FOUNDER_PHOTO} alt={FOUNDER_NAME} loading="lazy" decoding="async" width={768} height={1024} className="size-full object-cover object-top" />
            ) : (
              <div className="grid size-full place-items-center bg-surface">
                <div className="text-center text-muted-foreground">
                  <UserRound className="mx-auto size-14 text-primary/70" strokeWidth={1.2} />
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em]">Founder photo</p>
                </div>
              </div>
            )}
            <div className="absolute inset-x-4 bottom-4 rounded-md border border-border bg-background/85 px-4 py-3 backdrop-blur-md">
              <p className="text-sm font-medium">{FOUNDER_NAME}</p>
              <p className="text-xs text-muted-foreground">Morocco · AI &amp; Automation</p>
            </div>
          </div>
        </div>
        <div className="max-w-xl">
          <p className="eyebrow"><span className="text-muted-foreground">(06)</span>&nbsp;&nbsp;The founder</p>
          <h2 className="text-display mt-5 text-[1.875rem] leading-[1.12] sm:text-5xl">A personal commitment behind every system.</h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            FLOZERA started from a simple belief: businesses in Morocco and beyond deserve the same smart tools as the world's
            leading companies. Every project is scoped personally, built around how your team works, and looked after once it is live.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            The ambition is long-term — to grow FLOZERA into a major technology company that helps businesses solve problems,
            simplify work and grow.
          </p>
          <Button asChild size="lg" variant="outline" className="mt-8">
            <Link to="/contact">Talk to the founder</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
