import type { Metadata } from "next";
import { casinosMeta, CasinosView } from "@/views/casinos";

export function generateMetadata(): Promise<Metadata> {
  return casinosMeta("de");
}

export default function Page() {
  return <CasinosView lang="de" />;
}
