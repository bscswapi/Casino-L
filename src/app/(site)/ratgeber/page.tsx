import type { Metadata } from "next";
import { PostCard } from "@/components/Cards";
import { PageHero } from "@/components/PageHero";
import { JsonLd, breadcrumbs, pageMeta } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { getSite, getT } from "@/lib/store";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta({
    title: t("ratgeber.seoTitle"),
    description: t("ratgeber.seoDescription"),
    path: "/ratgeber",
  });
}

export default async function GuidesPage() {
  const { posts } = await getSite();
  const t = await getT();
  const [first, ...rest] = posts;
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: t("header.nav3"), path: "/ratgeber" }])} />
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
