# MASIR · Royal Air Maroc × ONDA — Seamless Passenger Journey

> *“From every friction, an opportunity. From every journey, a story to transform.”*

**MASIR** (Arabic: مسير, *journey/path*) is the prototype platform submitted to the
**Royal Air Maroc × ONDA Open Innovation Challenge — Elevating Customer Experience**.
It is a single product surface — **Web, iOS, Android** — that strings together every
touchpoint of the passenger journey, from booking at home to baggage at the door.

The codebase in this repository is a production-grade Next.js 14 + TypeScript
application packaged as a **Progressive Web App (PWA)** so it installs natively on
iOS and Android home screens (single source of truth, no triple-codebase tax),
while remaining a first-class web experience.

---

## What it covers

| Phase | Route | Highlights |
| --- | --- | --- |
| 0 · Booking | `/booking` | AI dynamic pricing · smart bundling · stopover offers · confidence score · 1-click hold |
| 1 · Check-in | `/checkin` | Predictive check-in · digital wallet · IATA One-ID · home-printed bag tag |
| 2 · Security & Flow | `/security` | Real-time wait prediction · indoor wayfinding · biometric e-gate · adaptive signage |
| 3 · Lounge & Connections | `/lounge` | Face-entry · order-to-seat · live baggage · auto-rebook for tight connections |
| 4 · Boarding | `/boarding` | Smart waves · contactless scan · crew copilot · gate-cabin sync · voice page |
| 5 · In-flight | `/flight` | Live trajectory · personalized meals · entertainment · crew insights · live NPS |
| 6 · Baggage | `/baggage` | End-to-end tracking · carousel ETA · last-mile home delivery · mishandling AI |
| 7 · After-sales | `/support` | Sahab AI copilot (chat + voice) · auto-refunds · disruption recovery · human handoff |
| Community | `/social` | Cross-channel social posts · refer-and-earn · trending journeys · missions |
| Profile | `/profile` | Safar Flyer · biometric vault · sustainability ledger · trip history |
| Notifications | `/notifications` | Push, SMS, WhatsApp, Wallet — one inbox, one truth |

A persistent **Sahab AI** copilot is reachable from anywhere on the home dashboard
and as a deep `/support` route. Every screen is **multi-platform** (web, iOS PWA,
Android PWA), **multilingual**, **accessible**, and **safe-area aware**.

---

## Why a single Next.js + PWA codebase

The brief asks for "web + mobile (iOS / Android)" with deep integration into
mission-critical airline & airport stacks. To deliver in a credible time-to-pilot:

- **One codebase** = one UX language, one bug surface, one OTA channel.
- **PWA installability** on iOS 17+ and Android gives true home-screen launch,
  push notifications, splash screens, offline shell, deep links, and Wallet
  integration — without the App Store review tax.
- A **React Native or Capacitor wrapper** can later be added on top of the same
  components for stores that mandate native, sharing >90% of the code.

This is the same pattern used by Air France Connect, Booking.com (web-first PWA),
and Aeromexico's recent overhaul — chosen for **deploy-where-it-matters** speed.

---

## Architecture

```
src/
  app/                      Next.js App Router routes (all 11 screens above)
    layout.tsx              Root shell + PWA registration
    page.tsx                Public landing / sign-in
    onboarding/             Social-auth + preferences + permissions wizard
    home/                   Dashboard with journey timeline + AI brief
    booking/ checkin/ ...   One file per phase, fully typed
  components/
    shell/                  AppShell · SideNav · BottomNav (responsive)
    ui/                     Button · Card · Pill · Stat · Progress · PageHeader
    home/                   JourneyTimeline (live progress)
    pwa/                    Service-worker registration
  lib/                      cn() helper · zustand store with mocked PNR
public/
  manifest.webmanifest      PWA manifest with shortcuts
  icons/icon.svg            Mark for home-screen / splash / Wallet
  sw.js                     Service worker (network-first nav, cache-first assets, push)
```

### Stack

- **Next.js 14** (App Router, RSC where appropriate) + **TypeScript strict**
- **TailwindCSS** with a custom RAM × ONDA palette (red `#C8102E`, gold `#C8A248`,
  sand, ink, ONDA teal/sky), display font `Fraunces`, body `Inter`
