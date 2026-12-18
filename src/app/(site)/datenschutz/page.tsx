import type { Metadata } from "next";
import { legalMeta, LegalView } from "@/views/legal";

export function generateMetadata(): Promise<Metadata> {
  return legalMeta("de", "privacy");
}

export default function Page() {
  return <LegalView lang="de" kind="privacy" />;
}
