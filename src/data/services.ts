import type { LucideIcon } from "lucide-react";
import {
  Sparkles,
  ShoppingBag,
  Gauge,
  Bot,
  LayoutDashboard,
  Smartphone,
} from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: Sparkles,
    title: "Custom Website Design",
    description:
      "Bespoke, conversion-focused websites that capture your brand — never a template, never a drag-and-drop builder.",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce & Booking",
    description:
      "Online stores, payments, and booking flows that turn visitors into paying customers around the clock.",
  },
  {
    icon: Bot,
    title: "AI Features & Chatbots",
    description:
      "Smart assistants, AI search, and automations that answer customers instantly and save you hours.",
  },
  {
    icon: Gauge,
    title: "Performance & SEO",
    description:
      "Lightning-fast, search-optimised builds engineered to rank, load instantly, and keep visitors engaged.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboards & Web Apps",
    description:
      "Custom internal tools, CRMs, and dashboards that scale with your operations — built on solid foundations.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First & Responsive",
    description:
      "Pixel-perfect on every device. Your site looks and feels premium on phones, tablets, and desktops alike.",
  },
];

export interface ValueProp {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  duration: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Free discovery call",
    description:
      "We learn about your business, goals, and the customers you want to reach. No pressure, no obligation.",
    duration: "30 min",
  },
  {
    step: "02",
    title: "We build your demo — free",
    description:
      "Our team designs and builds a live, working demo of your website with the features you love. On us.",
    duration: "Ready in a week",
  },
  {
    step: "03",
    title: "Review it together",
    description:
      "Walk through your demo on a call, give feedback, and decide if Webby is the right fit. You only continue if you're impressed.",
    duration: "1 call",
  },
  {
    step: "04",
    title: "Go live & grow",
    description:
      "Love it? We finish the production build, set up hosting and your domain, launch, and support you as you grow.",
    duration: "Ongoing",
  },
];
