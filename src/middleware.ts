import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Английская версия: сообщаем корневому layout язык для <html lang>
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const headers = new Headers(req.headers);
    headers.set("x-site-lang", "en");
    return NextResponse.next({ request: { headers } });
  }

  if (pathname === "/admin/login") return NextResponse.next();

  const ok = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
  if (ok) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/en", "/en/:path*"],
};
