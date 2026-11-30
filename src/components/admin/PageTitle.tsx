import Link from "next/link";
import type { ReactNode } from "react";

export function PageTitle({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 py-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="inscription text-[1.9rem] text-marble md:text-[2.3rem]">{title}</h1>
        {sub && <p className="mt-2 text-ash">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function AddLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center gap-2 self-start bg-gradient-to-r from-aurum to-ember px-5 py-3 text-[0.74rem] font-medium tracking-[0.18em] text-nyx uppercase transition hover:brightness-110 sm:self-auto"
    >
      + {children}
    </Link>
  );
}

export function Saved({ show, text }: { show: boolean; text: string }) {
  if (!show) return null;
  return <p className="mb-4 border border-laurel/50 bg-laurel/10 px-4 py-3 text-[0.9rem] text-laurel">{text}</p>;
}
