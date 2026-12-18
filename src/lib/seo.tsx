import type { Metadata } from "next";
import { HREFLANG, OG_LOCALE, lp, type Lang } from "./i18n";
import { getSite } from "./store";
import { siteUrl } from "./utils";

/*
 * SEO-помощники: canonical + hreflang, OG-поля и разметка schema.org (JSON-LD).
 */

/** Адреса страницы на обоих языках. Нет en - страница есть только по-немецки. */
export type Alternates = { de: string; en?: string };

/** Немецкий путь → адреса на обоих языках (когда английский адрес выводится из немецкого) */
export const both = (dePath: string): Alternates => ({ de: dePath, en: lp("en", dePath) });

/** Метаданные страницы: заголовок, описание, canonical, hreflang и OG */
export async function pageMeta({
  lang,
  title,
  description,
  alternates,
  absoluteTitle = false,
  type = "website",
  noindex = false,
}: {
  lang: Lang;
  title: string;
  description: string;
  alternates: Alternates;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  noindex?: boolean;
}): Promise<Metadata> {
  const { settings } = await getSite(lang);
  const path = (lang === "en" ? alternates.en : alternates.de) ?? alternates.de;
  // hreflang указываем только между индексируемыми версиями
  const languages: Record<string, string> = noindex
    ? {}
    : {
        [HREFLANG.de]: alternates.de,
        ...(alternates.en ? { [HREFLANG.en]: alternates.en } : {}),
        "x-default": alternates.de,
      };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: clip(description, 160),
    alternates: { canonical: path, languages },
    openGraph: {
      title,
      description: clip(description, 200),
      url: abs(path),
      type,
      locale: OG_LOCALE[lang],
      ...(alternates.en ? { alternateLocale: OG_LOCALE[lang === "en" ? "de" : "en"] } : {}),
      siteName: settings.siteName,
    },
    twitter: { card: "summary_large_image", title, description: clip(description, 200) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Обрезать по границе слова, чтобы описание влезло в сниппет Google */
export function clip(text: string, max: number) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 20))}…`;
}

/** Убрать markdown-разметку — для описаний и reviewBody */
export function plain(md: string) {
  return md
    .replace(/^#+\s*/gm, "")
    .replace(/^[-*>]\s*/gm, "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function abs(path: string) {
  return path === "/" ? siteUrl() : `${siteUrl()}${path}`;
}

/** Хлебные крошки. Пути - уже на нужном языке. */
export function breadcrumbs(lang: Lang, items: { name: string; path: string }[]) {
  const home = lang === "en" ? { name: "Home", path: "/en" } : { name: "Startseite", path: "/" };
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [home, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.path === "/" ? siteUrl() : abs(it.path),
    })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  // «<» экранируем, чтобы текст из админки не мог закрыть тег <script>
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
