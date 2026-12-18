import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/Cards";
import { CopyCode } from "@/components/CopyCode";
import { Faq } from "@/components/Faq";
import { RankingList } from "@/components/RankingList";
import { ButtonLink, CasinoLogo, ClaimButton, Meander, Score, SectionHead, Spear, Star } from "@/components/ui";
import { Markdown } from "@/lib/markdown";
import { rich } from "@/lib/rich";
import { bonusPath, lp, type Lang } from "@/lib/i18n";
import { JsonLd, abs, both, pageMeta } from "@/lib/seo";
import { getSite, getT } from "@/lib/store";
import { bonusText, noStars } from "@/lib/texts";
import { BONUS_TYPES } from "@/lib/types";
import { isWagerFree, toRoman } from "@/lib/utils";

export async function homeMeta(lang: Lang): Promise<Metadata> {
  const { settings } = await getSite(lang);
  return pageMeta({
    lang,
    title: settings.seoTitle || `${settings.siteName} — ${settings.tagline}`,
    description: settings.seoDescription || settings.heroText,
    alternates: both("/"),
    absoluteTitle: true,
  });
}

export async function HomeView({ lang }: { lang: Lang }) {
  const { settings, casinos, posts, faq: faqPairs, steps } = await getSite(lang);
  const t = await getT(lang);
  const href = (path: string) => lp(lang, path);
  const top = casinos.find((c) => c.featured) ?? casinos[0];
  const faq = faqPairs.map((f) => ({ q: f.title, a: f.text }));
  const trust = t("home.trust").split("\n").map((l) => l.trim()).filter(Boolean);

  const stats = [
    { value: String(casinos.length), label: t("home.stat1") },
    { value: String(casinos.filter((c) => isWagerFree(c.wager)).length), label: t("home.stat2") },
    { value: String(casinos.filter((c) => c.payments.some((p) => /paypal/i.test(p))).length), label: t("home.stat3") },
    { value: t("home.stat4Value"), label: t("home.stat4") },
  ];

  const typeCounts = BONUS_TYPES.map((b) => ({
    id: b.id,
    href: bonusPath(lang, b.id),
    label: bonusText(t, b.id, "label"),
    count: casinos.filter((c) => c.bonusType === b.id).length,
  }));

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: noStars(t("home.rankTitle")),
            itemListOrder: "https://schema.org/ItemListOrderAscending",
            numberOfItems: casinos.length,
            itemListElement: casinos.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.name,
              url: abs(href(`/casinos/${c.slug}`)),
            })),
          },
          ...(faq.length
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
                },
              ]
            : []),
        ]}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-40 pb-20 md:pt-48 md:pb-28">
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_78%_35%,rgba(200,161,95,0.16),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(40%_50%_at_0%_0%,rgba(240,180,106,0.08),transparent_70%)]" />
          <svg viewBox="0 0 600 600" className="spin-slow absolute top-1/2 right-[-18rem] h-[52rem] w-[52rem] -translate-y-1/2 text-aurum/[0.12] md:right-[-10rem] lg:right-[-6rem]">
            <defs>
              <path id="ring" d="M300 300 m-250 0 a250 250 0 1 1 500 0 a250 250 0 1 1 -500 0" />
            </defs>
            <circle cx="300" cy="300" r="290" fill="none" stroke="currentColor" strokeWidth="0.6" />
            <circle cx="300" cy="300" r="268" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 6" />
            <circle cx="300" cy="300" r="200" fill="none" stroke="currentColor" strokeWidth="0.6" />
            <text fill="currentColor" className="font-display" fontSize="15" letterSpacing="8">
              <textPath href="#ring">
                {t("home.ring")}
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-nyx to-transparent" />
        </div>

        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="appear eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-aurum/60" />
              {t("home.updated", { count: casinos.length })}
            </p>
            <h1 className="appear mt-7 inscription text-[clamp(2.1rem,5.2vw,4.4rem)] text-balance text-marble" style={{ animationDelay: "0.1s" }}>
              {settings.heroTitle}{" "}
              <span className="gilded sweep block" style={{ animationDelay: "0.6s" }}>
                {settings.heroAccent}
              </span>
            </h1>
            <p className="appear mt-8 max-w-xl text-[1.08rem] leading-relaxed text-ash" style={{ animationDelay: "0.25s" }}>
              {settings.heroText}
            </p>
            <div className="appear mt-10 flex flex-wrap items-center gap-x-8 gap-y-3" style={{ animationDelay: "0.4s" }}>
              <ButtonLink href="#ranking">{t("home.btnRanking")}</ButtonLink>
              <ButtonLink href={href("/boni")} variant="ghost">
                {t("home.btnBonuses")}
              </ButtonLink>
            </div>
            <ul className="appear mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem] text-dust" style={{ animationDelay: "0.5s" }}>
              {trust.map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <span className="text-laurel">✓</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>

          {top && (
            <div className="appear lg:col-span-5" style={{ animationDelay: "0.5s" }}>
              <div className="plaque relative p-7 shadow-[0_40px_120px_-40px_rgba(200,161,95,0.35)] md:p-9">
                <div className="flex items-center justify-between">
                  <p className="eyebrow flex items-center gap-2">
                    <Star className="h-2 w-2" /> {t("home.topEyebrow")}
                  </p>
                  <span className="font-display text-[0.9rem] text-dust">{t("home.topNo")}</span>
                </div>
                <div className="mt-7 flex items-center gap-5">
                  <CasinoLogo name={top.name} logoUrl={top.logoUrl} accent={top.accent} size="lg" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-[2rem] leading-tight tracking-[0.03em] text-marble">{top.name}</p>
                    <p className="mt-1 text-[0.82rem] text-dust">
                      {top.license}
                      {top.founded && ` · ${t("home.since", { year: top.founded })}`}
                    </p>
                  </div>
                  <Score value={top.rating} size={64} />
                </div>
                <Meander className="mt-7 h-3 opacity-70" />
                <p className="mt-6 font-display text-[1.6rem] leading-snug tracking-[0.02em] text-marble">{top.bonusTitle}</p>
                <dl className="mt-5 grid grid-cols-3 gap-3 text-[0.82rem]">
                  {[
                    [t("common.wager"), top.wager],
                    [t("common.minDepositShort"), top.minDeposit],
                    [t("common.payout"), top.payoutSpeed],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[0.62rem] tracking-[0.18em] text-dust uppercase">{k}</dt>
                      <dd className="mt-1 text-marble">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <ClaimButton slug={top.slug} label={t("common.claim")} className="flex-1" />
                  {top.promoCode && <CopyCode code={top.promoCode} />}
                </div>
                <Link
                  href={href(`/casinos/${top.slug}`)}
                  className="group mt-5 inline-flex items-center gap-3 text-[0.7rem] tracking-[0.18em] text-ash uppercase hover:text-marble"
                >
                  {t("home.readReview", { name: top.name })} <Spear />
                </Link>
                <p className="mt-5 border-t hairline pt-4 text-[0.68rem] leading-relaxed text-dust">{t("common.terms")}</p>
              </div>
            </div>
          )}
        </div>

        {/* Цифры */}
        <div className="container-x mt-20">
          <dl className="grid grid-cols-2 border-y hairline md:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`px-2 py-7 md:px-8 ${i % 2 ? "border-l hairline" : ""} ${i > 1 ? "border-t hairline md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
                <dd className="font-display text-[2.4rem] leading-none text-marble">{s.value}</dd>
                <dt className="mt-3 text-[0.68rem] tracking-[0.2em] text-dust uppercase">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* РЕЙТИНГ */}
      <section id="ranking" className="py-16 md:py-24">
        <div className="container-x">
          <SectionHead
            eyebrow={t("home.rankEyebrow")}
            title={rich(t("home.rankTitle"))}
            lead={t("home.rankLead")}
            action={
              <ButtonLink href={href("/casinos")} variant="ghost">
                {t("home.rankBtn")}
              </ButtonLink>
            }
          />
          <div className="mt-12">
            <RankingList casinos={casinos} limit={6} />
          </div>
        </div>
      </section>

      {/* ТИПЫ БОНУСОВ */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <SectionHead eyebrow={t("home.typesEyebrow")} title={rich(t("home.typesTitle"))} />
          <ul className="mt-12 grid grid-cols-2 gap-px border hairline bg-aurum/15 md:grid-cols-3">
            {typeCounts.map((b, i) => (
              <li key={b.id} className="bg-nyx">
                <Link
                  href={b.href}
                  className="group relative flex h-full flex-col justify-between gap-10 p-6 transition-colors duration-500 hover:bg-basalt md:p-8"
                >
                  <span className="font-display text-[0.95rem] text-dust">{toRoman(i + 1)}</span>
                  <div>
                    <h3 className="inscription text-[1.05rem] break-words text-marble transition-colors group-hover:text-ember hyphens-auto md:text-[1.35rem]" lang={lang}>
                      {b.label}
                    </h3>
                    <p className="mt-2 flex items-center gap-3 text-[0.8rem] text-ash">
                      {b.count} {b.count === 1 ? t("common.offer1") : t("common.offerMany")}
                      <Spear className="text-aurum" />
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* МЕТОДИКА */}
      <section id="methodik" className="relative py-16 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead eyebrow={t("home.methodEyebrow")} title={rich(t("home.methodTitle"))} />
            <p className="mt-6 max-w-sm leading-relaxed text-ash">{t("home.methodLead")}</p>
          </div>
          <ol className="grid gap-px bg-aurum/15 sm:grid-cols-2 lg:col-span-8">
            {steps.map((s, i) => (
              <li key={i} className="bg-nyx p-7 md:p-9">
                <span className="gilded font-display text-[2.8rem] leading-none">{toRoman(i + 1)}</span>
                <h3 className="mt-6 inscription text-[1.2rem] text-marble">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ash">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* РАТГЕБЕР */}
      {posts.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container-x">
            <SectionHead
              eyebrow={t("home.postsEyebrow")}
              title={rich(t("home.postsTitle"))}
              action={
                <ButtonLink href={href("/ratgeber")} variant="ghost">
                  {t("home.postsBtn")}
                </ButtonLink>
              }
            />
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {posts.slice(0, 3).map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SEO-ТЕКСТ ИЗ АДМИНКИ */}
      {settings.homeSeoText.trim() && (
        <section className="py-16 md:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHead eyebrow={t("home.seoEyebrow")} title={rich(t("home.seoTitle"))} />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <Markdown source={settings.homeSeoText} className="[&>h2:first-child]:pt-0" />
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faq.length > 0 && (
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead eyebrow={t("home.faqEyebrow")} title={rich(t("home.faqTitle"))} />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={faq} />
          </div>
        </div>
      </section>
      )}

      {/* ОТВЕТСТВЕННАЯ ИГРА */}
      <section className="py-10">
        <div className="container-x">
          <div className="plaque flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="flex items-start gap-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-garnet/60 font-display text-lg text-garnet">
                18+
              </span>
              <div>
                <h2 className="inscription text-[1.4rem] text-marble">{rich(t("home.rgTitle"))}</h2>
                <p className="mt-2 max-w-2xl leading-relaxed text-ash">{t("home.rgText")}</p>
              </div>
            </div>
            <ButtonLink href={href("/verantwortungsvoll-spielen")} className="shrink-0">
              {t("home.rgBtn")}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
