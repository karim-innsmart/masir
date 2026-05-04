"use client";

import Link from "next/link";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/cn";

type Stage = {
  href: string;
  label: string;
  status: "done" | "now" | "next" | "later";
  hint: string;
};

const stages: Stage[] = [
  { href: "/booking", label: "Booking", status: "done", hint: "Confirmed · upgraded to Business" },
  { href: "/checkin", label: "Check-in", status: "done", hint: "Mobile boarding pass issued" },
  { href: "/security", label: "Security", status: "now", hint: "Biometric lane · 9 min" },
  { href: "/lounge", label: "Lounge", status: "next", hint: "Casablanca Premium · valid until 14:00" },
  { href: "/boarding", label: "Boarding", status: "next", hint: "Gate B14 · group 2" },
  { href: "/flight", label: "In-Flight", status: "later", hint: "Meal & entertainment ready" },
  { href: "/baggage", label: "Baggage", status: "later", hint: "JFK carousel ETA in app" },
  { href: "/support", label: "After-Sales", status: "later", hint: "AI copilot 24/7" }
];

export function JourneyTimeline() {
  return (
    <div className="glass p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-ram-gold/80">
            End-to-end journey
          </div>
          <div className="font-display text-xl text-ram-sand">Today · CMN → JFK</div>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] text-emerald-300">
          On track
        </span>
      </div>
      <ol className="relative space-y-3 pl-4 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-white/10">
        {stages.map((s) => (
          <li key={s.href}>
            <Link
              href={s.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2 transition",
                "hover:bg-white/5"
              )}
            >
              <span
                className={cn(
                  "absolute -left-[3px] flex h-3.5 w-3.5 items-center justify-center rounded-full",
                  s.status === "done" && "bg-emerald-400",
                  s.status === "now" && "bg-ram-gold animate-pulse",
                  s.status === "next" && "bg-white/20",
                  s.status === "later" && "bg-white/10"
                )}
              />
              <div className="ml-3 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-ram-sand">{s.label}</span>
                  {s.status === "now" && (
                    <span className="rounded-full bg-ram-gold/15 px-2 py-0.5 text-[10px] uppercase tracking-wide text-ram-gold">
                      Now
                    </span>
                  )}
                </div>
                <div className="text-xs text-ram-sand/60">{s.hint}</div>
              </div>
              {s.status === "done" ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400/80" />
              ) : s.status === "now" ? (
                <Clock className="h-4 w-4 text-ram-gold" />
              ) : (
                <Circle className="h-3.5 w-3.5 text-white/30" />
              )}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
