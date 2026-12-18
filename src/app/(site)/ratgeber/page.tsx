import type { Metadata } from "next";
import { ratgeberMeta, RatgeberView } from "@/views/ratgeber";

export function generateMetadata(): Promise<Metadata> {
  return ratgeberMeta("de");
}

export default function Page() {
  return <RatgeberView lang="de" />;
}
