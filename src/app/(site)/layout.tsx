import type { Metadata } from "next";
import { SiteShell, siteMeta } from "@/components/SiteShell";

export const dynamic = "force-dynamic";

export function generateMetadata(): Promise<Metadata> {
  return siteMeta("de");
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="de">{children}</SiteShell>;
}
