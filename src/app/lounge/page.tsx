"use client";

import { Card, CardSubtitle, PageHeader, Pill, Stat } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import {
  Coffee,
  Utensils,
  Sparkles,
  Wifi,
  ShieldCheck,
  Clock,
  Plane,
  Luggage,
  AlertTriangle
} from "lucide-react";

export default function LoungePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Phase 3 · Lounge & Connections"
        title="Transit, recharged"
        description="Premium lounge experience, baggage tracking, and proactive connection management."
      />

      {/* Lounge access */}
      <Card className="relative overflow-hidden">
        <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-ram-gold/25 blur-3xl" />
        <div className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
          <div>
            <CardSubtitle>Casablanca · Premium Lounge</CardSubtitle>
            <div className="mt-1 font-display text-3xl text-ram-sand">Welcome, Yasmine</div>
            <p className="mt-1 max-w-md text-sm text-ram-sand/70">
              Quiet zone reserved · Tagine de poulet warming · Wi-Fi 1.2 Gbps available.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Pill tone="gold">Gold · 2 guests free</Pill>
              <Pill>Valid until 14:00</Pill>
              <Pill tone="info">Capacity 64%</Pill>
            </div>
            <div className="mt-4 flex gap-2">
              <Button>
                <ShieldCheck className="h-4 w-4" /> Enter via face
              </Button>
              <Button variant="outline">
                <Coffee className="h-4 w-4" /> Order to seat
              </Button>
            </div>
          </div>
          <div className="glass relative overflow-hidden rounded-2xl">
            <div
              className="aspect-[4/3] w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(10,16,32,0.0), rgba(10,16,32,0.7)), url('https://images.unsplash.com/photo-1551918120-9739cb430c6d?auto=format&fit=crop&w=900&q=70')"
              }}
            />
            <div className="absolute inset-x-0 bottom-0 p-3 text-xs text-ram-sand/85">
              Section: <strong>Atlas Quiet</strong> · seat 14 · view to runway
            </div>
          </div>
        </div>
      </Card>

      {/* Order to seat */}
      <Card>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <CardSubtitle>Order to seat</CardSubtitle>
            <div className="font-display text-xl text-ram-sand">Curated for you</div>
          </div>
          <Pill tone="gold">
            <Sparkles className="h-3.5 w-3.5" /> Halal · Gluten free options
          </Pill>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Item icon={<Utensils className="h-4 w-4" />} title="Mezze platter" sub="Hummus · zaalouk · taktouka" />
          <Item icon={<Coffee className="h-4 w-4" />} title="Mint tea ceremony" sub="Atlas mint · sugar to taste" />
          <Item icon={<Wifi className="h-4 w-4" />} title="Quiet Wi-Fi pod" sub="Reserved · 1h" />
        </div>
      </Card>

      {/* Connection management */}
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <div>
              <CardSubtitle>Connection · Casablanca → Dakar (later trip)</CardSubtitle>
              <div className="font-display text-xl text-ram-sand">Tight 38-min window</div>
            </div>
            <Pill tone="warn">
              <AlertTriangle className="h-3.5 w-3.5" /> Weather risk
            </Pill>
          </div>

          <div className="mt-2">
            <Progress value={62} tone="red" />
            <div className="mt-2 grid grid-cols-3 text-center text-xs text-ram-sand/65">
              <span>Land 13:50</span>
              <span>Bus &amp; walk 14:08</span>
              <span>Boarding 14:28</span>
            </div>
          </div>

          <div className="divider my-4" />

          <div className="space-y-2 text-sm">
            <Row icon={<Plane className="h-4 w-4 text-ram-gold" />} t="Auto-rebook held: AT 552 (next 4h) — 1 click" />
            <Row icon={<Luggage className="h-4 w-4 text-onda-sky" />} t="Bag #RAM0099812 will follow your re-route automatically" />
            <Row icon={<Clock className="h-4 w-4 text-emerald-300" />} t="Priority transfer bus reserved at gate" />
          </div>

          <div className="mt-4 flex gap-2">
            <Button>Confirm auto-rebook</Button>
            <Button variant="ghost">Decline</Button>
          </div>
        </Card>

        <Card>
          <CardSubtitle>Live baggage</CardSubtitle>
          <div className="mt-3 space-y-3">
            {[
              { id: "RAM0099812", state: "Loaded onto AT 200", pct: 80 },
              { id: "RAM0099813", state: "Tagged at counter", pct: 35 }
            ].map((b) => (
              <div key={b.id} className="glass rounded-xl p-3">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-ram-sand">#{b.id}</div>
                  <Pill tone="success">{b.state}</Pill>
                </div>
                <div className="mt-2">
                  <Progress value={b.pct} tone="teal" />
                </div>
                <div className="mt-1 grid grid-cols-4 text-center text-[10px] uppercase tracking-wide text-ram-sand/55">
                  <span>Drop</span>
                  <span>Sort</span>
                  <span>Loaded</span>
                  <span>Carousel</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Lounge wait" value="0 min" hint="Reserved table" />
        <Stat label="Wi-Fi speed" value="1.2 Gb/s" hint="Premium pod" />
        <Stat label="Stress index" value="Low" hint="Sahab calm mode" />
      </div>
    </div>
  );
}

function Item({
  icon,
  title,
  sub
}: {
  icon: React.ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <button className="glass flex items-center gap-3 rounded-2xl p-3 text-left hover:bg-white/8">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/8">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-sm font-medium text-ram-sand">{title}</div>
        <div className="text-xs text-ram-sand/65">{sub}</div>
      </div>
      <span className="rounded-full bg-ram-gold/15 px-2 py-1 text-xs text-ram-gold">Add</span>
    </button>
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
