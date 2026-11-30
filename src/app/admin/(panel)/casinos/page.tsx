import Link from "next/link";
import { ConfirmButton } from "@/components/admin/inputs";
import { AddLink, PageTitle, Saved } from "@/components/admin/PageTitle";
import { CasinoLogo } from "@/components/ui";
import { getClicks, getDB } from "@/lib/store";
import { bonusLabel } from "@/lib/utils";
import { deleteCasino, duplicateCasino, moveCasino, toggleCasino } from "../../actions";

const iconBtn =
  "grid h-9 w-9 place-items-center border border-aurum/20 text-ash transition-colors hover:border-ember hover:text-marble disabled:opacity-30 disabled:hover:border-aurum/20";

export default async function AdminCasinos({ searchParams }: { searchParams: Promise<{ saved?: string; q?: string }> }) {
  const { saved, q = "" } = await searchParams;
  const [db, clicks] = await Promise.all([getDB(), getClicks().catch(() => ({}) as Record<string, number>)]);
  const all = [...db.casinos].sort((a, b) => a.order - b.order);
  const needle = q.trim().toLowerCase();
  const casinos = needle ? all.filter((c) => `${c.name} ${c.slug} ${c.bonusTitle}`.toLowerCase().includes(needle)) : all;

  return (
    <>
      <PageTitle
        title="Казино"
        sub="Порядок здесь = место в рейтинге на сайте"
        action={<AddLink href="/admin/casinos/new">Добавить казино</AddLink>}
      />
      <Saved show={saved === "1"} text="Сохранено — изменения уже на сайте" />

      {all.length > 4 && (
        <form className="mb-4 flex gap-2">
          <input name="q" defaultValue={q} placeholder="Поиск по названию или бонусу…" className="field max-w-sm py-2.5" />
          {q && (
            <Link href="/admin/casinos" className="grid place-items-center border border-aurum/20 px-4 text-[0.7rem] tracking-[0.12em] text-ash uppercase hover:text-marble">
              Сбросить
            </Link>
          )}
        </form>
      )}
      {needle && <p className="mb-3 text-[0.8rem] text-dust">Поиск включён: стрелки ↑↓ при поиске меняют порядок во всём рейтинге, а не только в найденном.</p>}
      <ol className="space-y-2">
        {casinos.map((c, i) => (
          <li key={c.id} className={`plaque flex flex-wrap items-center gap-4 p-4 md:flex-nowrap ${c.published ? "" : "opacity-55"}`}>
            <span className="w-8 shrink-0 font-display text-[1.4rem] text-marble/40">{String(all.indexOf(c) + 1).padStart(2, "0")}</span>
            <CasinoLogo name={c.name} logoUrl={c.logoUrl} accent={c.accent} size="sm" />
            <div className="min-w-0 flex-1 basis-48">
              <Link href={`/admin/casinos/${c.id}`} className="font-display text-[1.2rem] text-marble hover:text-ember">
                {c.name}
              </Link>
              {c.featured && <span className="chip ml-3 border-ember/40 py-0.5 text-[0.58rem] text-ember">Казино месяца</span>}
              <p className="truncate text-[0.82rem] text-dust">
                {bonusLabel(c.bonusType)} · {c.bonusTitle || "без бонуса"}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-6 text-center text-[0.8rem]">
              <div>
                <div className="font-display text-[1.15rem] text-marble">{c.rating.toFixed(1)}</div>
                <div className="text-[0.6rem] tracking-[0.16em] text-dust uppercase">оценка</div>
              </div>
              <div>
                <div className="font-display text-[1.15rem] text-marble">{clicks[c.id] ?? 0}</div>
                <div className="text-[0.6rem] tracking-[0.16em] text-dust uppercase">клики</div>
              </div>
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-1.5">
              <form action={moveCasino}>
                <input type="hidden" name="id" value={c.id} />
                <input type="hidden" name="dir" value="up" />
                <button className={iconBtn} disabled={all[0]?.id === c.id} aria-label="Выше">↑</button>
              </form>
              <form action={moveCasino}>
                <input type="hidden" name="id" value={c.id} />
                <input type="hidden" name="dir" value="down" />
                <button className={iconBtn} disabled={all[all.length - 1]?.id === c.id} aria-label="Ниже">↓</button>
              </form>
              <form action={toggleCasino}>
                <input type="hidden" name="id" value={c.id} />
                <button className={`${iconBtn} w-auto px-3 text-[0.68rem] tracking-[0.12em] uppercase`}>
                  {c.published ? "Скрыть" : "Показать"}
                </button>
              </form>
              <Link href={`/admin/casinos/${c.id}`} className={`${iconBtn} w-auto px-3 text-[0.68rem] tracking-[0.12em] uppercase`}>
                Изменить
              </Link>
              {c.published && (
                <a href={`/casinos/${c.slug}`} target="_blank" className={`${iconBtn} w-auto px-3 text-[0.68rem] tracking-[0.12em] uppercase`} title="Открыть страницу на сайте">
                  На сайте ↗
                </a>
              )}
              <form action={duplicateCasino}>
                <input type="hidden" name="id" value={c.id} />
                <button className={`${iconBtn} w-auto px-3 text-[0.68rem] tracking-[0.12em] uppercase`} title="Создать копию и открыть её">
                  Копия
                </button>
              </form>
              <form action={deleteCasino}>
                <input type="hidden" name="id" value={c.id} />
                <ConfirmButton message={`Удалить «${c.name}»? Это нельзя отменить.`} className={`${iconBtn} w-auto border-garnet/50 px-3 text-[0.68rem] tracking-[0.12em] text-garnet uppercase hover:border-garnet`}>
                  Удалить
                </ConfirmButton>
              </form>
            </div>
          </li>
        ))}
      </ol>
      {casinos.length === 0 && <p className="border hairline p-10 text-center text-ash">{needle ? "Ничего не найдено." : "Пока пусто — добавьте первое казино."}</p>}
    </>
  );
}
