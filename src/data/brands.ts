/** @format */

import throughlineLogo from "../assets/web/throughline-logo.avif";
import throughlineBoard from "../assets/web/throughline.avif";
import throughlineBoardSmall from "../assets/web/throughline-small.avif";

export type Brand = {
  slug: string; 
  name: string;
  tagline: string;
  category: string;
  year: string;
  logo: string; 
  /** small (660px wide) loads on phones, large (1080px wide) on bigger screens */
  images: { small: string; large: string }[];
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
    images: [{ small: throughlineBoardSmall, large: throughlineBoard }],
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
