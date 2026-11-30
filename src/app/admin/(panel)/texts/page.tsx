import { PageTitle } from "@/components/admin/PageTitle";
import { TextsForm } from "@/components/admin/TextsForm";
import { getDB } from "@/lib/store";

export default async function TextsPage() {
  const { texts, faq, steps } = await getDB();
  return (
    <>
      <PageTitle title="Тексты сайта" sub="Все надписи, кнопки, заголовки, FAQ и шаги методики" />
      <TextsForm texts={texts} faq={faq} steps={steps} />
    </>
  );
}
