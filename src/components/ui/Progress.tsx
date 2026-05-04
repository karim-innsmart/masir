import { cn } from "@/lib/cn";

export function Progress({
  value,
  className,
  tone = "gold"
}: {
  value: number;
  className?: string;
  tone?: "gold" | "red" | "teal";
}) {
  const v = Math.max(0, Math.min(100, value));
  const tones: Record<string, string> = {
    gold: "bg-gradient-to-r from-ram-gold to-amber-300",
    red: "bg-gradient-to-r from-ram-red to-rose-400",
    teal: "bg-gradient-to-r from-onda-teal to-onda-sky"
  };
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-white/8", className)}>
      <div className={cn("h-full rounded-full transition-all", tones[tone])} style={{ width: `${v}%` }} />
    </div>
  );
}
