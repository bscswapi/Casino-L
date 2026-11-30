"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { makeT, type T, type Vars } from "@/lib/texts";

type Value = { texts: Record<string, string>; globals: Vars };

// Без провайдера (превью в админке) — тексты по умолчанию
const Ctx = createContext<Value>({ texts: {}, globals: { year: new Date().getFullYear(), month: "", site: "", phone: "0800 1 37 27 00" } });

export function TextsProvider({ texts, globals, children }: Value & { children: ReactNode }) {
  const value = useMemo(() => ({ texts, globals }), [texts, globals]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** Тексты сайта в клиентских компонентах */
export function useT(): T {
  const { texts, globals } = useContext(Ctx);
  return useMemo(() => makeT(texts, globals), [texts, globals]);
}
