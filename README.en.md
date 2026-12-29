<p align="center">
  <a href="./README.md">Español</a> · <strong>English</strong>
</p>

# Bryan Espinoza | Web Portfolio

[![Deploy](https://github.com/14BryanEspinoza/portfolio-web/actions/workflows/deploy.yml/badge.svg)](https://github.com/14BryanEspinoza/portfolio-web/actions/workflows/deploy.yml)
[![CI](https://github.com/14BryanEspinoza/portfolio-web/actions/workflows/ci.yml/badge.svg)](https://github.com/14BryanEspinoza/portfolio-web/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Personal portfolio of **Bryan Espinoza**, frontend developer. It presents web projects, professional profile, technologies, background, and contact channels in a static, responsive, and accessible experience.

![Portfolio preview](public/og-image.png)

---

## Demo

**Published site:** <https://14bryanespinoza.is-a.dev/>

---

## Quick Start

### Requirements

- **Node.js:** `^22.22.3 || ^24.16.0 || >=26.3.0`.
- **pnpm:** `11.21.0` (version declared in `package.json`).

### Installation and development

```bash
pnpm install
pnpm dev
```

Astro's local development server will normally be available at <http://localhost:4321/>.

### Checks and build

```bash
pnpm check         # Astro and TypeScript check
pnpm lint          # ESLint
pnpm format:check  # Check formatting with Prettier
pnpm build         # Generate the static site in dist/
pnpm preview       # Preview the production build
```

To apply automatic lint or formatting fixes:

```bash
pnpm lint:fix
pnpm format
```

`pnpm preview` serves the existing build; run `pnpm build` before using it.

---

## Site sections

The main page (`/`) organizes the portfolio into these sections:

| Section    | Content                                                                                                                                                                                                                                                  |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home       | Bryan's introduction, frontend specialty, call-to-action links, portrait, and animated text.                                                                                                                                                             |
| Projects   | Thirteen projects sorted by their `order` field, with image, description, technologies, and links to demo and source code. Includes client-side technology filters (All, Full-Stack, React, Astro); without JavaScript, all thirteen projects are shown. |
| About me   | Motivation, goals, and personal/professional information.                                                                                                                                                                                                |
| Stack      | Technologies and tools grouped into Frontend, Tools, Backend, Database, Quality, and AI, with proficiency level indicated.                                                                                                                               |
| Background | Education and experience since 2020, with a link to the Mentors International certificate.                                                                                                                                                               |
| Contact    | Email, WhatsApp, social media, and message form.                                                                                                                                                                                                         |

Navigation includes anchors to the sections and a link to download the CV (`public/bryan-espinoza-cv.pdf`). The Mentors International certificate (`public/mentors.pdf`) is also available.

### Featured projects

| Project                    | Description                                                                                                                                              | Technologies / topics                              | Demo                                                                                                                                   |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Academic Management System | Full-stack academic management system: authentication, students, grades, reports with charts, and CSV export using React 19, Express 5, and SQLite.      | React, TypeScript, Express, SQLite, Full-Stack     | [View demo](https://note-management-system-tawny.vercel.app) · [Repository](https://github.com/14BryanEspinoza/note-management-system) |
| FakeStore                  | Practice online store with catalog, search, filters, persistent cart, and editable profile built with React 19, React Router 7, and Zod.                 | React, TypeScript, Tailwind CSS, Zod               | [View demo](https://fakestore-two-ashy.vercel.app) · [Repository](https://github.com/14BryanEspinoza/fake-store)                       |
| TranslateApp               | Translator with 15 languages, language swap, copy, read-aloud, and recent history using React 19, Zod, and the MyMemory API.                             | React, TypeScript, Tailwind CSS, Zod               | [View demo](https://translate-app-two-ochre.vercel.app/) · [Repository](https://github.com/14BryanEspinoza/translate-app)              |
| Space Tourism              | Space tourism site with four static routes, art-directed backgrounds, and accessible tabs with URL state, built with Astro 7 and Zod.                    | Astro, Tailwind CSS, TypeScript, Zod               | [View demo](https://14bryanespinoza.github.io/space-tourism/) · [Repository](https://github.com/14BryanEspinoza/space-tourism)         |
| Rest Countries             | Explorer for all 250 countries with accent-insensitive search, region filter, configurable sorting, and a static page per country with light/dark theme. | Astro, Tailwind CSS, TypeScript, Zod               | [View demo](https://14bryanespinoza.github.io/rest-countries/) · [Repository](https://github.com/14BryanEspinoza/rest-countries)       |
| GitHub Profile             | GitHub profile explorer with debounced search, profile, public repositories, typed errors, and validation with Zod.                                      | React, TypeScript, Tailwind CSS, Zod               | [View demo](https://github-profile-nine-pink.vercel.app) · [Repository](https://github.com/14BryanEspinoza/github-profile)             |
| Games App                  | Minigame arcade with Rock, Paper, Scissors, Lizard, and Spock, Hangman, and Maze, daily challenge, and Zod-validated scores.                             | React, TypeScript, Tailwind CSS, Zod               | [View demo](https://games-app-14be.vercel.app/) · [Repository](https://github.com/14BryanEspinoza/games-app)                           |
| Dashboard App              | Inventory and sales dashboard with KPIs, revenue charts, orders with undo, customers, and Zod-validated CSV/JSON backups.                                | React, TypeScript, Tailwind CSS, Chart.js          | [View demo](https://dashboard-app-eight-blond.vercel.app/) · [Repository](https://github.com/14BryanEspinoza/dashboard-app)            |
| Todo App                   | Task manager with filters, accent-insensitive search, priorities, due dates, light/dark theme, and Zod-validated JSON backups.                           | React, TypeScript, Tailwind CSS, Zod               | [View demo](https://todo-app-seven-mu-97.vercel.app/) · [Repository](https://github.com/14BryanEspinoza/todo-app)                      |
| Nica Page                  | Nicaragua travel guide with five content sections modeled through Content Collections and TypeScript.                                                    | Astro, Tailwind CSS, TypeScript, Collections       | [View demo](https://14bryanespinoza.github.io/nica-page/) · [Repository](https://github.com/14bryanespinoza/nica-page/)                |
| Deli Hots                  | Restaurant landing page and ordering, catalog from a REST API, carousel, and Astro islands.                                                              | Astro, Tailwind CSS, TypeScript, API REST, Islands | [View demo](https://14bryanespinoza.github.io/deli-hots/) · [Repository](https://github.com/14bryanespinoza/deli-hots/)                |
| Podia                      | Recreation of a challenge focused on performance, AVIF/WebP images, and no external fonts.                                                               | Astro, Tailwind CSS, TypeScript                    | [View demo](https://14bryanespinoza.github.io/podia/) · [Repository](https://github.com/14bryanespinoza/podia/)                        |
| Ableton                    | Responsive recreation of a Frontend Practice challenge, with optimized assets and fonts.                                                                 | Astro, Tailwind CSS, TypeScript                    | [View demo](https://14bryanespinoza.github.io/ableton/) · [Repository](https://github.com/14bryanespinoza/ableton/)                    |

Each project's data lives in `src/content/projects/` and is sorted numerically. Each entry defines title, description, image, alt text, topics, demo, and repository.

---

## Technologies

### Application

- **Astro 7** to generate static pages (SSG), compose layouts, and manage content.
- **TypeScript** with Astro's strict configuration.
- **Tailwind CSS 4** integrated through `@tailwindcss/vite`, with CSS-first design tokens.
- **Vite** as the development and build tool, integrated through Astro.
- **astro-icon**, with the Lucide and Simple Icons sets.
- **Sharp** as Astro's image service.
- **@astrojs/sitemap** to generate the site sitemap.

### Development tools

- ESLint 10 with plugins for Astro and Tailwind CSS.
- Prettier 3 with plugins for Astro and Tailwind CSS.
- Husky to set up Git hooks; `lint-staged` is available as a dependency.
- pnpm as the package manager.

Full versions and dependency ranges are kept in `package.json` and `pnpm-lock.yaml`.

### Stack shown in the portfolio

The proficiency levels in this list are those displayed in the site's UI.

| Area     | Technologies and displayed level                                                                                                                                                 |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frontend | HTML5 (Advanced), CSS3 (Advanced), JavaScript (Intermediate), TypeScript (Advanced), Tailwind CSS (Intermediate), Astro (Intermediate), React (Intermediate), Zod (Intermediate) |
| Tools    | Git (Intermediate), GitHub (Intermediate), pnpm (Intermediate), Vite (Intermediate), GitHub Actions (Intermediate), Vercel (Intermediate), Railway (Beginner), Docker (Beginner) |
| Backend  | Node.js (Intermediate), Express (Intermediate), Sequelize (Beginner)                                                                                                             |
| Database | PostgreSQL (Beginner), SQLite (Intermediate)                                                                                                                                     |
| Quality  | ESLint (Intermediate), Prettier (Intermediate), Vitest (Intermediate), Testing Library (Intermediate), Playwright (Beginner)                                                     |
| AI       | Antigravity (Intermediate), OpenCode (Intermediate), Warp Terminal (Intermediate)                                                                                                |

---

## Features and quality

- **Typed content:** the `projects` collection reads Markdown/MDX files with `glob` and validates frontmatter through Zod. `order`, `title`, `description`, `image`, `imageAlt`, `topic`, and `demo`/`repo` links with valid URL format are required.
- **Optimized images:** content assets are processed with `astro:assets` and Sharp. The cover uses `<Picture />` with AVIF and WebP formats; AVIF, WebP, JPEG, and PNG settings are declared in the Astro configuration.
- **SEO:** title, description, keywords, canonical, Open Graph, Twitter card, favicon, and author metadata. Includes JSON-LD `Person`, sitemap, and `robots.txt`.
- **Responsive design:** mobile and desktop navigation, sections and cards adapted to different screen widths.
- **Accessibility:** document language set to Spanish, skip-to-content link, mobile navigation with button and ARIA attributes, labels and alt texts, announced form states, visible focus, and respect for `prefers-reduced-motion`.
- **Enhanced navigation:** smooth scrolling to sections and browser View Transitions support when available, with a fallback for reduced motion.
- **Form:** native browser validation and submission via [FormSubmit](https://formsubmit.co/) to the contact email. This service is external; the project does not implement its own backend to receive messages.
- **Contact:** email `14bryespinoza@gmail.com`, WhatsApp `+505 82693769`, LinkedIn, GitHub, Facebook, and X.

---

## Project structure

```text
.
├── public/
│   ├── bryan-espinoza-cv.pdf
│   ├── favicon.png
│   ├── mentors.pdf
│   ├── og-image.png
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── Bryan.webp
│   │   └── images of the thirteen projects
│   ├── components/
│   │   ├── Badged.astro
│   │   ├── BadgedCard.astro
│   │   ├── BadgedTech.astro
│   │   ├── Button.astro
│   │   ├── Card.astro
│   │   ├── ContainerTech.astro
│   │   ├── ContainerText.astro
│   │   ├── CTA.astro
│   │   ├── Goals.astro
│   │   ├── Info.astro
│   │   ├── Input.astro
│   │   ├── JsonLd.astro
│   │   ├── Link.astro
│   │   ├── Motivation.astro
│   │   ├── Section.astro
│   │   ├── TitleTech.astro
│   │   └── Typewriter.astro
│   ├── content/projects/     # Project Markdown entries
│   ├── data/                 # Links, stack, and background
│   ├── layouts/              # Global layout and page sections
│   ├── metadata/             # SEO and Open Graph metadata
│   ├── pages/index.astro     # Main page
│   ├── styles/global.css     # Tailwind, tokens, and global styles
│   └── content.config.ts     # Projects collection and schema
├── astro.config.mjs
├── eslint.config.mjs
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

The TypeScript aliases defined in `tsconfig.json` are `@assets/*`, `@components/*`, `@data/*`, `@layouts/*`, and `@metadata/*`.

---

## Site configuration

The central configuration is in `astro.config.mjs`:

- Canonical site URL: `https://14bryanespinoza.is-a.dev/`.
- Integrations: `astro-icon` and `@astrojs/sitemap`.
- Tailwind CSS 4 connected to Vite.
- Build assets under `assets/`.
- Sharp configured for AVIF, WebP, JPEG, and PNG.

Internal routes and public assets are built using `import.meta.env.BASE_URL` to respect the base path configured in Astro. The `public/robots.txt` file allows crawling and declares `https://14bryanespinoza.is-a.dev/sitemap-index.xml`.

---

## Contact

- **Email:** [14bryespinoza@gmail.com](mailto:14bryespinoza@gmail.com)
- **LinkedIn:** [14bryanespinoza](https://www.linkedin.com/in/14bryanespinoza)
- **GitHub:** [14bryanespinoza](https://github.com/14bryanespinoza)
- **Facebook:** [14bryanespinoza](https://www.facebook.com/14bryanespinoza)
- **X:** [@14bryanespinoza](https://twitter.com/14bryanespinoza)

---

## License

This project is distributed under the **MIT** license. See the [LICENSE](LICENSE) file for the full text.
