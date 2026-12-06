import intro from "@/assets/flozera-brand-intro.mp4.asset.json";
import poster from "@/assets/flozera-intro-poster.jpg.asset.json";

export function BrandIntro() {
  return (
    <section aria-label="FLOZERA brand film" className="border-b border-border bg-background">
      <div className="container-page py-8 sm:py-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="eyebrow">FLOZERA / Brand Film</h2>
          <p className="text-sm text-muted-foreground">Smarter Solutions. Greater Possibilities.</p>
        </div>
        <video
          className="block aspect-video w-full bg-background object-contain"
          controls
          playsInline
          preload="none"
          poster={poster.url}
          aria-label="Play the FLOZERA cinematic brand intro"
        >
          <source src={intro.url} type={intro.content_type} />
          Your browser does not support video playback. <a href={intro.url}>Watch the FLOZERA intro</a>.
        </video>
      </div>
    </section>
  );
}