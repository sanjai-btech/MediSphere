import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Panel({
  children,
  className,
  glow,
}: {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass glass-hover animate-rise rounded-2xl p-5",
        glow && "ring-1 ring-[color-mix(in_oklab,var(--neon)_28%,transparent)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  index,
  title,
  subtitle,
  right,
}: {
  index: string;
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-[0.3em] text-primary/80">{index}</span>
        <div>
          <h2 className="font-display text-lg font-semibold tracking-wide text-foreground sm:text-xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
      </div>
      {right}
    </div>
  );
}

export function StatusDot({ tone, className }: { tone: "safe" | "warning" | "critical"; className?: string }) {
  const color = `var(--${tone === "safe" ? "safe" : tone === "warning" ? "warning" : "critical"})`;
  return (
    <span className={cn("relative inline-flex h-2.5 w-2.5", className)}>
      <span
        className="absolute inset-0 rounded-full"
        style={{ background: color, boxShadow: `0 0 12px ${color}` }}
      />
      <span
        className="absolute inset-0 rounded-full"
        style={{ background: color, animation: "pulse-ring 1.8s ease-out infinite" }}
      />
    </span>
  );
}

export function Ring({
  value,
  size = 96,
  label,
  tone,
}: {
  value: number;
  size?: number;
  label?: string;
  tone: "safe" | "warning" | "critical";
}) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  const color = `var(--${tone})`;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--border)" strokeWidth={7} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * value) / 100}
          style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-xl font-bold" style={{ color }}>
          {value}
        </span>
        {label ? <span className="text-[10px] text-muted-foreground">{label}</span> : null}
      </div>
    </div>
  );
}
