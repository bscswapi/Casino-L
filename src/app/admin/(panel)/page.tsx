import Link from "next/link";
import { AddLink, PageTitle } from "@/components/admin/PageTitle";
import { CasinoLogo } from "@/components/ui";
import { getClicks, getDB } from "@/lib/store";

export default async function Dashboard() {
  const [db, clicks] = await Promise.all([getDB(), getClicks().catch(() => ({}) as Record<string, number>)]);
  const published = db.casinos.filter((c) => c.published);
  const totalClicks = Object.values(clicks).reduce((a, b) => a + b, 0);
  const top = [...db.casinos]
    .map((c) => ({ c, n: clicks[c.id] ?? 0 }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 8);
  const max = Math.max(1, ...top.map((t) => t.n));

  const stats = [
    { label: "Казино на сайте", value: `${published.length}`, sub: `всего ${db.casinos.length}` },
    { label: "Статей", value: `${db.posts.filter((p) => p.published).length}`, sub: `всего ${db.posts.length}` },
    { label: "Переходов по ссылкам", value: totalClicks.toLocaleString("ru-RU"), sub: "за всё время" },
  ];

  return (
    <>
      <PageTitle title="Дашборд" sub="Что на сайте и куда кликают" action={<AddLink href="/admin/casinos/new">Казино</AddLink>} />

      <dl className="grid gap-px border hairline bg-aurum/15 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="bg-nyx p-6">
            <dt className="text-[0.68rem] tracking-[0.18em] text-dust uppercase">{s.label}</dt>
            <dd className="mt-3 font-display text-[2.6rem] leading-none text-marble">{s.value}</dd>
            <dd className="mt-2 text-[0.8rem] text-dust">{s.sub}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section className="plaque p-6">
          <h2 className="inscription text-[1.05rem] text-marble">Клики по казино</h2>
          <ul className="mt-6 space-y-4">
            {top.map(({ c, n }) => (
              <li key={c.id} className="flex items-center gap-4">
                <CasinoLogo name={c.name} logoUrl={c.logoUrl} accent={c.accent} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <Link href={`/admin/casinos/${c.id}`} className="truncate text-marble hover:text-ember">
                      {c.name}
                    </Link>
                    <span className="font-display text-[1.1rem] text-marble">{n}</span>
                  </div>
                  <div className="mt-2 h-1 bg-aurum/10">
                    <div className="h-full bg-gradient-to-r from-aurum to-ember" style={{ width: `${(n / max) * 100}%` }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {totalClicks === 0 && <p className="mt-6 text-[0.85rem] text-dust">Кликов пока нет — они появятся, когда посетители начнут нажимать «Bonus sichern».</p>}
        </section>

        <section className="plaque p-6">
          <h2 className="inscription text-[1.05rem] text-marble">Быстрые действия</h2>
          <ul className="mt-6 divide-y divide-aurum/10 border-y hairline">
            {[
              { href: "/admin/casinos/new", label: "Добавить казино" },
              { href: "/admin/casinos", label: "Поменять порядок в рейтинге" },
              { href: "/admin/posts/new", label: "Написать статью" },
              { href: "/admin/texts", label: "Изменить тексты сайта" },
              { href: "/admin/settings", label: "Первый экран, SEO, ссылки, стрим" },
            ].map((a) => (
              <li key={a.href}>
                <Link href={a.href} className="flex items-center justify-between py-4 text-ash transition-colors hover:text-marble">
                  {a.label}
                  <span className="text-aurum">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
