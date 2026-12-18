"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminPassword, createSession, safeEqual, SESSION_COOKIE, SESSION_TTL, verifySession } from "@/lib/auth";
import { postSlugEn } from "@/lib/localize";
import { seedDB } from "@/lib/seed";
import { DEFAULT_TEXTS, TEXT_KEYS } from "@/lib/texts";
import { getFreshDB, saveDB, saveImage } from "@/lib/store";
import { normalizeDB } from "@/lib/store";
import {
  BONUS_TYPES,
  SETTINGS_EN_FIELDS,
  type BonusType,
  type Casino,
  type CasinoEn,
  type DB,
  type Pair,
  type Post,
  type PostEn,
  type SettingsEn,
} from "@/lib/types";
import { slugify, uid } from "@/lib/utils";

export type FormState = { error?: string; ok?: string } | undefined;

async function requireAdmin() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!(await verifySession(token))) redirect("/admin/login");
}

/** Прочитать → изменить → сохранить. Возвращает текст ошибки или undefined. */
async function mutate(fn: (db: DB) => string | void): Promise<string | undefined> {
  try {
    const db = await getFreshDB();
    const err = fn(db);
    if (err) return err;
    await saveDB(db);
  } catch (e) {
    return e instanceof Error ? e.message : "Не удалось сохранить";
  }
  revalidatePath("/", "layout");
}

const str = (fd: FormData, key: string, max = 5000) => String(fd.get(key) ?? "").trim().slice(0, max);
const lines = (fd: FormData, key: string) =>
  str(fd, key, 20000)
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
const list = (fd: FormData, key: string) => [...new Set(fd.getAll(key).map((v) => String(v).trim()).filter(Boolean))];

/** Собрать объект перевода: только заполненные поля (пустое = берётся немецкое / по умолчанию) */
function compact<T extends Record<string, unknown>>(o: T): Partial<T> {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => (Array.isArray(v) ? v.length > 0 : v !== ""))) as Partial<T>;
}

