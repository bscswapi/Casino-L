"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { uploadImage } from "@/app/admin/actions";

export function Field({ label, hint, children, className = "" }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-[0.68rem] tracking-[0.18em] text-ash uppercase">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[0.75rem] leading-snug text-dust">{hint}</span>}
    </label>
  );
}

export function Toggle({ name, label, defaultChecked, onChange }: { name: string; label: string; defaultChecked?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 select-none">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="peer sr-only"
      />
      <span className="relative h-6 w-11 shrink-0 rounded-full border border-aurum/30 bg-nyx transition-colors peer-checked:border-ember peer-checked:bg-ember/20 peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-ember after:absolute after:top-1/2 after:left-1 after:h-4 after:w-4 after:-translate-y-1/2 after:rounded-full after:bg-ash after:transition-all peer-checked:after:left-6 peer-checked:after:bg-ember" />
      <span className="text-[0.92rem] text-marble">{label}</span>
    </label>
  );
}

export function SubmitButton({ children, className = "", pending: forced }: { children: ReactNode; className?: string; pending?: boolean }) {
  const status = useFormStatus();
  const pending = forced ?? status.pending;
  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex items-center justify-center gap-2 bg-gradient-to-r from-aurum to-ember px-6 py-3 text-[0.74rem] font-medium tracking-[0.18em] text-nyx uppercase transition hover:brightness-110 disabled:opacity-60 ${className}`}
    >
      {pending && <span className="h-3 w-3 animate-spin rounded-full border border-nyx border-t-transparent" />}
      {children}
    </button>
  );
}

/** Кнопка в маленькой форме-действии с подтверждением */
export function ConfirmButton({ message, children, className = "" }: { message: string; children: ReactNode; className?: string }) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}

/** Набор значений-чипов: пресеты + свои. Отправляется как несколько hidden input. */
export function ChipsInput({
  name,
  presets,
  value,
  onChange,
  placeholder = "Своё значение и Enter",
}: {
  name: string;
  presets: string[];
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState("");
  const all = [...new Set([...presets, ...value])];
  const toggle = (v: string) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  const add = () => {
    const v = draft.trim();
    if (v && !value.includes(v)) onChange([...value, v]);
    setDraft("");
  };

  return (
    <div>
      {value.map((v) => (
        <input key={v} type="hidden" name={name} value={v} />
      ))}
      <div className="flex flex-wrap gap-1.5">
        {all.map((v) => {
          const on = value.includes(v);
          return (
            <button
              key={v}
              type="button"
              onClick={() => toggle(v)}
              aria-pressed={on}
              className={`border px-3 py-1.5 text-[0.78rem] transition-colors ${
                on ? "border-ember bg-ember/15 text-ember" : "border-aurum/20 text-ash hover:border-aurum/50 hover:text-marble"
              }`}
            >
              {on ? "✓ " : "+ "}
              {v}
            </button>
          );
        })}
      </div>
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            add();
          }
        }}
        onBlur={add}
        placeholder={placeholder}
        className="field mt-2 max-w-xs py-2 text-[0.85rem]"
      />
    </div>
  );
}

/** Сжимает картинку в браузере (WebP), подбирая качество, чтобы файл не вышел за ~600 КБ */
async function fileToDataUrl(file: File, max: number) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
    let out = "";
    for (const q of [0.85, 0.7, 0.55, 0.4]) {
      out = canvas.toDataURL("image/webp", q);
      if (out.length < 600_000) break;
    }
    return out;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function ImageInput({
  name,
  value,
  onChange,
  maxSize = 400,
  allowUpload = true,
  placeholder = "https://…/image.png",
}: {
  name: string;
  value: string;
  onChange: (v: string) => void;
  maxSize?: number;
  allowUpload?: boolean;
  placeholder?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const isData = value.startsWith("data:");

  async function pick(f: File) {
    setBusy(true);
    setError("");
    try {
      const res = await uploadImage(await fileToDataUrl(f, maxSize));
      if (res.url) onChange(res.url);
      else setError(res.error ?? "Не удалось загрузить");
    } catch {
      setError("Не удалось загрузить. Проверьте, что файл — картинка (JPG, PNG, WebP).");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      <input type="hidden" name={name} value={value} />
      <div className="flex flex-wrap gap-2">
        {allowUpload && (
          <label className="grid shrink-0 cursor-pointer place-items-center border border-ember/60 bg-ember/10 px-5 py-3 text-[0.72rem] tracking-[0.16em] text-ember uppercase transition-colors hover:bg-ember/20">
            {busy ? "Загружаю…" : "⬆ Загрузить файл"}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={busy}
              onChange={(e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (f) void pick(f);
              }}
            />
          </label>
        )}
        <input
          value={isData ? "" : value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isData ? "Загружен файл" : allowUpload ? "или вставьте ссылку на картинку" : placeholder}
          className="field min-w-0 flex-1 basis-48"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="shrink-0 border border-aurum/20 px-4 text-[0.7rem] tracking-[0.12em] text-ash uppercase hover:text-garnet"
          >
            Убрать
          </button>
        )}
      </div>
      {error && <p className="text-[0.8rem] text-garnet">{error}</p>}
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="max-h-40 max-w-full border hairline bg-basalt object-contain p-1" />
      )}
    </div>
  );
}

export function Notice({ state }: { state: { error?: string; ok?: string } | undefined }) {
  if (!state?.error && !state?.ok) return null;
  return (
    <p
      role="status"
      className={`border px-4 py-3 text-[0.9rem] ${
        state.error ? "border-garnet/50 bg-garnet/10 text-garnet" : "border-laurel/50 bg-laurel/10 text-laurel"
      }`}
    >
      {state.error ?? state.ok}
    </p>
  );
}

/** Предупреждает браузером, если уходишь со страницы с несохранёнными правками. Вешать на <form>. */
export function useDirtyGuard() {
  const [dirty, setDirty] = useState(false);
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);
  return { onChange: () => setDirty(true), markSaved: () => setDirty(false) };
}
