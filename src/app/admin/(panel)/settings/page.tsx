import { ConfirmButton } from "@/components/admin/inputs";
import { PageTitle } from "@/components/admin/PageTitle";
import { RestoreForm } from "@/components/admin/RestoreForm";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { defaultSettingsEn } from "@/lib/seed-en";
import { getDB } from "@/lib/store";
import { resetDemo } from "../../actions";

export default async function SettingsPage() {
  const { settings, settingsEn } = await getDB();
  // В поля - текущий английский текст: свой или по умолчанию
  const en = Object.fromEntries(
    Object.entries(defaultSettingsEn).map(([k, v]) => [k, settingsEn[k as keyof typeof settingsEn] || v]),
  ) as typeof defaultSettingsEn;
  return (
    <>
      <PageTitle title="Настройки" sub="Тексты главной, SEO, Impressum, контакты и дисклеймер" />
      <SettingsForm settings={settings} en={en} />

      <section className="plaque mt-12 p-5 md:p-7">
        <h2 className="inscription text-[1.05rem] text-marble">Резервная копия</h2>
        <p className="mt-3 max-w-2xl text-[0.9rem] leading-relaxed text-ash">
          Скачайте файл со всем контентом (казино, статьи, тексты, настройки и загруженные картинки). Делайте копию перед большими правками и перед сбросом.
          Клики в копию не входят.
        </p>
        <a
          href="/admin/backup"
          className="mt-5 inline-block border border-ember/60 bg-ember/10 px-5 py-3 text-[0.72rem] tracking-[0.16em] text-ember uppercase transition-colors hover:bg-ember/20"
        >
          ⬇ Скачать резервную копию
        </a>
        <RestoreForm />
      </section>

      <section className="mt-6 border border-garnet/30 p-5 md:p-7">
        <h2 className="inscription text-[1.05rem] text-garnet">Сброс</h2>
        <p className="mt-3 max-w-2xl text-[0.9rem] leading-relaxed text-ash">
          Вернуть немецкий демо-контент: 8 вымышленных казино, 4 статьи и настройки по умолчанию. Все ваши казино, статьи и настройки удалятся — сначала скачайте резервную копию выше. Клики сохранятся.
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
