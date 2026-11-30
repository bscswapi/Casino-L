"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Дашборд" },
  { href: "/admin/casinos", label: "Казино" },
  { href: "/admin/posts", label: "Статьи" },
  { href: "/admin/texts", label: "Тексты" },
  { href: "/admin/settings", label: "Настройки" },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav className="-mt-1 flex gap-1 overflow-x-auto px-3 pb-3 lg:mt-4 lg:block lg:space-y-1 lg:px-3">
      {items.map((it) => {
        const active = it.href === "/admin" ? pathname === "/admin" : pathname.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={`block shrink-0 border-l-2 px-4 py-2.5 text-[0.8rem] tracking-[0.14em] uppercase transition-colors ${
              active ? "border-ember bg-ember/10 text-marble" : "border-transparent text-ash hover:bg-umber hover:text-marble"
            }`}
          >
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
