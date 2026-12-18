"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { lp, type Lang } from "@/lib/i18n";
import { makeT, type T, type Vars } from "@/lib/texts";

type Value = { texts: Record<string, string>; globals: Vars; lang: Lang };

// Без провайдера (превью в админке) - немецкие тексты по умолчанию
const Ctx = createContext<Value>({
  texts: {},
  globals: { year: new Date().getFullYear(), month: "", site: "", phone: "0800 1 37 27 00" },
  lang: "de",
});

export function TextsProvider({ texts, globals, lang, children }: Value & { children: ReactNode }) {
  const value = useMemo(() => ({ texts, globals, lang }), [texts, globals, lang]);
  // <html lang> ставится на сервере; при переходах внутри приложения держим его в актуальном состоянии
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** Тексты сайта в клиентских компонентах */
export function useT(): T {
  const { texts, globals, lang } = useContext(Ctx);
  return useMemo(() => makeT(texts, globals, lang), [texts, globals, lang]);
}

/** Язык текущей страницы */
export function useLang(): Lang {
  return useContext(Ctx).lang;
}

/** Ссылка на нужном языке: const href = useLp(); href("/boni") → "/en/bonuses" на английской версии */
export function useLp() {
  const lang = useLang();
  return useCallback((path: string) => lp(lang, path), [lang]);
}
