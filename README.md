# Hariharan V — Frontend Developer Portfolio

A world-class animated personal portfolio for **Hariharan V**, Frontend Developer
(React.js · TypeScript · Redux Toolkit), built as a complete production-ready
single-page application with five in-depth project case studies.

The design is a premium dark editorial theme — Space Grotesk display type,
Inter body copy, JetBrains Mono details — with a fully supported light theme,
purposeful motion and WCAG-aware interaction design.

---

## ✨ Features

- **12 homepage sections** — Hero, Highlights, About, Experience, Projects,
  Skills, Development Process, Hackathon, Education, Contact, plus navigation
  and footer.
- **5 dedicated case studies** — SecurePulse AI (flagship), Budgie 3.0, Convex,
  Tixie and Pondicherry Hunt, each with overview, problem & solution, key
  features, technology stack, architecture diagram, contributions, engineering
  notes, and previous/next navigation.
- **Dual theme** — dark-first palette with a tuned light theme, persisted in
  `localStorage` (`hv-theme`) with OS-preference fallback and no flash on load.
- **Motion with restraint** — Motion (Framer Motion) for reveals and micro
  interactions, GSAP ScrollTrigger for the "How I Work" connector animation,
  and a global `prefers-reduced-motion` path that disables non-essential
  movement everywhere.
- **Working contact form** — React Hook Form + Zod validation with real-time
  feedback and a pre-filled `mailto:` handoff. No fake success state: the site
  never claims to store or send anything it doesn't.
- **Résumé-aware downloads** — the résumé button probes
  `/resume/Hariharan_V_Resume.pdf` on load and stays gracefully disabled until
  the real PDF is supplied (see `public/resume/README.md`).
- **SEO ready** — canonical URL, Open Graph and Twitter cards with a rendered
  1200×630 PNG, Person JSON-LD, `robots.txt`, `sitemap.xml` and an HV favicon.
- **Accessible** — skip link, labelled landmarks, focus-visible styles,
  ARIA-invalid form states, screen-reader alternatives for animated counters
  and diagrams, and reduced-motion support.

## 🧱 Tech Stack

| Layer      | Choice                                                       |
| ---------- | ------------------------------------------------------------ |
| Framework  | React 19 + TypeScript (strict)                               |
| Build      | Vite 8                                                       |
| Styling    | Tailwind CSS 4 (CSS-first `@theme` tokens)                   |
| Motion     | Motion (Framer Motion) + GSAP ScrollTrigger (lazy-loaded)    |
| Routing    | React Router 7 (lazy case-study routes)                      |
| Forms      | React Hook Form + Zod + `@hookform/resolvers`                |
| Icons      | Lucide React (+ hand-drawn brand icons)                      |
| Typography | @fontsource-variable (Space Grotesk, Inter, JetBrains Mono)  |

## 🚀 Getting Started

Requires **Node.js 20.19+** (or 22.12+).

```bash
npm install
npm run dev        # local dev server
npm run build      # type-checked production build → dist/
npm run preview    # serve the production build locally
npm run lint       # ESLint
npm run typecheck  # tsc strict type-check
```

## 📁 Structure

```text
public/
  favicon.svg            # HV monogram
  images/og-image.png    # rendered social card (SVG source kept alongside)
  resume/                # drop Hariharan_V_Resume.pdf here
  robots.txt · sitemap.xml · _redirects
src/
  components/            # common UI, animations, navigation, hero, forms, projects
  data/                  # typed content: personal, projects, experience, skills, …
  hooks/                 # media queries, active section, resume availability, meta
  layouts/               # RootLayout (nav, footer, route transitions)
  pages/                 # Home, ProjectDetails, NotFound
  providers/             # ThemeProvider
  sections/              # the 12 homepage sections
  styles/index.css       # design tokens, utilities, reduced-motion rules
  utils/                 # cn, scrollToSection, site metadata helpers
```

## 🎨 Customization

- **Site URL** — set `VITE_SITE_URL` (e.g. in `.env`) and replace the
  `https://your-domain.com` placeholder in `index.html`, `robots.txt` and
  `sitemap.xml` with the production domain.
- **Résumé** — add `public/resume/Hariharan_V_Resume.pdf`; buttons enable
  automatically.
- **Content** — everything user-facing lives in `src/data/*` (typed) so copy can
  be edited without touching components.
- **Design tokens** — palette, fonts and radii are defined once in
  `src/styles/index.css` under `@theme`.

## 🖼️ Preview Disclaimer

All application previews rendered inside the case studies are **generated,
illustrative mockups** and are labelled as such in the UI. They represent the
products' interfaces and flows; they are not screenshots of private, employer
or client systems. No fabricated metrics, awards or rankings are claimed —
the hackathon section explicitly frames the event participation without
award claims.

## ☁️ Deployment

The build output in `dist/` is fully static. Any static host works:

- **Vercel / Netlify / Cloudflare Pages** — framework preset "Vite"; the
  included `public/_redirects` provides the SPA fallback on Netlify-style
  hosts. On Vercel, add a rewrite of `/(.*)` → `/index.html`.
- **GitHub Pages** — mirror `dist/index.html` to `dist/404.html` after build
  (or use an action) so deep links to `/projects/*` resolve.

After deploying, update the domain placeholders listed under *Customization*
and re-submit the sitemap in Google Search Console.

## 📬 Contact

- **Email** — harihari3268@gmail.com
- **Phone** — +91 70925 62295
- **LinkedIn** — [in/hariharan-v-79677a1b1](https://www.linkedin.com/in/hariharan-v-79677a1b1)
- **Location** — Cuddalore, Tamil Nadu, India

---

Designed & developed by Hariharan V. Built with React, TypeScript and a passion
for creating meaningful digital experiences.
