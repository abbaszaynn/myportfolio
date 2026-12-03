# ZIRCON: Zain Abbas, AI engineer & full-stack developer

**Live:** [abbaszayn.vercel.app](https://abbaszayn.vercel.app) ·
[GitHub](https://github.com/abbaszaynn) ·
[LinkedIn](https://linkedin.com/in/zain-abbas1)

My personal portfolio. It shows the systems I've built, from multilingual hate-speech detection to mining-group
operations platforms, along with my services, tech stack, certifications and the photography I do on the side
in Gilgit-Baltistan.

| Landing | Works |
|---|---|
| ![Landing page with the ZIRCON wordmark and image trail](docs/screenshots/hero.jpg) | ![Works section with frosted project folders](docs/screenshots/works.jpg) |
| **Tech stack** | **Photography gallery** |
| ![Tech stack grid with floating icon background](docs/screenshots/tech-stack.jpg) | ![Photography gallery page](docs/screenshots/gallery.jpg) |

A screen recording of the site is in [`z_portfolio_demo.webm`](z_portfolio_demo.webm).

## What's on the site

- **Landing**: the ZIRCON wordmark over a trail of photographs, with links to Works, Passion, About and Connect.
- **Services**: AI & machine learning, full-stack web, AI automation, data science, APIs and system integration.
- **Skills and tech stack**: grouped stack grid (frontend, backend, data, AI/ML, AI tooling, cloud/DevOps) over an
  animated floating-icon background, plus a 3D icon cloud.
- **Works**: each project opens as a frosted "folder" lookbook with real screenshots. Featured projects:

  | Project | What it is |
  |---|---|
  | MUST multilingual hate-speech detection | XLM-RoBERTa classifier and analyst dashboard ([IEEE Access paper](https://doi.org/10.1109/ACCESS.2025.3629527)) |
  | GBMINES | Corporate and investor website for a Gilgit-Baltistan mining group ([gbmines.com](https://gbmines.com)) |
  | Durr & Zircon mining automation | Internal operations platform: OCR letter intake, deadlines, investor CRM |
  | Consortium expenditure & accountability | Per-company ledger and balances for the consortium's directors |
  | TheNest camp management | Web and mobile camp management: scheduling, meal tracking and activities |
  | Mine Explorer: The Game of Stones | Illustrated mine-exploration site with AI insights from geological reports and an investor chatbot |
  | GB Legals: Advocate Zubair | Website for an advocate of the Gilgit-Baltistan Chief Court, with online consultation |
  | Ushar | Dry-fruit store with cash-on-delivery checkout ([live](https://ushaar-beta.vercel.app)) |

- **Photography**: a section on the home page and a full-screen gallery at `/gallery`.
- **Certifications** with verification links, an **About** page, and a **Contact** page whose form posts to
  Web3Forms.

## Tech stack

Next.js 14 (App Router, static export) · React 18 · TypeScript · Tailwind CSS · Framer Motion · Three.js /
React Three Fiber · Lenis smooth scrolling · tsParticles · shadcn/ui (Radix) · react-icon-cloud · next-themes ·
Sharp (image compression) · Vercel (hosting, analytics)

Fonts (Cormorant Garamond, Oswald, Space Grotesk) are bundled in `app/fonts`, so builds never fetch Google Fonts.

## Project structure

```
app/                     routes: home, about, contact, gallery; layout, global styles, fonts
components/              page sections (hero, services, skills, tech stack, works, photography, certifications, footer)
components/ui/           UI building blocks (frosted folder lookbook, floating navbar, 3D logo, images slider, ...)
components/magicui/      icon cloud and gauge
data/index.tsx           all site content: nav, services, works, certifications
scripts/                 image compression with Sharp (max 1200 px, JPEG q75, blur placeholders)
public/                  images, including optimised portfolio photos
docs/screenshots/        images used in this README
```

To add or edit a project, change the `works` array in `data/index.tsx`. Folder images live in
`public/images/works/folders/`.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

After adding photos to `public/portfolio/`, run `node scripts/compress-images.mjs` to write optimised copies and blur
placeholders to `public/portfolio-optimized/`.

## Deploy

Vercel builds and serves the site from `main`. Because `next.config.mjs` uses `output: 'export'`, the `out/` folder
can also be hosted on any static host.

## Contact

Reach me through the
[contact page](https://abbaszayn.vercel.app/contact) or [LinkedIn](https://linkedin.com/in/zain-abbas1).
