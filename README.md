# Mehmet Korkut — personal site

Blog, projects, résumé, and a multisport training dashboard. Built with
[Astro](https://astro.build) on the
[Astro Sphere](https://github.com/markhorn-dev/astro-sphere) theme by Mark Horn
(MIT, see `LICENSE`), upgraded to Astro 7 and Tailwind CSS 4.

## Run it locally

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev        # http://localhost:4321
```

`npm run build` type-checks and writes the static site to `dist/`;
`npm run preview` serves that build.

## Where things live

| What                               | File                                    |
| ---------------------------------- | --------------------------------------- |
| Name, nav, page titles, socials    | `src/consts.ts`                         |
| Home page (intro, tools, sections) | `src/pages/index.astro`                 |
| Résumé roles                       | `src/content/work/*.md`                 |
| Résumé education and skills        | `src/pages/resume/index.astro`          |
| Projects                           | `src/content/projects/<slug>/index.md`  |
| Blog posts                         | `src/content/blog/<slug>/index.md`      |
| Multisport dashboard               | `src/pages/multisport/index.astro`      |
| Styles, chart colours              | `src/styles/global.css`, `tailwind.config.mjs` |
| Logo / favicon                     | `public/brand.svg`, `public/favicon.svg` |

A new post is a folder in `src/content/blog/` with an `index.md` whose front
matter has `title`, `summary`, `date`, `tags` and optionally `draft: true`.
Projects use the same fields plus optional `demoUrl`, `demoLabel` and `repoUrl`.

### Refreshing the training data

Export your activities from Strava, save the CSV as
`data-source/activities.csv` (git-ignored), then run `npm run build:data`.
This rewrites `src/data/activities-summary.json` with aggregates only.

## Deploying to GitHub Pages

1. Push this folder to your `<username>.github.io` repository.
2. In the repository: **Settings → Pages → Source → GitHub Actions**.
3. Every push to `main` or `master` builds and deploys
   (`.github/workflows/deploy.yml`).

The theme's links are root-relative (`/blog`, `/projects`), so it is meant to
live at the root of a domain rather than under a `/repo/` sub-path.
