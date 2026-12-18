import { notFound } from "next/navigation";
import { CasinoForm } from "@/components/admin/CasinoForm";
import { PageTitle } from "@/components/admin/PageTitle";
import { casinoSeedEn } from "@/lib/localize";
import { getDB } from "@/lib/store";
import { blankCasino } from "@/lib/seed";

const blank = { ...blankCasino, affiliateUrl: "" };

export default async function EditCasino({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const found = isNew ? blank : (await getDB()).casinos.find((c) => c.id === id);
  if (!found) notFound();
  // Демо-казино: показываем готовый английский перевод в полях, при сохранении он запишется
  const casino = { ...found, en: { ...casinoSeedEn(found), ...found.en } };

  return (
    <>
      <PageTitle title={isNew ? "Новое казино" : casino.name} sub={isNew ? "Заполните карточку — превью обновляется сразу" : `/casinos/${casino.slug}`} />
      <CasinoForm casino={casino} isNew={isNew} />
    </>
  );
}
