/** @format */

import throughlineLogo from "../assets/logos/throughline-logo.jpg";
import throughlineBoard from "../assets/logos/throughline.jpg";

export type Brand = {
  slug: string; 
  name: string;
  tagline: string;
  category: string;
  year: string;
  logo: string; 
  images: string[];
  brief: string;
  idea: string;
  colors: { name: string; hex: string }[];
  typefaces?: string[];
  usedOn: string[];
};

export const BRANDS: Brand[] = [
  {
    slug: "throughline",
    name: "Throughline",
    tagline: "See the work. Ship on time.",
    category: "SaaS · Project tracking",
    year: "2025",
    logo: throughlineLogo,
    images: [throughlineBoard],
    brief:
      "A project-tracking tool for engineering teams: one place to see what everyone is working on, spot blockers and follow delivery timelines.",
    idea: "A single line running through a rounded letterform: the throughline that connects every task, person and deadline.",
    colors: [
      { name: "Midnight", hex: "#1B1147" },
      { name: "Violet", hex: "#7C3AED" },
      { name: "White", hex: "#FFFFFF" },
    ],
    usedOn: ["App icon", "Apparel", "Smartwatch", "Social profile", "Pattern"],
  },
];
