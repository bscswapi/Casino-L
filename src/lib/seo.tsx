import type { Metadata } from "next";
import { getSite } from "./store";
import { siteUrl } from "./utils";

/*
 * SEO-помощники: canonical + hreflang, OG-поля и разметка schema.org (JSON-LD).
 */

export const LOCALE = "de_DE";

/** Метаданные страницы: заголовок, описание, canonical, hreflang и OG */
export async function pageMeta({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  noindex?: boolean;
}): Promise<Metadata> {
  const { settings } = await getSite();
  const url = path === "/" ? siteUrl() : abs(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: clip(description, 160),
    alternates: { canonical: path, languages: { "de-DE": path, "x-default": path } },
    openGraph: { title, description: clip(description, 200), url, type, locale: LOCALE, siteName: settings.siteName },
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
  return `${siteUrl()}${path}`;
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Startseite", path: "/" }, ...items].map((it, i) => ({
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
