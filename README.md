# Achintha Imesh Garage Portfolio

Next.js (App Router) + Tailwind v4 + Framer Motion + React Three Fiber.
Hanwella, Colombo District, Sri Lanka.

## Run
```
npm install
npm run dev
```
Open http://localhost:3000

## Files
- `app/page.tsx`: all sections (loader, hero, about, services, experience, toolbox, process, certificates, projects, reviews, contact)
- `components/CarScene.tsx`: 3D car, 360° view, bonnet and engine
- `app/globals.css`, `app/layout.tsx`: base styles and page title

## Replace the placeholders (top and bottom of `app/page.tsx`)
- `PHONE`: his WhatsApp number, digits only with 94 (e.g. 94771234567)
- `JOBS`, `CERTS`, `PROJECTS`, `REVIEWS`: real history, certificates, projects, customer reviews
- Gauge numbers in `About`: real figures
- Opening hours in the footer
- Project photos: save in `public/projects/` and set `img: "/projects/name.jpg"`

## Colours
Gold `#d4a84f`, platinum `#c9d3dd`, black `#08090b`. Constants `GOLD` and `ICE` at the top of `page.tsx`.
