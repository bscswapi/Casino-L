import type { Metadata } from "next";
import { AgeGate } from "@/components/AgeGate";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd, LOCALE } from "@/lib/seo";
import { TextsProvider } from "@/components/TextsProvider";
import { getSite, textGlobals } from "@/lib/store";
import { safeUrl, siteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSite();
  return {
    title: { default: settings.seoTitle || `${settings.siteName} — ${settings.tagline}`, template: `%s | ${settings.siteName}` },
    description: settings.seoDescription || settings.heroText,
    applicationName: settings.siteName,
    openGraph: { siteName: settings.siteName, type: "website", locale: LOCALE },
    twitter: { card: "summary_large_image" },
    ...(settings.googleVerification ? { verification: { google: settings.googleVerification } } : {}),
  };
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { settings, texts } = await getSite();
  const globals = textGlobals(texts, settings.siteName);
  const base = siteUrl();
  const sameAs = [settings.streamUrl, settings.discordUrl, settings.telegramUrl].map(safeUrl).filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${base}/#website`,
            url: base,
            name: settings.siteName,
            description: settings.seoDescription || settings.tagline,
            inLanguage: "de-DE",
            publisher: { "@id": `${base}/#organization` },
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${base}/#organization`,
            name: settings.siteName,
            url: base,
            logo: `${base}/icon.svg`,
            ...(settings.contactEmail ? { email: settings.contactEmail } : {}),
            ...(sameAs.length ? { sameAs } : {}),
          },
        ]}
      />
      <TextsProvider texts={texts} globals={globals}>
        <Header siteName={settings.siteName} announcement={settings.announcement} />
        <main id="inhalt">{children}</main>
        <Footer settings={settings} />
        {settings.ageGate && <AgeGate siteName={settings.siteName} />}
      </TextsProvider>
      <div className="grain" aria-hidden />
    </>
  );
}
