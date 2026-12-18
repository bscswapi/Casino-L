import type { Metadata } from "next";
import { boniMeta, BoniView } from "@/views/boni";

export function generateMetadata(): Promise<Metadata> {
  return boniMeta("de");
}

export default function Page() {
  return <BoniView lang="de" />;
}
