import type { Metadata } from "next";
import { AdminNav } from "@/components/admin/AdminNav";
import { getDB, storageMode } from "@/lib/store";
import { logout } from "../actions";
import { Logo } from "@/components/ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Админка", robots: { index: false, follow: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { settings } = await getDB();
  const mode = storageMode();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="border-b hairline bg-basalt/60 lg:sticky lg:top-0 lg:h-screen lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between gap-4 p-4 lg:block lg:p-6">
          <Logo name={settings.siteName} className="[&_span:last-child]:text-[1rem]" />
          <p className="mt-1 hidden text-[0.62rem] tracking-[0.22em] text-dust uppercase lg:block">Админ-панель</p>
        </div>
        <AdminNav />
        <div className="hidden space-y-3 p-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:block">
          <a href="/" target="_blank" className="block text-[0.72rem] tracking-[0.18em] text-ash uppercase hover:text-marble">
            ↗ Открыть сайт
          </a>
          <form action={logout}>
            <button className="text-[0.72rem] tracking-[0.18em] text-dust uppercase hover:text-garnet">Выйти</button>
          </form>
        </div>
      </aside>

      <div className="min-w-0 px-4 pb-10 md:px-8">
        {mode !== "redis" && (
          <div
            className={`mt-4 border px-4 py-3 text-[0.85rem] leading-relaxed ${
              mode === "readonly" ? "border-garnet/50 bg-garnet/10 text-garnet" : "border-aurum/30 bg-aurum/5 text-ash"
            }`}
          >
            {mode === "readonly" ? (
              <>
                <b>Хранилище не подключено — изменения не сохранятся.</b> В Vercel: Storage → Create → Upstash (Redis) →
                Connect к проекту, затем Deployments → Redeploy.
              </>
            ) : (
              <>Локальный режим: данные сохраняются в файл <code className="text-marble">.data/db.json</code>. На Vercel подключите Upstash Redis.</>
            )}
          </div>
        )}
        {children}
        <div className="mt-10 flex gap-6 lg:hidden">
          <a href="/" target="_blank" className="text-[0.72rem] tracking-[0.18em] text-ash uppercase">
            ↗ Открыть сайт
          </a>
          <form action={logout}>
            <button className="text-[0.72rem] tracking-[0.18em] text-dust uppercase">Выйти</button>
          </form>
        </div>
      </div>
    </div>
  );
}
