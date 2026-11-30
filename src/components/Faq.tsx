"use client";

import { useId, useState } from "react";

export type FaqItem = { q: string; a: string };


function Question({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className="border-b hairline">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span
            className={`font-display text-[1.2rem] leading-snug tracking-[0.03em] transition-colors md:text-[1.35rem] ${
              open ? "text-ember" : "text-marble group-hover:text-ember"
            }`}
          >
            {item.q}
          </span>
          <span aria-hidden className="relative h-4 w-4 shrink-0 text-aurum">
            <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
            <span
              className={`absolute top-0 left-1/2 h-4 w-px bg-current transition-transform duration-500 ${
                open ? "scale-y-0" : ""
              }`}
            />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-dawn)] ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-7 leading-[1.75] text-ash">{item.a}</p>
        </div>
      </div>
    </li>
  );
}

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-t hairline">
      {items.map((item, i) => (
        <Question key={i} item={item} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </ul>
  );
}
