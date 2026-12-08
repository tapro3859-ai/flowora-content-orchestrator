import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroVideo from "@/assets/flozera-hero.mp4.asset.json";
import heroPoster from "@/assets/flozera-hero-poster.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { TAGLINE } from "@/lib/site";
import { HeroPreview } from "./HeroPreview";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      const video = videoRef.current;
      if (!video) return;
      if (motionPreference.matches) {
        video.pause();
        video.currentTime = 0;
      } else {
        void video.play().catch(() => {
          // The poster remains visible if a browser blocks autoplay.
        });
      }
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    return () => motionPreference.removeEventListener("change", syncPlayback);
  }, []);

  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      <img
        src={heroPoster.url}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={heroPoster.url}
        aria-hidden="true"
        className="hero-video pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
      >
        <source src={heroVideo.url} type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-background/60" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-background/95 via-background/65 to-background/25" aria-hidden="true" />
      <div className="container-page relative pb-10 pt-9 sm:pb-16 sm:pt-16 lg:pt-20">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border pb-4">
          <p className="eyebrow">FLOZERA / AI &amp; Automation</p>
          <span className="font-mono text-xs text-muted-foreground">Morocco</span>
        </div>
        <h1 className="text-display mt-7 max-w-5xl animate-fade-up text-4xl leading-[1.05] sm:mt-10 sm:text-6xl lg:text-[4.75rem]">
          Less Repetitive Work.<br className="hidden sm:block" /> <span className="text-primary">More Room to Grow.</span>
        </h1>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:mt-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
          <div className="min-w-0">
            <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              FLOZERA builds tailored automation systems that simplify content publishing, customer conversations, and everyday business operations.
            </p>
            <div className="mt-6 grid gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-5">
              <Button asChild size="lg"><Link to="/demo">Explore the Live Demo <ArrowRight /></Link></Button>
              <Button asChild variant="ghost" size="lg"><Link to="/contact">Discuss Your Business <ArrowUpRight /></Link></Button>
            </div>
            <p className="mt-6 border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">Built around your business. Configured for your workflow. Monitored and maintained.</p>
            <p className="mt-6 text-sm font-medium">{TAGLINE}</p>
          </div>
          <HeroPreview />
        </div>
      </div>
    </section>
  );
}
