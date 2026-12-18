import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { RankingList } from "@/components/RankingList";
import { SectionHead } from "@/components/ui";
import { lp, type Lang } from "@/lib/i18n";
import { JsonLd, abs, both, breadcrumbs, pageMeta } from "@/lib/seo";
import { rich } from "@/lib/rich";
import { getSite, getT } from "@/lib/store";
import { noStars } from "@/lib/texts";
import { isWagerFree, score } from "@/lib/utils";

export async function casinosMeta(lang: Lang): Promise<Metadata> {
  const t = await getT(lang);
  return pageMeta({
    lang,
    title: t("casinos.seoTitle"),
    description: t("casinos.seoDescription"),
    alternates: both("/casinos"),
  });
}

export async function CasinosView({ lang }: { lang: Lang }) {
  const { casinos } = await getSite(lang);
  const t = await getT(lang);
  const href = (path: string) => lp(lang, path);
  const listName = noStars(t("casinos.title"));
  return (
    <>
      <JsonLd
        data={[
          breadcrumbs(lang, [{ name: t("casino.crumbList"), path: href("/casinos") }]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: listName,
            numberOfItems: casinos.length,
            itemListElement: casinos.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: abs(href(`/casinos/${c.slug}`)) })),
          },
        ]}
      />
      <PageHero
        eyebrow={t("casinos.eyebrow")}
        title={rich(t("casinos.title"))}
        lead={t("casinos.lead", { count: casinos.length })}
      />
      <section className="pb-10">
        <div className="container-x">
          <RankingList casinos={casinos} showSort />
        </div>
      </section>

      {casinos.length > 0 && (
        <section className="py-16">
          <div className="container-x">
            <SectionHead eyebrow={t("casinos.tableEyebrow")} title={rich(t("casinos.tableTitle"))} />
            <div className="mt-10 -mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
              <table className="w-full min-w-[46rem] border-collapse text-left text-[0.9rem]">
                <caption className="sr-only">{listName}</caption>
                <thead>
                  <tr className="border-b hairline text-[0.64rem] tracking-[0.18em] text-dust uppercase">
                    {[
                      "#",
                      t("casinos.thCasino"),
                      t("common.bonus"),
                      t("common.wager"),
                      t("common.minDeposit"),
                      t("common.payout"),
                      t("casinos.thLicense"),
                      t("casinos.thRating"),
                    ].map((h) => (
                      <th key={h} scope="col" className="px-3 py-4 font-normal">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {casinos.map((c, i) => (
                    <tr key={c.id} className="border-b hairline transition-colors hover:bg-basalt/60">
                      <td className="px-3 py-4 font-display text-dust">{String(i + 1).padStart(2, "0")}</td>
                      <th scope="row" className="px-3 py-4 font-normal">
                        <Link href={href(`/casinos/${c.slug}`)} className="font-display text-[1.05rem] text-marble hover:text-ember">
                          {c.name}
                        </Link>
                      </th>
                      <td className="px-3 py-4 text-ash">{c.bonusTitle}</td>
                      <td className={`px-3 py-4 whitespace-nowrap ${isWagerFree(c.wager) ? "text-laurel" : "text-ash"}`}>{c.wager}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-ash">{c.minDeposit}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-ember">{c.payoutSpeed}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-ash">{c.license}</td>
                      <td className="px-3 py-4 font-display text-[1.05rem] text-marble">{score(c.rating, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
