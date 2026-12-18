import { autoEn } from "./auto-en";
import { seedCasinos, seedPosts } from "./seed";
import { defaultSettingsEn, seedCasinosEn, seedPostsEn } from "./seed-en";
import { CATEGORY_EN, SETTINGS_EN_FIELDS, TAG_EN, type Casino, type CasinoEn, type Post, type PostEn, type Settings, type SettingsEn } from "./types";

/*
 * Сборка английской версии из данных базы.
 * Для каждого поля: перевод из админки → перевод демо-контента (если немецкий
 * текст не менялся) → автоперевод коротких полей → немецкий текст.
 */

const filled = (v: string | undefined): v is string => typeof v === "string" && v.trim() !== "";

/** Поля, которые переводятся автоматически, если перевода нет */
const AUTO_FIELDS = new Set(["bonusTitle", "wager", "minDeposit", "payoutSpeed", "license"]);

/* ---------- Казино ---------- */

const seedCasinoById = new Map(seedCasinos.map((c) => [c.id, c]));
const seedPostById = new Map(seedPosts.map((p) => [p.id, p]));

const sameList = (a: string[], b: string[] | undefined) => !!b && a.length === b.length && a.every((x, i) => x === b[i]);

/** Перевод демо-контента для поля, если немецкий текст совпадает с демо */
function seedCasinoField<K extends keyof CasinoEn>(c: Casino, key: K): CasinoEn[K] | undefined {
  const de = seedCasinoById.get(c.id);
  const en = seedCasinosEn[c.id];
  if (!de || !en || en[key] === undefined) return undefined;
  const cur = c[key as keyof Casino];
  const orig = de[key as keyof Casino];
  if (Array.isArray(cur) ? sameList(cur, orig as string[]) : cur === orig) return en[key];
  return undefined;
}

/** Есть ли у казино английский обзор (свой или демо) */
export function casinoHasEnglish(c: Casino) {
  if (!filled(c.review)) return true;
  return filled(c.en?.review) || filled(seedCasinoField(c, "review"));
}

export function localizeCasino(c: Casino): Casino {
  const en = c.en ?? {};
  const out: Casino = { ...c };
  for (const key of ["bonusTitle", "bonusDetails", "wager", "minDeposit", "payoutSpeed", "license", "review", "seoTitle", "seoDescription"] as const) {
    const own = en[key];
    if (filled(own)) out[key] = own;
    else {
      const seed = seedCasinoField(c, key);
      if (filled(seed)) out[key] = seed;
      // SEO-поля без перевода не берём с немецкого: соберутся из английских шаблонов
      else if (key === "seoTitle" || key === "seoDescription") out[key] = "";
      else if (AUTO_FIELDS.has(key)) out[key] = autoEn(c[key]);
    }
  }
  for (const key of ["pros", "cons"] as const) {
    const own = en[key];
    out[key] = own && own.length ? own : (seedCasinoField(c, key) ?? c[key]);
  }
  out.tags = c.tags.map((t) => TAG_EN[t] ?? t);
  out.untranslated = !casinoHasEnglish(c);
  return out;
}

/* ---------- Статьи ---------- */

function seedPostEn(p: Post) {
  const de = seedPostById.get(p.id);
  const en = seedPostsEn[p.id];
  if (!de || !en) return undefined;
  // Демо-перевод годится, только если немецкая статья не переписана
  return de.title === p.title && de.content === p.content ? en : undefined;
}

/** Английская версия статьи или null, если статья не переведена */
export function localizePost(p: Post): Post | null {
  const own = p.en ?? {};
  const seed = seedPostEn(p) ?? {};
  const title = filled(own.title) ? own.title : seed.title;
  const content = filled(own.content) ? own.content : seed.content;
  if (!filled(title) || !filled(content)) return null;
  const pick = (k: "excerpt" | "seoTitle" | "seoDescription") => (filled(own[k]) ? own[k]! : (seed[k] ?? ""));
  return {
    ...p,
    slug: filled(own.slug) ? own.slug : (seed.slug ?? p.slug),
    title,
    content,
    excerpt: pick("excerpt"),
    seoTitle: pick("seoTitle"),
    seoDescription: pick("seoDescription"),
    category: filled(own.category) ? own.category : (CATEGORY_EN[p.category] ?? p.category),
  };
}

/** Английский адрес статьи (или немецкий slug, если свой не задан) */
export function postSlugEn(p: Post) {
  const own = p.en?.slug;
  if (filled(own)) return own;
  return seedPostEn(p)?.slug ?? p.slug;
}

/* ---------- Настройки ---------- */

/** Английские настройки: своё из админки → значение по умолчанию → (для Impressum/Datenschutz) немецкий текст */
export function localizeSettings(s: Settings, en: SettingsEn): Settings {
  const out: Settings = { ...s };
  for (const key of SETTINGS_EN_FIELDS) {
    const v = en[key];
    if (filled(v)) out[key] = v;
    else if (key === "announcement") out[key] = "";
    else if (filled(defaultSettingsEn[key])) out[key] = defaultSettingsEn[key];
    // impressum / privacy остаются немецкими
  }
  return out;
}

/* ---------- Для админки: демо-переводы как стартовые значения английских полей ---------- */

/** Английские поля казино из демо-перевода (только те, где немецкий текст не менялся) */
export function casinoSeedEn(c: Casino): CasinoEn {
  const out: CasinoEn = {};
  for (const key of ["bonusTitle", "bonusDetails", "review", "pros", "cons"] as const) {
    const v = seedCasinoField(c, key);
    if (v !== undefined) (out as Record<string, unknown>)[key] = v;
  }
  return out;
}

/** Английские поля статьи из демо-перевода */
export function postSeedEn(p: Post): PostEn {
  return seedPostEn(p) ?? {};
}
