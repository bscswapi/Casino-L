import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";
import { getFreshDB, loadImage } from "@/lib/store";

export const dynamic = "force-dynamic";

/** Скачать резервную копию: весь контент + загруженные картинки одним файлом */
export async function GET() {
  if (!(await verifySession((await cookies()).get(SESSION_COOKIE)?.value))) return new Response("Unauthorized", { status: 401 });
  const db = await getFreshDB();
  const ids = [...new Set([...JSON.stringify(db).matchAll(/\/img\/([a-z0-9]{4,40})/gi)].map((m) => m[1]))];
  const images: Record<string, string> = {};
  for (const id of ids) {
    const data = await loadImage(id).catch(() => null);
    if (data) images[id] = data;
  }
  const stamp = new Date().toISOString().slice(0, 10);
  return new Response(JSON.stringify({ app: "casino-l-backup", version: 1, createdAt: new Date().toISOString(), db, images }), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="backup-${stamp}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
