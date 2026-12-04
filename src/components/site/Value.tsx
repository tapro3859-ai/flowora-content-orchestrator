import { Bot, CalendarClock, Link2, Repeat, Wrench } from "lucide-react";

const ITEMS = [
  { icon: Repeat, title: "Reduce repetitive tasks", text: "Hand routine steps to a configured system." },
  { icon: CalendarClock, title: "Organize publishing", text: "Plan content once for your connected platforms." },
  { icon: Bot, title: "Handle routine questions", text: "Answer common customer questions from approved information." },
  { icon: Link2, title: "Connect your tools", text: "Link forms, sheets, messages and business processes." },
  { icon: Wrench, title: "Agreed maintenance", text: "Support according to your service package." },
];

export function Value() {
  return (
    <section aria-label="Business value" className="border-b border-border bg-surface">
      <ul className="container-page grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:grid-cols-5">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 border-b border-border py-5 sm:px-4 lg:block lg:border-b-0 lg:border-l lg:py-8 lg:first:border-l-0 lg:first:pl-0">
            <Icon className="mt-0.5 size-5 text-primary" />
            <div className="lg:mt-4">
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
