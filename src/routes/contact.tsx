import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Faq } from "@/components/site/Faq";
import { PageHeader } from "@/components/site/Section";
import { CONTACT, SOCIAL_LINKS, SERVICE_LINKS, contactService, validInquiry, whatsappLink } from "@/lib/site";

const SERVICES = SERVICE_LINKS;

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string } =>
    typeof search["service"] === "string" ? { service: contactService(search["service"]) } : {},
  head: () => ({
    meta: [
      { title: "Contact FLOZERA — Talk About Your Automation" },
      { name: "description", content: "Reach FLOZERA on WhatsApp, by phone or email to discuss content publishing automation, AI agents or custom workflows for your business." },
      { property: "og:title", content: "Contact FLOZERA — Talk About Your Automation" },
      { property: "og:description", content: "Reach FLOZERA on WhatsApp, by phone or email to discuss content publishing automation, AI agents or custom workflows for your business." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const service = contactService(Route.useSearch().service);
  const navigate = Route.useNavigate();
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [sent, setSent] = useState<null | "whatsapp" | "email">(null);
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
  const label = SERVICES.find((s) => s.id === service)?.label ?? "";
  const composed = [
    "Hello FLOZERA,",
    form.name.trim() && `My name is ${form.name.trim()}${form.company.trim() ? ` from ${form.company.trim()}` : ""}.`,
    form.email.trim() && `Email: ${form.email.trim()}`,
    `I'm interested in: ${label}.`,
    form.message.trim(),
  ]
    .filter(Boolean)
    .join("\n");
  const mailto = `${CONTACT.emailHref}?subject=${encodeURIComponent(`FLOZERA inquiry — ${label}`)}&body=${encodeURIComponent(composed)}`;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Build a System That Works for Your Business."
        description="Tell us how your team works today. We'll review what can be automated, which integrations are needed, and how maintenance would work."
      />
      <section className="container-page grid gap-8 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid content-start gap-3">
          <ContactCard icon={<MessageCircle className="size-5" />} title="WhatsApp" value={CONTACT.phoneDisplay} href={CONTACT.whatsapp} external />
          <ContactCard icon={<Phone className="size-5" />} title="Phone" value={CONTACT.phoneDisplay} href={CONTACT.phoneHref} />
          <ContactCard icon={<Mail className="size-5" />} title="Email" value={CONTACT.email} href={CONTACT.emailHref} />
          <div className="mt-2 flex flex-wrap gap-3">
            {SOCIAL_LINKS.map((s) => <Button asChild key={s.id} variant="outline"><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`FLOZERA on ${s.label}`}>{s.label}</a></Button>)}
          </div>
          <p className="mt-2 text-sm text-muted-foreground">Pricing depends on your requirements. FLOZERA prepares a proposal after understanding your workflow.</p>
        </div>

        <form
          className="panel grid gap-5 rounded-lg p-5 sm:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (!validInquiry(form.name, form.email)) return;
            const submitter = (e.nativeEvent as SubmitEvent).submitter;
            if (submitter instanceof HTMLButtonElement && submitter.value === "email") {
              window.location.href = mailto;
              setSent("email");
            } else {
              window.open(whatsappLink(composed), "_blank", "noopener,noreferrer");
              setSent("whatsapp");
            }
          }}
        >
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Prepare your message</h2>
            <p className="mt-1 text-sm text-muted-foreground">Your message opens in WhatsApp or your email app. Nothing is stored on this website.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="c-name">Name</Label>
              <Input id="c-name" required maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-11 bg-surface" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="c-company">Business</Label>
              <Input id="c-company" maxLength={80} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="h-11 bg-surface" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c-email">Email</Label>
            <Input id="c-email" type="email" required maxLength={120} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={form.email.length > 0 && !emailValid} className="h-11 bg-surface aria-invalid:border-destructive" />
            {form.email.length > 0 && !emailValid ? <p className="text-xs text-destructive">Please enter a valid email address.</p> : null}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c-service">Service needed</Label>
            <select
              id="c-service"
              value={service}
              onChange={(e) => { void navigate({ to: "/contact", search: { service: e.target.value } }); setSent(null); }}
              className="h-11 w-full rounded-lg border border-input bg-surface px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c-msg">What would you like to automate?</Label>
            <Textarea id="c-msg" rows={5} maxLength={1000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="bg-surface" placeholder="e.g. We publish 20 videos a week across Instagram and TikTok…" />
          </div>
          {sent ? (
            <p role="status" className="rounded-md border border-primary/30 bg-primary/10 px-4 py-3 text-sm">
              {sent === "whatsapp" ? "Your inquiry is prepared. Complete sending in WhatsApp; this website has not sent it." : "Your inquiry is prepared for your email app. Review and send it there."}
              {sent === "whatsapp" ? <a href={whatsappLink(composed)} target="_blank" rel="noopener noreferrer" className="mt-2 block underline">Open prepared WhatsApp inquiry</a> : <a href={mailto} className="mt-2 block underline">Open prepared email</a>}
            </p>
          ) : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              <Send /> Prepare WhatsApp inquiry
            </Button>
            <Button type="submit" name="channel" value="email" size="lg" variant="outline"><Mail /> Prepare email</Button>
          </div>
        </form>
      </section>
      <Faq />
    </>
  );
}

function ContactCard({ icon, title, value, href, external }: { icon: React.ReactNode; title: string; value: string; href: string; external?: boolean }) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-md border border-border bg-surface-raised text-primary">{icon}</span>
      <span className="min-w-0">
        <span className="block text-xs text-muted-foreground">{title}</span>
        <span className="block break-all font-medium">{value}</span>
      </span>
    </a>
  );
}
