"use client";

import Link from "next/link";
import type { Casino, Post } from "@/lib/types";
import { bonusText } from "@/lib/texts";
import { formatDate, isWagerFree, score } from "@/lib/utils";
import { CopyCode } from "./CopyCode";
import { useLang, useLp, useT } from "./TextsProvider";
import { CasinoLogo, ClaimButton, Spear } from "./ui";

export function BonusCard({ casino }: { casino: Casino }) {
  const t = useT();
  const lang = useLang();
  const href = useLp();
  return (
    <article className="plaque flex h-full flex-col p-6 transition-colors duration-500 hover:border-aurum/40">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <CasinoLogo name={casino.name} logoUrl={casino.logoUrl} accent={casino.accent} size="sm" />
          <div className="min-w-0">
            <Link
              href={href(`/casinos/${casino.slug}`)}
              className="block truncate font-display text-[1.15rem] tracking-[0.03em] text-marble hover:text-ember"
            >
              {casino.name}
            </Link>
            <p className="text-[0.72rem] text-dust">★ {score(casino.rating, lang)} · {casino.license}</p>
          </div>
        </div>
        <span className="chip shrink-0 border-ember/40 text-ember">{bonusText(t, casino.bonusType, "label")}</span>
      </div>

      <p className="mt-6 font-display text-[1.55rem] leading-snug tracking-[0.02em] text-marble">{casino.bonusTitle}</p>
      {casino.bonusDetails && <p className="mt-3 text-[0.92rem] leading-relaxed text-ash">{casino.bonusDetails}</p>}

      <dl className="mt-6 grid grid-cols-3 border-y hairline text-center">
        {[
          [t("common.wager"), casino.wager],
          [t("common.minDepositShort"), casino.minDeposit],
          [t("common.payout"), casino.payoutSpeed],
        ].map(([k, v], i) => (
          <div key={k} className={`py-3.5 ${i ? "border-l hairline" : ""}`}>
            <dt className="text-[0.6rem] tracking-[0.18em] text-dust uppercase">{k}</dt>
            <dd className={`mt-1 text-[0.88rem] ${i === 0 && isWagerFree(v) ? "text-laurel" : "text-marble"}`}>{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        {casino.promoCode ? <CopyCode code={casino.promoCode} /> : <span className="text-[0.75rem] text-dust">{t("common.noCode")}</span>}
        <ClaimButton slug={casino.slug} label={t("common.claim")} />
      </div>
    </article>
  );
}

export function PostCard({ post, large = false }: { post: Post; large?: boolean }) {
  const t = useT();
  const lang = useLang();
  const href = useLp();
  return (
    <Link href={href(`/ratgeber/${post.slug}`)} className="group plaque flex h-full flex-col overflow-hidden transition-colors duration-500 hover:border-aurum/40">
      <div className={`relative overflow-hidden ${large ? "aspect-[16/9]" : "aspect-[16/8]"}`}>
        {post.coverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-dawn)] group-hover:scale-105"
          />
        ) : (
          <PostCover title={post.title} category={post.category} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow text-[0.62rem]">
          {post.category} <span className="text-dust">· {formatDate(post.date, lang)}</span>
        </p>
        <h3 className={`mt-3 font-display leading-snug tracking-[0.02em] text-marble transition-colors group-hover:text-ember ${large ? "text-[1.7rem]" : "text-[1.3rem]"}`}>
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-[0.93rem] leading-relaxed text-ash">{post.excerpt}</p>
        <span className="mt-auto flex items-center gap-3 pt-6 text-[0.7rem] tracking-[0.18em] text-aurum uppercase">
          {t("common.readMore")} <Spear />
        </span>
      </div>
    </Link>
  );
}

/** Обложка-заглушка, если в статье нет картинки */
function PostCover({ title, category }: { title: string; category: string }) {
  const hue = [...title].reduce((a, c) => a + c.charCodeAt(0), 0) % 4;
  const glows = [
    "radial-gradient(90% 120% at 85% 10%, rgba(240,180,106,0.35), transparent 60%)",
    "radial-gradient(90% 120% at 15% 0%, rgba(200,161,95,0.35), transparent 60%)",
    "radial-gradient(90% 120% at 50% 110%, rgba(210,119,102,0.3), transparent 60%)",
    "radial-gradient(90% 120% at 90% 90%, rgba(143,180,138,0.28), transparent 60%)",
  ];
  return (
    <div className="absolute inset-0 bg-umber" style={{ backgroundImage: glows[hue] }}>
      <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full text-aurum/20 transition-transform duration-[1.2s] ease-[var(--ease-dawn)] group-hover:scale-105" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {[18, 30, 42, 54].map((r) => (
          <circle key={r} cx="160" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="0.4" />
        ))}
        <path d="M160 26 L163 47 L184 50 L163 53 L160 74 L157 53 L136 50 L157 47 Z" fill="currentColor" className="text-aurum/40" />
      </svg>
      <span className="absolute bottom-4 left-5 inscription text-[0.7rem] tracking-[0.3em] text-marble/60">{category}</span>
    </div>
  );
}
