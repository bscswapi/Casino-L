import Link from "next/link";
import { bonusPath, lp, type Lang } from "@/lib/i18n";
import { getT } from "@/lib/store";
import { bonusText } from "@/lib/texts";
import { BONUS_TYPES, type Casino } from "@/lib/types";
import { BonusCard } from "./Cards";

const tab = (on: boolean) =>
  `whitespace-nowrap border px-4 py-2 text-[0.7rem] tracking-[0.16em] uppercase transition-colors duration-300 ${
    on ? "border-ember bg-ember/10 text-ember" : "border-aurum/20 text-ash hover:border-aurum/50 hover:text-marble"
  }`;

/** Вкладки типов бонусов — обычные ссылки на /boni/<slug>, чтобы Google их видел */
export async function BonusTabs({ lang, active }: { lang: Lang; active?: string }) {
  const t = await getT(lang);
  return (
    <nav aria-label={t("boni.tabsLabel")} className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
      <Link href={lp(lang, "/boni")} className={tab(!active)}>
        {t("common.all")}
      </Link>
      {BONUS_TYPES.map((b) => (
        <Link key={b.id} href={bonusPath(lang, b.id)} className={tab(active === b.id)}>
          {bonusText(t, b.id, "short")}
        </Link>
      ))}
    </nav>
  );
}

export function BonusGrid({ casinos, empty }: { casinos: Casino[]; empty: string }) {
  return (
    <section className="pb-10">
      <div className="container-x">
        {casinos.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {casinos.map((c) => (
              <BonusCard key={c.id} casino={c} />
            ))}
          </div>
        ) : (
          <p className="border hairline p-12 text-center text-ash">{empty}</p>
        )}
      </div>
    </section>
  );
}
