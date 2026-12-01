import { ArrowUpRight, Bot, MapPinned, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SectionHeading } from "./Section";

const ITEMS = [
  { icon: Send, title: "Content Publishing System", text: "One prepared video, scheduled once and delivered to the selected social platforms.", to: "/demo" as const },
  { icon: Bot, title: "AI Customer Assistant", text: "Answers common questions in English, French and Darija, and hands visitors to WhatsApp.", to: "/contact" as const },
  { icon: MapPinned, title: "Business Prospecting", text: "Organized lists of local businesses, filtered and exported for follow-up.", to: "/solutions" as const },
];

export function Showcase() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          index="06"
          eyebrow="Showcase"
          title="What FLOZERA builds, in practice."
          description="Interactive demo concepts you can try on this site. They are simulations that show the experience clients receive — not client case studies."
        />
        <ul className="mt-14 border-t border-border-strong">
          {ITEMS.map(({ icon: Icon, title, text, to }, i) => (
            <li key={title} className="border-b border-border">
              <Link
                to={to}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 py-8 sm:py-10 md:grid-cols-[4rem_minmax(0,1.3fr)_minmax(0,1fr)_auto]"
              >
                <span className="hidden font-mono text-xs text-muted-foreground md:block">0{i + 1}</span>
                <h3 className="text-display text-2xl transition-colors group-hover:text-primary sm:text-4xl">{title}</h3>
                <span className="col-span-2 row-start-2 flex min-w-0 items-start gap-3 text-sm leading-relaxed text-muted-foreground md:col-span-1 md:row-start-auto">
                  <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/70">Concept Demo</span>
                    {text}
                  </span>
                </span>
                <span className="col-start-2 row-start-1 grid size-11 place-items-center rounded-full border border-border-strong transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground md:col-start-auto md:row-start-auto">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
