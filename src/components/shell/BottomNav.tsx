"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BOTTOM_NAV } from "./nav-items";
import { cn } from "@/lib/cn";

export function BottomNav() {
  const path = usePathname();
  return (
    <nav className="safe-bottom fixed bottom-0 left-0 right-0 z-40 px-3 lg:hidden">
      <div className="glass-strong mx-auto flex max-w-md items-center justify-between rounded-2xl px-2 py-2">
        {BOTTOM_NAV.map((item) => {
          const Icon = item.icon;
          const active = path === item.href || path.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 text-[10px] transition",
                active ? "text-ram-gold" : "text-ram-sand/70"
              )}
            >
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl transition",
                  active ? "bg-ram-red/20 shadow-glow" : ""
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span className="font-medium">{item.short ?? item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
