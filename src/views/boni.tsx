import type { Metadata } from "next";
import { BonusGrid, BonusTabs } from "@/components/BonusList";
import { PageHero } from "@/components/PageHero";
import { lp, type Lang } from "@/lib/i18n";
import { JsonLd, both, breadcrumbs, pageMeta } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { getSite, getT } from "@/lib/store";

export async function boniMeta(lang: Lang): Promise<Metadata> {
  const t = await getT(lang);
  return pageMeta({
    lang,
    title: t("boni.seoTitle"),
    description: t("boni.seoDescription"),
    alternates: both("/boni"),
  });
}

export async function BoniView({ lang }: { lang: Lang }) {
  const { casinos } = await getSite(lang);
  const t = await getT(lang);
  return (
    <>
      <JsonLd data={breadcrumbs(lang, [{ name: t("header.nav2"), path: lp(lang, "/boni") }])} />
      <PageHero
        eyebrow={t("boni.eyebrow")}
        title={rich(t("boni.title"))}
        lead={t("boni.lead")}
      >
        <BonusTabs lang={lang} />
      </PageHero>
      <BonusGrid casinos={casinos} empty={t("boni.empty")} />
    </>
  );
}
