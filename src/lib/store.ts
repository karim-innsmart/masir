"use client";
import { create } from "zustand";

export type JourneyStage =
  | "booking"
  | "checkin"
  | "security"
  | "lounge"
  | "boarding"
  | "flight"
  | "baggage"
  | "support";

export type Trip = {
  pnr: string;
  from: { city: string; iata: string; country: string };
  to: { city: string; iata: string; country: string };
  via?: { city: string; iata: string; country: string };
  flight: string;
  aircraft: string;
  departLocal: string;
  arriveLocal: string;
  durationMin: number;
  gate: string;
  terminal: string;
  seat: string;
  cabin: "Economy" | "Comfort" | "Business";
  status: "On Time" | "Boarding" | "Delayed" | "Departed" | "Landed";
  loyaltyTier: "Blue" | "Silver" | "Gold" | "Platinum";
  baggage: { id: string; status: string; carousel?: string }[];
};

type AppState = {
  authed: boolean;
  setAuthed: (v: boolean) => void;
  user: { name: string; email: string; tier: Trip["loyaltyTier"]; miles: number };
  setUser: (u: Partial<AppState["user"]>) => void;
  stage: JourneyStage;
  setStage: (s: JourneyStage) => void;
  trip: Trip;
  notifications: { id: string; title: string; body: string; ts: string; kind: "info" | "success" | "warning" }[];
  pushNotification: (n: AppState["notifications"][number]) => void;
};

const defaultTrip: Trip = {
  pnr: "RAM-7K2QX",
  from: { city: "Casablanca", iata: "CMN", country: "MA" },
  to: { city: "New York", iata: "JFK", country: "US" },
  flight: "AT 200",
  aircraft: "Boeing 787-9 Dreamliner",
  departLocal: "2026-05-04T14:35:00",
  arriveLocal: "2026-05-04T18:10:00",
  durationMin: 8 * 60 + 35,
  gate: "B14",
  terminal: "T1",
  seat: "12A",
  cabin: "Business",
  status: "Boarding",
  loyaltyTier: "Gold",
  baggage: [
    { id: "RAM0099812", status: "Loaded onto aircraft" },
    { id: "RAM0099813", status: "Tagged at counter" }
  ]
};

export const useApp = create<AppState>((set) => ({
  authed: false,
  setAuthed: (v) => set({ authed: v }),
  user: { name: "Yasmine El Idrissi", email: "yasmine@example.ma", tier: "Gold", miles: 84210 },
  setUser: (u) => set((s) => ({ user: { ...s.user, ...u } })),
  stage: "booking",
  setStage: (s) => set({ stage: s }),
  trip: defaultTrip,
  notifications: [
    {
      id: "n1",
      title: "Gate change · AT 200",
      body: "Your boarding gate moved from B12 → B14. Walk time ~6 min.",
      ts: "2 min ago",
      kind: "warning"
    },
    {
      id: "n2",
      title: "Fast-track unlocked",
      body: "Gold member perk — biometric e-gate lane open at security.",
      ts: "12 min ago",
      kind: "success"
    }
  ],
  pushNotification: (n) => set((s) => ({ notifications: [n, ...s.notifications].slice(0, 12) }))
}));
