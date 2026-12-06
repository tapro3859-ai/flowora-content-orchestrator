import { createFileRoute } from "@tanstack/react-router";
import { Faq } from "@/components/site/Faq";
import { Founder } from "@/components/site/Founder";
import { Hero } from "@/components/site/Hero";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Monitoring } from "@/components/site/Monitoring";
import { PublishingDemo } from "@/components/site/PublishingDemo";
import { CtaBand } from "@/components/site/Section";
import { Services } from "@/components/site/Services";
import { Value } from "@/components/site/Value";
import { Showcase } from "@/components/site/Showcase";
import { BrandIntro } from "@/components/site/BrandIntro";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FLOZERA — AI & Automation | Less Repetitive Work. More Room to Grow." },
      { name: "description", content: "Automated content publishing for Instagram, Facebook, TikTok and YouTube. Prepare, schedule and let the FLOZERA System handle the configured publishing workflow." },
      { property: "og:title", content: "FLOZERA — AI & Automation | Less Repetitive Work. More Room to Grow." },
      { property: "og:description", content: "Automated content publishing for Instagram, Facebook, TikTok and YouTube. Prepare, schedule and let the FLOZERA System handle the configured publishing workflow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <Value />
      <PublishingDemo />
      <HowItWorks />
      <Monitoring />
      <Services />
      <Showcase />
      <Founder />
      <Faq />
      <CtaBand />
    </>
  );
}
