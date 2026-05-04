"use client";

import { Card, CardSubtitle, PageHeader, Pill } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import {
  Award,
  Plane,
  Globe,
  Shield,
  Cog,
  CreditCard,
  Smartphone,
  LogOut,
  Heart,
  Leaf
} from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Account"
        title="Yasmine El Idrissi"
        description="One profile across web, iOS and Android — synced with your boarding pass, wallet, and travel doc vault."
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Card className="relative overflow-hidden">
          <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-ram-gold/25 blur-3xl" />
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-ram-red to-ram-gold font-display text-2xl">
              YE
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <div className="font-display text-2xl">Yasmine El Idrissi</div>
                <Pill tone="gold">
                  <Award className="h-3.5 w-3.5" /> Safar Flyer · Gold
                </Pill>
              </div>
              <div className="text-sm text-ram-sand/65">yasmine@example.ma · MA</div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <Stat label="Miles" value="84,210" />
            <Stat label="Trips · 2026" value="14" />
            <Stat label="Countries" value="22" />
          </div>

          <div className="divider my-5" />

          <CardSubtitle>To Platinum</CardSubtitle>
          <div className="mt-2">
            <Progress value={68} />
          </div>
          <div className="mt-2 flex justify-between text-xs text-ram-sand/65">
            <span>Gold</span>
            <span>15,790 mi to Platinum</span>
          </div>
        </Card>

        <Card>
          <CardSubtitle>Sustainability</CardSubtitle>
          <div className="mt-2 flex items-center gap-3">
            <Leaf className="h-6 w-6 text-emerald-300" />
            <div>
              <div className="font-display text-xl">2.4 t CO₂ offset</div>
              <div className="text-xs text-ram-sand/65">via SAF and reforestation programs</div>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <Button variant="outline" size="sm">
              Offset next flight
            </Button>
            <Button variant="ghost" size="sm">
              View report
            </Button>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardSubtitle>Wallet & payment</CardSubtitle>
          <div className="mt-2 space-y-2">
            <Row icon={<CreditCard className="h-4 w-4 text-ram-gold" />} t="Visa · 4242" sub="Default" />
            <Row icon={<CreditCard className="h-4 w-4 text-ram-gold" />} t="MasterCard · 9988" sub="Backup" />
            <Row icon={<Smartphone className="h-4 w-4 text-onda-sky" />} t="Apple Pay" sub="Linked" />
          </div>
          <Button variant="outline" size="sm" className="mt-3">
            Add a payment method
          </Button>
        </Card>

        <Card>
          <CardSubtitle>Travel preferences</CardSubtitle>
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
            <Pref t="Window seat" />
            <Pref t="Halal meals" />
            <Pref t="Quiet zone" />
            <Pref t="Aisle on long-haul" />
            <Pref t="Premium lounge" />
            <Pref t="No middle seat" />
          </div>
          <Button variant="ghost" size="sm" className="mt-3">
            Edit preferences
          </Button>
        </Card>

        <Card>
          <CardSubtitle>Connected accounts</CardSubtitle>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {["Apple", "Google", "Facebook", "Instagram", "X", "WhatsApp"].map((s) => (
              <div
                key={s}
                className="glass flex items-center justify-between rounded-xl px-3 py-2"
              >
                <span className="text-sm">{s}</span>
                <Pill tone="success">Linked</Pill>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardSubtitle>Privacy & security</CardSubtitle>
          <div className="mt-2 space-y-2 text-sm">
            <Row icon={<Shield className="h-4 w-4 text-emerald-300" />} t="Biometric e-gate" sub="Enabled" />
            <Row icon={<Globe className="h-4 w-4 text-onda-sky" />} t="Airport-only location" sub="Enabled" />
            <Row icon={<Plane className="h-4 w-4 text-ram-gold" />} t="Trip notifications" sub="Push + SMS" />
            <Row icon={<Cog className="h-4 w-4 text-ram-sand/70" />} t="Data exports" sub="GDPR · ready" />
          </div>
          <Button variant="ghost" size="sm" className="mt-3">
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </Card>

        <Card className="lg:col-span-2">
          <CardSubtitle>Trip history · last 12 months</CardSubtitle>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {[
              { f: "CMN → ORY", d: "12 Jan 2026", c: "AT 800 · Comfort" },
              { f: "CMN → DKR", d: "04 Feb 2026", c: "AT 552 · Economy" },
              { f: "CMN → GRU", d: "22 Mar 2026", c: "AT 230 · Business" },
              { f: "CMN → JFK", d: "Today", c: "AT 200 · Business" }
            ].map((t) => (
              <div key={t.f + t.d} className="glass flex items-center gap-3 rounded-xl p-3">
                <Heart className="h-4 w-4 text-ram-red" />
                <div className="flex-1">
                  <div className="font-medium">{t.f}</div>
                  <div className="text-xs text-ram-sand/60">{t.d} · {t.c}</div>
                </div>
                <Button variant="ghost" size="sm">Receipt</Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-xl p-3 text-center">
      <div className="text-[10px] uppercase tracking-[0.2em] text-ram-gold/80">{label}</div>
      <div className="mt-0.5 font-display text-xl">{value}</div>
    </div>
  );
}

function Row({ icon, t, sub }: { icon: React.ReactNode; t: string; sub?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/3 px-3 py-2.5">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/8">{icon}</div>
      <div className="flex-1">
        <div className="text-sm">{t}</div>
        {sub && <div className="text-xs text-ram-sand/55">{sub}</div>}
      </div>
    </div>
  );
}

function Pref({ t }: { t: string }) {
  return (
    <span className="glass inline-flex items-center justify-center rounded-full px-3 py-1.5 text-sm">
      {t}
    </span>
  );
}
