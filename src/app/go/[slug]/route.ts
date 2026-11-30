import { NextResponse } from "next/server";
import { getFreshDB, trackClick } from "@/lib/store";
import { safeUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

/** Партнёрский переход: считаем клик и уводим на ссылку казино */
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const db = await getFreshDB();
  const casino = db.casinos.find((c) => c.slug === slug && c.published);
  const target = casino && safeUrl(casino.affiliateUrl);

  if (!casino || !target || target.startsWith("/")) {
    return NextResponse.redirect(new URL("/casinos", req.url));
  }

  try {
    await trackClick(casino.id);
  } catch {
    // клик не критичен — переход важнее
  }

  return NextResponse.redirect(target, {
    status: 302,
    headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" },
  });
}
