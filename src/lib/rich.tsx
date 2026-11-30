import { Fragment, type ReactNode } from "react";

/** «Casino *Boni*» → Casino <span class="gilded">Boni</span> */
export function rich(text: string): ReactNode {
  const parts = text.split(/\*([^*]+)\*/g);
  if (parts.length === 1) return text;
  return parts.map((p, i) =>
    i % 2 ? (
      <span key={i} className="gilded">
        {p}
      </span>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  );
}
