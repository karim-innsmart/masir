import {
  Home,
  Ticket,
  ScanLine,
  ShieldCheck,
  Coffee,
  PlaneTakeoff,
  Plane,
  Luggage,
  Headphones,
  Users,
  User,
  type LucideIcon
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  short?: string;
  group: "primary" | "journey" | "user";
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/home", label: "Home", icon: Home, group: "primary" },
  { href: "/booking", label: "Book", icon: Ticket, group: "journey" },
  { href: "/checkin", label: "Check-in", icon: ScanLine, group: "journey" },
  { href: "/security", label: "Security", icon: ShieldCheck, group: "journey" },
  { href: "/lounge", label: "Lounge", icon: Coffee, group: "journey" },
  { href: "/boarding", label: "Boarding", icon: PlaneTakeoff, group: "journey" },
  { href: "/flight", label: "In-Flight", icon: Plane, group: "journey" },
  { href: "/baggage", label: "Baggage", icon: Luggage, group: "journey" },
  { href: "/support", label: "Support", icon: Headphones, group: "journey" },
  { href: "/social", label: "Community", icon: Users, group: "user" },
  { href: "/profile", label: "Profile", icon: User, group: "user" }
];

export const BOTTOM_NAV: NavItem[] = [
  { href: "/home", label: "Home", icon: Home, group: "primary" },
  { href: "/booking", label: "Book", icon: Ticket, group: "journey" },
  { href: "/checkin", label: "Journey", icon: PlaneTakeoff, group: "journey", short: "Trip" },
  { href: "/social", label: "Community", icon: Users, group: "user" },
  { href: "/profile", label: "Me", icon: User, group: "user" }
];
