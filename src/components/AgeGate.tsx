"use client";

import { useEffect, useState } from "react";
import { useT } from "./TextsProvider";
import { BrandMark } from "./ui";

const KEY = "age-ok";

export function AgeGate({ siteName }: { siteName: string }) {
  const [show, setShow] = useState(false);
  const [denied, setDenied] = useState(false);
  const t = useT();

  useEffect(() => {
    let ok = false;
    try {
      ok = localStorage.getItem(KEY) === "1";
    } catch {}
    if (!ok) setShow(true);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = show ? "hidden" : "";
  }, [show]);

  if (!show) return null;

  const confirm = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
    setShow(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-title"
      className="fixed inset-0 z-[80] grid place-items-center bg-nyx/90 p-4 backdrop-blur-md"
    >
      <div className="plaque appear w-full max-w-md p-8 text-center md:p-10">
        <BrandMark className="mx-auto h-16 w-auto" />
        <p className="eyebrow mt-6">{siteName}</p>
        <h2 id="age-title" className="inscription mt-3 text-[1.9rem] text-marble">
          {t("age.title")}
        </h2>
        <p className="mt-4 leading-relaxed text-ash">
          {denied ? t("age.denied") : t("age.text")}
        </p>
        {!denied && (
          <div className="mt-8 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setDenied(true)}
              className="border border-aurum/25 py-3.5 text-[0.75rem] tracking-[0.18em] text-ash uppercase transition-colors hover:text-marble"
            >
              {t("age.no")}
            </button>
            <button
              type="button"
              onClick={confirm}
              autoFocus
              className="bg-gradient-to-r from-aurum to-ember py-3.5 text-[0.75rem] font-medium tracking-[0.18em] text-nyx uppercase transition hover:brightness-110"
            >
              {t("age.yes")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
