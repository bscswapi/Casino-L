import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { rich } from "@/lib/rich";
import { pageMeta } from "@/lib/seo";
import { getSite, getT } from "@/lib/store";
import { noStars } from "@/lib/texts";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta({ title: noStars(t("legal.impressumTitle")), description: t("legal.impressumDescription"), path: "/impressum", noindex: true });
}

export default async function ImpressumPage() {
  const { settings } = await getSite();
  const t = await getT();
  return <TextPage eyebrow={t("legal.eyebrow")} title={rich(t("legal.impressumTitle"))} source={settings.impressum} />;
}
