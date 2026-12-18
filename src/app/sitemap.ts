import type { MetadataRoute } from "next";
import { HREFLANG, bonusPath, lp } from "@/lib/i18n";
import { casinoHasEnglish, localizePost } from "@/lib/localize";
import { getSite } from "@/lib/store";
import { BONUS_TYPES } from "@/lib/types";
import { siteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Entry = MetadataRoute.Sitemap[number];
type Freq = Entry["changeFrequency"];

/**
 * Страница на обоих языках: две записи с одинаковыми hreflang-ссылками.
 * Без en - только немецкая запись (английская версия не переведена).
 */
function pair(de: string, en: string | null, opts: { lastModified?: string; changeFrequency: Freq; priority: number }): Entry[] {
  const base = siteUrl();
  const url = (p: string) => (p === "/" ? `${base}/` : `${base}${p}`);
  const languages = en ? { [HREFLANG.de]: url(de), [HREFLANG.en]: url(en), "x-default": url(de) } : undefined;
  const entry = (p: string): Entry => ({ url: url(p), ...opts, ...(languages ? { alternates: { languages } } : {}) });
  return en ? [entry(de), entry(en)] : [entry(de)];
}

const both = (de: string, opts: Parameters<typeof pair>[2]) => pair(de, lp("en", de), opts);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { casinos, posts } = await getSite("de");
  const latest = casinos.reduce((m, c) => (c.updatedAt > m ? c.updatedAt : m), "") || undefined;
  return [
    ...both("/", { lastModified: latest, changeFrequency: "daily", priority: 1 }),
    ...both("/casinos", { lastModified: latest, changeFrequency: "daily", priority: 0.9 }),
    ...both("/boni", { lastModified: latest, changeFrequency: "daily", priority: 0.9 }),
    ...BONUS_TYPES.flatMap((b) => pair(bonusPath("de", b.id), bonusPath("en", b.id), { changeFrequency: "weekly", priority: 0.8 })),
    ...casinos.flatMap((c) =>
      pair(`/casinos/${c.slug}`, casinoHasEnglish(c) ? lp("en", `/casinos/${c.slug}`) : null, {
        lastModified: c.updatedAt,
        changeFrequency: "weekly",
        priority: 0.8,
      }),
    ),
    ...both("/ratgeber", { changeFrequency: "weekly", priority: 0.7 }),
    ...posts.flatMap((p) => {
      const en = localizePost(p);
      return pair(`/ratgeber/${p.slug}`, en ? lp("en", `/ratgeber/${en.slug}`) : null, {
        lastModified: p.date,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }),
    ...both("/verantwortungsvoll-spielen", { changeFrequency: "yearly", priority: 0.3 }),
  ];
}
