"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Plane,
  Calendar,
  User2,
  Sparkles,
  Briefcase,
  Wifi,
  Coffee,
  Star,
  ChevronDown
} from "lucide-react";
import { Card, CardSubtitle, PageHeader, Pill } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";

export default function BookingPage() {
  const [from, setFrom] = useState("CMN");
  const [to, setTo] = useState("JFK");
  const [date, setDate] = useState("2026-05-04");
  const [pax, setPax] = useState(1);
  const [bundle, setBundle] = useState<"Light" | "Comfort" | "Premium">("Comfort");

  const fares = useMemo(
    () => [
      {
        cabin: "Economy",
        price: 489,
        change: -6,
        seats: 14,
        cta: "Select",
        perks: ["1 cabin bag", "Standard meal"]
      },
      {
        cabin: "Comfort",
        price: 689,
        change: -3,
        seats: 6,
        cta: "Select",
        perks: ["1 bag 23kg", "Premium meal", "Priority boarding"],
        recommended: true
      },
      {
        cabin: "Business",
        price: 1849,
        change: 2,
        seats: 3,
        cta: "Select",
        perks: ["Lie-flat", "Lounge", "2 bags", "Sahab concierge"]
      }
    ],
    []
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Phase 0 · Pre-travel"
        title="Smart booking, personalized to you"
        description="One omnichannel funnel — web, app, agencies, partners. AI-driven pricing, dynamic bundling, and zero-friction UX."
      />

      {/* Search + AI fare finder */}
      <Card className="p-0">
        <div className="grid gap-3 p-5 lg:grid-cols-[1fr_1fr_1fr_140px_140px_auto]">
          <Input label="From" value={from} onChange={setFrom} icon={<Plane className="h-4 w-4" />} />
          <Input label="To" value={to} onChange={setTo} icon={<Plane className="h-4 w-4 -scale-x-100" />} />
          <Input label="Depart" value={date} onChange={setDate} icon={<Calendar className="h-4 w-4" />} type="date" />
          <Input label="Travelers" value={String(pax)} onChange={(v) => setPax(Number(v) || 1)} icon={<User2 className="h-4 w-4" />} />
          <Select label="Cabin" options={["Economy", "Comfort", "Business"]} />
          <Button className="lg:self-end">
            Search <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="border-t border-white/8 px-5 py-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ram-sand/70">
            <Sparkles className="h-3.5 w-3.5 text-ram-gold" /> Sahab AI:
            <span className="text-ram-sand">
              Cheapest day this week is <strong>Tue 6 May</strong> (-€42). Stopover via Casablanca
              unlocks <strong>free city tour</strong>.
            </span>
            <Pill tone="gold">Try “Stopover &amp; Save”</Pill>
          </div>
        </div>
      </Card>

      {/* Fare cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        {fares.map((f) => (
          <Card
            key={f.cabin}
            className={
              f.recommended
                ? "relative ring-1 ring-ram-gold/40 shadow-[0_0_0_1px_rgba(200,162,72,0.2)]"
                : "relative"
            }
          >
            {f.recommended && (
              <span className="absolute -top-3 left-5 rounded-full bg-ram-gold px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-ram-ink">
                Best for you
              </span>
            )}
            <CardSubtitle>{f.cabin}</CardSubtitle>
            <div className="mt-1 flex items-baseline gap-2">
              <div className="font-display text-3xl text-ram-sand">€{f.price}</div>
              <span
                className={`text-xs ${
                  f.change < 0 ? "text-emerald-300" : "text-amber-300"
                }`}
              >
                {f.change < 0 ? "▼" : "▲"} {Math.abs(f.change)}% vs avg
              </span>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm text-ram-sand/80">
              {f.perks.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <Star className="h-3.5 w-3.5 text-ram-gold/80" /> {p}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-ram-sand/60">{f.seats} seats left</span>
              <Button variant={f.recommended ? "gold" : "outline"} size="sm">
                {f.cta}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Smart bundling */}
      <Card>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <CardSubtitle>Smart bundling</CardSubtitle>
            <div className="font-display text-xl text-ram-sand">Build your trip</div>
          </div>
          <Pill tone="gold">
            <Sparkles className="h-3.5 w-3.5" /> AI selected
          </Pill>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {(["Light", "Comfort", "Premium"] as const).map((b) => (
            <button
              key={b}
              onClick={() => setBundle(b)}
              className={`glass relative rounded-2xl p-4 text-left transition ${
                bundle === b ? "ring-1 ring-ram-gold/60" : "hover:bg-white/8"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg">{b}</span>
                <span className="text-xs text-ram-sand/60">
                  {b === "Light" ? "+€0" : b === "Comfort" ? "+€59" : "+€189"}
                </span>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm text-ram-sand/80">
                {b === "Light" && (
                  <>
                    <li>Cabin bag</li>
                    <li>Standard seat</li>
                  </>
                )}
                {b === "Comfort" && (
                  <>
                    <li>Bag 23kg</li>
                    <li>Window seat 12A</li>
                    <li>Tagine de poulet</li>
                    <li>Wi-Fi 1h</li>
                  </>
                )}
                {b === "Premium" && (
                  <>
                    <li>2 bags 23kg + sport</li>
                    <li>Lounge access</li>
                    <li>Lie-flat 1A</li>
                    <li>Wi-Fi unlimited</li>
                  </>
                )}
              </ul>
            </button>
          ))}
        </div>

        <div className="divider my-5" />

        <div className="grid gap-3 sm:grid-cols-3">
          <AddOn icon={<Briefcase className="h-4 w-4" />} title="Extra bag 23kg" price="€39" />
          <AddOn icon={<Coffee className="h-4 w-4" />} title="Lounge CMN" price="€29 · free Gold" />
          <AddOn icon={<Wifi className="h-4 w-4" />} title="Wi-Fi unlimited" price="€14" />
        </div>
      </Card>

      {/* Conversion booster */}
      <Card>
        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <div>
            <CardSubtitle>Why this fare is great</CardSubtitle>
            <div className="font-display text-xl text-ram-sand">Confidence score 92/100</div>
            <p className="mt-2 max-w-2xl text-sm text-ram-sand/70">
              Based on 12-month price history, predicted load factor 87%, and your travel pattern.
              We expect a <strong>+€68</strong> price rise within 48h.
            </p>
            <div className="mt-3 max-w-md">
              <Progress value={92} tone="gold" />
            </div>
          </div>
          <div className="flex items-end justify-end gap-2">
            <Button variant="outline">Hold for 1h</Button>
            <Button>Continue</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  icon,
  type = "text"
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  icon?: React.ReactNode;
  type?: string;
}) {
  return (
    <label className="block">
      <div className="mb-1 text-[10px] uppercase tracking-[0.22em] text-ram-gold/80">{label}</div>
      <div className="glass flex items-center gap-2 rounded-xl px-3 py-2.5">
        {icon}
        <input
          value={value}
          type={type}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm outline-none placeholder:text-ram-sand/40"
        />
      </div>
    </label>
  );
}

function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="block">
      <div className="mb-1 text-[10px] uppercase tracking-[0.22em] text-ram-gold/80">{label}</div>
      <div className="glass flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm">
        <span>{options[1]}</span>
        <ChevronDown className="h-4 w-4 text-ram-sand/60" />
      </div>
    </label>
  );
}

function AddOn({
  icon,
  title,
  price
}: {
  icon: React.ReactNode;
  title: string;
  price: string;
}) {
  return (
    <button className="glass flex items-center gap-3 rounded-xl p-3 text-left hover:bg-white/8">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/8">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-sm text-ram-sand">{title}</div>
        <div className="text-xs text-ram-sand/60">{price}</div>
      </div>
      <span className="rounded-full bg-white/10 px-2 py-1 text-xs">Add</span>
    </button>
  );
}
