"use client";

import { Card, CardSubtitle, PageHeader, Pill, Stat } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import {
  Luggage,
  Truck,
  MapPin,
  Sparkles,
  ScanLine,
  AlertTriangle,
  CheckCircle2,
  Home
} from "lucide-react";

export default function BaggagePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Phase 6 · Baggage Delivery"
        title="From belt to your door — visible, predictable, optional"
        description="End-to-end tracking, predictive carousel ETA, and last-mile home delivery."
      />

      {/* Bags timeline */}
      <Card>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <CardSubtitle>Your bags · live</CardSubtitle>
            <div className="font-display text-xl text-ram-sand">2 bags · JFK</div>
          </div>
          <Pill tone="success">
            <CheckCircle2 className="h-3.5 w-3.5" /> Both en route
          </Pill>
        </div>
        <div className="space-y-4">
          <Bag id="RAM0099812" pct={92} state="Carousel 6 in 4 min" tone="success" stages={["Drop", "Sort", "Loaded", "Unloaded", "Carousel"]} />
          <Bag id="RAM0099813" pct={70} state="Sorted at JFK" tone="info" stages={["Drop", "Sort", "Loaded", "Unloaded", "Carousel"]} />
        </div>
      </Card>

      {/* Carousel + last-mile */}
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Card>
          <CardSubtitle>Carousel · live</CardSubtitle>
          <div className="mt-2 grid grid-cols-3 gap-2">
            <Stat label="Carousel" value="6" hint="Terminal 1 · East" />
            <Stat label="ETA" value="4 min" hint="Confidence 96%" />
            <Stat label="Walk" value="3 min" hint="Indoor map" />
          </div>
          <div className="divider my-4" />
          <div className="space-y-2 text-sm">
            <Row icon={<MapPin className="h-4 w-4 text-onda-sky" />} t="Direct route to carousel 6" />
            <Row icon={<ScanLine className="h-4 w-4 text-ram-gold" />} t="Tap your bag to confirm pickup (NFC tag)" />
            <Row icon={<Sparkles className="h-4 w-4 text-ram-gold" />} t="If your bag is delayed, we'll auto-issue compensation in 60 s" />
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <CardSubtitle>Skip the wait</CardSubtitle>
              <div className="font-display text-xl text-ram-sand">
                Home / hotel delivery
              </div>
              <p className="mt-1 max-w-sm text-sm text-ram-sand/70">
                Drop your bags with us — we deliver to your hotel in Manhattan in 2 hours.
              </p>
            </div>
            <Truck className="h-6 w-6 text-ram-gold" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <Option title="Standard" sub="6 hrs" price="$19" />
            <Option title="Express" sub="2 hrs" price="$39" recommended />
            <Option title="Same hotel" sub="ASAP" price="$29" />
          </div>
          <div className="mt-3 flex gap-2">
            <Button>
              <Home className="h-4 w-4" /> Send to hotel
            </Button>
            <Button variant="ghost">
              <Luggage className="h-4 w-4" /> Pick up myself
            </Button>
          </div>
        </Card>
      </div>

      {/* Mishandling / risk */}
      <Card>
        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <div>
            <CardSubtitle>Mishandling risk monitor</CardSubtitle>
            <div className="mt-1 flex items-center gap-3">
              <div className="font-display text-3xl text-ram-sand">Low</div>
              <Pill tone="success">
                <CheckCircle2 className="h-3.5 w-3.5" /> Confidence 98%
              </Pill>
            </div>
            <p className="mt-2 max-w-2xl text-sm text-ram-sand/70">
              AI detected a higher mis-load risk on AT 552 last week. We pre-emptively rerouted 3
              bags through the priority chute, reducing on-arrival mismatches by{" "}
              <strong>62%</strong>.
            </p>
            <div className="mt-3">
              <Progress value={9} tone="red" />
              <div className="mt-1 text-xs text-ram-sand/60">9% baseline · today 0 incidents</div>
            </div>
          </div>
          <div className="flex items-end justify-end">
            <Button variant="outline">
              <AlertTriangle className="h-4 w-4" /> Report an issue
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Bag({
  id,
  pct,
  state,
  tone,
  stages
}: {
  id: string;
  pct: number;
  state: string;
  tone: "success" | "info";
  stages: string[];
}) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Luggage className="h-4 w-4 text-ram-gold" />
          <div className="font-medium">#{id}</div>
        </div>
        <Pill tone={tone}>{state}</Pill>
      </div>
      <Progress value={pct} tone="teal" />
      <div className="mt-2 grid grid-cols-5 text-center text-[10px] uppercase tracking-wide text-ram-sand/55">
        {stages.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </div>
  );
}

function Option({
  title,
  sub,
  price,
  recommended
}: {
  title: string;
  sub: string;
  price: string;
  recommended?: boolean;
}) {
  return (
    <div
      className={`glass rounded-xl px-3 py-3 ${
        recommended ? "ring-1 ring-ram-gold/50" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{title}</span>
        {recommended && (
          <span className="rounded-full bg-ram-gold/15 px-2 py-0.5 text-[10px] uppercase text-ram-gold">
            Best
          </span>
        )}
      </div>
      <div className="mt-1 text-xs text-ram-sand/65">{sub}</div>
      <div className="mt-1 font-display text-base">{price}</div>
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
