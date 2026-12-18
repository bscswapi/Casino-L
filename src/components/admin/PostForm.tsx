"use client";

import Link from "next/link";
import { startTransition, useActionState, useState } from "react";
import { savePost } from "@/app/admin/actions";
import { CATEGORY_EN, POST_CATEGORIES, type Post } from "@/lib/types";
import { slugify } from "@/lib/utils";
import { Field, ImageInput, useDirtyGuard, Notice, SubmitButton, Toggle } from "./inputs";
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

  const guard = useDirtyGuard();

  return (
    <form onSubmit={(e) => { guard.markSaved(); onSubmit(e); }} onChange={guard.onChange} className="space-y-6">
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
          <Field label="Обложка" hint="Загрузите файл или вставьте ссылку (лучше 1600×800). Пусто — будет золотой орнамент.">
            <ImageInput name="coverUrl" value={cover} onChange={setCover} maxSize={1600} />
          </Field>
        </div>
      </div>

      <EnglishSection post={post} />

      <div className="sticky bottom-0 z-10 -mx-4 flex items-center justify-between gap-4 border-t hairline bg-nyx/90 px-4 py-4 backdrop-blur md:-mx-8 md:px-8">
        <Link href="/admin/posts" className="text-[0.74rem] tracking-[0.18em] text-ash uppercase hover:text-marble">
          ← Назад
        </Link>
        <SubmitButton pending={pending}>{isNew ? "Опубликовать" : "Сохранить"}</SubmitButton>
      </div>
    </form>
  );
}

/** Английская версия статьи. Статья появляется на /en, только когда заполнены заголовок и текст. */
function EnglishSection({ post }: { post: Post }) {
  const en = post.en ?? {};
  const [title, setTitle] = useState(en.title ?? "");
  const [slug, setSlug] = useState(en.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(en.slug));
  const [content, setContent] = useState(en.content ?? "");
  const [excerpt, setExcerpt] = useState(en.excerpt ?? "");
  const [seoTitle, setSeoTitle] = useState(en.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(en.seoDescription ?? "");
  const ready = title.trim() !== "" && content.trim() !== "";
  const path = `/en/guides/${slug || post.slug || "…"}`;

  return (
    <details open={ready} className="plaque group">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 md:px-7">
        <span>
          <span className="inscription block text-[1.05rem] text-marble">English - английская версия</span>
          <span className="mt-1 block text-[0.8rem] text-dust">
            Статья появится на английском сайте ({path}), когда заполнены заголовок и текст. Иначе её там нет.
          </span>
        </span>
        <span className="shrink-0 text-[0.72rem] tracking-[0.14em] uppercase">
          {ready ? <span className="text-laurel">на /en</span> : <span className="text-dust">не переведено</span>}
          <span className="ml-3 inline-block text-aurum transition-transform group-open:rotate-90">›</span>
        </span>
      </summary>
      <div className="grid gap-6 border-t hairline p-5 md:p-7 xl:grid-cols-[minmax(0,1fr)_22rem]" lang="en">
        <div className="grid content-start gap-5">
          <Field label="Title (English)">
            <input
              name="en.title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              className="field font-display text-[1.2rem]"
            />
          </Field>
          <Field label="Excerpt" hint="Карточка и описание в Google">
            <textarea name="en.excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} className="field" />
          </Field>
          <Field label="Article text" hint="## Heading · ### Subheading · - list item · > quote · **bold** · [text](https://link)">
            <textarea
              name="en.content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={18}
              className="field font-mono text-[0.85rem] leading-relaxed"
            />
          </Field>
          <div className="grid gap-5 border-t hairline pt-6 lg:grid-cols-2">
            <div className="grid content-start gap-5">
              <Field label="SEO title" hint="Пусто - заголовок статьи">
                <input name="en.seoTitle" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="field" />
              </Field>
              <Field label="SEO description" hint="Пусто - excerpt">
                <textarea name="en.seoDescription" value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} rows={3} className="field" />
              </Field>
            </div>
            <div>
              <p className="mb-2 text-[0.68rem] tracking-[0.18em] text-ash uppercase">Так будет в поиске</p>
              <SeoPreview title={seoTitle} description={seoDescription} path={path} fallbackTitle={title || "Title"} fallbackDescription={excerpt} />
            </div>
          </div>
        </div>
        <div className="grid content-start gap-5">
          <Field label="Адрес (English)" hint={`${path} - пусто: соберётся из заголовка`}>
            <input
              name="en.slug"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              className="field"
            />
          </Field>
          <Field label="Category" hint={`Пусто - «${CATEGORY_EN[post.category] ?? post.category}»`}>
            <input name="en.category" defaultValue={en.category} list="post-categories-en" className="field" />
            <datalist id="post-categories-en">
              {Object.values(CATEGORY_EN).map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </Field>
        </div>
      </div>
    </details>
  );
}
