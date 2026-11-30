import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { rich } from "@/lib/rich";
import { pageMeta } from "@/lib/seo";
import { getSite, getT } from "@/lib/store";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta({ title: t("legal.privacySeoTitle"), description: t("legal.privacyDescription"), path: "/datenschutz", noindex: true });
}

export default async function PrivacyPage() {
  const { settings } = await getSite();
  const t = await getT();
  return <TextPage eyebrow={t("legal.eyebrow")} title={rich(t("legal.privacyTitle"))} source={settings.privacy} />;
}
