import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import type { Lang } from "@/lib/i18n";
import { rich } from "@/lib/rich";
import { both, pageMeta } from "@/lib/seo";
import { getSite, getT } from "@/lib/store";
import { noStars } from "@/lib/texts";

/*
 * Impressum и Datenschutz. Без английского текста в админке на /en
 * показывается немецкий оригинал с пометкой.
 */

type Kind = "impressum" | "privacy";

const PATH: Record<Kind, string> = { impressum: "/impressum", privacy: "/datenschutz" };

export async function legalMeta(lang: Lang, kind: Kind): Promise<Metadata> {
  const t = await getT(lang);
  const title = kind === "impressum" ? noStars(t("legal.impressumTitle")) : t("legal.privacySeoTitle");
  const description = kind === "impressum" ? t("legal.impressumDescription") : t("legal.privacyDescription");
  return pageMeta({ lang, title, description, alternates: both(PATH[kind]), noindex: true });
}

export async function LegalView({ lang, kind }: { lang: Lang; kind: Kind }) {
  const { settings } = await getSite(lang);
  const { settings: de } = await getSite("de");
  const t = await getT(lang);
  const source = settings[kind];
  const german = lang !== "de" && source === de[kind];
  return (
    <TextPage
      eyebrow={t("legal.eyebrow")}
      title={rich(t(kind === "impressum" ? "legal.impressumTitle" : "legal.privacyTitle"))}
      source={source}
      note={german ? t("legal.germanOnly") : undefined}
      sourceLang={german ? "de" : undefined}
    />
  );
}
