import { ArrowUpRight, Bot, MapPinned, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { openAssistant } from "@/lib/site";
import { SectionHeading } from "./Section";

const ITEMS = [
  { icon: Send, title: "Content Publishing System", text: "One prepared video, scheduled once and prepared for selected social platforms.", stages: ["Video", "Prepare", "Publish"] },
  { icon: Bot, title: "AI Customer Assistant", text: "Curated answers in English, French and Darija, with a direct link to WhatsApp.", stages: ["Question", "Answer", "Contact"] },
  { icon: MapPinned, title: "Business Prospecting", text: "Fictional business records, organized by your selected fields and ready to export.", stages: ["Criteria", "Sample Data", "CSV"] },
];

export function Showcase() {
  return (
    <section className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading index="05" eyebrow="Showcase" title="Explore what a system can feel like." description="Interactive demo concepts — not client case studies or live services." />
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, text, stages }, i) => (
            <article key={title} className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card">
              <div className="border-b border-border bg-surface-raised p-5 sm:p-6">
                <div className="flex items-center justify-between"><Icon className="size-7 text-primary" /><span className="font-mono text-xs text-muted-foreground">0{i + 1} / Concept Demo</span></div>
                <div className="mt-8 grid grid-cols-3 gap-2 text-center text-xs text-muted-foreground">
                  {stages.map((s, j) => <div key={s} className="border-t-2 border-primary/40 pt-3"><span className="mb-1 block font-mono text-primary">0{j + 1}</span>{s}</div>)}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-xl font-semibold leading-tight">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                <div className="mt-auto pt-5">
                  {i === 1 ? <Button variant="outline" onClick={() => openAssistant()}>Try the assistant <ArrowUpRight /></Button> : <Button asChild variant="outline"><Link to={i === 0 ? "/demo" : "/solutions"} hash={i === 2 ? "prospecting" : ""}>Explore demo <ArrowUpRight /></Link></Button>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
