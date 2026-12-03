import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { CONTACT } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — FLOZERA" },
      { name: "description", content: "Terms for using the FLOZERA website and how service agreements are set up." },
      { property: "og:title", content: "Terms & Conditions — FLOZERA" },
      { property: "og:description", content: "Terms for using the FLOZERA website and how service agreements are set up." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal · Terms"
      title="Terms & Conditions"
      updated="November 2026"
      intro="These terms cover use of this website. Paid services are governed by a separate written agreement for each project."
      sections={[
        { h: "Website content", body: "Content on this site describes FLOZERA's services. Interactive demos are simulations with sample data and do not represent real publishing, live data or client results." },
        { h: "Services and pricing", body: "Scope, timeline, price and maintenance period are defined in a written proposal for each client. Nothing on this website is a binding offer." },
        { h: "Platform dependencies", body: "Automations rely on third-party platforms and their permissions. Platform changes or restrictions can affect what a system can do; we will explain any such limits clearly." },
        { h: "Client responsibilities", body: "Clients are responsible for the content they publish and for holding the rights and permissions to the accounts they connect." },
        { h: "Intellectual property", body: "The FLOZERA name, logo and website design belong to FLOZERA. Platform names and logos belong to their owners." },
        { h: "Contact", body: <>Questions about these terms: <a className="text-primary hover:underline" href={CONTACT.emailHref}>{CONTACT.email}</a>.</> },
      ]}
    />
  );
}
