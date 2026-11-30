import { loadImage } from "@/lib/store";

export const dynamic = "force-dynamic";

/** Отдаёт картинки, загруженные через админку. Адрес случайный и не меняется → кеш на год. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-z0-9]{4,40}$/i.test(id)) return new Response("Not found", { status: 404 });
  const data = await loadImage(id).catch(() => null);
  const m = data?.match(/^data:(image\/(?:webp|png|jpeg));base64,(.+)$/);
  if (!m) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(m[2], "base64"), {
    headers: { "Content-Type": m[1], "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
