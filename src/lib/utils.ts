import { NUM_LOCALE, type Lang } from "./i18n";
import { BONUS_TYPES, type BonusType } from "./types";

export function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9а-яё]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function bonusType(type: BonusType) {
  return BONUS_TYPES.find((b) => b.id === type) ?? BONUS_TYPES[0];
}

export function bonusLabel(type: BonusType) {
  return bonusType(type).label;
}

/** «Ohne Umsatz», «umsatzfrei», «wager-free», «No wagering» */
export function isWagerFree(wager: string) {
  return /ohne|frei|free|kein|\bno\b/i.test(wager);
}

/** Оценка: 9,6 по-немецки, 9.6 по-английски */
export function score(n: number, lang: Lang = "de") {
  return n.toLocaleString(NUM_LOCALE[lang], { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export function formatDate(iso: string, lang: Lang = "de") {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(NUM_LOCALE[lang], { day: "numeric", month: "long", year: "numeric" });
}

export function monthYear(date = new Date(), lang: Lang = "de") {
  return date.toLocaleDateString(NUM_LOCALE[lang], { month: "long", year: "numeric" });
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter((p) => /[\p{L}\p{N}]/u.test(p));
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "?";
}

export function toRoman(n: number) {
  const map: [number, string][] = [
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let out = "";
  for (const [v, s] of map) while (n >= v) ((out += s), (n -= v));
  return out;
}

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Только http(s) и относительные ссылки — без javascript: и прочего */
export function safeUrl(url: string) {
  const u = url.trim();
  if (/^https?:\/\//i.test(u) || u.startsWith("/") || u.startsWith("mailto:")) return u;
  return "";
}

export function siteUrl() {
  // Свой домен из NEXT_PUBLIC_SITE_URL, иначе адрес Vercel (*.vercel.app), иначе localhost
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const url = process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/$/, "");
}
