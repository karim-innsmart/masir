import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "@/components/shell/AppShell";
import { RegisterSW } from "@/components/pwa/RegisterSW";

export const metadata: Metadata = {
  title: "MASIR — Royal Air Maroc x ONDA Passenger Journey",
  description:
    "MASIR is the seamless, AI-powered, end-to-end passenger experience platform for Royal Air Maroc and ONDA — from booking to baggage delivery.",
  applicationName: "MASIR",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MASIR"
  },
  icons: {
    icon: "/icons/icon.svg",
    apple: "/icons/apple-touch-icon.png"
  },
  openGraph: {
    title: "MASIR — Seamless Passenger Journey",
    description:
      "From home to final destination — a connected, personalized, data-driven RAM x ONDA experience.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#0A1020",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh font-sans">
        <AppShell>{children}</AppShell>
        <RegisterSW />
      </body>
    </html>
  );
}
