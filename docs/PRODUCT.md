# PRODUCT.md

**Luke Plant — Portfolio Site**
_Last updated: April 2026_

---

## What this is

A portfolio site for Luke Plant, a product designer specializing in performance hardware for water and action sports — wakeboards, hydrofoils, and the gear around them. The site replaces the existing Squarespace site at lukeplant.com and is built custom to demonstrate technical judgment alongside design work.

## Audiences

The site serves two primary audiences. Both want to see shipped work, clear thinking, and evidence of fit — the framing differs slightly, but the content does not.

**Hiring managers** at design studios and in-house product teams. They are skimming for credentialed work, process depth, and signals of how Luke thinks. They will spend 30 seconds on the homepage and either leave or go deep on one case study.

**Freelance and contract clients** evaluating Luke for project work. They are looking for relevant past projects in their domain and a clear, low-friction path to start a conversation.

A secondary audience is technical evaluators — design engineers, design-leaning developers, and anyone who reads the build itself as part of the portfolio. The site should reward their attention without being built for them.

## Goals

1. Generate qualified inbound for freelance and contract work.
2. Serve as the primary artifact in full-time job applications.
3. Refresh stale content and tighten positioning around performance hardware for action sports.
4. Demonstrate technical judgment through how the site is built, not just what it contains.

## Non-goals

These are explicit to prevent scope creep.

- **Not a blog.** Writing is in service of the work, not the other way around.
- **Not a store.** No cart, no checkout, no products for sale.
- **Not a comprehensive archive.** Projects that don't earn their place get cut.
- **Not a React/Next.js demonstration project.** Astro is the right tool; the discipline of choosing it is itself the signal.
- **Not a place to show range for range's sake.** Specialists get hired. Range reveals itself through the depth of the work.

## Success criteria

Some of these are only measurable post-launch. Naming them now sets what to watch for.

- Inbound freelance inquiries that reference specific case studies (signal of depth working).
- Time on case study pages > 90 seconds (signal of substance, not skim).
- Mentions in interviews and intro calls ("I saw your site / the hydrofoil project").
- Lighthouse performance score ≥ 95 across all core pages.
- The site is live and being shared. A live, imperfect site beats a perfect one that never launches.

---

## Information architecture

| Page | Job |
|---|---|
| Home | Orient the visitor in 5 seconds and route them to the right next page. |
| Work | Browse all case studies. Index, not destination. |
| Case study | Tell one project end-to-end with enough depth to evaluate Luke's thinking. |
| About | Establish credibility, voice, and personal story. |
| Contact | Make starting a conversation frictionless. Frame what Luke takes on freelance. |
| Colophon | Brief notes on how the site was built, for the technical reader. |

No other pages in v1.

## Content model — case studies

Every case study uses the same schema. Consistency is what makes the portfolio feel deliberate rather than accumulated. The Astro content collection schema mirrors this.

**Required fields**
- Title
- Client or context (e.g. "Liquid Force," "Self-initiated")
- Year (or year range)
- Role (e.g. "Lead designer," "Industrial designer, part of a 4-person team")
- Duration
- Tags (e.g. "hydrofoil," "wakeboard," "consumer hardware")
- Hero image
- One-sentence summary

**Required narrative sections**
- Problem and brief — what was being solved, for whom.
- Constraints — technical, manufacturing, user, business.
- Process — sketches, CAD evolution, prototypes, testing. The messy middle.
- Key decisions — what was chosen, what was rejected, why.
- Outcome — what shipped, how it performed.
- Reflection — what Luke would do differently.

**Optional**
- Embedded interactive component (for projects that genuinely benefit — see scope).
- Collaborator quote.
- Video clip of prototype or final product in use.

## Voice and tone

Direct, specific, and process-oriented. First person. Confident about decisions, honest about tradeoffs and what didn't work. Avoids designer jargon and marketing language. No "passionate about." No "user-centered." Show, don't claim.

If a sentence could appear on any designer's site, rewrite it or cut it.

## Visual and interaction principles

Three principles, used to settle disagreements later.

1. **Image-led, typography-driven.** The work carries the visual weight; type does the structural work. No decorative graphics.
2. **Motion is rare and purposeful.** One or two well-chosen moments per page maximum. Performance and clarity beat flourish.
3. **Performance is a design feature.** Fast pages are part of the craft, not an afterthought. If a feature costs significant performance, it has to earn it.

---

## Technical decisions

Stack and one-line rationale per choice. This is not an architecture document.

- **Astro** — content-first, zero-JS-by-default. Right tool for a portfolio that is mostly static with a few interactive moments.
- **React islands** — for interactive components only, where they earn the JavaScript cost.
- **Tailwind CSS** — design-in-the-browser workflow, no CSS architecture overhead at this scale.
- **MDX** — case studies are Markdown with the option to embed components inline when a project warrants it.
- **Astro content collections** — typed schemas for case studies, validated at build time.
- **Vercel** (or Netlify) — free, instant deploys, custom domain.
- **Framer Motion** — for the React islands that need motion. Used sparingly.
- **Three.js / React Three Fiber** — for the hydrofoil interactive in v2.

The repo will be public on GitHub. The build is part of the portfolio.

---

## Scope

### v1 — launch

The minimum that's good enough to be public.

- Home, Work, About, Contact, Colophon pages.
- Three full case studies. Liquid Force is one. The other two are the strongest of the remaining work, chosen for range.
- About page rewritten with story arc and a working photo (CAD station, shop, or on the water — not a posed headshot).
- Resume PDF download.
- LinkedIn and GitHub links.
- Captions on every image.
- Lighthouse performance ≥ 95.
- Open-graph metadata and a real favicon.

### v2 — after launch

Added incrementally once v1 is live.

- Remaining case studies ported in.
- Interactive hydrofoil component on the relevant case study.
- Collaborator quotes where obtainable.
- Process artifact galleries (sketchbook, CAD breakdowns) on case studies that have the material.

### Later or never

These sound exciting and are not necessary. Writing them down kills the temptation.

- Blog or writing section.
- Dark mode.
- Custom cursor.
- Page transitions beyond simple fades.
- Internationalization.
- Analytics dashboards visible on-site.
- A second interactive case study before the first one ships.

---

## Open questions

Resolve before they block work.

- **Client names on NDA work** — show or anonymize? Decide before writing case study #1.
- **Phone number on Contact** — keep public or replace with a contact form? Decide before launch.
- **Hosting** — Vercel or Netlify? Decide before first deploy. Default Vercel.
- **Domain** — keep lukeplant.com or migrate to a different domain? Default keep.

---

## Order of operations

Content before code. Design system before pages. Ship before polishing.

1. Lock this PRODUCT.md.
2. Write homepage copy.
3. Write About page.
4. Write the first full case study (Liquid Force) in plain Markdown.
5. Build the design system — typography, spacing, color, core components.
6. Build the homepage and the case study template.
7. Port the remaining two v1 case studies.
8. Launch.
9. Add the hydrofoil interactive.
10. Port remaining case studies.
