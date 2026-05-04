"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardSubtitle, PageHeader, Pill } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  Sparkles,
  Send,
  Mic,
  RefreshCw,
  CheckCircle2,
  FileText,
  CreditCard,
  Phone
} from "lucide-react";

type Msg = { role: "user" | "ai"; text: string };

const SEED: Msg[] = [
  {
    role: "ai",
    text:
      "Salam Yasmine. I'm Sahab, your RAM × ONDA copilot. I can rebook flights, refund items, file claims, or answer anything about your trip. How can I help?"
  }
];

export default function SupportPage() {
  const [msgs, setMsgs] = useState<Msg[]>(SEED);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  function send(text: string) {
    const t = text.trim();
    if (!t) return;
    setMsgs((m) => [...m, { role: "user", text: t }]);
    setInput("");
    setBusy(true);
    setTimeout(() => {
      setMsgs((m) => [
        ...m,
        {
          role: "ai",
          text: localReply(t)
        }
      ]);
      setBusy(false);
    }, 700);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Phase 7 · After-Sales"
        title="One conversation. Every issue resolved."
        description="Sahab AI handles refunds, claims, rebookings, and disruption — with seamless handoff to a human."
      />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="flex h-[560px] flex-col p-0">
          <div className="flex items-center justify-between border-b border-white/8 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-ram-red/20">
                <Sparkles className="h-4 w-4 text-ram-gold" />
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(16,185,129,0.25)]" />
              </span>
              <div>
                <div className="text-sm font-medium">Sahab AI</div>
                <div className="text-[11px] text-ram-sand/60">Online · multilingual · 24/7</div>
              </div>
            </div>
            <Pill tone="gold">
              <CheckCircle2 className="h-3.5 w-3.5" /> Trip context loaded
            </Pill>
          </div>

          <div ref={ref} className="flex-1 space-y-2 overflow-y-auto p-5">
            {msgs.map((m, i) => (
              <Bubble key={i} m={m} />
            ))}
            {busy && (
              <div className="flex items-center gap-1 px-2 text-xs text-ram-sand/60">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ram-gold" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ram-gold [animation-delay:120ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ram-gold [animation-delay:240ms]" />
                Sahab is thinking
              </div>
            )}
          </div>

          <div className="border-t border-white/8 px-3 py-3">
            <div className="mb-2 flex flex-wrap gap-2 px-2 text-xs">
              {[
                "Refund my baggage fee",
                "Rebook to tomorrow",
                "Track my bag",
                "Hotel voucher"
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="glass rounded-full px-3 py-1 hover:bg-white/12"
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="glass flex items-center gap-2 rounded-xl px-3 py-2.5">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder="Ask anything — reschedule, refund, advice…"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-ram-sand/40"
              />
              <button className="text-ram-sand/60 hover:text-ram-gold">
                <Mic className="h-4 w-4" />
              </button>
              <Button size="sm" onClick={() => send(input)}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardSubtitle>Cases · live</CardSubtitle>
            <div className="mt-2 space-y-2">
              <CaseRow
                icon={<RefreshCw className="h-4 w-4 text-ram-gold" />}
                title="Rebook AT 552 → AT 556"
                state="In progress"
                tone="info"
              />
              <CaseRow
                icon={<CreditCard className="h-4 w-4 text-emerald-300" />}
                title="Refund €39 · extra bag"
                state="Approved"
                tone="success"
              />
              <CaseRow
                icon={<FileText className="h-4 w-4 text-onda-sky" />}
                title="Claim · delayed bag (Mar)"
                state="Paid"
                tone="success"
              />
            </div>
          </Card>

          <Card>
            <CardSubtitle>Talk to a human</CardSubtitle>
            <p className="mt-1 text-sm text-ram-sand/70">
              Whenever you want. Sahab will hand off the entire context — no repeating yourself.
            </p>
            <div className="mt-3 flex gap-2">
              <Button>
                <Phone className="h-4 w-4" /> Call agent
              </Button>
              <Button variant="ghost">Schedule callback</Button>
            </div>
          </Card>

          <Card>
            <CardSubtitle>Disruption recovery</CardSubtitle>
            <p className="mt-1 text-sm text-ram-sand/70">
              In case of cancellation we automatically secure a hotel + meal voucher and rebook
              the next available flight before you have to ask.
            </p>
            <div className="mt-3 flex gap-2">
              <Pill tone="success">Auto-vouchers</Pill>
              <Pill tone="info">Auto-rebook</Pill>
              <Pill tone="gold">SLA &lt; 60s</Pill>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Bubble({ m }: { m: Msg }) {
  const isUser = m.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${
          isUser
            ? "bg-ram-red/85 text-white"
            : "glass text-ram-sand"
        }`}
      >
        {m.text}
      </div>
    </div>
  );
}

function CaseRow({
  icon,
  title,
  state,
  tone
}: {
  icon: React.ReactNode;
  title: string;
  state: string;
  tone: "info" | "success" | "warn";
}) {
  return (
    <div className="glass flex items-center justify-between rounded-xl px-3 py-2">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/8">
          {icon}
        </div>
        <span className="text-sm">{title}</span>
      </div>
      <Pill tone={tone}>{state}</Pill>
    </div>
  );
}

function localReply(q: string): string {
  const lc = q.toLowerCase();
  if (lc.includes("refund"))
    return "Done. I've issued a €39 refund for your extra bag — funds back in 1–3 business days. Confirmation sent to your email and Apple Wallet.";
  if (lc.includes("rebook") || lc.includes("tomorrow"))
    return "I can rebook you to AT 556 tomorrow at 14:35 (same cabin, free of charge). Confirm?";
  if (lc.includes("bag"))
    return "Bag #RAM0099812 is loaded onto AT 200, ETA carousel 6 in ~4 minutes. Want me to send it to your hotel instead?";
  if (lc.includes("hotel") || lc.includes("voucher"))
    return "I've reserved a hotel near JFK + meal voucher just in case the flight slips. Auto-applied if delay >3h.";
  return "Got it. Let me work on that — pulling your trip context, partners, and policies.";
}
