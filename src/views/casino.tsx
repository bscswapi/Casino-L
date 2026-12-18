import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CasinoRow } from "@/components/CasinoRow";
import { CopyCode } from "@/components/CopyCode";
import { CasinoLogo, ClaimButton, Meander, Score, Star } from "@/components/ui";
import { HREFLANG, lp, type Lang } from "@/lib/i18n";
import { casinoHasEnglish } from "@/lib/localize";
import { Markdown } from "@/lib/markdown";
import { JsonLd, abs, breadcrumbs, clip, pageMeta, plain, type Alternates } from "@/lib/seo";
import { getSite, getT } from "@/lib/store";
import { bonusText, noStars } from "@/lib/texts";
import type { Casino } from "@/lib/types";
import { formatDate, score } from "@/lib/utils";

export type CasinoParams = { params: Promise<{ slug: string }> };

async function find(lang: Lang, slug: string) {
  const { casinos, settings } = await getSite(lang);
  const index = casinos.findIndex((c) => c.slug === slug);
  return { casinos, settings, casino: casinos[index], rank: index + 1 };
}

/** Английская страница есть у всех казино, но в hreflang и индекс попадает только с переведённым обзором */
function alternates(lang: Lang, casino: Casino): Alternates {
  const de = `/casinos/${casino.slug}`;
  const translated = lang === "en" ? !casino.untranslated : casinoHasEnglish(casino);
  return translated ? { de, en: lp("en", de) } : { de };
}

const autoDescription = (lang: Lang, c: Casino) =>
  lang === "en"
    ? `${c.name} tested with real money: ${c.bonusTitle}. Payout ${c.payoutSpeed}, wagering ${c.wager}, licence ${c.license}. Our rating: ${score(c.rating, lang)}/10.`
    : `${c.name} im Echtgeld-Test: ${c.bonusTitle}. Auszahlung ${c.payoutSpeed}, Umsatz ${c.wager}, Lizenz ${c.license}. Unsere Note: ${score(c.rating)}/10.`;

export async function casinoMeta(lang: Lang, { params }: CasinoParams): Promise<Metadata> {
  const { casino } = await find(lang, (await params).slug);
  if (!casino) return {};
  const t = await getT(lang);
  return pageMeta({
    lang,
    title: casino.seoTitle || noStars(t("casino.seoTitle", { name: casino.name })),
    description: casino.seoDescription || autoDescription(lang, casino),
    alternates: alternates(lang, casino),
    absoluteTitle: Boolean(casino.seoTitle),
    noindex: Boolean(casino.untranslated),
  });
}

