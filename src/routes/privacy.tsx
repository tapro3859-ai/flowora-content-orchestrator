import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { CONTACT } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — FLOZERA" },
      { name: "description", content: "How FLOZERA handles information shared through this website and client data in automation projects." },
      { property: "og:title", content: "Privacy Policy — FLOZERA" },
      { property: "og:description", content: "How FLOZERA handles information shared through this website and client data in automation projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      updated="November 2026"
      intro="In short: this website does not store what you type, and client data in our projects is handled only for the agreed purpose."
      sections={[
        { h: "This website", body: "The contact form, assistant and demos run in your browser. Messages open in WhatsApp or your email app; nothing you type is stored on our servers. The demos use sample data only." },
        { h: "Information you send us", body: "When you contact us by WhatsApp, phone or email, we receive what you choose to share and use it only to reply and prepare a proposal." },
        { h: "Client data in projects", body: "For client systems, we access accounts and data only with your authorization, only for the agreed work, and within each platform's official permissions. Access can be revoked by you at any time." },
        { h: "Responsible handling", body: "We keep access to the minimum needed, do not sell or share client data with third parties for marketing, and remove our access when a service ends unless agreed otherwise." },
        { h: "Third-party platforms", body: "WhatsApp, email providers and social platforms have their own privacy policies, which apply when you use them." },
        { h: "Contact", body: <>Questions about privacy: <a className="text-primary hover:underline" href={CONTACT.emailHref}>{CONTACT.email}</a>.</> },
      ]}
    />
  );
}
