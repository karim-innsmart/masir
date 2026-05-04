"use client";

import { useState } from "react";
import { Card, CardSubtitle, PageHeader, Pill } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  ScanLine,
  Wallet,
  ShieldCheck,
  Apple,
  CheckCircle2,
  Plane,
  Smartphone,
  QrCode
} from "lucide-react";

export default function CheckinPage() {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(2);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Phase 1 · Check-in"
        title="Predictive check-in & digital wallet"
        description="Auto-detected boarding pass, baggage tags, travel documents — everything in one tap."
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Boarding pass */}
        <Card className="relative overflow-hidden">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-ram-red/30 blur-3xl" />
          <CardSubtitle>Boarding pass · AT 200</CardSubtitle>

          <div className="mt-3 grid grid-cols-[1fr_auto] items-center gap-4">
            <div>
              <div className="flex items-baseline gap-3">
                <div className="font-display text-4xl text-ram-sand">CMN</div>
                <Plane className="h-5 w-5 text-ram-gold" />
                <div className="font-display text-4xl text-ram-sand">JFK</div>
              </div>
              <div className="mt-1 text-xs text-ram-sand/65">
                Casablanca · 14:35 → New York · 18:10 (local)
              </div>
            </div>
            <div className="glass rounded-xl p-3">
              <QrCode className="h-20 w-20 text-ram-sand" />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-3">
            <Mini label="Seat" value="12A" />
            <Mini label="Gate" value="B14" />
            <Mini label="Boards" value="14:05" />
            <Mini label="Group" value="2" />
          </div>

          <div className="divider my-4" />
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm">
              <Apple className="h-4 w-4" /> Add to Apple Wallet
            </Button>
            <Button variant="outline" size="sm">
              <Wallet className="h-4 w-4" /> Add to Google Wallet
            </Button>
            <Button size="sm">
              <Smartphone className="h-4 w-4" /> SMS / WhatsApp
            </Button>
          </div>
        </Card>

        {/* Document hub */}
        <Card>
          <CardSubtitle>Documents auto-checked</CardSubtitle>
          <div className="mt-2 space-y-2">
            <Doc title="Passport · MA-X-2349881" status="Verified" tone="success" />
            <Doc title="ESTA · United States" status="Approved" tone="success" />
            <Doc title="Health declaration" status="Submitted" tone="info" />
            <Doc title="Visa · not required" status="Skipped" tone="neutral" />
          </div>
          <div className="divider my-4" />
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2 text-ram-sand/85">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              IATA One-ID issued · valid until 2026-08-12
            </div>
            <div className="text-xs text-ram-sand/60">
              Reused at security e-gate, lounge entry, boarding gate, and arrival.
            </div>
          </div>
        </Card>
      </div>

      {/* Predictive check-in stepper */}
      <Card>
        <CardSubtitle>Predictive check-in flow</CardSubtitle>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
          {[
            { i: 0, t: "Auto-detected", d: "Trip confirmed via PNR" },
            { i: 1, t: "Identity", d: "Face ID matched passport" },
            { i: 2, t: "Bag drop", d: "Tag printed at home" },
            { i: 3, t: "Ready to fly", d: "Boarding pass live" }
          ].map((s) => (
            <div
              key={s.i}
              className={`glass relative rounded-2xl p-4 ${
                s.i <= step ? "ring-1 ring-ram-gold/40" : "opacity-60"
              }`}
            >
              <div className="flex items-center gap-2">
                {s.i < step ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                ) : s.i === step ? (
                  <ScanLine className="h-4 w-4 text-ram-gold" />
                ) : (
                  <div className="h-2 w-2 rounded-full bg-white/20" />
                )}
                <div className="font-medium">{s.t}</div>
              </div>
              <div className="mt-1 text-xs text-ram-sand/65">{s.d}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between">
          <Button
            variant="ghost"
            size="sm"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1) as 0 | 1 | 2 | 3)}
          >
            Back
          </Button>
          <div className="flex gap-2">
            <Pill tone="gold">Auto bag tag mailed to home</Pill>
            <Button
              size="sm"
              onClick={() => setStep((s) => Math.min(3, s + 1) as 0 | 1 | 2 | 3)}
            >
              Advance
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-xl px-3 py-2.5 text-center">
      <div className="text-[10px] uppercase tracking-[0.2em] text-ram-gold/80">{label}</div>
      <div className="mt-1 font-display text-lg text-ram-sand">{value}</div>
    </div>
  );
}

function Doc({
  title,
  status,
  tone
}: {
  title: string;
  status: string;
  tone: "success" | "info" | "neutral";
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/8 bg-white/4 px-3 py-2.5">
      <span className="text-sm text-ram-sand">{title}</span>
      <Pill tone={tone === "neutral" ? "neutral" : tone}>{status}</Pill>
    </div>
  );
}
