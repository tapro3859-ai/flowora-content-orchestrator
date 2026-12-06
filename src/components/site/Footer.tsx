import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { CONTACT, NAV_ITEMS, SERVICE_LINKS, SOCIAL_LINKS, TAGLINE } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-page grid gap-6 py-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="min-w-0">
          <p className="eyebrow">Get in touch</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">Tell us about your workflow. We usually start on WhatsApp, and email works too.</p>
        </div>
        <ul className="grid gap-2 text-sm sm:grid-cols-3 sm:gap-3" aria-label="Contact details">
          <li><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2 transition-colors hover:border-primary/40"><MessageCircle className="size-4 shrink-0 text-primary" aria-hidden="true" /><span className="min-w-0"><span className="block text-xs text-muted-foreground">WhatsApp</span>Chat with us</span></a></li>
          <li><a href={CONTACT.emailHref} className="flex min-h-11 items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2 transition-colors hover:border-primary/40"><Mail className="size-4 shrink-0 text-primary" aria-hidden="true" /><span className="min-w-0"><span className="block text-xs text-muted-foreground">Email</span><span className="block truncate">{CONTACT.email}</span></span></a></li>
          <li><a href={CONTACT.phoneHref} className="flex min-h-11 items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2 transition-colors hover:border-primary/40"><Phone className="size-4 shrink-0 text-primary" aria-hidden="true" /><span className="min-w-0"><span className="block text-xs text-muted-foreground">Phone</span><span className="font-mono">{CONTACT.phoneDisplay}</span></span></a></li>
        </ul>
      </div>

      <div className="border-t border-border">
        <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-5 font-medium tracking-tight">{TAGLINE}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              AI &amp; Automation company from Morocco — content publishing systems, AI agents and custom workflows, configured for your business.
            </p>
          </div>
          <nav aria-label="Footer">
            <h2 className="eyebrow text-muted-foreground">Company</h2>
            <ul className="mt-4 grid gap-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-muted-foreground transition-colors hover:text-foreground">{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="eyebrow text-muted-foreground">Services</h2>
            <ul className="mt-4 grid gap-2 text-sm">
              {SERVICE_LINKS.map((s) => (
                <li key={s.id}>
                  <Link to="/contact" search={{ service: s.id }} className="text-muted-foreground transition-colors hover:text-foreground">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-muted-foreground">Social</h2>
            <ul className="mt-4 grid gap-2 text-sm" aria-label="Social media">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`FLOZERA on ${s.label}`} className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 FLOZERA. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-foreground">Terms &amp; Conditions</Link>
            <span>Demos are simulations with sample data.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
