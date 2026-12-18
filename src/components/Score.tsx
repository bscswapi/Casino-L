"use client";

import { score } from "@/lib/utils";
import { useLang } from "./TextsProvider";

/** Кольцо-оценка 0–10 */
export function Score({ value, size = 56 }: { value: number; size?: number }) {
  const lang = useLang();
  const r = 22;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(10, value)) / 10;
  const v = score(value, lang);
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 50 50" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="25" cy="25" r={r} fill="none" stroke="currentColor" strokeWidth="1.5" className="text-aurum/15" />
        <circle
          cx="25"
          cy="25"
          r={r}
          fill="none"
          stroke="url(#score-g)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray={`${c * pct} ${c}`}
        />
        <defs>
          <linearGradient id="score-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6dfb0" />
            <stop offset="1" stopColor="#c8a15f" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-display text-[1.15rem] leading-none text-marble" style={{ fontSize: size * 0.3 }}>
        {v}
      </span>
      <span className="sr-only">{lang === "en" ? `Rating ${v} out of 10` : `Bewertung ${v} von 10`}</span>
    </span>
  );
}
