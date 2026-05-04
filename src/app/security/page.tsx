"use client";

import { Card, CardSubtitle, PageHeader, Pill, Stat } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { Button } from "@/components/ui/Button";
import {
  Camera,
  Footprints,
  ShieldCheck,
  TrendingDown,
  Waypoints,
  ScanFace,
  Map,
  Sparkles
} from "lucide-react";

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Phase 2 · Security & Flow"
        title="Smart queues, biometric e-gates"
        description="Real-time wait prediction, dynamic routing, biometric fast-track — co-built with ONDA."
      />

      {/* Live stats */}
      <div className="grid gap-3 sm:grid-cols-4">
        <Stat label="Predicted wait" value="9 min" hint="Biometric lane (you)" />
        <Stat label="Standard lane" value="22 min" hint="Computer-vision count" />
        <Stat label="Throughput" value="612 / hr" hint="Last 15 min" />
        <Stat label="Recovery score" value="A" hint="Resilience index" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Map / signage */}
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <div>
              <CardSubtitle>Indoor wayfinding · T1</CardSubtitle>
              <div className="font-display text-xl text-ram-sand">
                You → Lane 4 (Biometric)
              </div>
            </div>
            <Pill tone="gold">
              <Sparkles className="h-3.5 w-3.5" /> AI routed
            </Pill>
          </div>

          {/* Stylized map */}
          <div className="glass relative aspect-[16/9] overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-noise opacity-40" />
            <div className="absolute inset-0">
              <svg viewBox="0 0 320 180" className="h-full w-full">
                <defs>
                  <linearGradient id="path" x1="0" x2="1">
                    <stop offset="0" stopColor="#C8A248" />
                    <stop offset="1" stopColor="#C8102E" />
                  </linearGradient>
                </defs>
                <rect x="20" y="20" width="280" height="140" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
                <rect x="60" y="60" width="40" height="60" rx="6" fill="rgba(124,194,229,0.15)" stroke="rgba(124,194,229,0.6)" />
                <rect x="120" y="60" width="40" height="60" rx="6" fill="rgba(124,194,229,0.15)" stroke="rgba(124,194,229,0.6)" />
                <rect x="180" y="60" width="40" height="60" rx="6" fill="rgba(124,194,229,0.15)" stroke="rgba(124,194,229,0.6)" />
                <rect x="240" y="60" width="40" height="60" rx="6" fill="rgba(200,162,72,0.25)" stroke="#C8A248" />
                <text x="80" y="155" fontSize="9" fill="#F5EFE2" textAnchor="middle">Lane 1</text>
                <text x="140" y="155" fontSize="9" fill="#F5EFE2" textAnchor="middle">Lane 2</text>
                <text x="200" y="155" fontSize="9" fill="#F5EFE2" textAnchor="middle">Lane 3</text>
                <text x="260" y="155" fontSize="9" fill="#C8A248" textAnchor="middle" fontWeight="700">Biometric</text>
                <path d="M30 160 C 90 160, 90 100, 260 90" stroke="url(#path)" strokeWidth="3" fill="none" strokeDasharray="4 4">
                  <animate attributeName="stroke-dashoffset" from="0" to="-16" dur="1.2s" repeatCount="indefinite" />
                </path>
                <circle cx="30" cy="160" r="4" fill="#C8102E" />
                <circle cx="260" cy="90" r="5" fill="#C8A248" />
              </svg>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ram-sand/70">
            <Footprints className="h-3.5 w-3.5 text-ram-gold" /> 240 m walk · 3 min
            <Map className="h-3.5 w-3.5 text-onda-sky" /> Adaptive signage updates as you move
          </div>
        </Card>

        {/* Biometric */}
        <Card>
          <CardSubtitle>Biometric fast-track</CardSubtitle>
          <div className="mt-4 flex items-center gap-4">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-ram-gold/30 to-ram-red/30">
              <ScanFace className="h-10 w-10 text-ram-gold" />
              <span className="absolute inset-0 animate-pulse rounded-full ring-2 ring-ram-gold/40" />
            </div>
            <div className="flex-1">
              <div className="font-display text-lg text-ram-sand">Face matched</div>
              <div className="text-xs text-ram-sand/65">
                Stored only on device · IATA One-ID · revocable
              </div>
              <div className="mt-3">
                <Progress value={100} />
              </div>
            </div>
          </div>
          <div className="divider my-4" />
          <div className="space-y-2 text-sm">
            <Row icon={<ShieldCheck className="h-4 w-4 text-emerald-300" />} t="Identity verified" />
            <Row icon={<Camera className="h-4 w-4 text-onda-sky" />} t="ONDA e-gate · Lane 4" />
            <Row icon={<Waypoints className="h-4 w-4 text-ram-gold" />} t="Boarding pass auto-pulled" />
          </div>
          <div className="mt-4 flex gap-2">
            <Button>Open e-gate</Button>
            <Button variant="ghost">Switch to manual</Button>
          </div>
        </Card>
      </div>

      {/* Wait prediction */}
      <Card>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <CardSubtitle>Hour by hour</CardSubtitle>
            <div className="font-display text-xl text-ram-sand">Wait time forecast</div>
          </div>
          <Pill tone="success">
            <TrendingDown className="h-3.5 w-3.5" /> -38% vs last week
          </Pill>
        </div>
        <div className="grid grid-cols-12 gap-1.5">
          {[7, 12, 18, 22, 27, 22, 18, 14, 9, 7, 6, 5].map((v, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-ram-red/70 to-ram-gold/70"
                style={{ height: `${v * 4}px` }}
              />
              <div className="text-[10px] text-ram-sand/55">{8 + i}h</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Row({ icon, t }: { icon: React.ReactNode; t: string }) {
  return (
    <div className="flex items-center gap-2 text-ram-sand/85">
      {icon}
      <span>{t}</span>
    </div>
  );
}
