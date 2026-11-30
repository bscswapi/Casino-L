import { notFound } from "next/navigation";
import { CasinoForm } from "@/components/admin/CasinoForm";
import { PageTitle } from "@/components/admin/PageTitle";
import { getDB } from "@/lib/store";
import { blankCasino } from "@/lib/seed";

const blank = { ...blankCasino, affiliateUrl: "" };

export default async function EditCasino({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const casino = isNew ? blank : (await getDB()).casinos.find((c) => c.id === id);
  if (!casino) notFound();

  return (
    <>
      <PageTitle title={isNew ? "Новое казино" : casino.name} sub={isNew ? "Заполните карточку — превью обновляется сразу" : `/casinos/${casino.slug}`} />
      <CasinoForm casino={casino} isNew={isNew} />
    </>
  );
}
