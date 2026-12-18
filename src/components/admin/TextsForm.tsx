"use client";

import { startTransition, useActionState, useMemo, useRef, useState } from "react";
import { saveTexts } from "@/app/admin/actions";
import type { Lang } from "@/lib/i18n";
import { TEXT_GROUPS, type Pair } from "@/lib/texts";
import { Notice, SubmitButton } from "./inputs";

type Props = { lang: Lang; defaults: Record<string, string>; texts: Record<string, string>; faq: Pair[]; steps: Pair[] };

const norm = (s: string) => s.toLowerCase().replace(/ё/g, "е");

export function TextsForm({ lang, defaults, texts, faq, steps }: Props) {
  const [state, action, pending] = useActionState(saveTexts, undefined);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const q = norm(query.trim());

  // Что совпало с поиском: по подписи, ключу, тексту по умолчанию и текущему тексту
  const matches = useMemo(() => {
    if (!q) return null;
    const set = new Set<string>();
    for (const g of TEXT_GROUPS)
      for (const f of g.fields)
        if ([f.label, f.key, defaults[f.key] ?? "", texts[f.key] ?? ""].some((s) => norm(s).includes(q))) set.add(f.key);
    return set;
  }, [q, texts, defaults]);

  const extraGroups = [
    { id: "faq", title: "FAQ на главной", hint: "Вопрос и ответ. Попадает и в разметку FAQPage для Google", items: faq, a: "Вопрос", b: "Ответ" },
    { id: "steps", title: lang === "en" ? "Шаги методики «How We Test»" : "Шаги методики «So testen wir»", hint: "Номер (I, II, III…) ставится сам", items: steps, a: "Заголовок шага", b: "Текст" },
  ];

  return (
    <form onSubmit={onSubmit} className="space-y-4" lang={lang}>
      <input type="hidden" name="lang" value={lang} />
      <Notice state={state} />

      <div className="plaque grid gap-3 p-5 md:p-6">
        <p className="text-[0.9rem] leading-relaxed text-ash">
          {lang === "en"
            ? "Английская версия сайта (/en): каждая надпись по-английски. Немецкие тексты не меняются. Сохраняется сразу всё."
            : "Здесь каждая надпись сайта. Пишите по-немецки, обращение на «du». Сохраняется сразу всё."}
        </p>
        <ul className="grid gap-1 text-[0.82rem] leading-relaxed text-dust md:grid-cols-2">
          <li>
            <code className="text-marble">*слово*</code> в заголовке — слово станет золотым
          </li>
          <li>
            <code className="text-marble">{"{year}"}</code> год, <code className="text-marble">{"{month}"}</code> месяц,{" "}
            <code className="text-marble">{"{site}"}</code> название, <code className="text-marble">{"{phone}"}</code> телефон помощи
          </li>
          <li>Пустое поле — надпись не показывается</li>
          <li>
            Кнопка <span className="text-marble">↺</span> возвращает текст по умолчанию
          </li>
        </ul>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Найти текст: вставьте фразу с сайта, например «${lang === "en" ? "Claim Bonus" : "Bonus sichern"}»`}
          className="field mt-2"
        />
      </div>

      {TEXT_GROUPS.map((g) => {
        const visible = matches ? g.fields.filter((f) => matches.has(f.key)) : g.fields;
        const isOpen = matches ? visible.length > 0 : !!open[g.id];
        const changed = g.fields.filter((f) => f.key in texts).length;
        return (
          <section key={g.id} className={`plaque ${matches && visible.length === 0 ? "hidden" : ""}`}>
            <GroupHead
              title={g.title}
              hint={g.hint}
              count={matches ? visible.length : g.fields.length}
              changed={changed}
              open={isOpen}
              onToggle={() => setOpen((o) => ({ ...o, [g.id]: !isOpen }))}
            />
            {/* Поля всегда в DOM (просто скрыты), чтобы форма отправляла всё */}
            <div className={`grid gap-5 border-t hairline p-5 md:grid-cols-2 md:p-7 ${isOpen ? "" : "hidden"}`}>
              {g.fields.map((f) => (
                <TextField
                  key={f.key}
                  name={f.key}
                  label={f.label}
                  hint={f.hint}
                  def={defaults[f.key] ?? f.def}
                  value={texts[f.key] ?? defaults[f.key] ?? f.def}
                  rows={f.rows}
                  md={f.md}
                  hidden={!!matches && !matches.has(f.key)}
                />
              ))}
            </div>
          </section>
        );
      })}

      {extraGroups.map((g) => {
        const hit = !q || norm(g.title).includes(q) || g.items.some((p) => norm(p.title + p.text).includes(q));
        const isOpen = q ? hit : !!open[g.id];
        return (
          <section key={g.id} className={`plaque ${hit ? "" : "hidden"}`}>
            <GroupHead
              title={g.title}
              hint={g.hint}
              count={g.items.length}
              open={isOpen}
              onToggle={() => setOpen((o) => ({ ...o, [g.id]: !isOpen }))}
            />
            <div className={`border-t hairline p-5 md:p-7 ${isOpen ? "" : "hidden"}`}>
              <PairsEditor name={g.id} initial={g.items} labelA={g.a} labelB={g.b} />
            </div>
          </section>
        );
      })}

      <div className="sticky bottom-0 z-10 -mx-4 flex justify-end border-t hairline bg-nyx/90 px-4 py-4 backdrop-blur md:-mx-8 md:px-8">
        <SubmitButton pending={pending}>Сохранить тексты</SubmitButton>
      </div>
    </form>
  );
}

function GroupHead({
  title,
  hint,
  count,
  changed = 0,
  open,
  onToggle,
}: {
  title: string;
  hint?: string;
  count: number;
  changed?: number;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between gap-4 p-5 text-left md:px-7">
      <span className="min-w-0">
        <span className="inscription block text-[1.05rem] text-marble">{title}</span>
        {hint && <span className="mt-1 block text-[0.8rem] text-dust">{hint}</span>}
      </span>
      <span className="flex shrink-0 items-center gap-3 text-[0.72rem] tracking-[0.14em] text-dust uppercase">
        {changed > 0 && <span className="text-ember">изменено {changed}</span>}
        <span>{count}</span>
        <span className={`text-aurum transition-transform ${open ? "rotate-90" : ""}`}>›</span>
      </span>
    </button>
  );
}

function TextField({
  name,
  label,
  hint,
  def,
  value,
  rows,
  md,
  hidden,
}: {
  name: string;
  label: string;
  hint?: string;
  def: string;
  value: string;
  rows?: number;
  md?: boolean;
  hidden: boolean;
}) {
  const ref = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const [dirty, setDirty] = useState(value !== def);
  const multiline = (rows ?? 1) > 1 || def.includes("\n");
  const cls = `field ${md ? "font-mono text-[0.85rem] leading-relaxed" : ""}`;
  const onInput = () => setDirty((ref.current?.value ?? "") !== def);

  return (
    <div className={`${multiline ? "md:col-span-2" : ""} ${hidden ? "hidden" : ""}`}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={name} className="text-[0.68rem] tracking-[0.18em] text-ash uppercase">
          {label}
        </label>
        {dirty && (
          <button
            type="button"
            title={`По умолчанию: ${def}`}
            onClick={() => {
              if (ref.current) ref.current.value = def;
              setDirty(false);
            }}
            className="shrink-0 text-[0.7rem] tracking-[0.12em] text-dust uppercase hover:text-ember"
          >
            ↺ по умолчанию
          </button>
        )}
      </div>
      {multiline ? (
        <textarea ref={ref} id={name} name={name} defaultValue={value} rows={rows ?? 3} onInput={onInput} className={cls} />
      ) : (
        <input ref={ref} id={name} name={name} defaultValue={value} onInput={onInput} className={cls} />
      )}
      {(hint || md) && (
        <span className="mt-1.5 block text-[0.75rem] leading-snug text-dust">
          {hint}
          {md && " Markdown: ## заголовок, - список, > цитата, **жирный**, [текст](ссылка)"}
        </span>
      )}
    </div>
  );
}

/** Список пар «заголовок + текст»: добавить, удалить, поменять порядок */
function PairsEditor({ name, initial, labelA, labelB }: { name: string; initial: Pair[]; labelA: string; labelB: string }) {
  const [items, setItems] = useState(() => initial.map((p, i) => ({ ...p, id: i })));
  const [nextId, setNextId] = useState(initial.length);
  const update = (id: number, patch: Partial<Pair>) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  const move = (i: number, d: number) =>
    setItems((xs) => {
      const j = i + d;
      if (j < 0 || j >= xs.length) return xs;
      const out = [...xs];
      [out[i], out[j]] = [out[j], out[i]];
      return out;
    });
  const btn = "grid h-8 w-8 place-items-center border border-aurum/20 text-ash hover:border-ember hover:text-marble disabled:opacity-30";

  return (
    <div className="space-y-4">
      <input type="hidden" name={name} value={JSON.stringify(items.map(({ title, text }) => ({ title, text })))} />
      {items.map((p, i) => (
        <div key={p.id} className="grid gap-3 border hairline p-4 md:grid-cols-[2.5rem_minmax(0,1fr)_auto]">
          <span className="font-display text-[1.3rem] text-marble/40">{i + 1}</span>
          <div className="grid gap-3">
            <input value={p.title} onChange={(e) => update(p.id, { title: e.target.value })} placeholder={labelA} aria-label={labelA} className="field" />
            <textarea value={p.text} onChange={(e) => update(p.id, { text: e.target.value })} placeholder={labelB} aria-label={labelB} rows={3} className="field" />
          </div>
          <div className="flex gap-1.5 md:flex-col">
            <button type="button" className={btn} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Выше">
              ↑
            </button>
            <button type="button" className={btn} disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Ниже">
              ↓
            </button>
            <button
              type="button"
              className={`${btn} hover:border-garnet hover:text-garnet`}
              onClick={() => setItems((xs) => xs.filter((x) => x.id !== p.id))}
              aria-label="Удалить"
            >
              ×
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => {
          setItems((xs) => [...xs, { title: "", text: "", id: nextId }]);
          setNextId((n) => n + 1);
        }}
        className="border border-dashed border-aurum/40 px-5 py-3 text-[0.72rem] tracking-[0.16em] text-ash uppercase transition-colors hover:border-ember hover:text-marble"
      >
        + Добавить
      </button>
    </div>
  );
}
