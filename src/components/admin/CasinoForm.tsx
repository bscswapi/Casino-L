"use client";

import Link from "next/link";
import { startTransition, useActionState, useState } from "react";
import { saveCasino } from "@/app/admin/actions";
import { CasinoRow } from "@/components/CasinoRow";
import { BONUS_TYPES, PRESET_PAYMENTS, PRESET_TAGS, type Casino } from "@/lib/types";
import { score, slugify } from "@/lib/utils";
import { ChipsInput, Field, useDirtyGuard, ImageInput, Notice, SubmitButton, Toggle } from "./inputs";
import { SeoPreview } from "./SeoPreview";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="plaque p-5 md:p-7">
      <legend className="sr-only">{title}</legend>
      <h2 className="inscription mb-6 text-[1.05rem] text-marble">{title}</h2>
      <div className="grid gap-5">{children}</div>
    </fieldset>
  );
}

export function CasinoForm({ casino, isNew }: { casino: Casino; isNew: boolean }) {
  const [state, action, pending] = useActionState(saveCasino, undefined);
  // onSubmit вместо action={} — чтобы React не сбрасывал поля формы после ошибки
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
  const [c, setC] = useState(casino);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const set = <K extends keyof Casino>(k: K, v: Casino[K]) => setC((prev) => ({ ...prev, [k]: v }));
  const text = (k: keyof Casino) => ({
    name: k,
    value: String(c[k] ?? ""),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(k, e.target.value as never),
    className: "field",
  });

  const guard = useDirtyGuard();

  return (
    <form onSubmit={(e) => { guard.markSaved(); onSubmit(e); }} onChange={guard.onChange} className="space-y-6">
      <input type="hidden" name="id" value={isNew ? "" : c.id} />

      {/* Превью */}
      <div>
        <p className="mb-3 text-[0.68rem] tracking-[0.18em] text-dust uppercase">Превью в рейтинге</p>
        <CasinoRow casino={{ ...c, rating: Number(c.rating) || 0 }} rank={1} preview />
      </div>

      <Notice state={state} />

      <div className="grid gap-6 xl:grid-cols-2">
        <Section title="Основное">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Название">
              <input
                {...text("name")}
                required
                onChange={(e) => {
                  set("name", e.target.value);
                  if (!slugTouched) set("slug", slugify(e.target.value));
                }}
              />
            </Field>
            <Field label="Адрес страницы" hint={`/casinos/${c.slug || "…"}`}>
              <input
                {...text("slug")}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", e.target.value);
                }}
              />
            </Field>
          </div>
          <Field label="Логотип" hint="Нажмите «Загрузить файл» (JPG, PNG, WebP — сожмётся сам) или вставьте ссылку. Пусто — будут инициалы.">
            <ImageInput name="logoUrl" value={c.logoUrl} onChange={(v) => set("logoUrl", v)} maxSize={400} />
          </Field>
          <Field label="Картинка казино (скриншот / баннер)" hint="Необязательно. Показывается на странице обзора над текстом. Лучше широкая, от 1200 px.">
            <ImageInput name="coverUrl" value={c.coverUrl} onChange={(v) => set("coverUrl", v)} maxSize={1600} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Цвет бренда">
              <div className="flex gap-2">
                <input type="color" name="accent" value={c.accent} onChange={(e) => set("accent", e.target.value)} className="h-[2.85rem] w-14 shrink-0 cursor-pointer border hairline bg-transparent p-1" />
                <input value={c.accent} onChange={(e) => set("accent", e.target.value)} className="field min-w-0" />
              </div>
            </Field>
            <Field label="Оценка (0–10)">
              <input {...text("rating")} type="number" min={0} max={10} step={0.1} onChange={(e) => set("rating", e.target.value as unknown as number)} />
            </Field>
            <Field label="Лицензия">
              <input {...text("license")} placeholder="GGL (Deutschland) / Malta (MGA)" />
            </Field>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Год основания">
              <input {...text("founded")} placeholder="2022" />
            </Field>
            <Field label="Партнёрская ссылка" hint="Кнопки ведут через /go/… — клики считаются в дашборде">
              <input {...text("affiliateUrl")} type="url" placeholder="https://…" />
            </Field>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-4 pt-1">
            <Toggle name="published" label="Опубликовано" defaultChecked={c.published} />
            <Toggle name="featured" label="«Казино месяца» на главной" defaultChecked={c.featured} />
          </div>
        </Section>

        <Section title="Бонус">
          <Field label="Заголовок бонуса">
            <input {...text("bonusTitle")} placeholder="200 % bis 2.000 € + 150 Freispiele" />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Тип бонуса">
              <select {...text("bonusType")}>
                {BONUS_TYPES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label} — /boni/{b.slug}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Промокод">
              <input {...text("promoCode")} placeholder="Необязательно" />
            </Field>
          </div>
          <Field label="Детали бонуса">
            <textarea {...text("bonusDetails")} rows={2} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-3">
            <p className="-mb-2 text-[0.75rem] text-dust">
            Пишите по-немецки, как увидит посетитель. «Ohne Umsatz» подсвечивается зелёным. Скорость выплат — «Min.», «Std.» или «Tage»: по ним работает сортировка.
          </p>
          <Field label="Вейджер (Umsatz)">
              <input {...text("wager")} placeholder="35x / Ohne Umsatz" />
            </Field>
            <Field label="Мин. депозит">
              <input {...text("minDeposit")} placeholder="20 €" />
            </Field>
            <Field label="Скорость выплат">
              <input {...text("payoutSpeed")} placeholder="< 1 Std. / < 10 Min. / 1–3 Tage" />
            </Field>
          </div>
        </Section>

        <Section title="Теги и оплата">
          <Field label="Теги (по ним фильтр на сайте)">
            <ChipsInput name="tags" presets={PRESET_TAGS} value={c.tags} onChange={(v) => set("tags", v)} />
          </Field>
          <Field label="Способы оплаты">
            <ChipsInput name="payments" presets={PRESET_PAYMENTS} value={c.payments} onChange={(v) => set("payments", v)} />
          </Field>
        </Section>

        <Section title="Плюсы и минусы">
          <Field label="Плюсы" hint="Каждый с новой строки">
            <textarea name="pros" defaultValue={c.pros.join("\n")} rows={4} className="field" />
          </Field>
          <Field label="Минусы" hint="Каждый с новой строки">
            <textarea name="cons" defaultValue={c.cons.join("\n")} rows={3} className="field" />
          </Field>
        </Section>
      </div>

      <Section title="Обзор">
        <Field label="Текст обзора (на немецком)" hint="## Заголовок · ### Подзаголовок · - пункт списка · > цитата · **жирный** · [текст](https://ссылка) · пустая строка = новый абзац">
          <textarea name="review" defaultValue={c.review} rows={14} className="field font-mono text-[0.85rem] leading-relaxed" />
        </Field>
      </Section>

      <Section title="SEO">
        <div className="grid gap-6 xl:grid-cols-2">
          <div className="grid content-start gap-5">
            <Field label="Title для Google" hint="До 60 символов. Пусто — соберётся сам: «Name Test 2026: Bonus, Auszahlung & Erfahrungen»">
              <input {...text("seoTitle")} placeholder={`${c.name || "Name"} Test ${new Date().getFullYear()}: Bonus & Erfahrungen`} />
            </Field>
            <Field label="Description для Google" hint="До 160 символов. Пусто — соберётся из бонуса, выплат и оценки">
              <textarea {...text("seoDescription")} rows={3} />
            </Field>
          </div>
          <div>
            <p className="mb-2 text-[0.68rem] tracking-[0.18em] text-ash uppercase">Так будет в поиске</p>
            <SeoPreview
              title={c.seoTitle}
              description={c.seoDescription}
              path={`/casinos/${c.slug || "…"}`}
              fallbackTitle={`${c.name || "Name"} Test ${new Date().getFullYear()}: Bonus, Auszahlung & Erfahrungen`}
              fallbackDescription={`${c.name || "Name"} im Echtgeld-Test: ${c.bonusTitle}. Auszahlung ${c.payoutSpeed}, Umsatz ${c.wager}, Lizenz ${c.license}. Unsere Note: ${score(Number(c.rating) || 0)}/10.`}
            />
          </div>
        </div>
      </Section>

      <div className="sticky bottom-0 z-10 -mx-4 flex items-center justify-between gap-4 border-t hairline bg-nyx/90 px-4 py-4 backdrop-blur md:-mx-8 md:px-8">
        <Link href="/admin/casinos" className="text-[0.74rem] tracking-[0.18em] text-ash uppercase hover:text-marble">
          ← Назад
        </Link>
        <SubmitButton pending={pending}>{isNew ? "Добавить казино" : "Сохранить"}</SubmitButton>
      </div>
    </form>
  );
}
