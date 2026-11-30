import type { ReactNode } from "react";
import { Star } from "./ui";

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: ReactNode; lead?: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden pt-40 pb-12 md:pt-48 md:pb-16">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_70%_at_85%_0%,rgba(200,161,95,0.14),transparent_70%)]"
      />
      <div className="container-x">
        <p className="appear eyebrow flex items-center gap-3">
          <Star className="h-2 w-2" />
          {eyebrow}
        </p>
        <h1 className="appear mt-5 inscription text-[clamp(2.3rem,6vw,4.4rem)] text-marble" style={{ animationDelay: "0.08s" }}>
          {title}
        </h1>
        {lead && (
          <p className="appear mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-ash" style={{ animationDelay: "0.16s" }}>
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
