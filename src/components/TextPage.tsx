import type { ReactNode } from "react";
import { Markdown } from "@/lib/markdown";
import { PageHero } from "./PageHero";
import { Meander } from "./ui";

/** Простая текстовая страница: Impressum, Datenschutz и т.п. */
export function TextPage({ eyebrow, title, lead, source, children }: { eyebrow: string; title: ReactNode; lead?: string; source?: string; children?: ReactNode }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} />
      <section className="pb-10">
        <div className="container-x max-w-4xl">
          <Meander className="mb-10" />
          {source && <Markdown source={source} className="max-w-[44rem]" />}
          {children}
        </div>
      </section>
    </>
  );
}
