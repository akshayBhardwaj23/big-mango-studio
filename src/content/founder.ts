export type FounderStat = {
  value: string;
  label: string;
};

export const founder = {
  name: "Akshay Bhardwaj",
  role: "Founder, Big Mango Studio",
  image: "/akshay-bhardwaj.png",
  linkedin: "https://www.linkedin.com/in/akshaybhardwaj-23/",
  site: "https://akshaydev-akshay-bhardwajs-projects.vercel.app/",
  github: "https://github.com/akshayBhardwaj23",
} as const;

/** Started building for the web in 2016. */
export const START_YEAR = 2016;

/**
 * Years of experience, derived rather than hardcoded so the site doesn't go
 * stale in January.
 */
export function yearsBuilding(now: Date = new Date()): number {
  return now.getFullYear() - START_YEAR;
}

/**
 * Verifiable numbers only. Each one is cross-checkable against LinkedIn or the
 * live products listed in src/content/projects.ts — a prospect who checks
 * should find these hold up.
 *
 * Note the two different experience figures are deliberate and both true:
 * ~10 years building for the web (since 2016, including pre-employment work),
 * ~8 years of that in salaried production roles. This stat uses the former, so
 * the label says "building for the web", not "professional experience".
 */
export const founderStats: FounderStat[] = [
  { value: `${yearsBuilding()}+ yrs`, label: "Building for the web" },
  { value: "2M+", label: "Customers on platforms built" },
  { value: "6", label: "Live products shipped" },
];

export const founderBio = [
  "Big Mango is led by Akshay Bhardwaj, a senior frontend engineer who owns architecture for banking platforms serving 2M+ customers — including a redesigned internet banking portal projected to contribute around $10M in annual revenue growth.",
  "Alongside that, he's shipped four AI products of his own and bootstrapped a D2C brand to $100K in revenue. So the people building your site have actually had to make products convert, not just look finished.",
];

export const founderBackground: string[] = [
  `Building for the web since ${START_YEAR} — ${yearsBuilding()}+ years`,
  "8+ years building production software for platforms at scale",
  "Frontend architecture for banking and trading platforms (2M+ customers)",
  "Four AI SaaS products shipped and running independently",
  "Bootstrapped a D2C ecommerce brand to $100K in revenue",
  "Focus: conversion, performance, and product clarity",
];

export const founderRecognition = {
  eyebrow: "Recognition",
  title: "Google Gen AI Exchange Hackathon: Top 10 Finalist",
  body: "Recognized among nationwide submissions for the AI Analyst for Startup Evaluation problem statement.",
  certificate: "/google-hackathon-certificate.png",
} as const;

export const founderQuote =
  "No fluff. No bloated agency process. Just focused builds from our team that ship fast and perform.";
