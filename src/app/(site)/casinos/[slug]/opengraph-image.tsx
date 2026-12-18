import { ogSize } from "@/components/og/OgCard";
import { casinoOg, ogAlt } from "@/views/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = ogAlt.casino.de;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return casinoOg("de", (await params).slug);
}
