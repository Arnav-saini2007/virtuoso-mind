import { Lightbulb, Palette, Megaphone, FileText } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  name: string;
  price: number;
  days: number;
};

export type ServiceCard = {
  title: string;
  desc: string;
  img: string;
  icon: LucideIcon;
};

export type Plan = {
  name: string;
  tagline: string;
  price: string;
  features: string[];
  highlighted?: boolean;
};

export const BASE_DAYS = 5;

export const services: Service[] = [
  { name: "Concept Development", price: 3000, days: 2 },
  { name: "Logo Design", price: 5000, days: 3 },
  { name: "Communication Strategy", price: 6000, days: 3 },
  { name: "Social Media Pack", price: 4000, days: 2 },
];

export const serviceCards: ServiceCard[] = [
  {
    title: "Strategy",
    desc: "Concept development, business direction, and positioning.",
    img: "/images/strategy.jpg",
    icon: Lightbulb,
  },
  {
    title: "Branding",
    desc: "Logo design, identity systems, and visual storytelling.",
    img: "/images/branding.jpg",
    icon: Palette,
  },
  {
    title: "Communication",
    desc: "Messaging strategy, campaigns, and creative direction.",
    img: "/images/communication.jpg",
    icon: Megaphone,
  },
  {
    title: "Content",
    desc: "Social media, documents, and marketing materials.",
    img: "/images/content.jpg",
    icon: FileText,
  },
];

export const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "Best for early-stage founders",
    price: "₹4,999",
    features: ["Logo Design", "Basic Brand Kit", "5 Social Media Posts"],
  },
  {
    name: "Growth",
    tagline: "Most popular",
    price: "₹12,999",
    features: [
      "Everything in Starter",
      "Concept Development",
      "Communication Strategy",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    tagline: "Full solution",
    price: "₹29,999",
    features: ["Full Branding", "Business Strategy", "Content + Campaigns"],
  },
];