/** @format */

import { BRANDS } from "./brands";

type PageInfo = { title: string; description: string };

// Every page of the site, with its browser title and search description.
// The build saves a ready-made HTML file for each one.
export const PAGES: Record<string, PageInfo> = {
  "/": {
    title: "Favour Vivian — React & Angular Developer",
    description:
      "Favour Vivian is a frontend engineer and educator building accessible web apps with React, Angular and TypeScript.",
  },
  "/work": {
    title: "Development work — Favour Vivian",
    description:
      "Web applications built by Favour Vivian with React, Angular and TypeScript.",
  },
  "/brand": {
    title: "Brand work — Favour Vivian",
    description:
      "Logos and brand identities designed by Favour Vivian, with the brief and idea behind each one.",
  },
  "/profile": {
    title: "Profile — Favour Vivian",
    description:
      "The story, career timeline and skills of Favour Vivian, a frontend engineer working in React and Angular.",
  },
};

for (const brand of BRANDS) {
  PAGES[`/brand/${brand.slug}`] = {
    title: `${brand.name} — Favour Vivian`,
    description: brand.brief,
  };
}
