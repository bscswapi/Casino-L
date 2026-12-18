import { ogSize } from "@/components/og/OgCard";
import { homeOg, ogAlt } from "@/views/og";

export const dynamic = "force-dynamic";
export const size = ogSize;
export const contentType = "image/png";
export const alt = ogAlt.home.de;

export default function Image() {
  return homeOg("de");
}
