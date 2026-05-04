"use client";

import { Card, CardSubtitle, PageHeader, Pill } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  Heart,
  MessageCircle,
  Share2,
  Plane,
  MapPin,
  Sparkles,
  Send,
  Users
} from "lucide-react";

const POSTS = [
  {
    user: "Sofia · Atlas Voyager",
    tier: "Platinum",
    where: "Marrakech · Jardin Majorelle",
    time: "2h",
    text:
      "First time landing in Marrakech and the moment the doors opened — that warm orange-blossom air. MASIR routed me through the new biometric e-gate. Out of the airport in 7 minutes. Unreal.",
    img: "https://images.unsplash.com/photo-1539020140153-e479b8c5dfdf?auto=format&fit=crop&w=900&q=70",
    likes: 124,
    comments: 18
  },
  {
    user: "Mehdi",
    tier: "Gold",
    where: "Dakar · CMN connection",
    time: "1d",
    text: "Tight 38-min connection saved by the auto-rebook hold. Bag arrived before me 😄",
    img: "https://images.unsplash.com/photo-1517595174180-d6f53c43d3a7?auto=format&fit=crop&w=900&q=70",
    likes: 67,
    comments: 4
  },
  {
    user: "Layla",
    tier: "Silver",
    where: "São Paulo · GRU",
    time: "3d",
    text:
      "Stopover in Casablanca + free city tour from RAM. Hassan II Mosque at sunset, then back to the airport with time to spare. 10/10.",
    img: "https://images.unsplash.com/photo-1554232682-b9ef9c92f8db?auto=format&fit=crop&w=900&q=70",
    likes: 211,
    comments: 32
  }
];

export default function SocialPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Community"
        title="Travelers, together"
        description="Share your journey, discover routes, and earn miles when friends fly with RAM."
        right={
          <div className="flex gap-2">
            <Button variant="subtle" size="sm">
              <Users className="h-4 w-4" /> 12.4k flying today
            </Button>
            <Button size="sm">
              <Share2 className="h-4 w-4" /> Invite & earn
            </Button>
          </div>
        }
      />

      {/* Composer */}
      <Card>
        <div className="flex gap-3">
          <Avatar name="YE" />
          <div className="flex-1">
            <textarea
              placeholder="Share a moment from CMN → JFK… (auto-tagged with your flight)"
              className="glass w-full resize-none rounded-xl bg-white/5 px-3 py-2 text-sm outline-none placeholder:text-ram-sand/40"
              rows={2}
            />
            <div className="mt-2 flex items-center justify-between">
              <div className="flex flex-wrap gap-2 text-xs">
                <Pill tone="gold">
                  <Plane className="h-3.5 w-3.5" /> AT 200
                </Pill>
                <Pill tone="info">
                  <MapPin className="h-3.5 w-3.5" /> Casablanca
                </Pill>
                <Pill tone="neutral">
                  <Sparkles className="h-3.5 w-3.5" /> Auto-caption
                </Pill>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm">
                  Photo
                </Button>
                <Button size="sm">
                  <Send className="h-4 w-4" /> Post
                </Button>
              </div>
            </div>
            <div className="mt-2 text-[11px] text-ram-sand/50">
              Cross-post to <strong>Instagram · X · TikTok · WhatsApp · Facebook</strong>.
            </div>
          </div>
        </div>
      </Card>

      {/* Feed */}
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4">
          {POSTS.map((p) => (
            <Card key={p.user} className="overflow-hidden">
              <div className="flex items-center gap-3">
                <Avatar name={p.user.slice(0, 2).toUpperCase()} />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-ram-sand">{p.user}</span>
                    <Pill tone="gold">{p.tier}</Pill>
                  </div>
                  <div className="text-xs text-ram-sand/60">
                    {p.where} · {p.time}
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Follow
                </Button>
              </div>
              <p className="mt-3 text-sm text-ram-sand/85">{p.text}</p>
              <div
                className="mt-3 aspect-[16/9] w-full rounded-2xl bg-cover bg-center"
                style={{ backgroundImage: `url(${p.img})` }}
              />
              <div className="mt-3 flex items-center gap-4 text-sm text-ram-sand/75">
                <button className="flex items-center gap-1 hover:text-ram-red">
                  <Heart className="h-4 w-4" /> {p.likes}
                </button>
                <button className="flex items-center gap-1 hover:text-ram-gold">
                  <MessageCircle className="h-4 w-4" /> {p.comments}
                </button>
                <button className="ml-auto flex items-center gap-1 hover:text-onda-sky">
                  <Share2 className="h-4 w-4" /> Share
                </button>
              </div>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card>
            <CardSubtitle>Refer & earn</CardSubtitle>
            <div className="mt-2 font-display text-2xl text-ram-sand">+1,500 miles</div>
            <p className="mt-1 text-sm text-ram-sand/70">
              Per friend that books a RAM flight via your link.
            </p>
            <div className="mt-3 glass flex items-center gap-2 rounded-xl p-2 text-xs">
              <span className="truncate">masir.ma/y/yasmine</span>
              <Button size="sm" variant="gold">
                Copy
              </Button>
            </div>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" size="sm">
                WhatsApp
              </Button>
              <Button variant="outline" size="sm">
                Instagram
              </Button>
              <Button variant="outline" size="sm">
                X
              </Button>
            </div>
          </Card>

          <Card>
            <CardSubtitle>Trending journeys</CardSubtitle>
            <div className="mt-2 space-y-2">
              <Trend route="CMN → JFK" delta="+18% bookings" />
              <Trend route="CMN → DKR" delta="+9% bookings" />
              <Trend route="CMN → ORY" delta="-3% bookings" />
              <Trend route="CMN → GRU" delta="+22% bookings" />
            </div>
          </Card>

          <Card>
            <CardSubtitle>Missions</CardSubtitle>
            <div className="mt-2 space-y-2 text-sm">
              <Mission t="Post a story tagged #FlyRAM" reward="+150 mi" />
              <Mission t="Refer a friend" reward="+1,500 mi" />
              <Mission t="Try Stopover in Casablanca" reward="+2,000 mi" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Avatar({ name }: { name: string }) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-ram-red to-ram-gold font-display text-sm">
      {name}
    </div>
  );
}

function Trend({ route, delta }: { route: string; delta: string }) {
  const positive = delta.trim().startsWith("+");
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/8 bg-white/3 px-3 py-2">
      <span className="font-medium">{route}</span>
      <span className={positive ? "text-emerald-300" : "text-amber-300"}>{delta}</span>
    </div>
  );
}

function Mission({ t, reward }: { t: string; reward: string }) {
  return (
    <div className="glass flex items-center justify-between rounded-xl px-3 py-2">
      <span>{t}</span>
      <span className="text-ram-gold">{reward}</span>
    </div>
  );
}
