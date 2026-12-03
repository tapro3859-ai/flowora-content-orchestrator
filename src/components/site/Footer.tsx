import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, NAV_ITEMS, SERVICE_LINKS, SOCIAL_LINKS, TAGLINE } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-page py-10 sm:py-16">
        <p className="eyebrow">Get in touch</p>
        <a href={CONTACT.emailHref} className="group mt-6 inline-flex max-w-full items-start gap-3 text-display text-xl break-normal sm:break-normal transition-colors hover:text-primary sm:text-4xl lg:text-5xl">
          {CONTACT.email}
          <ArrowUpRight className="mt-1 size-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-9" />
        </a>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
          <Button asChild size="lg">
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle /> Chat on WhatsApp</a>
          </Button>
          <a href={CONTACT.phoneHref} className="font-mono text-sm text-muted-foreground hover:text-foreground">{CONTACT.phoneDisplay}</a>
        </div>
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
