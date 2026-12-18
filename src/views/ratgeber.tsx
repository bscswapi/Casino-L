import type { Metadata } from "next";
import { PostCard } from "@/components/Cards";
import { PageHero } from "@/components/PageHero";
import { lp, type Lang } from "@/lib/i18n";
import { JsonLd, both, breadcrumbs, pageMeta } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { getSite, getT } from "@/lib/store";

export async function ratgeberMeta(lang: Lang): Promise<Metadata> {
  const t = await getT(lang);
  return pageMeta({
    lang,
    title: t("ratgeber.seoTitle"),
    description: t("ratgeber.seoDescription"),
    alternates: both("/ratgeber"),
  });
}

export async function RatgeberView({ lang }: { lang: Lang }) {
  const { posts } = await getSite(lang);
  const t = await getT(lang);
  const [first, ...rest] = posts;
  return (
    <>
      <JsonLd data={breadcrumbs(lang, [{ name: t("header.nav3"), path: lp(lang, "/ratgeber") }])} />
      <PageHero
        eyebrow={t("ratgeber.eyebrow")}
        title={rich(t("ratgeber.title"))}
        lead={t("ratgeber.lead")}
      />
      <section className="pb-10">
        <div className="container-x">
          {first ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="md:col-span-2 lg:row-span-2">
                <PostCard post={first} large />
              </div>
              {rest.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          ) : (
            <p className="border hairline p-12 text-center text-ash">{t("ratgeber.empty")}</p>
          )}
        </div>
      </section>
    </>
  );
}
