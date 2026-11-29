/**
 * Selected Work — the first eight concepts from Showcase Studio
 * (https://showcase-studio-jet.vercel.app/). FORGE leads (owner preference); otherwise gallery order.
 *
 * Every `url` was taken from the gallery's own card hrefs and verified on
 * 2026-11-29: each returned HTTP 200 and the expected page <title>.
 * `image` is the first screen of each live concept; `preview` is a full-page capture.
 */
export type WorkLayout = "feature" | "left" | "right" | "pair";

export interface WorkItem {
  number: string;
  name: string;
  category: string;
  description: string;
  url: string;
  tags: string[];
  /** first screen, shown instantly while the full preview loads */
  image: string;
  /** full-page capture that auto-scrolls inside the card */
  preview: string;
  accent: string;
  layout: WorkLayout;
}

const BASE = "https://showcase-studio-jet.vercel.app";

export const work: WorkItem[] = [
  {
    number: "01",
    name: "FORGE",
    category: "Fitness Website",
    description:
      "Athletic club site with programs, coaches, memberships and an unapologetically bold visual voice.",
    url: `${BASE}/07-fitness-brand/index.html`,
    tags: ["Brand", "Memberships", "GSAP"],
    image: "/work/07-fitness-brand-poster.webp",
    preview: "/work/07-fitness-brand-full.webp",
    accent: "#ff5a36",
    layout: "right",
  },
  {
    number: "02",
    name: "OFFCOURT",
    category: "Sneaker Store",
    description:
      "High-end sneaker boutique with drop energy: quick view, a working cart drawer and product storytelling built for hype.",
    url: `${BASE}/02-sneaker-store/index.html`,
    tags: ["E-commerce", "Cart", "JavaScript", "GSAP"],
    image: "/work/02-sneaker-store-poster.webp",
    preview: "/work/02-sneaker-store-full.webp",
    accent: "#d7ff3a",
    layout: "right",
  },
  {
    number: "03",
    name: "Maison Aurèle",
    category: "Fashion Brand",
    description:
      "Editorial fashion campaign site with oversized type, lookbook grids and a quiet, luxurious rhythm.",
    url: `${BASE}/03-fashion-brand/index.html`,
    tags: ["Editorial", "Lookbook", "CSS", "GSAP"],
    image: "/work/03-fashion-brand-poster.webp",
    preview: "/work/03-fashion-brand-full.webp",
    accent: "#e8d5b5",
    layout: "left",
  },
  {
    number: "04",
    name: "Halden",
    category: "Fintech Dashboard",
    description:
      "Personal banking analytics: balances, cards and spending charts designed to make money feel clear.",
    url: `${BASE}/04-fintech-dashboard/index.html`,
    tags: ["Fintech", "Charts", "JavaScript"],
    image: "/work/04-fintech-dashboard-poster.webp",
    preview: "/work/04-fintech-dashboard-full.webp",
    accent: "#4fe3b0",
    layout: "pair",
  },
  {
    number: "05",
    name: "Axiom",
    category: "AI SaaS Landing Page",
    description:
      "Futuristic AI product site with gradient type, workflow storytelling and pricing that sells the product.",
    url: `${BASE}/05-ai-saas-landing/index.html`,
    tags: ["AI", "Landing", "GSAP"],
    image: "/work/05-ai-saas-landing-poster.webp",
    preview: "/work/05-ai-saas-landing-full.webp",
    accent: "#7cc4ff",
    layout: "pair",
  },
  {
    number: "06",
    name: "Ardmore Estates",
    category: "Real Estate Website",
    description:
      "Luxury property discovery with search, filters and detail modals for homes of rare character.",
    url: `${BASE}/06-real-estate/index.html`,
    tags: ["Search", "Filters", "Modals", "JavaScript"],
    image: "/work/06-real-estate-poster.webp",
    preview: "/work/06-real-estate-full.webp",
    accent: "#d9b27c",
    layout: "feature",
  },
  {
    number: "07",
    name: "Meridian",
    category: "SaaS Dashboard",
    description:
      "A dark revenue-intelligence workspace: KPI tiles, revenue analytics, plan breakdowns and live team activity in one calm command center.",
    url: `${BASE}/01-saas-dashboard/index.html`,
    tags: ["Dashboard", "Data viz", "JavaScript", "GSAP"],
    image: "/work/01-saas-dashboard-poster.webp",
    preview: "/work/01-saas-dashboard-full.webp",
    accent: "#8b7cff",
    layout: "feature",
  },
  {
    number: "08",
    name: "Aurelia",
    category: "Skincare Store",
    description:
      "Minimal luxury beauty storefront: rituals, ingredient stories and a cart that feels as considered as the product.",
    url: `${BASE}/08-skincare-store/index.html`,
    tags: ["E-commerce", "Cart", "CSS", "GSAP"],
    image: "/work/08-skincare-store-poster.webp",
    preview: "/work/08-skincare-store-full.webp",
    accent: "#f0c9b0",
    layout: "left",
  },
];
