import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";
import { BrandMark } from "@/components/ui";

export const metadata: Metadata = { title: "Вход в админку", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(45%_55%_at_50%_30%,rgba(200,161,95,0.14),transparent_70%)]" />
      <div className="plaque w-full max-w-sm p-8 md:p-10">
        <BrandMark className="h-14 w-auto" />
        <p className="eyebrow mt-6">Админ-панель</p>
        <h1 className="mt-2 inscription text-[1.8rem] text-marble">Вход</h1>
        <LoginForm />
      </div>
    </main>
  );
}
