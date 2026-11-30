import type { MetadataRoute } from "next";
import { getSite } from "@/lib/store";
import { BONUS_TYPES } from "@/lib/types";
import { siteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const { casinos, posts } = await getSite();
  const latest = casinos.reduce((m, c) => (c.updatedAt > m ? c.updatedAt : m), "") || undefined;
  return [
    { url: `${base}/`, lastModified: latest, changeFrequency: "daily", priority: 1 },
    { url: `${base}/casinos`, lastModified: latest, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/boni`, lastModified: latest, changeFrequency: "daily", priority: 0.9 },
    ...BONUS_TYPES.map((b) => ({ url: `${base}/boni/${b.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...casinos.map((c) => ({ url: `${base}/casinos/${c.slug}`, lastModified: c.updatedAt, changeFrequency: "weekly" as const, priority: 0.8 })),
    { url: `${base}/ratgeber`, changeFrequency: "weekly", priority: 0.7 },
    ...posts.map((p) => ({ url: `${base}/ratgeber/${p.slug}`, lastModified: p.date, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${base}/verantwortungsvoll-spielen`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
