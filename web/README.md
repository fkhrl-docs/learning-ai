# Learning AI — Documentation Website (`web/`)

This directory contains the static documentation website built with **Astro**, **Starlight**, **MDX**, **React (`@astrojs/react`)**, **Mermaid (`astro-mermaid`)**, and **TypeScript**.

## Package Manager

This project uses **Bun** consistently (`bun.lock`). Do not introduce secondary lockfiles (`package-lock.json`, `pnpm-lock.yaml`, or `yarn.lock`).

### Common Commands

Run all commands from inside `web/`:

```bash
# Install dependencies
bun install

# Synchronize canonical lessons (or starter fallback) and start dev server
bun run dev

# Synchronize lessons and run Astro/TypeScript diagnostics
bun run check

# Synchronize lessons and produce static production build (web/dist/)
bun run build

# Preview the production static build locally
bun run preview
```

## Architecture & Lesson Synchronization

`lessons/` at the repository root is the **single source of truth** for all educational content:

```text
lessons/
  en/
    01-python-fundamental/
      index.mdx
      01-python-environment.mdx ... 12-git-fundamentals.mdx
      exercises/
      quizzes/
      editorial/
      projects/
      references.mdx
  id/
    01-python-fundamental/
      ... (full Bahasa Indonesia counterpart)
  assets/
    ... (optional local media assets)
```

### How `scripts/sync-lessons.mjs` works

1. **Canonical Mode (when `../lessons/en/` and `../lessons/id/` contain phase folders)**:
   - Copies phase directories (`01-*`, `02-*`, etc.) into `web/src/content/docs/` (English root locale) and `web/src/content/docs/id/` (Bahasa Indonesia locale).
   - Copies `../lessons/assets/` into `web/public/media/lessons/` so static assets resolve reliably with the `/learning-ai/media/lessons/...` base path.
   - Reads MDX frontmatter titles to generate `web/src/generated/sidebar.json`, organizing navigation into Overview, Core Lessons, Exercises, Quizzes, Practical Projects, Instructor / Editorial Solutions (collapsed and clearly badged), and References.
   - Never modifies or overwrites anything in `../lessons/`.

2. **Starter Mode (standalone `dev/web` before `dev/01-python-fundamental` is integrated)**:
   - Detects that `../lessons/` is absent.
   - Syncs clearly labeled starter pages from `web/src/starter-content/` so the website remains independently buildable and verifiable without fabricating completed lessons.

3. **Zero Duplication in Git**:
   - Generated phase directories inside `web/src/content/docs/` and `web/src/generated/` are listed in the root `.gitignore`.

## Reusable Components

Import educational components from any lesson MDX file using the `@components/*` path alias:

- `LearningObjectives` (static) — measurable learning goals, estimated time, prerequisites
- `Callout` (static) — `note`, `tip`, `warning`, `danger`, `intuition`, `mistake` callouts
- `CodeExample` (static) — titled code example block with expected output and explanation
- `ExerciseCard` (static) — exercise metadata, difficulty badge, acceptance criteria, collapsible hints
- `ConceptComparison` (static) — responsive side-by-side comparison table
- `Figure` (static) — responsive educational figure with caption and source attribution
- `Quiz` (interactive — use `client:visible`) — multiple-choice / code-reading quiz with instant feedback and distractor explanations
- `CompletionChecklist` (interactive — use `client:visible`) — self-verification module checklist
- `ReadingProgress` (interactive — mounted via Starlight `Header` override) — top scroll progress bar

## Deployment (GitHub Pages)

- Configured in `astro.config.mjs` with:
  - `site: 'https://fkhrl-docs.github.io'`
  - `base: '/learning-ai'`
  - `trailingSlash: 'always'`
  - `output: 'static'`
- GitHub Actions workflow lives at `.github/workflows/deploy.yml` and triggers on pushes to `prod` or manual `workflow_dispatch`.
- If you later move to a custom domain, update `site` and set `base: '/'` in `web/astro.config.mjs`.

## Adding Future Phases (Phase 02+)

1. Create `lessons/en/02-<phase-slug>/` and `lessons/id/02-<phase-slug>/` with an `index.mdx` and numbered lesson files.
2. Add the generated folder paths to root `.gitignore` (e.g. `web/src/content/docs/02-<phase-slug>/` and `web/src/content/docs/id/02-<phase-slug>/`).
3. Run `bun run build` in `web/` — `sync-lessons.mjs` automatically discovers any `NN-*` phase folder and adds it to the bilingual sidebar.
