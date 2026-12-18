import type { Metadata } from "next";
import { SiteShell, siteMeta } from "@/components/SiteShell";

/* Английская версия сайта: /en/… */

export const dynamic = "force-dynamic";

export function generateMetadata(): Promise<Metadata> {
  return siteMeta("en");
}

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
