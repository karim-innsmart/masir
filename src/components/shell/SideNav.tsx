"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "./nav-items";
import { cn } from "@/lib/cn";

export function SideNav() {
  const path = usePathname();
  return (
    <aside className="hidden w-64 shrink-0 px-4 py-5 lg:block">
      <div className="glass sticky top-5 flex h-[calc(100dvh-2.5rem)] flex-col p-3">
        <div className="px-3 pb-3">
          <div className="text-[10px] uppercase tracking-[0.22em] text-ram-gold/80">
            Passenger Journey
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = path === item.href || path.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                  active
                    ? "bg-ram-red/15 text-ram-sand shadow-[inset_0_0_0_1px_rgba(200,16,46,0.45)]"
                    : "text-ram-sand/75 hover:bg-white/6 hover:text-ram-sand"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 transition",
                    active ? "text-ram-red" : "text-ram-sand/60 group-hover:text-ram-gold"
                  )}
                />
                <span className="flex-1">{item.label}</span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-ram-gold" />}
              </Link>
            );
          })}
        </nav>
        <div className="divider my-3" />
        <Link
          href="/"
          className="rounded-xl px-3 py-2 text-xs text-ram-sand/60 hover:bg-white/5 hover:text-ram-sand"
        >
          Sign out
        </Link>
      </div>
    </aside>
  );
}
