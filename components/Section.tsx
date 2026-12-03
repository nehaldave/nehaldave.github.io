import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  intro?: string;
};

export function Section({ id, eyebrow, title, intro, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-line/70 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
          <h2 className="text-3xl font-semibold tracking-normal text-paper sm:text-4xl">{title}</h2>
          {intro ? <p className="mt-4 text-base leading-8 text-muted sm:text-lg">{intro}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
