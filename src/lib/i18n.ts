import { BONUS_TYPES } from "./types";

/*
 * Языки сайта. Немецкий - основной, живёт в корне (/casinos, /boni…),
 * английский - под /en с английскими адресами (/en/casinos, /en/bonuses…).
 *
 * В коде ссылки пишутся немецкими путями, а lp(lang, path) превращает их
 * в адрес нужного языка: lp("en", "/boni/freispiele") → "/en/bonuses/free-spins".
 */

export const LANGS = ["de", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "de";

export const isLang = (v: unknown): v is Lang => v === "de" || v === "en";

/** Для <html lang>, hreflang и inLanguage в разметке */
export const HREFLANG: Record<Lang, string> = { de: "de-DE", en: "en" };
export const OG_LOCALE: Record<Lang, string> = { de: "de_DE", en: "en_US" };
/** Формат дат и чисел */
export const NUM_LOCALE: Record<Lang, string> = { de: "de-DE", en: "en-GB" };
export const LANG_LABEL: Record<Lang, string> = { de: "Deutsch", en: "English" };

/** Немецкий первый сегмент пути → английский */
const SEGMENTS: Record<string, string> = {
  casinos: "casinos",
  boni: "bonuses",
  ratgeber: "guides",
  "verantwortungsvoll-spielen": "responsible-gambling",
  impressum: "imprint",
  datenschutz: "privacy",
};
const SEGMENTS_BACK = Object.fromEntries(Object.entries(SEGMENTS).map(([de, en]) => [en, de]));

const bonusSlug = (slug: string, to: Lang) => {
  const b = BONUS_TYPES.find((x) => x.slug === slug || x.en.slug === slug);
  if (!b) return slug;
  return to === "en" ? b.en.slug : b.slug;
};

/** Адрес бонусной посадочной на нужном языке */
export function bonusPath(lang: Lang, id: string) {
  const b = BONUS_TYPES.find((x) => x.id === id) ?? BONUS_TYPES[0];
  return lp(lang, `/boni/${b.slug}`);
}

/**
 * Немецкий путь → путь на нужном языке. Хэш (#methodik) и query сохраняются.
 * Внешние ссылки, /go/…, /img/… и пр. не трогаем.
 */
export function lp(lang: Lang, path: string): string {
  if (lang === "de" || !path.startsWith("/")) return path;
  const m = path.match(/^([^?#]*)(.*)$/)!;
  const [, pathname, rest] = m;
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return `/en${rest}`;
  const first = parts[0];
  if (!(first in SEGMENTS)) return path; // служебные пути (/go, /img…) одинаковые
  const out = [SEGMENTS[first], ...parts.slice(1)];
  if (first === "boni" && out[1]) out[1] = bonusSlug(out[1], "en");
  return `/en/${out.join("/")}${rest}`;
}

/** Текущий адрес → тот же раздел на другом языке (для переключателя) */
export function switchPath(pathname: string, to: Lang): string {
  const parts = pathname.split("/").filter(Boolean);
  const fromEn = parts[0] === "en";
  const rest = fromEn ? parts.slice(1) : parts;
  let de = rest;
  if (fromEn && rest.length) {
    const first = SEGMENTS_BACK[rest[0]];
    if (!first) return to === "en" ? "/en" : "/";
    de = [first, ...rest.slice(1)];
    if (first === "boni" && de[1]) de[1] = bonusSlug(de[1], "de");
  }
  return lp(to, `/${de.join("/")}`);
}

/** Язык по адресу страницы */
export function langOf(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "de";
}
