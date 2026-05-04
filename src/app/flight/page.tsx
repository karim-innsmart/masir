"use client";

import { useState } from "react";
import { Card, CardSubtitle, PageHeader, Pill, Stat } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import {
  Wifi,
  Tv,
  Utensils,
  Sparkles,
  MessageSquare,
  Heart,
  Music
} from "lucide-react";

export default function FlightPage() {
  const [meal, setMeal] = useState("Tagine de poulet");
  const movies = [
    { title: "Casablanca (1942)", tag: "Classic" },
    { title: "Hidayet", tag: "MA Cinema" },
    { title: "The Wind that Shakes", tag: "Drama" },
    { title: "Atlas Skies", tag: "Doc · Morocco" }
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Phase 5 · In-Flight"
        title="Cabin, personalized"
        description="Live aircraft data · personalized meals · entertainment · crew copilot — connected to the ground."
      />

      {/* Live flight */}
      <Card className="relative overflow-hidden">
        <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-onda-teal/30 blur-3xl" />
        <div className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
          <div>
            <CardSubtitle>Live · AT 200</CardSubtitle>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <div className="font-display text-3xl text-ram-sand">CMN → JFK</div>
              <Pill tone="info">FL360 · Mach 0.84</Pill>
            </div>

            <div className="mt-3">
              <Progress value={42} tone="teal" />
              <div className="mt-2 flex justify-between text-xs text-ram-sand/65">
                <span>14:35 · Casablanca</span>
                <span>4h 58m to JFK</span>
                <span>18:10 · New York</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
              <Stat label="Altitude" value="36,000 ft" />
              <Stat label="Speed" value="912 km/h" />
              <Stat label="Outside" value="-58°C" />
              <Stat label="Wi-Fi" value="Streaming" />
            </div>
          </div>
          <div className="glass relative rounded-2xl p-4">
            <CardSubtitle>Map</CardSubtitle>
            <div className="relative mt-2 aspect-[4/3] overflow-hidden rounded-xl bg-noise">
              <svg viewBox="0 0 320 240" className="h-full w-full">
                <path
                  d="M30 200 C 100 50, 230 30, 290 60"
                  stroke="#C8A248"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="4 4"
                />
                <circle cx="30" cy="200" r="4" fill="#C8102E" />
                <circle cx="290" cy="60" r="4" fill="#7CC2E5" />
                <g transform="translate(150,80) rotate(-25)" fill="#F5EFE2">
                  <path d="M-12,-3 L8,-3 L14,-7 L18,-5 L14,3 L8,3 L-12,3 Z" />
                </g>
                <text x="32" y="216" fill="#F5EFE2" fontSize="9">CMN</text>
                <text x="280" y="50" fill="#F5EFE2" fontSize="9">JFK</text>
              </svg>
            </div>
          </div>
        </div>
      </Card>

      {/* Meals + entertainment */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <div>
              <CardSubtitle>Meal · personalized</CardSubtitle>
              <div className="font-display text-xl text-ram-sand">Pre-ordered: {meal}</div>
            </div>
            <Pill tone="gold">
              <Sparkles className="h-3.5 w-3.5" /> Halal
            </Pill>
          </div>
          <div className="grid gap-2">
            {[
              "Tagine de poulet",
              "Pastilla de poisson",
              "Vegetarian harira",
              "Kosher meal"
            ].map((m) => (
              <button
                key={m}
                onClick={() => setMeal(m)}
                className={`glass flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm hover:bg-white/8 ${
                  meal === m ? "ring-1 ring-ram-gold/50" : ""
                }`}
              >
                <span className="flex items-center gap-2">
                  <Utensils className="h-4 w-4 text-ram-gold" />
                  {m}
                </span>
                {meal === m && <span className="text-xs text-ram-gold">Selected</span>}
              </button>
            ))}
          </div>
        </Card>

        <Card>
          <CardSubtitle>Entertainment</CardSubtitle>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {movies.map((m) => (
              <div
                key={m.title}
                className="glass flex items-center gap-3 rounded-xl p-3"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/8">
                  <Tv className="h-4 w-4 text-onda-sky" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{m.title}</div>
                  <div className="text-xs text-ram-sand/60">{m.tag}</div>
                </div>
                <Button size="sm" variant="ghost">
                  Play
                </Button>
              </div>
            ))}
          </div>
          <div className="divider my-4" />
          <div className="grid gap-2 sm:grid-cols-3">
            <button className="glass rounded-xl p-3 text-sm">
              <Music className="mb-1 h-4 w-4 text-ram-gold" /> Atlas Lounge mix
            </button>
            <button className="glass rounded-xl p-3 text-sm">
              <Wifi className="mb-1 h-4 w-4 text-onda-sky" /> Wi-Fi: Streaming
            </button>
            <button className="glass rounded-xl p-3 text-sm">
              <MessageSquare className="mb-1 h-4 w-4 text-ram-sand" /> Chat with cabin
            </button>
          </div>
        </Card>
      </div>

      {/* Crew & feedback */}
      <Card>
        <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
          <div>
            <CardSubtitle>Crew copilot insight</CardSubtitle>
            <p className="mt-2 text-sm text-ram-sand/85">
              Yasmine is in 12A · Gold · vegetarian options preferred · birthday next week.
              Suggest a small surprise (Atlas tea ceremony).
            </p>
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="gold">
                <Heart className="h-4 w-4" /> Send surprise
              </Button>
              <Button size="sm" variant="ghost">Skip</Button>
            </div>
          </div>
          <div>
            <CardSubtitle>How is your flight?</CardSubtitle>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {["😡", "😐", "🙂", "😄", "🤩"].map((e) => (
                <button
                  key={e}
                  className="glass flex h-12 items-center justify-center rounded-xl text-xl hover:bg-white/8"
                >
                  {e}
                </button>
              ))}
            </div>
            <div className="mt-3 text-xs text-ram-sand/65">
              Real-time signals close the loop with cabin crew within minutes.
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
