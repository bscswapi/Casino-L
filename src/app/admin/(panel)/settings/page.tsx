import { ConfirmButton } from "@/components/admin/inputs";
import { PageTitle } from "@/components/admin/PageTitle";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { getDB } from "@/lib/store";
import { resetDemo } from "../../actions";

export default async function SettingsPage() {
  const { settings } = await getDB();
  return (
    <>
      <PageTitle title="Настройки" sub="Тексты главной, SEO, Impressum, контакты и дисклеймер" />
      <SettingsForm settings={settings} />

      <section className="mt-12 border border-garnet/30 p-5 md:p-7">
        <h2 className="inscription text-[1.05rem] text-garnet">Сброс</h2>
        <p className="mt-3 max-w-2xl text-[0.9rem] leading-relaxed text-ash">
          Вернуть немецкий демо-контент: 8 вымышленных казино, 4 статьи и настройки по умолчанию. Все ваши казино, статьи и настройки удалятся. Клики сохранятся.
        </p>
        <form action={resetDemo} className="mt-5">
          <ConfirmButton
            message="Удалить всё и вернуть демо-контент? Это нельзя отменить."
            className="border border-garnet/50 px-5 py-3 text-[0.72rem] tracking-[0.16em] text-garnet uppercase transition-colors hover:bg-garnet/10"
          >
            Сбросить на демо
          </ConfirmButton>
        </form>
      </section>
    </>
  );
}
