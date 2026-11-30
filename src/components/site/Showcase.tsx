import { Bot, MapPinned, Send } from "lucide-react";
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
          eyebrow="Showcase"
          title="What FLOZERA builds, in practice."
          description="Interactive demo concepts you can try on this site. They are simulations that show the experience clients receive — not client case studies."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, text, to }) => (
            <Link key={title} to={to} className="group flex flex-col bg-card p-6 transition-colors hover:bg-surface-raised sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Demo concept</span>
              <Icon className="mt-8 size-6 text-primary" />
              <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              <span className="mt-6 text-sm text-primary transition-transform group-hover:translate-x-1">Explore →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
