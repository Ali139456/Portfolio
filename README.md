# Muhammad Ali Shibli — Portfolio

Dark, motion-led portfolio built with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4,
GSAP + ScrollTrigger, Framer Motion and React Three Fiber.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Environment

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and robots (defaults to `https://www.alishibli.site`) |
| `RESEND_API_KEY` | Resend key used by `app/api/contact/route.ts` |
| `RESEND_FROM` | Verified sender, e.g. `Portfolio <contact@alishibli.site>` |
| `CONTACT_TO_EMAIL` | Inbox that receives contact-form submissions |

## Where content lives

- `data/work.ts` — the eight Showcase Studio concepts (URLs verified against the live gallery).
- `data/clients.ts` — real client products.
- `data/site.ts` — contact details, experience, tech stack and services.
- `public/work/` — screenshots of each concept; `public/projects/` — client screenshots.

## Structure

```
app/            layout, page, contact API, sitemap, robots, OG image, icon
components/
  chrome/       navbar, preloader, cursor, back-to-top, footer
  hero/         hero, Three.js scene, static fallback
  work/         Selected Work showcase
  clients/      Real Products list with cursor preview
  about/ experience/ stack/ services/ contact/
  ui/           SplitText, ScrubText, Reveal, Magnetic, Button, SectionHead
lib/motion.ts   GSAP registration, media-query hooks, page-load gate
```

The 3D scene loads only on desktop with WebGL and no reduced-motion preference; everyone else
gets a lightweight SVG composition. All GSAP effects are wrapped in
`prefers-reduced-motion: no-preference` media queries.
