import type { Metadata } from "next";
import { casinoMeta, CasinoView, type CasinoParams } from "@/views/casino";

export function generateMetadata(props: CasinoParams): Promise<Metadata> {
  return casinoMeta("de", props);
}

export default function Page(props: CasinoParams) {
  return <CasinoView lang="de" {...props} />;
}
