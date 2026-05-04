"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, Apple, Plane, Globe, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";

const STEPS = ["Sign in", "Preferences", "Permissions"] as const;

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState<number>(0);

  return (
    <div className="relative min-h-dvh">
      <div className="zellij absolute inset-0 opacity-40" />
      <div className="relative mx-auto flex min-h-dvh max-w-md flex-col px-5 py-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ram-red shadow-glow">
            <Plane className="h-4 w-4 text-white" />
          </div>
          <div className="font-display text-lg tracking-wide text-ram-sand">MASIR</div>
        </Link>

        <div className="mt-6 flex items-center gap-2">
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-1 items-center gap-2">
              <div
                className={`h-1 flex-1 rounded-full ${
                  i <= step ? "bg-ram-gold" : "bg-white/10"
                }`}
              />
            </div>
          ))}
        </div>
        <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-ram-gold/80">
          Step {step + 1} of {STEPS.length} · {STEPS[step]}
        </div>

        {step === 0 && (
          <SignIn
            onContinue={() => setStep(1)}
          />
        )}
        {step === 1 && <Preferences onContinue={() => setStep(2)} />}
        {step === 2 && (
          <Permissions
            onContinue={() => router.push("/home")}
          />
        )}
      </div>
    </div>
  );
}

function SignIn({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="mt-8">
      <h2 className="font-display text-3xl tracking-tight text-ram-sand">
        Welcome aboard
      </h2>
      <p className="mt-1 text-sm text-ram-sand/70">
        One identity for booking, airport, cabin and after-sales.
      </p>

      <div className="mt-6 space-y-2">
        <Button
          className="w-full justify-center"
          variant="subtle"
          size="lg"
          onClick={onContinue}
        >
          <Apple className="h-4 w-4" /> Continue with Apple
        </Button>
        <Button
          className="w-full justify-center"
          variant="subtle"
          size="lg"
          onClick={onContinue}
        >
          <GoogleGlyph /> Continue with Google
        </Button>
        <Button
          className="w-full justify-center"
          variant="subtle"
          size="lg"
          onClick={onContinue}
        >
          <FacebookGlyph /> Continue with Facebook
        </Button>
        <Button
          className="w-full justify-center"
          variant="subtle"
          size="lg"
          onClick={onContinue}
        >
          <Mail className="h-4 w-4" /> Continue with email
        </Button>
      </div>

      <div className="my-5 flex items-center gap-3 text-xs text-ram-sand/50">
        <div className="h-px flex-1 bg-white/10" />
        OR LINK SAFAR FLYER
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <div className="glass space-y-3 p-4">
        <input
          placeholder="Safar Flyer ID"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none placeholder:text-ram-sand/40"
        />
        <input
          placeholder="PIN"
          type="password"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none placeholder:text-ram-sand/40"
        />
        <Button onClick={onContinue} className="w-full justify-center">
          Sign in <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-4 text-center text-xs text-ram-sand/50">
        By continuing you agree to RAM Privacy & ONDA Data Charter.
      </div>
    </div>
  );
}

function Preferences({ onContinue }: { onContinue: () => void }) {
  const langs = ["العربية", "Français", "English", "Español", "Deutsch", "Português"];
  const interests = ["Window seat", "Aisle", "Vegetarian", "Halal", "Kosher", "Wheelchair", "Pets", "Family"];

  return (
    <div className="mt-8 space-y-6">
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-ram-gold/80">
          <Globe className="-mt-1 mr-1 inline h-3.5 w-3.5" /> Languages
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {langs.map((l) => (
            <button
              key={l}
              className="glass rounded-full px-3 py-1.5 text-sm hover:bg-white/12"
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-ram-gold/80">
          Travel preferences
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {interests.map((l) => (
            <button
              key={l}
              className="glass rounded-full px-3 py-1.5 text-sm hover:bg-white/12"
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-ram-gold/80">
          Connect socials
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {["Instagram", "X / Twitter", "WhatsApp", "TikTok", "LinkedIn", "Facebook"].map(
            (s) => (
              <button
                key={s}
                className="glass rounded-xl px-3 py-2 text-left text-sm hover:bg-white/12"
              >
                + {s}
              </button>
            )
          )}
        </div>
      </div>

      <Button className="w-full justify-center" onClick={onContinue}>
        Save and continue <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
}

function Permissions({ onContinue }: { onContinue: () => void }) {
  const items = [
    {
      icon: <Lock className="h-4 w-4 text-ram-gold" />,
      title: "Biometric e-gate",
      body: "Use Face ID / fingerprint at security and boarding for fast-track."
    },
    {
      icon: <Globe className="h-4 w-4 text-onda-sky" />,
      title: "Location · airport-only",
      body: "We use it inside the airport for indoor wayfinding and queue prediction."
    },
    {
      icon: <Plane className="h-4 w-4 text-ram-red" />,
      title: "Notifications",
      body: "Gate changes, baggage updates, disruption recovery."
    }
  ];
  return (
    <div className="mt-8 space-y-3">
      {items.map((it) => (
        <div key={it.title} className="glass flex items-start gap-3 p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5">
            {it.icon}
          </div>
          <div className="flex-1">
            <div className="font-medium text-ram-sand">{it.title}</div>
            <div className="text-xs text-ram-sand/65">{it.body}</div>
          </div>
          <input type="checkbox" defaultChecked className="h-5 w-9 appearance-none rounded-full bg-white/10 transition checked:bg-ram-red" />
        </div>
      ))}

      <Button className="w-full justify-center" onClick={onContinue}>
        Allow & enter MASIR <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
}

function GoogleGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#FFC107"
        d="M21.8 10.1H12v3.9h5.6c-.8 2.5-3.1 4-5.6 4a6 6 0 1 1 0-12c1.5 0 2.9.5 4 1.5l2.7-2.7A9.9 9.9 0 1 0 12 22c5.5 0 9.5-3.9 9.8-9.5 0-.8 0-1.6 0-2.4z"
      />
    </svg>
  );
}
function FacebookGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#1877F2"
        d="M22 12a10 10 0 1 0-11.6 9.9V14.9H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"
      />
    </svg>
  );
}
