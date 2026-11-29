export const site = {
  name: "Muhammad Ali Shibli",
  short: "MAS",
  role: "Full-Stack Developer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.alishibli.site",
  location: "Rawalpindi, Pakistan",
  timezone: "Asia/Karachi",
  email: "alimirza0006@gmail.com",
  whatsappDisplay: "+92 317 5858934",
  whatsapp: "https://wa.me/923175858934",
  linkedin: "https://www.linkedin.com/in/muhammad-ali-shibli-790919198/",
  github: "https://github.com/Ali139456",
  githubHandle: "Ali139456",
  description:
    "Muhammad Ali Shibli is a Full-Stack Developer building modern websites, SaaS platforms, dashboards and e-commerce experiences with Next.js, the MERN stack, Shopify and WIX Studio.",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type Experience = {
  role: string;
  company: string;
  period: string;
  start: string;
  current?: boolean;
  summary: string;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "Full-Stack Developer",
    company: "Digitalis Global",
    period: "Dec 2025 — Present",
    start: "2025",
    current: true,
    summary:
      "Building and maintaining production web applications for international clients, from data layer to the last pixel.",
    points: [
      "Full-stack web application development",
      "Next.js and MERN development",
      "Shopify and WIX customization",
      "REST API and third-party integrations",
      "Payment gateway integrations",
      "Responsive UI/UX development",
      "Performance and secure coding practices",
    ],
    tags: ["Next.js", "MERN", "Shopify", "WIX", "REST", "Payments"],
  },
  {
    role: "Research Officer (Frontend & OSINT)",
    company: "Private firm",
    period: "Jan 2024 — Sep 2025",
    start: "2024",
    summary:
      "Frontend engineering alongside open-source intelligence work: interfaces built with a security-first mindset.",
    points: [
      "Responsive frontend development",
      "OSINT research",
      "Digital footprint analysis",
      "Data verification",
      "Secure web application practices",
    ],
    tags: ["React", "Frontend", "OSINT", "Security"],
  },
];

export type StackGroup = { id: string; label: string; note: string; items: string[] };

export const stack: StackGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    note: "Interfaces that feel instant",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    note: "APIs and services",
    items: ["Node.js", "Express", "REST APIs", "FastAPI", "Django"],
  },
  {
    id: "database",
    label: "Database",
    note: "Data you can trust",
    items: ["MongoDB", "PostgreSQL", "Supabase"],
  },
  {
    id: "commerce",
    label: "Commerce",
    note: "Storefronts that sell",
    items: ["Shopify", "WIX Studio"],
  },
  {
    id: "tools",
    label: "Tools & Deploy",
    note: "Ship with confidence",
    items: ["Git", "GitHub", "Docker", "Vercel", "Postman", "Cursor"],
  },
  {
    id: "ai",
    label: "AI & Automation",
    note: "Intelligence, built in",
    items: ["OpenAI APIs", "LLM integrations", "AI-assisted development"],
  },
];

export const services = [
  {
    title: "Full-Stack Web Development",
    body: "End-to-end products with Next.js and the MERN stack: data models, secure APIs, auth and a fast, polished front end.",
    tags: ["Next.js", "MERN", "TypeScript"],
  },
  {
    title: "SaaS & ERP Applications",
    body: "Dashboards, role-based workspaces and operational tools that turn complex workflows into calm, usable software.",
    tags: ["Dashboards", "Roles", "Postgres"],
  },
  {
    title: "Shopify E-commerce",
    body: "Theme customization, sections, apps and checkout tuning for brand-forward stores that convert on every device.",
    tags: ["Liquid", "Themes", "Payments"],
  },
  {
    title: "WIX Studio Development",
    body: "Custom WIX Studio builds with responsive layouts, CMS-driven content and integrations that go beyond the template.",
    tags: ["WIX Studio", "CMS", "Responsive"],
  },
  {
    title: "API Development & Integrations",
    body: "REST APIs, payment gateways and third-party services wired together with validation, docs and sensible defaults.",
    tags: ["REST", "Webhooks", "Gateways"],
  },
  {
    title: "AI-Powered Web Applications",
    body: "LLM features that earn their place: assistants, document workflows and automation built on OpenAI APIs.",
    tags: ["OpenAI", "LLMs", "Automation"],
  },
];
