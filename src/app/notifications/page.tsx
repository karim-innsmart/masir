"use client";

import { Card, CardSubtitle, PageHeader, Pill } from "@/components/ui/Card";
import { AlertTriangle, BellRing, CheckCircle2, Info, Plane, Truck } from "lucide-react";

const ITEMS = [
  {
    kind: "warn",
    icon: AlertTriangle,
    title: "Gate change · AT 200",
    body: "Your gate moved from B12 → B14. Walk time ~6 min.",
    time: "2 min ago"
  },
  {
    kind: "success",
    icon: CheckCircle2,
    title: "Fast-track unlocked",
    body: "Gold member perk — biometric e-gate lane open at security.",
    time: "12 min ago"
  },
  {
    kind: "info",
    icon: Plane,
    title: "Boarding starts at 14:05",
    body: "Group 1 first. Your group: 2.",
    time: "26 min ago"
  },
  {
    kind: "info",
    icon: Truck,
    title: "Bag #RAM0099812 loaded",
    body: "Your bag is on the aircraft.",
    time: "39 min ago"
  },
  {
    kind: "info",
    icon: BellRing,
    title: "Sahab tip",
    body: "Want to push your JFK car booking by 30 min? Tap to adjust.",
    time: "1h ago"
  }
];

export default function NotificationsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Live"
        title="Notifications"
        description="Proactive nudges from booking to baggage. You stay in control."
        right={<Pill tone="success">Push enabled</Pill>}
      />

      <div className="grid gap-3">
        {ITEMS.map((it) => {
          const Icon = it.icon;
          const tone =
            it.kind === "warn"
              ? "warn"
              : it.kind === "success"
              ? "success"
              : "info";
          return (
            <Card key={it.title} className="flex items-start gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  tone === "warn"
                    ? "bg-amber-500/15 text-amber-300"
                    : tone === "success"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-sky-500/15 text-sky-300"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-ram-sand">{it.title}</div>
                  <span className="text-xs text-ram-sand/60">{it.time}</span>
                </div>
                <div className="text-sm text-ram-sand/75">{it.body}</div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardSubtitle>Channels</CardSubtitle>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {["Push (iOS/Android)", "SMS", "WhatsApp", "Email", "Apple Wallet", "Google Wallet"].map((c) => (
            <div key={c} className="glass flex items-center justify-between rounded-xl px-3 py-2">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-ram-gold" />
                <span className="text-sm">{c}</span>
              </div>
              <Pill tone="success">On</Pill>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
