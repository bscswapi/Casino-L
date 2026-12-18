"use client";

import { useMemo, useState } from "react";
import type { Casino } from "@/lib/types";
import { CasinoRow } from "./CasinoRow";
import { useT } from "./TextsProvider";

type Sort = "rank" | "rating" | "payout";

/** Грубая оценка скорости выплаты в минутах — для сортировки */
function payoutMinutes(s: string) {
  const t = s.toLowerCase();
  const n = parseFloat(t.replace(",", ".").match(/\d+(\.\d+)?/)?.[0] ?? "999");
  if (/sofort|instant/.test(t)) return 0;
  if (/min/.test(t)) return n;
  if (/std|stunde|hour|hrs?\b|\bh\b/.test(t)) return n * 60;
  if (/tag|day/.test(t)) return n * 1440;
  return 99999;
}

export function RankingList({
  casinos,
  limit,
  showSort = false,
}: {
  casinos: Casino[];
  limit?: number;
  showSort?: boolean;
}) {
  const t = useT();
  const tags = useMemo(() => {
    const count = new Map<string, number>();
    casinos.forEach((c) => c.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 7).map(([t]) => t);
  }, [casinos]);

  const [tag, setTag] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("rank");
  const [expanded, setExpanded] = useState(false);

  const list = useMemo(() => {
    const ranked = casinos.map((c, i) => ({ c, rank: i + 1 }));
    let out = tag ? ranked.filter(({ c }) => c.tags.includes(tag)) : ranked;
    if (sort === "rating") out = [...out].sort((a, b) => b.c.rating - a.c.rating);
    if (sort === "payout") out = [...out].sort((a, b) => payoutMinutes(a.c.payoutSpeed) - payoutMinutes(b.c.payoutSpeed));
    return out;
  }, [casinos, tag, sort]);

  const visible = limit && !expanded ? list.slice(0, limit) : list;

  const chip = (active: boolean) =>
    `whitespace-nowrap border px-4 py-2 text-[0.7rem] tracking-[0.16em] uppercase transition-colors duration-300 ${
      active ? "border-ember bg-ember/10 text-ember" : "border-aurum/20 text-ash hover:border-aurum/50 hover:text-marble"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          <button type="button" className={chip(tag === null)} onClick={() => setTag(null)}>
            {t("common.all")}
          </button>
          {tags.map((t) => (
            <button key={t} type="button" className={chip(tag === t)} onClick={() => setTag(tag === t ? null : t)}>
              {t}
            </button>
          ))}
        </div>
        {showSort && (
          <label className="flex shrink-0 items-center gap-3 text-[0.7rem] tracking-[0.16em] text-dust uppercase">
            {t("ranking.sort")}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="border border-aurum/20 bg-basalt px-3 py-2 text-[0.75rem] tracking-[0.1em] text-marble uppercase"
            >
              <option value="rank">{t("ranking.sortRank")}</option>
              <option value="rating">{t("ranking.sortRating")}</option>
              <option value="payout">{t("ranking.sortPayout")}</option>
            </select>
          </label>
        )}
      </div>

      <ol className="mt-8 space-y-3">
        {visible.map(({ c, rank }) => (
          <li key={c.id}>
            <CasinoRow casino={c} rank={rank} />
          </li>
        ))}
      </ol>

      {visible.length === 0 && (
        <p className="mt-10 border hairline p-10 text-center text-ash">{t("ranking.empty")}</p>
      )}

      {limit && list.length > limit && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="group inline-flex items-center gap-3 border border-aurum/30 px-6 py-3.5 text-[0.74rem] tracking-[0.18em] text-ash uppercase transition-colors hover:border-ember hover:text-marble"
          >
            {expanded ? t("ranking.less") : t("ranking.more", { count: list.length })}
          </button>
        </div>
      )}
    </div>
  );
}
