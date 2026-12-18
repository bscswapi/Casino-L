"use client";

import { startTransition, useActionState, useState } from "react";
import { saveSettings } from "@/app/admin/actions";
import type { Settings, SettingsEn } from "@/lib/types";
import { Field, Notice, SubmitButton, Toggle } from "./inputs";
import { SeoPreview } from "./SeoPreview";

export function SettingsForm({ settings, en }: { settings: Settings; en: Required<SettingsEn> }) {
  const [state, action, pending] = useActionState(saveSettings, undefined);
  // onSubmit вместо action={} — чтобы React не сбрасывал поля формы после ошибки
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
  const s = settings;
  const [seoTitle, setSeoTitle] = useState(s.seoTitle);
  const [seoDescription, setSeoDescription] = useState(s.seoDescription);

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <Notice state={state} />
      <p className="text-[0.9rem] leading-relaxed text-ash">
        Основной сайт на немецком - тексты здесь пишите по-немецки, обращение на «du». Английская версия (/en) - в блоке English внизу.
      </p>
      <div className="grid gap-6 xl:grid-cols-2">
        <fieldset className="plaque grid content-start gap-5 p-5 md:p-7">
          <h2 className="inscription text-[1.05rem] text-marble">Бренд</h2>
          <Field label="Название сайта" hint="В логотипе, заголовках вкладок и футере">
            <input name="siteName" defaultValue={s.siteName} className="field" />
          </Field>
          <Field label="Слоган">
            <input name="tagline" defaultValue={s.tagline} className="field" />
          </Field>
          <Field label="Объявление над шапкой" hint="Пусто — полоска скрыта">
            <input name="announcement" defaultValue={s.announcement} className="field" />
          </Field>
          <Toggle name="ageGate" label="Окно «Вам есть 18?» при первом визите" defaultChecked={s.ageGate} />
        </fieldset>

        <fieldset className="plaque grid content-start gap-5 p-5 md:p-7">
          <h2 className="inscription text-[1.05rem] text-marble">Первый экран</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Заголовок">
              <input name="heroTitle" defaultValue={s.heroTitle} className="field" />
            </Field>
            <Field label="Золотая часть заголовка">
              <input name="heroAccent" defaultValue={s.heroAccent} className="field" />
            </Field>
          </div>
          <Field label="Текст под заголовком">
            <textarea name="heroText" defaultValue={s.heroText} rows={3} className="field" />
          </Field>
        </fieldset>

        <fieldset className="plaque grid content-start gap-5 p-5 md:p-7">
          <h2 className="inscription text-[1.05rem] text-marble">Контакты и соцсети</h2>
          <Field label="Стрим (Kick / Twitch / YouTube)" hint="Показывается в футере. Пусто — скрыто">
            <input name="streamUrl" defaultValue={s.streamUrl} className="field" placeholder="https://kick.com/…" />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Discord">
              <input name="discordUrl" defaultValue={s.discordUrl} className="field" />
            </Field>
            <Field label="Telegram">
              <input name="telegramUrl" defaultValue={s.telegramUrl} className="field" />
            </Field>
          </div>
          <Field label="Email для связи">
            <input name="contactEmail" type="email" defaultValue={s.contactEmail} className="field" />
          </Field>
        </fieldset>

        <fieldset className="plaque grid content-start gap-5 p-5 md:p-7">
          <h2 className="inscription text-[1.05rem] text-marble">Футер</h2>
          <Field label="Дисклеймер" hint="Партнёрское раскрытие и предупреждение об азартных играх">
            <textarea name="footerNote" defaultValue={s.footerNote} rows={5} className="field" />
          </Field>
        </fieldset>

        <fieldset className="plaque grid content-start gap-5 p-5 md:p-7 xl:col-span-2">
          <h2 className="inscription text-[1.05rem] text-marble">SEO главной</h2>
          <div className="grid gap-6 xl:grid-cols-2">
            <div className="grid content-start gap-5">
              <Field label="Title главной" hint="До 60 символов, главный ключ в начале: «Online Casino», «Casino Bonus»…">
                <input name="seoTitle" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="field" />
              </Field>
              <Field label="Description главной" hint="До 160 символов. Это текст под ссылкой в Google">
                <textarea name="seoDescription" value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} rows={3} className="field" />
              </Field>
              <Field label="Google Search Console" hint="Код подтверждения (meta-тег целиком или только content). Sitemap: /sitemap.xml">
                <input name="googleVerification" defaultValue={s.googleVerification} className="field" placeholder='<meta name="google-site-verification" content="…" />' />
              </Field>
            </div>
            <div>
              <p className="mb-2 text-[0.68rem] tracking-[0.18em] text-ash uppercase">Так будет в поиске</p>
              <SeoPreview title={seoTitle} description={seoDescription} path="/" fallbackTitle={`${s.siteName} — ${s.tagline}`} fallbackDescription={s.heroText} />
            </div>
          </div>
          <Field label="SEO-текст на главной" hint="Блок «Online Casino Guide» над FAQ. Markdown: ## заголовок, - список, **жирный**. Пусто — блок скрыт">
            <textarea name="homeSeoText" defaultValue={s.homeSeoText} rows={14} className="field font-mono text-[0.85rem] leading-relaxed" />
          </Field>
        </fieldset>

        <fieldset className="plaque grid content-start gap-5 p-5 md:p-7">
          <h2 className="inscription text-[1.05rem] text-marble">Impressum</h2>
          <Field label="Текст страницы /impressum" hint="В Германии обязателен. Замените всё в [квадратных скобках] на данные владельца">
            <textarea name="impressum" defaultValue={s.impressum} rows={14} className="field font-mono text-[0.85rem] leading-relaxed" />
          </Field>
        </fieldset>

        <fieldset className="plaque grid content-start gap-5 p-5 md:p-7">
          <h2 className="inscription text-[1.05rem] text-marble">Datenschutz</h2>
          <Field label="Текст страницы /datenschutz" hint="Шаблон под этот сайт (без трекинга). Добавите аналитику — допишите сюда">
            <textarea name="privacy" defaultValue={s.privacy} rows={14} className="field font-mono text-[0.85rem] leading-relaxed" />
          </Field>
        </fieldset>
      </div>

      <EnglishSettings en={en} siteName={s.siteName} />

      <div className="sticky bottom-0 z-10 -mx-4 flex justify-end border-t hairline bg-nyx/90 px-4 py-4 backdrop-blur md:-mx-8 md:px-8">
        <SubmitButton pending={pending}>Сохранить настройки</SubmitButton>
      </div>
    </form>
  );
}

