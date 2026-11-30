import { ImageResponse } from "next/og";
import { OgCard, ogSize } from "@/components/og/OgCard";
import { getSite } from "@/lib/store";
import { score } from "@/lib/utils";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Casino Testbericht";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { settings, casinos } = await getSite();
  const c = casinos.find((x) => x.slug === slug);
  return new ImageResponse(
    <OgCard
      brand={settings.siteName}
      eyebrow="Testbericht"
      title={c ? `${c.name} Test` : settings.siteName}
      subtitle={c?.bonusTitle}
      score={c ? score(c.rating) : undefined}
    />,
    size,
  );
}
