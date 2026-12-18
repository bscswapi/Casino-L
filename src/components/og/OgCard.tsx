import { CROWN_PNG } from "./crown";

/* Шаблон OG-картинки 1200×630 для превью ссылок в соцсетях и мессенджерах */
export const ogSize = { width: 1200, height: 630 };

export function OgCard({
  brand,
  eyebrow,
  title,
  subtitle,
  score,
  outOf = "VON 10",
}: {
  brand: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  score?: string;
  outOf?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        backgroundColor: "#0a0807",
        backgroundImage: "radial-gradient(circle at 85% 20%, rgba(200,161,95,0.3), rgba(10,8,7,0) 55%)",
        color: "#ede6da",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={CROWN_PNG} width={78} height={56} alt="" />
        <div style={{ fontSize: 30, letterSpacing: 10, textTransform: "uppercase" }}>{brand}</div>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 40 }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: score ? 820 : 1050 }}>
          <div style={{ fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: "#c8a15f" }}>{eyebrow}</div>
          <div style={{ marginTop: 20, fontSize: 72, lineHeight: 1.05, color: "#f6dfb0" }}>{title}</div>
          {subtitle && <div style={{ marginTop: 24, fontSize: 32, lineHeight: 1.3, color: "#a39886" }}>{subtitle}</div>}
        </div>
        {score && (
          <div style={{ width: 190, height: 190, borderRadius: 190, border: "4px solid #c8a15f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontSize: 76, color: "#ede6da" }}>{score}</div>
            <div style={{ fontSize: 20, letterSpacing: 4, color: "#a39886" }}>{outOf}</div>
          </div>
        )}
      </div>
      <div style={{ display: "flex", height: 2, background: "linear-gradient(90deg, transparent, #f0b46a, transparent)" }} />
    </div>
  );
}