export async function CasinoView({ lang, params }: CasinoParams & { lang: Lang }) {
  const { casinos, casino, rank, settings } = await find(lang, (await params).slug);
  if (!casino) notFound();
  const t = await getT(lang);
  const href = (path: string) => lp(lang, path);
  const url = href(`/casinos/${casino.slug}`);

  const similar = casinos.filter((c) => c.id !== casino.id).slice(0, 3);
  const facts = [
    [t("casino.factType"), bonusText(t, casino.bonusType, "label")],
    [t("common.wager"), casino.wager],
    [t("casino.factMinDeposit"), casino.minDeposit],
    [t("casino.factPayout"), casino.payoutSpeed],
    [t("casino.factLicense"), casino.license],
    [t("casino.factFounded"), casino.founded],
  ].filter(([, v]) => v);

  const jsonLd = [
    breadcrumbs(lang, [
      { name: t("casino.crumbList"), path: href("/casinos") },
      { name: casino.name, path: url },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Review",
      name: `${casino.name} ${t("common.review")}`,
      url: abs(url),
      inLanguage: casino.untranslated ? HREFLANG.de : HREFLANG[lang],
      datePublished: casino.updatedAt.slice(0, 10),
      dateModified: casino.updatedAt.slice(0, 10),
      itemReviewed: { "@type": "Organization", name: casino.name, ...(casino.founded ? { foundingDate: casino.founded } : {}) },
      reviewRating: { "@type": "Rating", ratingValue: casino.rating, bestRating: 10, worstRating: 0 },
      author: { "@type": "Organization", name: settings.siteName, url: abs("/") },
      publisher: { "@id": abs("/#organization") },
      ...(casino.review ? { reviewBody: clip(plain(casino.review), 500) } : {}),
      ...(casino.pros.length
        ? { positiveNotes: { "@type": "ItemList", itemListElement: casino.pros.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p })) } }
        : {}),
      ...(casino.cons.length
        ? { negativeNotes: { "@type": "ItemList", itemListElement: casino.cons.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p })) } }
        : {}),
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="relative isolate overflow-hidden pt-36 pb-12 md:pt-44">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{ background: `radial-gradient(45% 70% at 15% 0%, ${casino.accent}33, transparent 70%)` }}
        />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="appear text-[0.7rem] tracking-[0.18em] text-dust uppercase">
            <Link href={href("/")} className="hover:text-marble">
              {t("casino.crumbHome")}
            </Link>
            <span className="mx-2">/</span>
            <Link href={href("/casinos")} className="hover:text-marble">
              {t("casino.crumbList")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ash">{casino.name}</span>
          </nav>
          <div className="appear mt-8 flex flex-col gap-8 md:flex-row md:items-center md:justify-between" style={{ animationDelay: "0.08s" }}>
            <div className="flex items-center gap-6">
              <CasinoLogo name={casino.name} logoUrl={casino.logoUrl} accent={casino.accent} size="lg" />
              <div>
                <p className="eyebrow">{t("casino.rank", { rank: String(rank).padStart(2, "0") })}</p>
                <h1 className="mt-2 inscription text-[clamp(2.2rem,5vw,3.8rem)] text-marble">
                  {casino.name} <span className="block text-[0.42em] tracking-[0.24em] text-ash">{t("casino.subtitle")}</span>
                </h1>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {casino.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Score value={casino.rating} size={84} />
              <div className="text-[0.75rem] leading-relaxed text-dust">
                {t("casino.ourScore")}
                <br />
                <span className="text-ash">{t("casino.checked", { date: formatDate(casino.updatedAt, lang) })}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x">
        <Meander />
      </div>

      <section className="py-12 md:py-16">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="lg:sticky lg:top-28 lg:order-2 lg:col-span-4 lg:self-start">
            <div className="plaque p-7">
              <p className="eyebrow flex items-center gap-2">
                <Star className="h-2 w-2" /> {t("casino.offer")}
              </p>
              <p className="mt-4 font-display text-[1.7rem] leading-snug tracking-[0.02em] text-marble">{casino.bonusTitle}</p>
              {casino.bonusDetails && <p className="mt-3 text-[0.92rem] leading-relaxed text-ash">{casino.bonusDetails}</p>}
              {casino.promoCode && (
                <div className="mt-6">
                  <p className="mb-2 text-[0.62rem] tracking-[0.18em] text-dust uppercase">{t("casino.code")}</p>
                  <CopyCode code={casino.promoCode} />
                </div>
              )}
              <ClaimButton slug={casino.slug} label={t("casino.goTo", { name: casino.name })} className="mt-7 w-full" />
              <dl className="mt-7 divide-y divide-aurum/10 border-t hairline text-[0.9rem]">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-3">
                    <dt className="text-dust">{k}</dt>
                    <dd className="text-right text-marble">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[0.72rem] leading-relaxed text-dust">{t("casino.terms")}</p>
            </div>
          </aside>

          <div className="lg:order-1 lg:col-span-8">
            {casino.coverUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={casino.coverUrl} alt={casino.name} loading="lazy" className="mb-10 aspect-[16/8] w-full border hairline object-cover" />
            )}
            {(casino.pros.length > 0 || casino.cons.length > 0) && (
              <div className="grid gap-px bg-aurum/15 sm:grid-cols-2">
                <div className="bg-nyx p-6 md:p-7">
                  <h2 className="eyebrow text-laurel">{t("casino.pros")}</h2>
                  <ul className="mt-5 space-y-3">
                    {casino.pros.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed text-marble/90">
                        <span className="mt-0.5 text-laurel">+</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-nyx p-6 md:p-7">
                  <h2 className="eyebrow text-garnet">{t("casino.cons")}</h2>
                  <ul className="mt-5 space-y-3">
                    {casino.cons.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed text-marble/90">
                        <span className="mt-0.5 text-garnet">−</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {casino.untranslated && t("lang.untranslated") && (
              <p className="mt-10 border-l-2 border-aurum/50 pl-4 text-[0.85rem] leading-relaxed text-dust">{t("lang.untranslated")}</p>
            )}
            {casino.review && (
              <div lang={casino.untranslated ? "de" : undefined}>
                <Markdown source={casino.review} className="mt-10" />
              </div>
            )}

            {casino.payments.length > 0 && (
              <div className="mt-12">
                <h2 className="inscription text-[1.35rem] text-marble md:text-[1.6rem]">{t("casino.payments")}</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {casino.payments.map((p) => (
                    <li key={p} className="border hairline bg-basalt px-4 py-2.5 text-[0.88rem] text-marble">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="py-12">
          <div className="container-x">
            <h2 className="inscription text-[1.6rem] text-marble md:text-[2rem]">{t("casino.similar")}</h2>
            <ol className="mt-8 space-y-3">
              {similar.map((c) => (
                <li key={c.id}>
                  <CasinoRow casino={c} rank={casinos.indexOf(c) + 1} />
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
    </>
  );
}
