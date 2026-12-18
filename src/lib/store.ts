import { promises as fs } from "fs";
import path from "path";
import { cache } from "react";
import type { Lang } from "./i18n";
import { localizeCasino, localizePost, localizeSettings } from "./localize";
import { blankCasino, blankPost, defaultSettings, seedDB } from "./seed";
import { DEFAULT_FAQ, DEFAULT_STEPS, defaultFaq, defaultSteps, makeT } from "./texts";
import { monthYear } from "./utils";
import type { DB, Post, StorageMode } from "./types";

/*
 * Хранилище контента.
 *  - Upstash Redis (Vercel → Storage → Upstash Redis) — для продакшена.
 *  - Локальный файл .data/db.json — для разработки без настроек.
 * Весь контент — один JSON-документ, клики — отдельный hash.
 */

const DB_KEY = "site:db";
const CLICKS_KEY = "site:clicks";
const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "db.json");
const CLICKS_FILE = path.join(DATA_DIR, "clicks.json");

function redisEnv() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

export function storageMode(): StorageMode {
  if (redisEnv()) return "redis";
  if (process.env.VERCEL) return "readonly";
  return "file";
}

async function redis<T = unknown>(command: (string | number)[]): Promise<T> {
  const env = redisEnv();
  if (!env) throw new Error("Redis не настроен");
  const res = await fetch(env.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  const json = (await res.json().catch(() => ({}))) as { result?: T; error?: string };
  if (!res.ok || json.error) throw new Error(`Redis: ${json.error ?? res.status}`);
  return json.result as T;
}

async function readFile<T>(file: string): Promise<T | null> {
  try {
    return JSON.parse(await fs.readFile(file, "utf8")) as T;
  } catch {
    return null;
  }
}

async function writeFile(file: string, data: unknown) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2));
  await fs.rename(tmp, file);
}

export function normalizeDB(db: Partial<DB> | null): DB {
  if (!db) return seedDB();
  return {
    settings: { ...defaultSettings, ...db.settings },
    // Старые записи без новых полей (SEO и т.п.) дополняем значениями по умолчанию
    casinos: (db.casinos ?? []).map((c) => ({ ...blankCasino, ...c })),
    posts: (db.posts ?? []).map((p) => ({ ...blankPost, ...p })),
    texts: db.texts ?? {},
    faq: db.faq ?? structuredClone(defaultFaq),
    steps: db.steps ?? structuredClone(defaultSteps),
    // Английская версия. Нет в базе (старые данные) - значения по умолчанию
    settingsEn: db.settingsEn ?? {},
    textsEn: db.textsEn ?? {},
    faqEn: db.faqEn ?? structuredClone(DEFAULT_FAQ.en),
    stepsEn: db.stepsEn ?? structuredClone(DEFAULT_STEPS.en),
  };
}

async function loadDB(): Promise<DB> {
  const mode = storageMode();
  if (mode === "redis") {
    const raw = await redis<string | null>(["GET", DB_KEY]);
    return normalizeDB(raw ? (JSON.parse(raw) as DB) : null);
  }
  if (mode === "file") return normalizeDB(await readFile<DB>(DB_FILE));
  return seedDB();
}

/** Один запрос к хранилищу на рендер страницы */
export const getDB = cache(loadDB);

/** Свежие данные для изменений из админки (без кеша рендера) */
export const getFreshDB = loadDB;

export async function saveDB(db: DB) {
  const mode = storageMode();
  if (mode === "redis") {
    await redis(["SET", DB_KEY, JSON.stringify(db)]);
    return;
  }
  if (mode === "file") {
    await writeFile(DB_FILE, db);
    return;
  }
  throw new Error(
    "Хранилище не подключено. На Vercel откройте Storage → Upstash Redis → Connect, затем сделайте Redeploy.",
  );
}

/* Загруженные картинки: каждая в своём ключе, чтобы не раздувать основной документ */

const IMG_DIR = path.join(DATA_DIR, "img");

export async function saveImage(id: string, dataUrl: string) {
  const mode = storageMode();
  if (mode === "redis") return void (await redis(["SET", `img:${id}`, dataUrl]));
  if (mode === "file") {
    await fs.mkdir(IMG_DIR, { recursive: true });
    return void (await fs.writeFile(path.join(IMG_DIR, `${id}.txt`), dataUrl));
  }
  throw new Error("Хранилище не подключено — картинку некуда сохранить.");
}

export async function loadImage(id: string): Promise<string | null> {
  const mode = storageMode();
  if (mode === "redis") return redis<string | null>(["GET", `img:${id}`]);
  if (mode === "file") return fs.readFile(path.join(IMG_DIR, `${id}.txt`), "utf8").catch(() => null);
  return null;
}

export async function trackClick(id: string) {
  const mode = storageMode();
  if (mode === "redis") {
    await redis(["HINCRBY", CLICKS_KEY, id, 1]);
  } else if (mode === "file") {
    const clicks = (await readFile<Record<string, number>>(CLICKS_FILE)) ?? {};
    clicks[id] = (clicks[id] ?? 0) + 1;
    await writeFile(CLICKS_FILE, clicks);
  }
}

export async function getClicks(): Promise<Record<string, number>> {
  const mode = storageMode();
  if (mode === "redis") {
    const flat = (await redis<string[] | null>(["HGETALL", CLICKS_KEY])) ?? [];
    const out: Record<string, number> = {};
    for (let i = 0; i < flat.length; i += 2) out[flat[i]] = Number(flat[i + 1]);
    return out;
  }
  if (mode === "file") return (await readFile<Record<string, number>>(CLICKS_FILE)) ?? {};
  return {};
}

/* Удобные выборки для публичных страниц */

/** Контент сайта на нужном языке. На /en казино и настройки уже переведены, статьи - только переведённые. */
export const getSite = cache(async (lang: Lang = "de") => {
  const db = await getDB();
  const published = db.casinos.filter((c) => c.published).sort((a, b) => a.order - b.order);
  const byDate = (a: Post, b: Post) => (a.date < b.date ? 1 : -1);
  const posts = db.posts.filter((p) => p.published);
  if (lang === "en") {
    return {
      settings: localizeSettings(db.settings, db.settingsEn),
      casinos: published.map(localizeCasino),
      posts: posts.map(localizePost).filter((p): p is Post => p !== null).sort(byDate),
      texts: db.textsEn,
      faq: db.faqEn,
      steps: db.stepsEn,
    };
  }
  return { settings: db.settings, casinos: published, posts: posts.sort(byDate), texts: db.texts, faq: db.faq, steps: db.steps };
});

/** Глобальные подстановки для текстов: {year} {month} {site} {phone} */
export function textGlobals(texts: Record<string, string>, siteName: string, lang: Lang = "de") {
  return {
    year: new Date().getFullYear(),
    month: monthYear(new Date(), lang),
    site: siteName,
    phone: texts["common.phone"] ?? "0800 1 37 27 00",
  };
}

/** Тексты сайта для серверных компонентов: const t = await getT(lang); t("home.rankTitle") */
export const getT = cache(async (lang: Lang = "de") => {
  const db = await getDB();
  const texts = lang === "en" ? db.textsEn : db.texts;
  return makeT(texts, textGlobals(texts, db.settings.siteName, lang), lang);
});
