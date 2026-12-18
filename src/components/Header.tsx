"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LANGS, LANG_LABEL, switchPath } from "@/lib/i18n";
import { useLang, useLp, useT } from "./TextsProvider";
import { Logo } from "./ui";

/** Переключатель DE / EN: ведёт на тот же раздел на другом языке */
function LangSwitch({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const lang = useLang();
  const t = useT();
  return (
    <nav aria-label={t("lang.label")} className={`flex items-center text-[0.7rem] tracking-[0.2em] uppercase ${className}`}>
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="mx-1.5 h-3 w-px bg-aurum/30" aria-hidden />}
          {l === lang ? (
            <span aria-current="true" className="px-1.5 py-2 text-ember">
              {l}
            </span>
          ) : (
            // Обычная ссылка, не Link: другой язык - другой layout и <html lang>, страница грузится целиком
            <a
              href={switchPath(pathname, l)}
              hrefLang={l}
              lang={l}
              title={LANG_LABEL[l]}
              className="px-1.5 py-2 text-ash transition-colors hover:text-marble"
            >
              {l}
            </a>
          )}
        </span>
      ))}
    </nav>
  );
}

export function Header({ siteName, announcement }: { siteName: string; announcement: string }) {
  const pathname = usePathname();
  const t = useT();
  const lang = useLang();
  const href = useLp();
  const nav = [
    { href: href("/casinos"), label: t("header.nav1") },
    { href: href("/boni"), label: t("header.nav2") },
    { href: href("/ratgeber"), label: t("header.nav3") },
    { href: href("/#methodik"), label: t("header.nav4") },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {announcement && (
        <div
          className={`overflow-hidden border-b border-aurum/10 bg-basalt/90 text-center backdrop-blur transition-[max-height] duration-500 ${
            scrolled ? "max-h-0 border-transparent" : "max-h-12"
          }`}
        >
          <p className="container-x truncate py-2 text-[0.68rem] tracking-[0.2em] text-ash uppercase">
            <span className="mr-2 text-ember">✦</span>
            {announcement}
          </p>
        </div>
      )}
      <div
        className={`transition-[background-color,border-color] duration-700 ${
          scrolled || open ? "border-b border-aurum/10 bg-nyx/85 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
          <Link href={href("/")} aria-label={siteName}>
            <Logo name={siteName} />
          </Link>

          <nav aria-label={lang === "en" ? "Main navigation" : "Hauptnavigation"} className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`relative py-2 text-[0.75rem] tracking-[0.2em] uppercase transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-aurum after:transition-transform after:duration-500 ${
                      isActive(n.href)
                        ? "text-marble after:scale-x-100"
                        : "text-ash after:scale-x-0 hover:text-marble hover:after:scale-x-100"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <LangSwitch className="hidden sm:flex" />
            <Link
              href={href("/casinos")}
              className="hidden items-center gap-2.5 border border-aurum/30 px-4 py-2.5 text-[0.7rem] tracking-[0.2em] text-marble uppercase transition-colors hover:border-ember sm:inline-flex"
            >
              <span className="h-1.5 w-1.5 rotate-45 bg-ember" />
              {t("header.top")}
            </Link>
            <button
              type="button"
              aria-label={lang === "en" ? (open ? "Close menu" : "Open menu") : open ? "Menü schließen" : "Menü öffnen"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative grid h-11 w-11 place-items-center lg:hidden"
            >
              <span
                className={`absolute h-px w-6 bg-marble transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`}
              />
              <span
                className={`absolute h-px w-6 bg-marble transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Мобильное меню */}
      <div
        className={`fixed inset-x-0 top-[4.5rem] bottom-0 bg-nyx/97 backdrop-blur-xl transition-opacity duration-500 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Mobile Navigation" className="container-x flex h-full flex-col justify-between overflow-y-auto pt-10 pb-10">
          <ul className="space-y-1">
            {nav.map((n, i) => (
              <li key={n.href} className="border-b hairline">
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-5 py-5 font-display text-[1.9rem] tracking-[0.08em] text-marble uppercase"
                >
                  <span className="text-[0.8rem] tracking-[0.2em] text-aurum">0{i + 1}</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div>
            <LangSwitch className="mt-8 -ml-1.5 text-[0.85rem] sm:hidden" />
            <p className="mt-6 flex items-center gap-3 text-[0.72rem] leading-relaxed text-dust">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-garnet/60 text-[0.7rem] text-garnet">18+</span>
              {t("header.mobileHelp")}
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
