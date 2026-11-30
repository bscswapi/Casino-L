import type { Metadata } from "next";
import { BonusGrid, BonusTabs } from "@/components/BonusList";
import { PageHero } from "@/components/PageHero";
import { JsonLd, breadcrumbs, pageMeta } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { getSite, getT } from "@/lib/store";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta({
    title: t("boni.seoTitle"),
    description: t("boni.seoDescription"),
    path: "/boni",
  });
}

export default async function BonusesPage() {
  const { casinos } = await getSite();
  const t = await getT();
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: t("header.nav2"), path: "/boni" }])} />
      <PageHero
        eyebrow={t("boni.eyebrow")}
        title={rich(t("boni.title"))}
        lead={t("boni.lead")}
      >
        <BonusTabs />
      </PageHero>
      <BonusGrid casinos={casinos} empty={t("boni.empty")} />
    </>
  );
}
