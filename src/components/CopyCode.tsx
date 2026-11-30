"use client";

import { useState } from "react";
import { useT } from "./TextsProvider";

export function CopyCode({ code, className = "" }: { code: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const t = useT();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const el = document.createElement("textarea");
      el.value = code;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`group inline-flex items-stretch border border-dashed border-aurum/45 text-left transition-colors hover:border-ember ${className}`}
      aria-label={`${code}: ${t("common.copy")}`}
    >
      <span className="px-3 py-2 font-display text-[0.95rem] tracking-[0.16em] text-ember">{code}</span>
      <span className="grid place-items-center border-l border-dashed border-aurum/45 px-3 text-[0.62rem] tracking-[0.18em] text-ash uppercase transition-colors group-hover:text-marble">
        {copied ? t("common.copied") : t("common.copy")}
      </span>
    </button>
  );
}
