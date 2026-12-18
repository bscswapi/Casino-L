import Link from "next/link";
import { bonusPath, lp, type Lang } from "@/lib/i18n";
import { getT } from "@/lib/store";
import { bonusText, telHref } from "@/lib/texts";
import { BONUS_TYPES, type Settings } from "@/lib/types";
import { safeUrl } from "@/lib/utils";
import { Logo, Meander } from "./ui";

/** Сайт партнёрской сети заказчика */
const AGENCY_URL = "https://www.olimpagency.com/en";

export async function Footer({ settings, lang }: { settings: Settings; lang: Lang }) {
  const t = await getT(lang);
  const href = (path: string) => lp(lang, path);
  const phone = t("common.phone");
  const socials = [
    { label: "Stream", href: settings.streamUrl },
    { label: "Discord", href: settings.discordUrl },
    { label: "Telegram", href: settings.telegramUrl },
  ].filter((s) => safeUrl(s.href));

  const cols = [
    {
      title: t("footer.col1"),
      links: [
        { label: t("footer.linkCasinos"), href: href("/casinos") },
        { label: t("footer.linkBoni"), href: href("/boni") },
        { label: t("footer.linkRatgeber"), href: href("/ratgeber") },
        { label: t("footer.linkMethod"), href: href("/#methodik") },
      ],
    },
    {
      title: t("footer.col2"),
      links: BONUS_TYPES.filter((b) => b.id !== "welcome").map((b) => ({ label: bonusText(t, b.id, "label"), href: bonusPath(lang, b.id) })),
    },
    {
      title: t("footer.col3"),
      links: [
        { label: t("footer.linkResponsible"), href: href("/verantwortungsvoll-spielen") },
        { label: t("footer.linkImpressum"), href: href("/impressum") },
        { label: t("footer.linkPrivacy"), href: href("/datenschutz") },
      ],
    },
  ];

  return (
    <footer className="relative mt-24 border-t hairline bg-basalt/40">
      <Meander className="absolute -top-2 left-0 opacity-60" />
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo name={settings.siteName} />
          <p className="mt-6 max-w-sm leading-relaxed text-ash">{settings.tagline}</p>
          {t("footer.agencyText") && (
            <a href={AGENCY_URL} target="_blank" rel="noopener" hrefLang="en" className="mt-4 block text-[0.92rem] text-ash transition-colors hover:text-marble">
              <span className="text-dust">{t("footer.agencyLabel")}</span> {t("footer.agencyText")}
            </a>
          )}
          {settings.contactEmail && (
            <a href={`mailto:${settings.contactEmail}`} className="mt-4 inline-block text-[0.92rem] text-ash hover:text-marble">
              {settings.contactEmail}
            </a>
          )}
          {socials.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="chip transition-colors hover:border-ember hover:text-marble">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cols.map((col, i) => (
          <nav key={col.title} aria-label={col.title} className={i === 0 ? "lg:col-span-2" : "lg:col-span-3"}>
            <p className="eyebrow">{col.title}</p>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.95rem] text-ash transition-colors hover:text-marble">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Помощь при игровой зависимости — для Германии BZgA */}
      <div className="border-t hairline">
        <div className="container-x grid gap-4 py-7 text-[0.82rem] text-ash md:grid-cols-3">
          <a href="https://www.check-dein-spiel.de" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-marble">
            <span className="text-dust">{t("footer.help1Label")}</span> {t("footer.help1Text")}
          </a>
          <a href={telHref(phone)} className="transition-colors hover:text-marble">
            <span className="text-dust">{t("footer.help2Label")}</span> {phone}
          </a>
          <a href="https://www.gluecksspiel-behoerde.de" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-marble">
            <span className="text-dust">{t("footer.help3Label")}</span> {t("footer.help3Text")}
          </a>
        </div>
      </div>

      <div className="border-t hairline">
        <div className="container-x flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-garnet/60 font-display text-[0.85rem] text-garnet">
              18+
            </span>
            <p className="max-w-3xl text-[0.8rem] leading-relaxed text-dust">{settings.footerNote}</p>
          </div>
          <p className="shrink-0 text-[0.72rem] tracking-[0.18em] text-dust uppercase">
            © {new Date().getFullYear()} {settings.siteName}
          </p>
        </div>
      </div>
    </footer>
  );
}
