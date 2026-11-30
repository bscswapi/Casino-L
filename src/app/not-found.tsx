import Link from "next/link";
import { connection } from "next/server";
import { Coin } from "@/components/ui";
import { rich } from "@/lib/rich";
import { getT } from "@/lib/store";

export default async function NotFound() {
  await connection(); // тексты из админки, не из сборки
  const t = await getT();
  return (
    <main className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <Coin className="mx-auto h-16 w-16" />
        <p className="eyebrow mt-8">{t("404.eyebrow")}</p>
        <h1 className="mt-4 inscription text-[clamp(2.2rem,6vw,4rem)] text-marble">{rich(t("404.title"))}</h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-ash">{t("404.text")}</p>
        <Link
          href="/"
          className="mt-10 inline-flex border border-aurum/60 px-7 py-3.5 text-[0.76rem] tracking-[0.18em] text-marble uppercase transition-colors hover:border-ember"
        >
          {t("404.btn")}
        </Link>
      </div>
    </main>
  );
}
