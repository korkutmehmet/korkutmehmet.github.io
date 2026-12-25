# Mehmet Korkut — personal site

Blog, projects, résumé and a multisport training dashboard, live at
<https://korkutmehmet.github.io>. Built with [Astro](https://astro.build) on the
[Astro Sidey](https://github.com/odhyp/astro-sidey) theme by Odhy Pradhana
(MIT, see `LICENSE`).

## Run it locally

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev        # http://localhost:4321
```

`npm run build` writes the static site to `dist/`; `npm run preview` serves it.

## Where things live

| What                         | File                                |
| ---------------------------- | ----------------------------------- |
| Name, nav, contact links     | `sidey.config.ts`                   |
| Home page                    | `src/pages/index.astro`             |
| Résumé                       | `src/pages/resume.astro`            |
| Blog posts                   | `src/content/blog/*.md(x)`          |
| Projects                     | `src/content/projects/*.md(x)`      |
| Multisport dashboard         | `src/pages/multisport/index.astro`  |
| Flood-It! charts             | `src/components/FlooditChart.astro` |
| Colours, fonts               | `src/styles/global.css`             |

`npm run new` creates a new blog post with front matter (`title`,
`description`, `date`, `tags`, `draft`). Projects use the same fields plus
optional `repoUrl`, `demoUrl` and `demoLabel`.

### Refreshing the training data

Export your activities from Strava, save the CSV as
`data-source/activities.csv` (git-ignored), then run `npm run build:data`.

## Deploying

Pushes to `main` deploy to GitHub Pages via `.github/workflows/deploy.yml`
(repository Settings → Pages → Source: GitHub Actions).
