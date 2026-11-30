"use client";

import Link from "next/link";
import { startTransition, useActionState, useState } from "react";
import { savePost } from "@/app/admin/actions";
import { POST_CATEGORIES, type Post } from "@/lib/types";
import { slugify } from "@/lib/utils";
import { Field, ImageInput, Notice, SubmitButton, Toggle } from "./inputs";
import { SeoPreview } from "./SeoPreview";

export function PostForm({ post, isNew }: { post: Post; isNew: boolean }) {
  const [state, action, pending] = useActionState(savePost, undefined);
  // onSubmit вместо action={} — чтобы React не сбрасывал поля формы после ошибки
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
  const [title, setTitle] = useState(post.title);
  const [slug, setSlug] = useState(post.slug);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [cover, setCover] = useState(post.coverUrl);
  const [excerpt, setExcerpt] = useState(post.excerpt);
  const [seoTitle, setSeoTitle] = useState(post.seoTitle);
  const [seoDescription, setSeoDescription] = useState(post.seoDescription);

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <input type="hidden" name="id" value={isNew ? "" : post.id} />
      <Notice state={state} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="plaque grid gap-5 p-5 md:p-7">
          <Field label="Заголовок (на немецком)">
            <input
              name="title"
              value={title}
              required
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              className="field font-display text-[1.2rem]"
            />
          </Field>
          <Field label="Короткое описание" hint="Показывается в карточке и в поиске Google">
            <textarea name="excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} className="field" />
          </Field>
          <Field label="Текст статьи" hint="## Заголовок · ### Подзаголовок · - пункт списка · > цитата · **жирный** · [текст](https://ссылка)">
            <textarea name="content" defaultValue={post.content} rows={22} className="field font-mono text-[0.85rem] leading-relaxed" />
          </Field>

          <div className="grid gap-5 border-t hairline pt-6 lg:grid-cols-2">
            <div className="grid content-start gap-5">
              <p className="inscription text-[1.05rem] text-marble">SEO</p>
              <Field label="Title для Google" hint="До 60 символов. Пусто — используется заголовок статьи">
                <input name="seoTitle" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="field" />
              </Field>
              <Field label="Description для Google" hint="До 160 символов. Пусто — используется короткое описание">
                <textarea name="seoDescription" value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} rows={3} className="field" />
              </Field>
            </div>
            <div>
              <p className="mb-2 text-[0.68rem] tracking-[0.18em] text-ash uppercase">Так будет в поиске</p>
              <SeoPreview
                title={seoTitle}
                description={seoDescription}
                path={`/ratgeber/${slug || "…"}`}
                fallbackTitle={title || "Titel"}
                fallbackDescription={excerpt}
              />
            </div>
          </div>
        </div>

        <div className="plaque grid content-start gap-5 p-5 md:p-7">
          <Toggle name="published" label="Опубликовано" defaultChecked={post.published} />
          <Field label="Адрес" hint={`/ratgeber/${slug || "…"}`}>
            <input
              name="slug"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              className="field"
            />
          </Field>
          <Field label="Рубрика">
            <input name="category" defaultValue={post.category} list="post-categories" className="field" />
            <datalist id="post-categories">
              {POST_CATEGORIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </Field>
          <Field label="Дата">
            <input type="date" name="date" defaultValue={post.date} className="field" />
          </Field>
          <Field label="Обложка" hint="Ссылка на картинку (лучше 1600×800). Пусто — будет золотой орнамент.">
            <ImageInput name="coverUrl" value={cover} onChange={setCover} allowUpload={false} />
          </Field>
          {cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cover} alt="" className="aspect-[2/1] w-full border hairline object-cover" />
          )}
        </div>
      </div>

      <div className="sticky bottom-0 z-10 -mx-4 flex items-center justify-between gap-4 border-t hairline bg-nyx/90 px-4 py-4 backdrop-blur md:-mx-8 md:px-8">
        <Link href="/admin/posts" className="text-[0.74rem] tracking-[0.18em] text-ash uppercase hover:text-marble">
          ← Назад
        </Link>
        <SubmitButton pending={pending}>{isNew ? "Опубликовать" : "Сохранить"}</SubmitButton>
      </div>
    </form>
  );
}