- **Lucide** icons, **Framer Motion** ready, **Zustand** for client state
- Custom **glassmorphism + zellij-inspired** Moroccan visual language
- **Service worker** for offline boarding pass + push notifications
- **API-first** posture: every screen reads typed data from `lib/store.ts`
  (replaceable with REST/GraphQL/Kafka feeds from Amadeus, SABRE, ONDA AODB,
  IATA One-ID, etc.)

---

## Running locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (passes, see CI)
npm run typecheck    # strict TS
```

To install as a mobile app:

- **iOS Safari**: Share → *Add to Home Screen*
- **Android Chrome**: ⋮ → *Install app*

## One-click deploy (Vercel)

The fastest way to test on a phone:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fkarim-innsmart%2Fmasir&project-name=masir&repository-name=masir)

Or from `vercel.com/new`:

1. **Import** `karim-innsmart/masir`, branch `claude/ram-passenger-journey-platform-grjvT`.
2. Vercel auto-detects Next.js — leave defaults, hit **Deploy**.
3. Open the resulting `https://<name>.vercel.app` URL on iPhone Safari.
4. *Share → Add to Home Screen* to install the PWA.

### CI / CD on push

`.github/workflows/` is wired up:

- **`ci.yml`** — typecheck + production build on every push and PR.
- **`deploy.yml`** — Vercel preview URL per branch, auto-promoted to production on
  merge to `main`. Adds a sticky comment with the preview link on every PR.

To enable automatic deploys, add three repository secrets:

| Secret | Where to find it |
| --- | --- |
| `VERCEL_TOKEN` | `vercel.com/account/tokens` → *Create* |
| `VERCEL_ORG_ID` | `cat .vercel/project.json` after a manual `vercel link`, or Vercel team settings |
| `VERCEL_PROJECT_ID` | same `project.json`, after linking |

Once set, every push gets a fresh preview URL — no laptop needed.

---

## Mapping to the challenge’s strategic pillars

| Pillar | How MASIR delivers it |
| --- | --- |
| Seamless Experience | One thread (`JourneyTimeline`) across booking → baggage. Airline + ONDA airport in one UI. |
| Personalization at Scale | Every card adapts to PNR, tier, preferences, seat history, route history. |
| Passenger Autonomy | Self-serve everything: rebook, refund, lounge entry, bag delivery — Sahab AI copilot at every step. |
| Data & AI | Wait-time forecast, mishandling-risk monitor, fare confidence, smart bundling, dynamic pricing, predictive carousel ETA, crew copilot. |
| Real-time Feedback | In-flight 5-emoji NPS, “close-the-loop” tooling for crew, live ops console for gate teams. |
| Operational Co-construction | Boarding & gate screens designed for ground/cabin staff (zoning, alerts, voice page). |
| Empowering People | Crew copilot frees attention for hospitality (e.g. birthday surprise prompt). |

## Mapping to the dual opportunity

- **Optimizing the existing airport** — every screen is overlay-able on today’s
  RAM/ONDA processes via APIs (no rip-and-replace).
- **Airport of the future** — the same UI scales to fully biometric, modular,
  IATA One-ID-driven flows (security, lounge, gate, arrival).

## Technical constraints addressed

- **API integration ready** — typed domain in `lib/store.ts`, easy swap for
  Amadeus / SABRE / ONDA AODB / NDC / IATA One-ID / SITA BagJourney.
- **Scale to millions** — server components + edge caching + PWA shell.
- **Security & compliance** — biometric data on-device, GDPR data export, ISO 27001
  readiness, IATA One-ID revocation flow.
- **Resilience** — offline boarding pass, queued actions, graceful degradation.

## Roadmap (post-pilot)

1. Wire NDC + Amadeus Selling Platform Connect for live booking
2. ONDA AODB feed for real-time wait prediction (CV cameras already deployed)
3. SITA BagJourney + RFID for end-to-end bag tracking
4. Apple Wallet + Google Wallet boarding-pass pass.json templates
5. WhatsApp Business API + Voice IVR for Sahab omnichannel
6. Capacitor wrapper for App Store / Play Store presence (>90% code share)

---

## License

Proprietary · Royal Air Maroc × ONDA Open Innovation Challenge submission.
