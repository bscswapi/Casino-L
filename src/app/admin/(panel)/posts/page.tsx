import Link from "next/link";
import { ConfirmButton } from "@/components/admin/inputs";
import { AddLink, PageTitle, Saved } from "@/components/admin/PageTitle";
import { getDB } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { deletePost, togglePost } from "../../actions";

const btn =
  "grid h-9 place-items-center border border-aurum/20 px-3 text-[0.68rem] tracking-[0.12em] text-ash uppercase transition-colors hover:border-ember hover:text-marble";

export default async function AdminPosts({ searchParams }: { searchParams: Promise<{ saved?: string; q?: string }> }) {
  const { saved, q = "" } = await searchParams;
  const needle = q.trim().toLowerCase();
  const all = [...(await getDB()).posts].sort((a, b) => (a.date < b.date ? 1 : -1));
  const posts = needle ? all.filter((p) => `${p.title} ${p.category} ${p.slug}`.toLowerCase().includes(needle)) : all;

  return (
    <>
      <PageTitle title="Статьи" sub="Статьи раздела Ratgeber (пишите на немецком)" action={<AddLink href="/admin/posts/new">Написать статью</AddLink>} />
      <Saved show={saved === "1"} text="Статья сохранена" />
      {all.length > 4 && (
        <form className="mb-4 flex gap-2">
          <input name="q" defaultValue={q} placeholder="Поиск по заголовку…" className="field max-w-sm py-2.5" />
          {q && (
            <Link href="/admin/posts" className={btn}>
              Сбросить
            </Link>
          )}
        </form>
      )}
      <ul className="space-y-2">
        {posts.map((p) => (
          <li key={p.id} className={`plaque flex flex-wrap items-center gap-4 p-4 md:flex-nowrap ${p.published ? "" : "opacity-55"}`}>
            <div className="min-w-0 flex-1 basis-64">
              <p className="text-[0.62rem] tracking-[0.18em] text-aurum uppercase">
                {p.category} <span className="text-dust">· {formatDate(p.date)}</span>
                {!p.published && <span className="ml-2 text-garnet">· черновик</span>}
              </p>
              <Link href={`/admin/posts/${p.id}`} className="mt-1 block truncate font-display text-[1.15rem] text-marble hover:text-ember">
                {p.title}
              </Link>
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-1.5">
              <form action={togglePost}>
                <input type="hidden" name="id" value={p.id} />
                <button className={btn}>{p.published ? "Скрыть" : "Опубликовать"}</button>
              </form>
              <Link href={`/admin/posts/${p.id}`} className={btn}>
                Изменить
              </Link>
              {p.published && (
                <a href={`/ratgeber/${p.slug}`} target="_blank" className={btn}>
                  На сайте ↗
                </a>
              )}
              <form action={deletePost}>
                <input type="hidden" name="id" value={p.id} />
                <ConfirmButton message={`Удалить статью «${p.title}»?`} className={`${btn} border-garnet/50 text-garnet hover:border-garnet`}>
                  Удалить
                </ConfirmButton>
              </form>
            </div>
          </li>
        ))}
      </ul>
      {posts.length === 0 && <p className="border hairline p-10 text-center text-ash">Статей пока нет.</p>}
    </>
  );
}
