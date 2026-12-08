import type { ActivityItem } from "../types";

export const heroContent = {
  tagline: "Smart Tech For Business",
  description:
    "Websites, web apps and mobile apps for Kenyan businesses, built fast, ready for M-PESA, and supported by a local team.",
  primaryCta: { label: "Start your project", href: "#contact" },
  secondaryCta: { label: "See our work", href: "#work" },
  benefits: ["Mobile-friendly", "M-PESA ready", "Local support"],
};

export const heroActivity = {
  launch: {
    title: "Site launched",
    detail: "Kawa House · 2 min ago",
    live: true,
  },
  order: { title: "New order via M-PESA", detail: "KES 2,450 · Duka Fresh" },
} satisfies Record<string, ActivityItem>;
