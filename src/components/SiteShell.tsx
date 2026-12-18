import type { Metadata } from "next";
import { AgeGate } from "@/components/AgeGate";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TextsProvider } from "@/components/TextsProvider";
import { HREFLANG, OG_LOCALE, lp, type Lang } from "@/lib/i18n";
import { JsonLd } from "@/lib/seo";
import { getSite, textGlobals } from "@/lib/store";
import { safeUrl, siteUrl } from "@/lib/utils";

/** Общие метаданные сайта для языка (заголовок по умолчанию, OG, подтверждение Search Console) */
export async function siteMeta(lang: Lang): Promise<Metadata> {
  const { settings } = await getSite(lang);
  return {
    title: { default: settings.seoTitle || `${settings.siteName} — ${settings.tagline}`, template: `%s | ${settings.siteName}` },
    description: settings.seoDescription || settings.heroText,
    applicationName: settings.siteName,
    openGraph: { siteName: settings.siteName, type: "website", locale: OG_LOCALE[lang] },
    twitter: { card: "summary_large_image" },
    ...(settings.googleVerification ? { verification: { google: settings.googleVerification } } : {}),
  };
}

/** Шапка, футер, окно 18+ и общая разметка - одинаково для /… и /en/… */
export async function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const { settings, texts } = await getSite(lang);
  const globals = textGlobals(texts, settings.siteName, lang);
  const base = siteUrl();
  const home = lang === "en" ? `${base}${lp("en", "/")}` : base;
  const sameAs = [settings.streamUrl, settings.discordUrl, settings.telegramUrl].map(safeUrl).filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${home}/#website`,
            url: home,
            name: settings.siteName,
            description: settings.seoDescription || settings.tagline,
            inLanguage: HREFLANG[lang],
            publisher: { "@id": `${base}/#organization` },
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${base}/#organization`,
            name: settings.siteName,
            url: base,
            logo: `${base}/brand/logo-512.png`,
            ...(settings.contactEmail ? { email: settings.contactEmail } : {}),
            ...(sameAs.length ? { sameAs } : {}),
          },
        ]}
      />
      <TextsProvider texts={texts} globals={globals} lang={lang}>
        <Header siteName={settings.siteName} announcement={settings.announcement} />
        <main id="inhalt">{children}</main>
        <Footer settings={settings} lang={lang} />
        {settings.ageGate && <AgeGate siteName={settings.siteName} />}
      </TextsProvider>
      <div className="grain" aria-hidden />
    </>
  );
}
