import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { BonusGrid, BonusTabs } from "@/components/BonusList";
import { PageHero } from "@/components/PageHero";
import { bonusPath, lp, type Lang } from "@/lib/i18n";
import { JsonLd, both, breadcrumbs, pageMeta } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { getSite, getT } from "@/lib/store";
import { bonusText, noStars } from "@/lib/texts";
import { BONUS_TYPES } from "@/lib/types";

export type BonusTypeParams = { params: Promise<{ typ: string }> };

/** Тип бонуса по адресу. Принимаем и немецкий, и английский slug (переключатель языка, старые ссылки). */
const findType = async (params: BonusTypeParams["params"]) => {
  const { typ } = await params;
  return BONUS_TYPES.find((b) => b.slug === typ || b.en.slug === typ);
};

export async function bonusTypeMeta(lang: Lang, { params }: BonusTypeParams): Promise<Metadata> {
  const type = await findType(params);
  if (!type) return {};
  const t = await getT(lang);
  return pageMeta({
    lang,
    title: noStars(t("boni.typeSeoTitle", { title: bonusText(t, type.id, "title") })),
    description: bonusText(t, type.id, "intro"),
    alternates: both(`/boni/${type.slug}`),
  });
}

export async function BonusTypeView({ lang, params }: BonusTypeParams & { lang: Lang }) {
  const type = await findType(params);
  if (!type) notFound();
  const path = bonusPath(lang, type.id);
  // Slug другого языка → правильный адрес
  if ((await params).typ !== (lang === "en" ? type.en.slug : type.slug)) permanentRedirect(path);
  const { casinos } = await getSite(lang);
  const list = casinos.filter((c) => c.bonusType === type.id);
  const t = await getT(lang);
  const label = bonusText(t, type.id, "label");

  return (
    <>
      <JsonLd
        data={breadcrumbs(lang, [
          { name: t("header.nav2"), path: lp(lang, "/boni") },
          { name: label, path },
        ])}
      />
      <PageHero
        eyebrow={t("boni.typeEyebrow", { count: list.length, offers: list.length === 1 ? t("common.offer1") : t("common.offerMany") })}
        title={rich(bonusText(t, type.id, "title"))}
        lead={bonusText(t, type.id, "intro")}
      >
        <BonusTabs lang={lang} active={type.id} />
      </PageHero>
      <BonusGrid casinos={list} empty={t("boni.typeEmpty", { type: label })} />
    </>
  );
}
