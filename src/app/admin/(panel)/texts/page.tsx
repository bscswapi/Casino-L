import Link from "next/link";
import { PageTitle } from "@/components/admin/PageTitle";
import { TextsForm } from "@/components/admin/TextsForm";
import { getDB } from "@/lib/store";
import { DEFAULT_TEXTS } from "@/lib/texts";

export default async function TextsPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const en = (await searchParams).lang === "en";
  const db = await getDB();
  const tab = (on: boolean) =>
    `border px-4 py-2 text-[0.72rem] tracking-[0.16em] uppercase transition-colors ${
      on ? "border-ember bg-ember/10 text-ember" : "border-aurum/20 text-ash hover:border-aurum/50 hover:text-marble"
    }`;
  return (
    <>
      <PageTitle title="Тексты сайта" sub="Все надписи, кнопки, заголовки, FAQ и шаги методики" />
      <nav aria-label="Язык текстов" className="mb-6 flex gap-2">
        <Link href="/admin/texts" className={tab(!en)}>
          Deutsch (основной сайт)
        </Link>
        <Link href="/admin/texts?lang=en" className={tab(en)}>
          English (/en)
        </Link>
      </nav>
      {/* key - чтобы при смене языка форма собралась заново с другими значениями */}
      <TextsForm
        key={en ? "en" : "de"}
        lang={en ? "en" : "de"}
        defaults={DEFAULT_TEXTS[en ? "en" : "de"]}
        texts={en ? db.textsEn : db.texts}
        faq={en ? db.faqEn : db.faq}
        steps={en ? db.stepsEn : db.steps}
      />
    </>
  );
}
