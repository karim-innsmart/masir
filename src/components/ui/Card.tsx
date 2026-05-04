import { cn } from "@/lib/cn";
import { HTMLAttributes } from "react";

export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("glass p-5", className)} {...rest} />;
}

export function CardHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-3 flex items-center justify-between", className)} {...rest} />;
}

export function CardTitle({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "font-display text-lg font-semibold tracking-wide text-ram-sand",
        className
      )}
      {...rest}
    />
  );
}

export function CardSubtitle({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("text-[10px] uppercase tracking-[0.2em] text-ram-gold/80", className)}
      {...rest}
    />
  );
}

export function Pill({
  className,
  tone = "neutral",
  ...rest
}: HTMLAttributes<HTMLSpanElement> & { tone?: "neutral" | "success" | "warn" | "info" | "gold" | "red" }) {
  const tones: Record<string, string> = {
    neutral: "bg-white/8 text-ram-sand/85",
    success: "bg-emerald-500/15 text-emerald-300",
    warn: "bg-amber-500/15 text-amber-300",
    info: "bg-sky-500/15 text-sky-300",
    gold: "bg-ram-gold/15 text-ram-gold",
    red: "bg-ram-red/20 text-ram-red"
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium",
        tones[tone],
        className
      )}
      {...rest}
    />
  );
}

export function Stat({
  label,
  value,
  hint
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="glass flex flex-col p-4">
      <div className="text-[10px] uppercase tracking-[0.2em] text-ram-gold/80">{label}</div>
      <div className="mt-1 font-display text-2xl text-ram-sand">{value}</div>
      {hint && <div className="mt-0.5 text-xs text-ram-sand/60">{hint}</div>}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  right
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <div className="text-[10px] uppercase tracking-[0.22em] text-ram-gold/80">
            {eyebrow}
          </div>
        )}
        <h1 className="mt-1 font-display text-3xl tracking-tight text-ram-sand sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1 max-w-2xl text-sm text-ram-sand/70">{description}</p>
        )}
      </div>
      {right}
    </div>
  );
}
