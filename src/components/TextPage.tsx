import type { ReactNode } from "react";
import { Markdown } from "@/lib/markdown";
import { PageHero } from "./PageHero";
import { Meander } from "./ui";

/** Простая текстовая страница: Impressum, Datenschutz и т.п. */
export function TextPage({
  eyebrow,
  title,
  lead,
  source,
  note,
  sourceLang,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  source?: string;
  /** Пометка над текстом (например, «действует немецкий оригинал») */
  note?: string;
  /** Язык текста, если он отличается от языка страницы */
  sourceLang?: string;
  children?: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} />
      <section className="pb-10">
        <div className="container-x max-w-4xl">
          <Meander className="mb-10" />
          {note && <p className="mb-8 max-w-[44rem] border-l-2 border-aurum/50 pl-4 text-[0.85rem] leading-relaxed text-dust">{note}</p>}
          {source && (
            <div lang={sourceLang}>
              <Markdown source={source} className="max-w-[44rem]" />
            </div>
          )}
          {children}
        </div>
      </section>
    </>
  );
}
