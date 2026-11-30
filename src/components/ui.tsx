import Link from "next/link";
import { useId, type ComponentProps, type ReactNode } from "react";
import { initials, score } from "@/lib/utils";

type Variant = "primary" | "solid" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap text-[0.76rem] tracking-[0.18em] uppercase transition-colors duration-500";

const variants: Record<Variant, string> = {
  primary: "border border-aurum/70 px-6 py-3.5 text-marble hover:border-ember hover:text-nyx",
  solid: "bg-gradient-to-r from-aurum to-ember px-6 py-3.5 font-medium text-nyx hover:brightness-110",
  ghost: "py-3.5 text-ash hover:text-marble",
};

/** Тонкая стрела, вытягивается при наведении */
export function Spear({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative inline-block h-px w-5 bg-current transition-[width] duration-500 ease-[var(--ease-dawn)] group-hover:w-8 ${className}`}
    >
      <span className="absolute -top-[3px] right-0 h-[7px] w-[7px] rotate-45 border-t border-r border-current" />
    </span>
  );
}

function Sweep() {
  return (
    <span
      aria-hidden
      className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-aurum to-ember transition-transform duration-500 ease-[var(--ease-dawn)] group-hover:scale-x-100"
    />
  );
}

type ButtonProps = { variant?: Variant; arrow?: boolean; className?: string; children: ReactNode };

export function ButtonLink({
  variant = "primary",
  arrow = true,
  className = "",
  children,
  href,
  ...props
}: ButtonProps & Omit<ComponentProps<"a">, "className" | "children">) {
  const inner = (
    <>
      {variant === "primary" && <Sweep />}
      <span className="relative">{children}</span>
      {arrow && <Spear className="relative" />}
    </>
  );
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href?.startsWith("/") && !href.startsWith("/go/")) {
    return (
      <Link href={href} className={cls} {...(props as object)}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...props}>
      {inner}
    </a>
  );
}

/** Внешняя партнёрская ссылка: всегда через /go/slug */
export function ClaimButton({
  slug,
  label = "Bonus sichern",
  variant = "solid",
  className = "",
}: {
  slug: string;
  label?: string;
  variant?: Variant;
  className?: string;
}) {
  return (
    <ButtonLink
      href={`/go/${slug}`}
      target="_blank"
      rel="nofollow sponsored noopener"
      variant={variant}
      className={className}
    >
      {label}
    </ButtonLink>
  );
}

export function Meander({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg aria-hidden focusable="false" className={`block h-4 w-full text-aurum/30 ${className}`}>
      <defs>
        <pattern id={id} width="24" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M0 15.5 H24 M0 0.5 H24 M3.5 15.5 V3.5 H20.5 V12.5 H9.5 V7 H15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="square"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 10" className={className} aria-hidden>
      <path d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z" fill="currentColor" />
    </svg>
  );
}

/** Монетка-знак бренда */
export function Coin({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="coin-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dfb0" />
          <stop offset=".45" stopColor="#c8a15f" />
          <stop offset="1" stopColor="#7d5f33" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill="none" stroke="url(#coin-g)" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="14.5" fill="none" stroke="url(#coin-g)" strokeWidth="0.6" strokeDasharray="1.2 2.2" />
      <path d="M20 9 L22.2 17.8 L31 20 L22.2 22.2 L20 31 L17.8 22.2 L9 20 L17.8 17.8 Z" fill="url(#coin-g)" />
    </svg>
  );
}

export function Logo({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <Coin className="h-8 w-8" />
      <span className="inscription text-[1.25rem] tracking-[0.3em] text-marble">{name}</span>
    </span>
  );
}

export function CasinoLogo({
  name,
  logoUrl,
  accent,
  size = "md",
}: {
  name: string;
  logoUrl?: string;
  accent: string;
  size?: "sm" | "md" | "lg";
}) {
  const dims = { sm: "h-11 w-11 text-sm", md: "h-16 w-16 text-lg", lg: "h-24 w-24 text-3xl" }[size];
  if (logoUrl) {
    return (
      <span className={`relative grid shrink-0 place-items-center overflow-hidden border hairline bg-umber ${dims}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoUrl} alt={`${name} Logo`} className="h-full w-full object-contain p-1.5" loading="lazy" />
      </span>
    );
  }
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden font-display tracking-[0.08em] text-marble ${dims}`}
      style={{
        background: `radial-gradient(120% 120% at 20% 0%, ${accent}cc, ${accent}33 55%, #15110d 100%)`,
        boxShadow: `inset 0 0 0 1px ${accent}66`,
      }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

/** Кольцо-оценка 0–10 */
export function Score({ value, size = 56 }: { value: number; size?: number }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(10, value)) / 10;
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
        {score(value)}
      </span>
      <span className="sr-only">Bewertung {score(value)} von 10</span>
    </span>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow flex items-center gap-3"><Star className="h-2 w-2" />{eyebrow}</p>}
        <h2 className="inscription mt-4 text-[clamp(1.9rem,4.2vw,3.2rem)] text-marble">{title}</h2>
        {lead && <p className="mt-5 max-w-xl leading-relaxed text-ash">{lead}</p>}
      </div>
      {action}
    </div>
  );
}
