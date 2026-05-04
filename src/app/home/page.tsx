"use client";

import Link from "next/link";
import {
  Sparkles,
  ScanLine,
  Headphones,
  ArrowRight,
  Plane,
  Coffee,
  Luggage,
  Wallet,
  Award
} from "lucide-react";
import { Card, CardSubtitle, PageHeader, Pill, Stat } from "@/components/ui/Card";
import { JourneyTimeline } from "@/components/home/JourneyTimeline";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Salam, Yasmine"
        title="Your seamless journey, alive."
        description="MASIR connects every step of your trip — from booking to baggage delivery — across RAM, ONDA, and partners."
        right={
          <Link href="/support">
            <Button variant="subtle" size="sm">
              <Sparkles className="h-4 w-4 text-ram-gold" /> Ask Sahab AI
            </Button>
          </Link>
        }
      />

      {/* Today card */}
      <div className="glass-strong relative overflow-hidden rounded-3xl p-6">
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-ram-red/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-ram-gold/20 blur-3xl" />
        <div className="relative grid gap-5 md:grid-cols-3">
          <div className="md:col-span-2">
            <CardSubtitle>Today · 4 May 2026</CardSubtitle>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <h2 className="font-display text-4xl tracking-tight">CMN → JFK</h2>
              <Pill tone="red">AT 200 · Boarding 14:05</Pill>
              <Pill tone="gold">Business · 12A</Pill>
            </div>
            <p className="mt-2 max-w-xl text-sm text-ram-sand/70">
              Aircraft <strong>Boeing 787-9</strong> · 8h 35m flight · Terminal{" "}
              <strong>T1</strong>, Gate <strong>B14</strong>. We&apos;ve unlocked the biometric
              fast-track for you (Gold perk).
            </p>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <Stat label="Walk to gate" value="6 min" hint="Optimal pace" />
              <Stat label="Security" value="9 min" hint="Biometric lane" />
              <Stat label="Bag" value="On board" hint="RAM0099812" />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/checkin">
                <Button>
                  <ScanLine className="h-4 w-4" /> Boarding pass
                </Button>
              </Link>
              <Link href="/security">
                <Button variant="outline">
                  Biometric e-gate <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/lounge">
                <Button variant="ghost">
                  <Coffee className="h-4 w-4" /> Lounge access
                </Button>
              </Link>
            </div>
          </div>

          <div className="glass relative overflow-hidden rounded-2xl p-4">
            <CardSubtitle>Sahab AI · Today brief</CardSubtitle>
            <p className="mt-2 text-sm leading-relaxed text-ram-sand/85">
              Traffic to T1 is light — leaving in <strong>20 min</strong> gets you to the
              biometric gate by <strong>13:25</strong>. I pre-ordered your meal{" "}
              <strong>Tagine de poulet</strong> and locked window seat 12A. Want me to push
              your JFK car booking 30 min later to absorb the late departure risk?
            </p>
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="gold">
                Yes, adjust car
              </Button>
              <Button size="sm" variant="ghost">
                Not now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Journey + side rails */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <JourneyTimeline />
        </div>
        <div className="space-y-4">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <CardSubtitle>Safar Flyer</CardSubtitle>
                <div className="font-display text-xl text-ram-sand">Gold · 84,210 mi</div>
              </div>
              <Award className="h-6 w-6 text-ram-gold" />
            </div>
            <div className="mt-3">
              <Progress value={68} />
              <div className="mt-2 flex justify-between text-xs text-ram-sand/70">
                <span>Gold</span>
                <span>15,790 mi to Platinum</span>
              </div>
            </div>
          </Card>

          <Card>
            <CardSubtitle>Ancillaries to consider</CardSubtitle>
            <div className="mt-3 space-y-2">
              <Suggest
                icon={<Coffee className="h-4 w-4" />}
                title="Lounge entry · CMN Premium"
                price="Free · Gold"
                cta="Activate"
                href="/lounge"
              />
              <Suggest
                icon={<Wallet className="h-4 w-4" />}
                title="JFK arrival express ride"
                price="$42 · save 18%"
                cta="Book"
                href="/baggage"
              />
              <Suggest
                icon={<Luggage className="h-4 w-4" />}
                title="Home delivery for bag"
                price="$19"
                cta="Add"
                href="/baggage"
              />
            </div>
          </Card>

          <Link href="/support">
            <Card className="flex items-center justify-between">
              <div>
                <CardSubtitle>Need help?</CardSubtitle>
                <div className="font-display text-base text-ram-sand">
                  Sahab is online · 24/7
                </div>
              </div>
              <Headphones className="h-5 w-5 text-ram-gold" />
            </Card>
          </Link>
        </div>
      </div>

      {/* Inspiration */}
      <Card>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <CardSubtitle>Inspired by your data</CardSubtitle>
            <div className="font-display text-xl text-ram-sand">Where to next?</div>
          </div>
          <Link href="/booking">
            <Button variant="outline" size="sm">
              Plan a trip <Plane className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { city: "Marrakech", code: "RAK", price: "from 89 €" },
            { city: "Dakar", code: "DKR", price: "from 219 €" },
            { city: "Paris", code: "ORY", price: "from 109 €" },
            { city: "São Paulo", code: "GRU", price: "from 549 €" }
          ].map((d) => (
            <Link
              key={d.code}
              href="/booking"
              className="glass group relative overflow-hidden rounded-2xl p-4 transition hover:bg-white/8"
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-ram-gold/80">
                {d.code}
              </div>
              <div className="font-display text-2xl text-ram-sand">{d.city}</div>
              <div className="mt-2 text-sm text-ram-sand/70">{d.price}</div>
              <div className="absolute right-4 top-4 transition group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4 text-ram-gold" />
              </div>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Suggest({
  icon,
  title,
  price,
  cta,
  href
}: {
  icon: React.ReactNode;
  title: string;
  price: string;
  cta: string;
  href: string;
}) {
  return (
    <div className="glass flex items-center gap-3 rounded-xl p-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/8">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-sm text-ram-sand">{title}</div>
        <div className="text-xs text-ram-sand/60">{price}</div>
      </div>
      <Link href={href}>
        <Button size="sm" variant="gold">
          {cta}
        </Button>
      </Link>
    </div>
  );
}