/** Английская версия главной и правовых страниц (/en). Название сайта, контакты и окно 18+ общие. */
function EnglishSettings({ en, siteName }: { en: Required<SettingsEn>; siteName: string }) {
  const [seoTitle, setSeoTitle] = useState(en.seoTitle);
  const [seoDescription, setSeoDescription] = useState(en.seoDescription);
  const mono = "field font-mono text-[0.85rem] leading-relaxed";
  return (
    <details className="plaque group">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 md:px-7">
        <span>
          <span className="inscription block text-[1.05rem] text-marble">English - английская версия сайта (/en)</span>
          <span className="mt-1 block text-[0.8rem] text-dust">
            Первый экран, SEO главной, дисклеймер, Impressum и Datenschutz на английском. Надписи, FAQ и методика - в «Текстах» → English.
          </span>
        </span>
        <span className="shrink-0 text-aurum transition-transform group-open:rotate-90">›</span>
      </summary>
      <div className="grid gap-6 border-t hairline p-5 md:p-7 xl:grid-cols-2" lang="en">
        <div className="grid content-start gap-5">
          <h3 className="inscription text-[0.95rem] text-marble">Brand & hero</h3>
          <Field label="Tagline">
            <input name="en_tagline" defaultValue={en.tagline} className="field" />
          </Field>
          <Field label="Announcement bar" hint="Пусто - полоска на английском сайте скрыта">
            <input name="en_announcement" defaultValue={en.announcement} className="field" />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Hero title">
              <input name="en_heroTitle" defaultValue={en.heroTitle} className="field" />
            </Field>
            <Field label="Hero title, gold part">
              <input name="en_heroAccent" defaultValue={en.heroAccent} className="field" />
            </Field>
          </div>
          <Field label="Hero text">
            <textarea name="en_heroText" defaultValue={en.heroText} rows={3} className="field" />
          </Field>
          <Field label="Footer disclaimer">
            <textarea name="en_footerNote" defaultValue={en.footerNote} rows={4} className="field" />
          </Field>
        </div>
        <div className="grid content-start gap-5">
          <h3 className="inscription text-[0.95rem] text-marble">SEO (English home page)</h3>
          <Field label="Title" hint="До 60 символов">
            <input name="en_seoTitle" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="field" />
          </Field>
          <Field label="Description" hint="До 160 символов">
            <textarea name="en_seoDescription" value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} rows={3} className="field" />
          </Field>
          <SeoPreview title={seoTitle} description={seoDescription} path="/en" fallbackTitle={siteName} fallbackDescription={en.heroText} />
        </div>
        <Field label="SEO text on the home page" hint="Блок «Online Casino Guide» над FAQ. Пусто - английский текст по умолчанию" className="xl:col-span-2">
          <textarea name="en_homeSeoText" defaultValue={en.homeSeoText} rows={12} className={mono} />
        </Field>
        <Field label="Legal notice (/en/imprint)" hint="Пусто - показывается немецкий Impressum с пометкой «действует немецкий оригинал»">
          <textarea name="en_impressum" defaultValue={en.impressum} rows={10} className={mono} />
        </Field>
        <Field label="Privacy policy (/en/privacy)" hint="Пусто - показывается немецкий Datenschutz с той же пометкой">
          <textarea name="en_privacy" defaultValue={en.privacy} rows={10} className={mono} />
        </Field>
      </div>
    </details>
  );
}
