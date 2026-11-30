"use client";

import { useEffect, useState } from "react";

/** Превью сниппета в выдаче Google + счётчики длины */
export function SeoPreview({ title, description, path, fallbackTitle, fallbackDescription }: {
  title: string;
  description: string;
  path: string;
  fallbackTitle: string;
  fallbackDescription: string;
}) {
  const t = title.trim() || fallbackTitle;
  const d = description.trim() || fallbackDescription;
  const [host, setHost] = useState("deine-domain.de");
  useEffect(() => setHost(window.location.host), []);
  return (
    <div className="space-y-2">
      <div className="rounded-md bg-white px-5 py-4 font-sans">
        <p className="truncate text-[0.8rem] text-[#202124]">
          {host}
          <span className="text-[#4d5156]">{path.replace(/\//g, " › ").replace(/^ › /, " › ")}</span>
        </p>
        <p className="mt-1 truncate text-[1.15rem] leading-snug text-[#1a0dab]">{t}</p>
        <p className="mt-1 line-clamp-2 text-[0.85rem] leading-snug text-[#4d5156]">{d}</p>
      </div>
      <p className="flex flex-wrap gap-x-5 text-[0.72rem] text-dust">
        <Count label="Title" n={t.length} max={60} />
        <Count label="Description" n={d.length} max={160} />
        {!title.trim() && <span>Title не задан — берётся автоматический</span>}
      </p>
    </div>
  );
}

function Count({ label, n, max }: { label: string; n: number; max: number }) {
  return (
    <span className={n > max ? "text-garnet" : "text-laurel"}>
      {label}: {n}/{max}
    </span>
  );
}
