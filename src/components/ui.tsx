import Link from "next/link";
import { useId, type ComponentProps, type ReactNode } from "react";
import { initials } from "@/lib/utils";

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

/** Знак бренда: золотая корона над стальной горой (public/brand/crown.webp, 200×144) */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/crown.webp" width={200} height={144} alt="" aria-hidden className={`select-none ${className}`} draggable={false} />
  );
}

export function Logo({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <BrandMark className="h-9 w-auto" />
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

export { Score } from "./Score";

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
