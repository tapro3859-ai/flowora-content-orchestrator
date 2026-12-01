import { CalendarClock, FolderOpen, Send, Sparkles } from "lucide-react";
import { SectionHeading } from "./Section";

const STEPS = [
  { n: "01", title: "Prepare", text: "Choose your content and organize your video files.", icon: FolderOpen },
  { n: "02", title: "Schedule", text: "Set the publishing time and choose the connected destinations.", icon: CalendarClock },
  { n: "03", title: "Generate", text: "Prepare platform-appropriate titles, descriptions, and hashtags through the configured content-generation process.", icon: Sparkles },
  { n: "04", title: "Publish", text: "Let the configured system handle the publishing workflow and monitor its status.", icon: Send },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading index="02" eyebrow="How the system works" title="Four steps from file to feed." description="A clear process your team can follow — the configuration and integrations are handled by FLOZERA." />
        <ol className="mt-14 grid grid-cols-[minmax(0,1fr)] border-t border-border-strong md:grid-cols-4">
          {STEPS.map(({ n, title, text, icon: Icon }) => (
            <li key={n} className="group relative grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-b border-border py-8 md:block md:border-b-0 md:border-l md:px-6 md:py-10 md:first:border-l-0 md:first:pl-0">
              <span className="absolute left-0 top-0 h-px w-0 bg-primary transition-all duration-700 group-hover:w-full" aria-hidden="true" />
              <p className="text-display text-5xl text-muted-foreground/40 transition-colors group-hover:text-primary md:text-7xl">{n}</p>
              <div className="md:mt-10">
                <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                  <Icon className="size-4 text-primary" /> {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