/* ---------- Вход ---------- */

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const expected = adminPassword();
  if (!expected) return { error: "ADMIN_PASSWORD не задан в переменных окружения Vercel" };
  if (!safeEqual(str(fd, "password", 200), expected)) {
    await new Promise((r) => setTimeout(r, 800));
    return { error: "Неверный пароль" };
  }
  (await cookies()).set(SESSION_COOKIE, await createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

/* ---------- Картинки ---------- */

/** Принимает уже сжатую в браузере картинку (data URL), кладёт в хранилище, возвращает короткий адрес /img/… */
export async function uploadImage(dataUrl: string): Promise<{ url?: string; error?: string }> {
  await requireAdmin();
  if (!/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(dataUrl)) return { error: "Это не картинка (нужен JPG, PNG или WebP)" };
  if (dataUrl.length > 900_000) return { error: "Картинка слишком тяжёлая, возьмите поменьше" };
  try {
    const id = uid();
    await saveImage(id, dataUrl);
    return { url: `/img/${id}` };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Не удалось загрузить" };
  }
}

/* ---------- Казино ---------- */

export async function saveCasino(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(fd, "id");
  const name = str(fd, "name", 120);
  if (!name) return { error: "Укажите название казино" };

  const bonusTypeRaw = str(fd, "bonusType");
  const bonusType = (BONUS_TYPES.some((b) => b.id === bonusTypeRaw) ? bonusTypeRaw : "welcome") as BonusType;
  const rating = Math.round(Math.max(0, Math.min(10, Number(str(fd, "rating")) || 0)) * 10) / 10;

  const err = await mutate((db) => {
    const slug = slugify(str(fd, "slug") || name);
    if (!slug) return "Не получилось собрать адрес (slug) — заполните его латиницей";
    if (db.casinos.some((c) => c.slug === slug && c.id !== id)) return `Адрес /casinos/${slug} уже занят другим казино`;

    const existing = db.casinos.find((c) => c.id === id);
    const data: Casino = {
      id: existing?.id ?? uid(),
      slug,
      name,
      logoUrl: str(fd, "logoUrl", 400_000),
      coverUrl: str(fd, "coverUrl", 400_000),
      accent: /^#[0-9a-f]{6}$/i.test(str(fd, "accent")) ? str(fd, "accent") : "#c8a15f",
      rating,
      bonusTitle: str(fd, "bonusTitle", 200),
      bonusType,
      bonusDetails: str(fd, "bonusDetails", 600),
      wager: str(fd, "wager", 40),
      minDeposit: str(fd, "minDeposit", 40),
      payoutSpeed: str(fd, "payoutSpeed", 40),
      promoCode: str(fd, "promoCode", 40),
      affiliateUrl: str(fd, "affiliateUrl", 1000),
      license: str(fd, "license", 80),
      founded: str(fd, "founded", 20),
      tags: list(fd, "tags"),
      payments: list(fd, "payments"),
      pros: lines(fd, "pros"),
      cons: lines(fd, "cons"),
      review: str(fd, "review", 60000),
      seoTitle: str(fd, "seoTitle", 120),
      seoDescription: str(fd, "seoDescription", 300),
      featured: fd.get("featured") === "on",
      published: fd.get("published") === "on",
      order: existing?.order ?? Math.max(0, ...db.casinos.map((c) => c.order)) + 1,
      updatedAt: new Date().toISOString(),
      en: compact<CasinoEn>({
        bonusTitle: str(fd, "en.bonusTitle", 200),
        bonusDetails: str(fd, "en.bonusDetails", 600),
        wager: str(fd, "en.wager", 40),
        minDeposit: str(fd, "en.minDeposit", 40),
        payoutSpeed: str(fd, "en.payoutSpeed", 40),
        license: str(fd, "en.license", 80),
        pros: lines(fd, "en.pros"),
        cons: lines(fd, "en.cons"),
        review: str(fd, "en.review", 60000),
        seoTitle: str(fd, "en.seoTitle", 120),
        seoDescription: str(fd, "en.seoDescription", 300),
      }),
    };

    if (existing) db.casinos[db.casinos.indexOf(existing)] = data;
    else db.casinos.push(data);
  });

  if (err) return { error: err };
  redirect("/admin/casinos?saved=1");
}

export async function deleteCasino(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  await mutate((db) => {
    db.casinos = db.casinos.filter((c) => c.id !== id);
  });
}

/** Копия казино — быстрый способ добавить похожее. Копия создаётся скрытой. */
export async function duplicateCasino(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  let newId = "";
  const err = await mutate((db) => {
    const src = db.casinos.find((c) => c.id === id);
    if (!src) return "Казино не найдено";
    let slug = `${src.slug}-kopie`;
    for (let n = 2; db.casinos.some((c) => c.slug === slug); n++) slug = `${src.slug}-kopie-${n}`;
    newId = uid();
    db.casinos.push({
      ...structuredClone(src),
      id: newId,
      slug,
      name: `${src.name} (копия)`,
      featured: false,
      published: false,
      order: Math.max(0, ...db.casinos.map((c) => c.order)) + 1,
      updatedAt: new Date().toISOString(),
    });
  });
  if (err) throw new Error(err);
  redirect(`/admin/casinos/${newId}`);
}

export async function toggleCasino(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  await mutate((db) => {
    const c = db.casinos.find((x) => x.id === id);
    if (c) c.published = !c.published;
  });
}

export async function moveCasino(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const dir = str(fd, "dir") === "up" ? -1 : 1;
  await mutate((db) => {
    const sorted = [...db.casinos].sort((a, b) => a.order - b.order);
    const i = sorted.findIndex((c) => c.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= sorted.length) return;
    [sorted[i], sorted[j]] = [sorted[j], sorted[i]];
    sorted.forEach((c, k) => (c.order = k + 1));
    db.casinos = sorted;
  });
}

/* ---------- Статьи ---------- */

export async function savePost(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(fd, "id");
  const title = str(fd, "title", 200);
  if (!title) return { error: "Укажите заголовок" };

  const err = await mutate((db) => {
    const slug = slugify(str(fd, "slug") || title);
    if (!slug) return "Не получилось собрать адрес (slug) — заполните его латиницей";
    if (db.posts.some((p) => p.slug === slug && p.id !== id)) return `Адрес /ratgeber/${slug} уже занят`;

    const enSlug = str(fd, "en.title") ? slugify(str(fd, "en.slug") || str(fd, "en.title")) : "";
    if (enSlug && db.posts.some((p) => p.id !== id && postSlugEn(p) === enSlug)) return `Адрес /en/guides/${enSlug} уже занят`;

    const existing = db.posts.find((p) => p.id === id);
    const data: Post = {
      id: existing?.id ?? uid(),
      slug,
      title,
      excerpt: str(fd, "excerpt", 400),
      category: str(fd, "category", 60) || "Ratgeber",
      coverUrl: str(fd, "coverUrl", 1000),
      content: str(fd, "content", 100000),
      seoTitle: str(fd, "seoTitle", 120),
      seoDescription: str(fd, "seoDescription", 300),
      published: fd.get("published") === "on",
      date: /^\d{4}-\d{2}-\d{2}$/.test(str(fd, "date")) ? str(fd, "date") : new Date().toISOString().slice(0, 10),
      en: compact<PostEn>({
        slug: enSlug,
        title: str(fd, "en.title", 200),
        excerpt: str(fd, "en.excerpt", 400),
        category: str(fd, "en.category", 60),
        content: str(fd, "en.content", 100000),
        seoTitle: str(fd, "en.seoTitle", 120),
        seoDescription: str(fd, "en.seoDescription", 300),
      }),
    };
    if (existing) db.posts[db.posts.indexOf(existing)] = data;
    else db.posts.push(data);
  });

  if (err) return { error: err };
  redirect("/admin/posts?saved=1");
}

export async function deletePost(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  await mutate((db) => {
    db.posts = db.posts.filter((p) => p.id !== id);
  });
}

export async function togglePost(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  await mutate((db) => {
    const p = db.posts.find((x) => x.id === id);
    if (p) p.published = !p.published;
  });
}

/* ---------- Настройки ---------- */

export async function saveSettings(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const err = await mutate((db) => {
    db.settings = {
      siteName: str(fd, "siteName", 40) || "Aurum",
      tagline: str(fd, "tagline", 160),
      heroTitle: str(fd, "heroTitle", 80),
      heroAccent: str(fd, "heroAccent", 80),
      heroText: str(fd, "heroText", 400),
      announcement: str(fd, "announcement", 160),
      streamUrl: str(fd, "streamUrl", 300),
      discordUrl: str(fd, "discordUrl", 300),
      telegramUrl: str(fd, "telegramUrl", 300),
      contactEmail: str(fd, "contactEmail", 120),
      ageGate: fd.get("ageGate") === "on",
      footerNote: str(fd, "footerNote", 600),
      seoTitle: str(fd, "seoTitle", 120),
      seoDescription: str(fd, "seoDescription", 300),
      googleVerification: str(fd, "googleVerification", 200).replace(/^.*content="([^"]+)".*$/, "$1"),
      homeSeoText: str(fd, "homeSeoText", 60000),
      impressum: str(fd, "impressum", 20000),
      privacy: str(fd, "privacy", 40000),
    };
    // Английская версия: поля en_<ключ>. Пусто - английский текст по умолчанию
    if (fd.has("en_heroTitle")) {
      const en: SettingsEn = {};
      for (const key of SETTINGS_EN_FIELDS) en[key] = str(fd, `en_${key}`, key === "privacy" ? 40000 : key === "homeSeoText" ? 60000 : 20000);
      db.settingsEn = compact(en);
    }
  });
  return err ? { error: err } : { ok: "Настройки сохранены" };
}

