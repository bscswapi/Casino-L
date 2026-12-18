import { ImageResponse } from "next/og";
import { OgCard, ogSize } from "@/components/og/OgCard";
import type { Lang } from "@/lib/i18n";
import { getSite } from "@/lib/store";
import { score } from "@/lib/utils";

/* OG-картинки 1200×630: общая и у каждого казино своя, на языке страницы */

export const ogAlt = {
  home: { de: "Online Casinos im Test", en: "Online casinos tested" },
  casino: { de: "Casino Testbericht", en: "Casino review" },
} as const;

export async function homeOg(lang: Lang) {
  const { settings, casinos } = await getSite(lang);
  return new ImageResponse(
    <OgCard
      brand={settings.siteName}
      eyebrow={lang === "en" ? `${casinos.length} casinos tested with real money` : `${casinos.length} Casinos im Echtgeld-Test`}
      title={`${settings.heroTitle} ${settings.heroAccent}`.trim()}
      subtitle={settings.tagline}
    />,
    ogSize,
  );
}

export async function casinoOg(lang: Lang, slug: string) {
  const { settings, casinos } = await getSite(lang);
  const c = casinos.find((x) => x.slug === slug);
  return new ImageResponse(
    <OgCard
      brand={settings.siteName}
      eyebrow={lang === "en" ? "Review" : "Testbericht"}
      title={c ? `${c.name} ${lang === "en" ? "Review" : "Test"}` : settings.siteName}
      subtitle={c?.bonusTitle}
      score={c ? score(c.rating, lang) : undefined}
      outOf={lang === "en" ? "OUT OF 10" : "VON 10"}
    />,
    ogSize,
  );
}
