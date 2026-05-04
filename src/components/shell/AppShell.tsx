"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Globe, Plane } from "lucide-react";
import { BottomNav } from "./BottomNav";
import { SideNav } from "./SideNav";
import { cn } from "@/lib/cn";

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const isAuth = path === "/" || path === "/onboarding";

  if (isAuth) return <>{children}</>;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[1400px] flex-col lg:flex-row">
      <SideNav />
      <main className="flex-1 pb-24 lg:pb-6">
        <TopBar />
        <div className="px-4 pt-2 sm:px-6 lg:px-8">{children}</div>
      </main>
      <BottomNav />
    </div>
  );
}

function TopBar() {
  return (
    <header className="sticky top-0 z-30 -mx-4 mb-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="glass-strong mt-3 flex items-center justify-between rounded-2xl px-4 py-3">
        <Link href="/home" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ram-red shadow-glow">
            <Plane className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold tracking-wide text-ram-sand">
              MASIR
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-ram-gold/80">
              RAM × ONDA
            </div>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <button
            className={cn(
              "glass flex h-10 items-center gap-2 rounded-xl px-3 text-sm",
              "hover:bg-white/10 transition"
            )}
            aria-label="Language"
          >
            <Globe className="h-4 w-4" />
            <span className="hidden sm:inline">EN</span>
          </button>
          <Link
            href="/notifications"
            className="glass relative flex h-10 w-10 items-center justify-center rounded-xl hover:bg-white/10"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-ram-gold" />
          </Link>
        </div>
      </div>
    </header>
  );
}
