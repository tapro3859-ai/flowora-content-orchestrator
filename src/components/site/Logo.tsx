import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn("size-7", className)}>
      <ellipse cx="16" cy="17" rx="13.5" ry="6" transform="rotate(-18 16 17)" className="stroke-primary" strokeWidth="1.4" opacity="0.85" />
      <path d="M12 26 15.5 8.5c.3-1.4 1.4-2.5 3-2.5H26l-2.2 3.6h-5.6c-.6 0-1 .4-1.1.9l-.6 3h7.3L21.6 17h-6l-1.3 6.4Z" className="fill-foreground" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-[0.2em] text-foreground">
        FLOZER<span className="text-primary">A</span>
      </span>
    </span>
  );
}
