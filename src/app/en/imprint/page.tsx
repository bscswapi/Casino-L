import type { Metadata } from "next";
import { legalMeta, LegalView } from "@/views/legal";

export function generateMetadata(): Promise<Metadata> {
  return legalMeta("en", "impressum");
}

export default function Page() {
  return <LegalView lang="en" kind="impressum" />;
}
