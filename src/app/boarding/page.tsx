"use client";

import { Card, CardSubtitle, PageHeader, Pill, Stat } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import {
  PlaneTakeoff,
  ScanLine,
  Users,
  AlertTriangle,
  Clock,
  Radio,
  Building2
} from "lucide-react";

export default function BoardingPage() {
  const groups = [
    { name: "Pre-board · PRM", state: "done", pct: 100 },
    { name: "Group 1 · Business / Gold", state: "now", pct: 64 },
    { name: "Group 2 · Comfort / Silver (you)", state: "next", pct: 0 },
    { name: "Group 3 · Economy", state: "later", pct: 0 }
  ] as const;
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Phase 4 · Boarding"
        title="Smart boarding · gate B14"
        description="Dynamic prioritization, contactless scanning, real-time crew coordination."
      />

      {/* Gate hero */}
      <Card className="relative overflow-hidden">
        <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-ram-red/30 blur-3xl" />
        <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
          <div>
            <CardSubtitle>Now boarding · AT 200</CardSubtitle>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <div className="font-display text-3xl text-ram-sand">Gate B14</div>
              <Pill tone="red">
                <PlaneTakeoff className="h-3.5 w-3.5" /> Live
              </Pill>
            </div>
            <p className="mt-1 max-w-md text-sm text-ram-sand/70">
              Aircraft ready · cabin clean · catering loaded. Crew copilot is in sync.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Pill tone="gold">Your group: 2</Pill>
              <Pill>ETA to gate: 4 min</Pill>
              <Pill tone="info">Doors close 14:25</Pill>
            </div>
            <div className="mt-4 flex gap-2">
              <Button>
                <ScanLine className="h-4 w-4" /> Show boarding pass
              </Button>
              <Button variant="outline">
                <Building2 className="h-4 w-4" /> Indoor map to B14
              </Button>
            </div>
          </div>
          <div className="glass rounded-2xl p-4">
            <CardSubtitle>Boarding waves</CardSubtitle>
            <ul className="mt-3 space-y-3">
              {groups.map((g) => (
                <li key={g.name} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ram-sand">{g.name}</span>
                    <span
                      className={
                        g.state === "done"
                          ? "text-emerald-300 text-xs"
                          : g.state === "now"
                          ? "text-ram-gold text-xs"
                          : "text-ram-sand/55 text-xs"
                      }
                    >
                      {g.state.toUpperCase()}
                    </span>
                  </div>
                  <Progress value={g.pct} tone={g.state === "now" ? "gold" : "teal"} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Live ops */}
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Card>
          <CardSubtitle>Crew copilot · Live ops</CardSubtitle>
          <div className="mt-3 space-y-2">
            <Op
              icon={<Radio className="h-4 w-4 text-ram-gold" />}
              title="Pushback @ 14:35"
              body="Tow + ground crew acknowledged."
            />
            <Op
              icon={<AlertTriangle className="h-4 w-4 text-amber-300" />}
              title="2 connecting passengers from AT 552"
              body="ETA 14:18 · hold no later than 14:22."
            />
            <Op
              icon={<Users className="h-4 w-4 text-onda-sky" />}
              title="3 wheelchair assistance"
              body="Pre-boarded · cabin crew acknowledged."
            />
            <Op
              icon={<Clock className="h-4 w-4 text-emerald-300" />}
              title="On-time probability"
              body="91% (uplift +14 vs baseline)"
            />
          </div>
          <div className="mt-4 flex gap-2">
            <Button size="sm">Acknowledge all</Button>
            <Button size="sm" variant="ghost">Open ops console</Button>
          </div>
        </Card>

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat label="Scanned pax" value="142 / 198" hint="In 6 min" />
            <Stat label="Avg scan" value="1.1 s" hint="Contactless" />
            <Stat label="Late pax" value="2" hint="Auto-paged" />
            <Stat label="Cabin readiness" value="98%" hint="Gate ↔ Cabin" />
          </div>
          <Card>
            <CardSubtitle>Voice page</CardSubtitle>
            <div className="mt-2 text-sm text-ram-sand/85">
              “Final call for Mr. Bensaid and Ms. Chao on flight AT 200 to New York. Please proceed
              to gate B14.”
            </div>
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="gold">Send via PA</Button>
              <Button size="sm" variant="ghost">SMS / WhatsApp</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Op({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="glass flex items-start gap-3 rounded-xl p-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/8">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-sm font-medium text-ram-sand">{title}</div>
        <div className="text-xs text-ram-sand/65">{body}</div>
      </div>
    </div>
  );
}
