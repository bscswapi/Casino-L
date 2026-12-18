import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { ButtonLink } from "@/components/ui";
import { rich } from "@/lib/rich";
import { lp, type Lang } from "@/lib/i18n";
import { JsonLd, both, breadcrumbs, pageMeta } from "@/lib/seo";
import { getT } from "@/lib/store";
import { noStars, telHref } from "@/lib/texts";

export async function responsibleMeta(lang: Lang): Promise<Metadata> {
  const t = await getT(lang);
  return pageMeta({
    lang,
    title: t("responsible.seoTitle"),
    description: t("responsible.seoDescription"),
    alternates: both("/verantwortungsvoll-spielen"),
  });
}

export async function ResponsibleView({ lang }: { lang: Lang }) {
  const t = await getT(lang);
  const phone = t("common.phone");
  return (
    <>
      <JsonLd data={breadcrumbs(lang, [{ name: noStars(t("responsible.title")), path: lp(lang, "/verantwortungsvoll-spielen") }])} />
      <TextPage
        eyebrow={t("responsible.eyebrow")}
        title={rich(t("responsible.title"))}
        lead={t("responsible.lead")}
        source={t("responsible.body")}
      >
        {phone && (
          <div className="plaque mt-12 flex max-w-[44rem] flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow text-garnet">{t("responsible.boxLabel")}</p>
              <p className="mt-2 font-display text-[1.8rem] tracking-[0.04em] text-marble">{phone}</p>
            </div>
            <ButtonLink href={telHref(phone)}>{t("responsible.call")}</ButtonLink>
          </div>
        )}
      </TextPage>
    </>
  );
}
