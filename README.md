# lukeplant.com

Portfolio site for Luke Plant — product designer specializing in performance hardware for water and action sports.

Built with Astro to demonstrate technical judgment alongside design work. The repo is intentionally public; the build is part of the portfolio.

## Stack

- **[Astro](https://astro.build)** — content-first, zero JS by default
- **React** — islands only, where interactivity earns the cost
- **Tailwind CSS** — utility-first styling
- **MDX** — case studies with optional embedded components
- **Astro content collections** — typed, build-time-validated case study schema

## Development

```sh
npm install
npm run dev      # localhost:4321
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  content/       # MDX case studies
  pages/         # Home, Work, About, Contact, Colophon
  components/    # Shared UI components
  layouts/       # Page layouts
public/          # Static assets
docs/
  PRODUCT.md     # Product spec — goals, IA, scope, decisions
```

## Content model

Case studies live in `src/content/` as MDX files. Each requires: title, client, year, role, duration, tags, hero image, one-sentence summary, and narrative sections (problem, constraints, process, key decisions, outcome, reflection).

See [`docs/PRODUCT.md`](docs/PRODUCT.md) for the full spec.
