import type { Metadata } from "next";
import { homeMeta, HomeView } from "@/views/home";

export function generateMetadata(): Promise<Metadata> {
  return homeMeta("en");
}

export default function Page() {
  return <HomeView lang="en" />;
}
