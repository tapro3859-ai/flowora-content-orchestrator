import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "./Section";

const FAQS = [
  { q: "What does FLOZERA actually do?", a: "We design and maintain automation systems for businesses — mainly automated content publishing to Instagram, Facebook, TikTok and YouTube, plus AI customer agents, WhatsApp automation, prospecting lists and custom workflows." },
  { q: "How much does it cost?", a: "Pricing depends on your requirements: platforms, volume, integrations and the maintenance level you need. We prepare a proposal after understanding your workflow." },
  { q: "Do you need access to my social accounts?", a: "Publishing systems connect to your accounts only with your authorization and within each platform's official permissions. You stay the owner of your accounts and can revoke access at any time." },
  { q: "Are the demos on this website real?", a: "They are interactive simulations with sample data that show the experience. Nothing is uploaded, posted or searched live from this website." },
  { q: "How long does setup take?", a: "It depends on the scope and on platform approvals. After a first conversation we share a realistic timeline for your project." },
  { q: "Do you work with businesses outside Morocco?", a: "Yes. We work with Moroccan and international businesses, in English, French and Darija." },
];

export function Faq() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading index="08" eyebrow="FAQ" title="Questions, answered plainly." description="Still unsure? Ask us directly on WhatsApp or by email." />
        <Accordion type="single" collapsible className="border-t border-border-strong">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="border-border last:border-b-0">
              <AccordionTrigger className="py-6 text-left text-lg font-medium tracking-tight sm:text-xl hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
