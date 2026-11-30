import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BonusGrid, BonusTabs } from "@/components/BonusList";
import { PageHero } from "@/components/PageHero";
import { JsonLd, breadcrumbs, pageMeta } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { getSite, getT } from "@/lib/store";
import { bonusText, noStars } from "@/lib/texts";
import { BONUS_TYPES } from "@/lib/types";

type Props = { params: Promise<{ typ: string }> };

const findType = async (params: Props["params"]) => {
  const { typ } = await params;
  return BONUS_TYPES.find((b) => b.slug === typ);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const type = await findType(params);
  if (!type) return {};
  const t = await getT();
  return pageMeta({
    title: noStars(t("boni.typeSeoTitle", { title: bonusText(t, type.id, "title") })),
    description: bonusText(t, type.id, "intro"),
    path: `/boni/${type.slug}`,
  });
}

export default async function BonusTypePage({ params }: Props) {
  const type = await findType(params);
  if (!type) notFound();
  const { casinos } = await getSite();
  const list = casinos.filter((c) => c.bonusType === type.id);
  const t = await getT();
  const label = bonusText(t, type.id, "label");

  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: t("header.nav2"), path: "/boni" },
          { name: label, path: `/boni/${type.slug}` },
        ])}
      />
      <PageHero
        eyebrow={t("boni.typeEyebrow", { count: list.length, offers: list.length === 1 ? t("common.offer1") : t("common.offerMany") })}
        title={rich(bonusText(t, type.id, "title"))}
        lead={bonusText(t, type.id, "intro")}
      >
        <BonusTabs active={type.id} />
      </PageHero>
      <BonusGrid casinos={list} empty={t("boni.typeEmpty", { type: label })} />
    </>
  );
}
