"use client";

import Link from "next/link";
import { Plane, Sparkles, Shield, Users, Apple, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Landing() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div className="zellij absolute inset-0 opacity-50" />
      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col px-5 py-6 sm:px-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ram-red shadow-glow">
              <Plane className="h-5 w-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-xl tracking-wide text-ram-sand">MASIR</div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-ram-gold/80">
                RAM × ONDA · Passenger Journey
              </div>
            </div>
          </div>
          <div className="hidden gap-2 sm:flex">
            <Link href="/home">
              <Button variant="ghost" size="sm">
                Demo as guest
              </Button>
            </Link>
            <Link href="/onboarding">
              <Button variant="gold" size="sm">
                Get started
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero */}
        <div className="mt-10 grid flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ram-gold/30 bg-ram-gold/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-ram-gold">
              <Sparkles className="h-3.5 w-3.5" /> Open Innovation Challenge
            </div>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] tracking-tight text-ram-sand sm:text-6xl">
              From <span className="text-ram-gold">home</span> to your final{" "}
              <span className="text-ram-red">destination</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-ram-sand/75">
              MASIR is a seamless, AI-powered, end-to-end passenger experience platform —
              co-built with Royal Air Maroc and ONDA. One thread connects booking, airport,
              cabin and last-mile baggage. Web, iOS, Android. One story.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/onboarding">
                <Button variant="primary" size="lg">
                  Sign in / Sign up
                </Button>
              </Link>
              <Link href="/home">
                <Button variant="outline" size="lg">
                  Explore the demo
                </Button>
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-ram-sand/60">
              <span className="inline-flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-emerald-300" />
                Biometric · GDPR · ISO 27001
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-onda-sky" />
                Built for millions of passengers
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-2 text-xs text-ram-sand/60">
              <span className="glass rounded-full px-3 py-1.5">
                <Apple className="-mt-0.5 mr-1 inline h-3.5 w-3.5" /> iOS PWA / Native
              </span>
              <span className="glass rounded-full px-3 py-1.5">
                <Smartphone className="-mt-0.5 mr-1 inline h-3.5 w-3.5" /> Android PWA / Native
              </span>
              <span className="glass rounded-full px-3 py-1.5">🌐 Web</span>
              <span className="glass rounded-full px-3 py-1.5">🔌 API-first</span>
            </div>
          </div>

          {/* Hero card preview */}
          <div className="relative">
            <div className="glass-strong relative overflow-hidden rounded-3xl p-5">
              <div className="absolute inset-0 -z-10 bg-card-gradient" />
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-ram-gold/80">
                    Today · Boarding pass
                  </div>
                  <div className="mt-1 font-display text-2xl">CMN → JFK</div>
                </div>
                <span className="rounded-full bg-ram-red/20 px-2.5 py-1 text-[11px] text-ram-red">
                  AT 200 · Boarding
                </span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center text-sm">
                <div className="glass rounded-xl px-3 py-3">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-ram-gold/80">Gate</div>
                  <div className="mt-1 font-display text-xl">B14</div>
                </div>
                <div className="glass rounded-xl px-3 py-3">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-ram-gold/80">Seat</div>
                  <div className="mt-1 font-display text-xl">12A</div>
                </div>
                <div className="glass rounded-xl px-3 py-3">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-ram-gold/80">Boards</div>
                  <div className="mt-1 font-display text-xl">14:05</div>
                </div>
              </div>
              <div className="divider my-4" />
              <div className="space-y-2 text-sm">
                <Row k="Walk to gate" v="6 min · Smooth flow" tone="success" />
                <Row k="Security wait" v="9 min (biometric lane)" tone="info" />
                <Row k="Bag #RAM0099812" v="Loaded onto aircraft" tone="success" />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="glass flex items-center justify-between rounded-xl p-3">
                  <div>
                    <div className="text-xs text-ram-sand/65">AI Copilot</div>
                    <div className="font-medium">Sahab is online</div>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.2)]" />
                </div>
                <div className="glass flex items-center justify-between rounded-xl p-3">
                  <div>
                    <div className="text-xs text-ram-sand/65">Loyalty</div>
                    <div className="font-medium">Safar Flyer · Gold</div>
                  </div>
                  <span className="font-display text-ram-gold">84,210 mi</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center text-xs text-ram-sand/50">
          “From every friction, an opportunity. From every journey, a story to transform.”
        </div>
      </div>
    </div>
  );
}

function Row({ k, v, tone }: { k: string; v: string; tone: "success" | "info" | "warn" }) {
  const c = tone === "success" ? "text-emerald-300" : tone === "info" ? "text-sky-300" : "text-amber-300";
  return (
    <div className="flex items-center justify-between">
      <span className="text-ram-sand/70">{k}</span>
      <span className={c}>{v}</span>
    </div>
  );
}
