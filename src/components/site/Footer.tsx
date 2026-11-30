import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, NAV_ITEMS, SERVICE_LINKS, SOCIAL_LINKS, TAGLINE } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface">
      <div className="hairline-top absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-lg font-medium tracking-tight">{TAGLINE}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            AI &amp; Automation company from Morocco — content publishing systems, AI agents and custom workflows, configured for your business.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.id}>
                <a href={s.href} className="inline-flex h-9 items-center rounded-full border border-border px-3.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2 className="eyebrow text-muted-foreground">Company</h2>
          <ul className="mt-5 grid gap-2.5 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-muted-foreground transition-colors hover:text-foreground">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="eyebrow text-muted-foreground">Services</h2>
          <ul className="mt-5 grid gap-2.5 text-sm">
            {SERVICE_LINKS.map((s) => (
              <li key={s.id}>
                <Link to="/contact" search={{ service: s.id }} className="text-muted-foreground transition-colors hover:text-foreground">{s.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-muted-foreground">Contact</h2>
          <ul className="mt-5 grid gap-2.5 text-sm">
            <li><a href={CONTACT.emailHref} className="break-all text-foreground hover:text-primary">{CONTACT.email}</a></li>
            <li><a href={CONTACT.phoneHref} className="text-muted-foreground hover:text-foreground">{CONTACT.phoneDisplay}</a></li>
          </ul>
          <Button asChild size="sm" className="mt-5">
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle /> Chat on WhatsApp</a>
          </Button>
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
