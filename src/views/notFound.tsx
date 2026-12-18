import Link from "next/link";
import { BrandMark } from "@/components/ui";
import { lp, type Lang } from "@/lib/i18n";
import { rich } from "@/lib/rich";
import { getT } from "@/lib/store";

/** Содержимое страницы 404 на нужном языке */
export async function NotFoundView({ lang }: { lang: Lang }) {
  const t = await getT(lang);
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <BrandMark className="mx-auto h-20 w-auto" />
        <p className="eyebrow mt-8">{t("404.eyebrow")}</p>
        <h1 className="mt-4 inscription text-[clamp(2.2rem,6vw,4rem)] text-marble">{rich(t("404.title"))}</h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-ash">{t("404.text")}</p>
        <Link
          href={lp(lang, "/casinos")}
          className="mt-10 inline-flex border border-aurum/60 px-7 py-3.5 text-[0.76rem] tracking-[0.18em] text-marble uppercase transition-colors hover:border-ember"
        >
          {t("404.btn")}
        </Link>
      </div>
    </div>
  );
}
