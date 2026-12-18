"use client";

import Link from "next/link";
import type { Casino } from "@/lib/types";
import { isWagerFree, pad } from "@/lib/utils";
import { CopyCode } from "./CopyCode";
import { useLp, useT } from "./TextsProvider";
import { CasinoLogo, ClaimButton, Score, Star } from "./ui";

/** Строка рейтинга. Используется и на сайте, и как превью в админке. */
export function CasinoRow({ casino, rank, preview = false }: { casino: Casino; rank: number; preview?: boolean }) {
  const top = rank === 1;
  const t = useT();
  const href = useLp();
  return (
    <article
      className={`plaque group/row grid gap-5 p-5 transition-colors duration-500 hover:border-aurum/40 md:p-6 lg:grid-cols-[4.5rem_minmax(0,1.25fr)_minmax(0,1.4fr)_auto] lg:items-center lg:gap-8 ${
        top ? "border-aurum/45 bg-[radial-gradient(80%_120%_at_0%_0%,rgba(200,161,95,0.14),transparent_60%)]" : ""
      }`}
    >
      {/* Место */}
      <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-1">
        <span className={`font-display text-[2.6rem] leading-none ${top ? "gilded sweep" : "text-marble/25"}`}>
          {pad(rank)}
        </span>
        {top && <span className="eyebrow text-[0.6rem]">{t("common.winner")}</span>}
      </div>

      {/* Казино */}
      <div className="flex min-w-0 items-center gap-4">
        <CasinoLogo name={casino.name} logoUrl={casino.logoUrl} accent={casino.accent} />
        <div className="min-w-0">
          <h3 className="truncate font-display text-[1.45rem] leading-tight tracking-[0.03em] text-marble">
            {preview ? (
              casino.name || "Name"
            ) : (
              <Link href={href(`/casinos/${casino.slug}`)} className="transition-colors hover:text-ember">
                {casino.name}
              </Link>
            )}
          </h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {casino.tags.slice(0, 3).map((t) => (
              <span key={t} className="chip px-2 py-0.5 text-[0.6rem]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Бонус */}
      <div className="min-w-0 border-t hairline pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
        <p className="eyebrow text-[0.6rem] text-dust">{t("common.bonus")}</p>
        <p className="mt-1.5 font-display text-[1.3rem] leading-snug tracking-[0.02em] text-marble">
          {casino.bonusTitle || "—"}
        </p>
        <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.8rem] text-ash">
          <div className="flex gap-1.5">
            <dt className="text-dust">{t("common.wager")}</dt>
            <dd className={isWagerFree(casino.wager) ? "text-laurel" : ""}>{casino.wager}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="text-dust">{t("common.minDeposit")}</dt>
            <dd>{casino.minDeposit}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="text-dust">{t("common.payout")}</dt>
            <dd className="text-ember">{casino.payoutSpeed}</dd>
          </div>
        </dl>
      </div>

      {/* Действия */}
      <div className="flex flex-wrap items-center justify-between gap-4 lg:flex-col lg:items-end lg:justify-center">
        <div className="flex items-center gap-4">
          {casino.promoCode && <CopyCode code={casino.promoCode} className="hidden sm:inline-flex lg:hidden xl:inline-flex" />}
          <Score value={casino.rating} />
        </div>
        <div className="flex items-center gap-5">
          {!preview && (
            <Link
              href={href(`/casinos/${casino.slug}`)}
              className="text-[0.72rem] tracking-[0.18em] text-ash uppercase transition-colors hover:text-marble"
            >
              {t("common.review")}
            </Link>
          )}
          {preview ? (
            <span className="inline-flex items-center gap-3 bg-gradient-to-r from-aurum to-ember px-6 py-3.5 text-[0.76rem] font-medium tracking-[0.18em] text-nyx uppercase">
              {t("common.claim")} <Star className="h-2 w-2" />
            </span>
          ) : (
            <ClaimButton slug={casino.slug} label={t("common.claim")} />
          )}
        </div>
      </div>
    </article>
  );
}