/* ---------- Тексты сайта ---------- */

function pairs(fd: FormData, key: string): Pair[] {
  try {
    const raw = JSON.parse(String(fd.get(key) ?? "[]")) as unknown;
    if (!Array.isArray(raw)) return [];
    return raw
      .map((p) => ({ title: String(p?.title ?? "").trim().slice(0, 300), text: String(p?.text ?? "").trim().slice(0, 4000) }))
      .filter((p) => p.title || p.text)
      .slice(0, 50);
  } catch {
    return [];
  }
}

export async function saveTexts(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const en = str(fd, "lang") === "en";
  const defaults = DEFAULT_TEXTS[en ? "en" : "de"];
  const err = await mutate((db) => {
    const saved = en ? db.textsEn : db.texts;
    const texts: Record<string, string> = {};
    for (const key of TEXT_KEYS) {
      const v = fd.get(key);
      if (v === null) {
        // поля нет в форме — оставляем как было
        if (key in saved) texts[key] = saved[key];
        continue;
      }
      const value = String(v).replace(/\r\n/g, "\n").trim().slice(0, 40000);
      // Храним только то, что отличается от текста по умолчанию
      if (value !== defaults[key]) texts[key] = value;
    }
    if (en) {
      db.textsEn = texts;
      if (fd.has("faq")) db.faqEn = pairs(fd, "faq");
      if (fd.has("steps")) db.stepsEn = pairs(fd, "steps");
    } else {
      db.texts = texts;
      if (fd.has("faq")) db.faq = pairs(fd, "faq");
      if (fd.has("steps")) db.steps = pairs(fd, "steps");
    }
  });
  return err ? { error: err } : { ok: en ? "Английские тексты сохранены - уже на сайте" : "Тексты сохранены - уже на сайте" };
}

/** Вернуть демо-контент (немецкий). Клики не трогаем. */
export async function resetDemo() {
  await requireAdmin();
  const err = await mutate((db) => {
    const seed = seedDB();
    db.settings = seed.settings;
    db.casinos = seed.casinos;
    db.posts = seed.posts;
    db.texts = seed.texts;
    db.faq = seed.faq;
    db.steps = seed.steps;
    db.settingsEn = seed.settingsEn;
    db.textsEn = seed.textsEn;
    db.faqEn = seed.faqEn;
    db.stepsEn = seed.stepsEn;
  });
  if (err) throw new Error(err);
  redirect("/admin?reset=1");
}

/** Восстановление из файла резервной копии (скачивается в Настройки → Резервная копия) */
export async function restoreBackup(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const file = fd.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Выберите файл резервной копии (.json)" };
  if (file.size > 25_000_000) return { error: "Файл слишком большой" };
  try {
    const raw = JSON.parse(await file.text()) as { app?: string; db?: Partial<DB>; images?: Record<string, string> };
    if (raw.app !== "casino-l-backup" || !raw.db || !Array.isArray(raw.db.casinos) || !Array.isArray(raw.db.posts)) {
      return { error: "Это не файл резервной копии этого сайта" };
    }
    for (const [id, data] of Object.entries(raw.images ?? {})) {
      if (/^[a-z0-9]{4,40}$/i.test(id) && /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(data)) await saveImage(id, data);
    }
    await saveDB(normalizeDB(raw.db));
  } catch (e) {
    return { error: e instanceof Error && e.message.startsWith("Хранилище") ? e.message : "Не удалось прочитать файл — он повреждён?" };
  }
  revalidatePath("/", "layout");
  return { ok: "Данные восстановлены из копии — уже на сайте" };
}
