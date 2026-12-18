import type { Metadata } from "next";
import { responsibleMeta, ResponsibleView } from "@/views/responsible";

export function generateMetadata(): Promise<Metadata> {
  return responsibleMeta("en");
}

export default function Page() {
  return <ResponsibleView lang="en" />;
}
