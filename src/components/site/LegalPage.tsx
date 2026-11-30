import type { ReactNode } from "react";
import { PageHeader } from "./Section";

export function LegalPage({ eyebrow, title, intro, updated, sections }: { eyebrow: string; title: string; intro: string; updated: string; sections: { h: string; body: ReactNode }[] }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={intro} />
      <article className="container-page max-w-3xl py-16 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Last updated · {updated}</p>
        <div className="mt-10 grid gap-10">
          {sections.map((s, i) => (
            <section key={s.h} className="grid gap-3 sm:grid-cols-[3rem_1fr]">
              <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="text-lg font-semibold tracking-tight">{s.h}</h2>
                <div className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{s.body}</div>
              </div>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
