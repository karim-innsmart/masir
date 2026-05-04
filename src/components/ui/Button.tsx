"use client";
import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "outline" | "gold" | "subtle";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-ram-red text-white hover:bg-ram-red/90 shadow-glow border border-ram-red/40",
  gold: "bg-ram-gold text-ram-ink hover:bg-ram-gold/90 border border-ram-gold/40",
  outline:
    "bg-transparent text-ram-sand border border-white/15 hover:bg-white/6",
  ghost: "bg-transparent text-ram-sand/80 hover:bg-white/6 hover:text-ram-sand",
  subtle: "bg-white/8 text-ram-sand hover:bg-white/14 border border-white/10"
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3 text-xs rounded-xl",
  md: "h-11 px-4 text-sm rounded-xl",
  lg: "h-12 px-5 text-sm rounded-2xl"
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition active:scale-[0.98] disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...rest}
    />
  );
});
