import type { Metadata } from "next";
import { bonusTypeMeta, BonusTypeView, type BonusTypeParams } from "@/views/bonusType";

export function generateMetadata(props: BonusTypeParams): Promise<Metadata> {
  return bonusTypeMeta("en", props);
}

export default function Page(props: BonusTypeParams) {
  return <BonusTypeView lang="en" {...props} />;
}
