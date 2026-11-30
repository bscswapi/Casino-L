/*
 * Сессия админа: подписанная HMAC cookie вида `<expires>.<signature>`.
 * Работает и в middleware (Edge), и в серверных экшенах — только Web Crypto.
 */

export const SESSION_COOKIE = "admin_session";
export const SESSION_TTL = 60 * 60 * 24 * 7; // 7 дней

const isDev = process.env.NODE_ENV !== "production";

export function adminPassword() {
  return process.env.ADMIN_PASSWORD || (isDev ? "admin" : "");
}

function secret() {
  return process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || (isDev ? "dev-secret" : "");
}

const enc = new TextEncoder();

async function sign(data: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
  return Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function createSession() {
  const expires = String(Date.now() + SESSION_TTL * 1000);
  return `${expires}.${await sign(expires)}`;
}

export async function verifySession(token: string | undefined) {
  if (!token || !secret()) return false;
  const [expires, sig] = token.split(".");
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  return safeEqual(sig, await sign(expires));
}
