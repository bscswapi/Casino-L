import { ImageResponse } from "next/og";
import { OgCard, ogSize } from "@/components/og/OgCard";
import { getSite } from "@/lib/store";

export const dynamic = "force-dynamic";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Online Casinos im Test";

export default async function Image() {
  const { settings, casinos } = await getSite();
  return new ImageResponse(
    <OgCard
      brand={settings.siteName}
      eyebrow={`${casinos.length} Casinos im Echtgeld-Test`}
      title={`${settings.heroTitle} ${settings.heroAccent}`.trim()}
      subtitle={settings.tagline}
    />,
    size,
  );
}
