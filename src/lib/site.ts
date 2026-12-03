export const CONTACT = {
  phoneDisplay: "+212 681-569749",
  phoneHref: "tel:+212681569749",
  email: "flozera12@gmail.com",
  emailHref: "mailto:flozera12@gmail.com",
  whatsapp: "https://wa.me/212681569749",
} as const;

export function whatsappLink(message?: string) {
  return message ? `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}` : CONTACT.whatsapp;
}

export const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/solutions", label: "Solutions" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/demo", label: "Demo" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export const ASSISTANT_OPEN_EVENT = "flozera:open-assistant";

export function openAssistant(question?: string) {
  window.dispatchEvent(new CustomEvent(ASSISTANT_OPEN_EVENT, { detail: { question } }));
}

/** Verified business profiles; do not add unverified destinations. */
export const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/flozera1?avpt=MWkyNXA3N3JyNzN6bA==" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596248680254" },
] as const;

export const SERVICE_LINKS = [
  { id: "publishing", label: "Content Publishing" },
  { id: "ai-agent", label: "AI Customer Agents" },
  { id: "whatsapp", label: "WhatsApp Automation" },
  { id: "prospecting", label: "Business Prospecting" },
  { id: "custom", label: "Custom Automation" },
  { id: "website", label: "Website or Software" },
] as const;

export const TAGLINE = "Smarter Solutions. Greater Possibilities.";

export function contactService(value: unknown): string {
  return typeof value === "string" && SERVICE_LINKS.some((s) => s.id === value) ? value : "publishing";
}

export function validInquiry(name: string, email: string): boolean {
  return Boolean(name.trim()) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
