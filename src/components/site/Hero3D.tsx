import { useRef, type PointerEvent } from "react";

const RINGS = [
  { size: 92, tilt: "rotateX(72deg) rotateY(8deg)", spin: "hero-spin 38s linear infinite", node: 0 },
  { size: 74, tilt: "rotateX(64deg) rotateY(-52deg)", spin: "hero-spin 30s linear infinite reverse", node: 120 },
  { size: 58, tilt: "rotateX(70deg) rotateY(58deg)", spin: "hero-spin 24s linear infinite", node: 240 },
];

/** CSS-3D hero sculpture: static without JS, paused by prefers-reduced-motion. */
export function Hero3D() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5) * 10));
    ref.current.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5) * -10));
  };
  const reset = () => { ref.current?.style.setProperty("--px", "0"); ref.current?.style.setProperty("--py", "0"); };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} aria-hidden="true"
      className="hero3d pointer-events-auto relative mx-auto aspect-square w-full max-w-[19rem] select-none sm:max-w-[26rem] lg:max-w-[32rem]">
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_16%,transparent),transparent_65%)] [animation:hero-breathe_7s_ease-in-out_infinite]" />
      <div className="hero3d-stage absolute inset-0">
        {RINGS.map((ring, i) => (
          <div key={i} className="hero3d-layer absolute left-1/2 top-1/2" style={{ width: `${ring.size}%`, height: `${ring.size}%`, transform: `translate(-50%,-50%) ${ring.tilt}` }}>
            <div className="hero3d-layer absolute inset-0" style={{ animation: ring.spin }}>
              <div className="absolute inset-0 rounded-full border border-border-strong shadow-[inset_0_0_24px_color-mix(in_oklab,var(--foreground)_6%,transparent)]" />
              <div className="absolute inset-[3%] rounded-full border border-dashed border-border opacity-60" />
              <div className={`absolute inset-0 rounded-full border-2 border-transparent border-t-primary/70 ${i === 2 ? "max-sm:hidden" : ""}`} />
              <span className="absolute left-1/2 top-1/2 size-2.5 rounded-full bg-primary shadow-[0_0_14px_var(--primary)]"
                style={{ transform: `rotate(${ring.node}deg) translateY(-${ring.size * 2.1}px)`, marginLeft: -5, marginTop: -5 }} />
            </div>
          </div>
        ))}
        <svg viewBox="0 0 200 200" className="absolute left-1/2 top-1/2 w-[38%] -translate-x-1/2 -translate-y-1/2 [animation:hero-float_9s_ease-in-out_infinite] drop-shadow-[0_20px_40px_rgb(0_0_0/0.7)]">
          <defs>
            <linearGradient id="h3-metal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f2f5f3" stopOpacity="0.9" /><stop offset="0.45" stopColor="#5d6762" /><stop offset="1" stopColor="#101714" />
            </linearGradient>
            <linearGradient id="h3-glass" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#00d695" stopOpacity="0.55" /><stop offset="1" stopColor="#080b0a" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <polygon points="100,12 176,56 100,100" fill="url(#h3-metal)" />
          <polygon points="100,12 24,56 100,100" fill="#2a332f" />
          <polygon points="24,56 24,144 100,100" fill="#141c19" />
          <polygon points="176,56 176,144 100,100" fill="url(#h3-glass)" />
          <polygon points="24,144 100,188 100,100" fill="#0c1210" />
          <polygon points="176,144 100,188 100,100" fill="#1b2622" />
          <polygon points="100,12 176,56 176,144 100,188 24,144 24,56" fill="none" stroke="#f2f5f3" strokeOpacity="0.25" />
          <path d="M100 100 L176 56 M100 100 L100 188 M100 100 L24 56" stroke="#00d695" strokeOpacity="0.8" strokeWidth="1.2" />
          <circle cx="100" cy="100" r="4" fill="#00d695" />
        </svg>
        <svg viewBox="0 0 400 400" className="absolute inset-0 size-full">
          {["M60 300 C 140 250, 160 160, 200 200", "M340 110 C 280 140, 250 170, 200 200", "M330 320 C 280 280, 240 240, 200 200"].map((d, i) => (
            <g key={d} className={i === 2 ? "max-sm:hidden" : ""}>
              <path d={d} fill="none" stroke="var(--border-strong)" strokeWidth="1" />
              <path d={d} fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="10 230" style={{ animation: `hero-trail ${5 + i}s linear infinite` }} />
            </g>
          ))}
          {[[60, 300], [340, 110], [330, 320], [90, 90], [300, 220]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i > 2 ? 1.5 : 3} fill={i > 2 ? "var(--muted-foreground)" : "var(--primary)"} opacity={i > 2 ? 0.5 : 0.9} />
          ))}
        </svg>
      </div>
    </div>
  );
}
