# Phase 01 — Python Fundamentals Curriculum & Documentation Website

- **Date**: 2026-12-30
- **Status**: Done
- **Summary**: Built the bilingual (English & Bahasa Indonesia) Astro Starlight documentation website on `dev/web` and the complete Phase 01 Python Fundamentals curriculum (12 core modules, progressive exercises, separated editorial solutions, 20-question quizzes + answer keys, 2 CLI project blueprints, official references, and 4 vector diagrams) on `dev/01-python-fundamental`. Preserved the strict `src/.gitkeep`-only invariant and left `prod` untouched.
- **Files Changed**:
  - `dev/web`: `web/` (Astro 5 + Starlight 0.32 + React 19 + `astro-mermaid` + Bun + 9 typed components + `scripts/sync-lessons.mjs` + EN/ID landing & starter fallback + `web/README.md`), `.github/workflows/deploy.yml`, `.gitignore`, `src/.gitkeep`.
  - `dev/01-python-fundamental`: `lessons/en/01-python-fundamental/` (29 MDX files), `lessons/id/01-python-fundamental/` (29 MDX files), `lessons/assets/` (4 SVG educational diagrams), `.gitignore`, `src/.gitkeep`.
- **Key Decisions / Contracts**:
  - `lessons/` is the single source of truth; `web/scripts/sync-lessons.mjs` syncs `lessons/en/*` → root locale `/`, `lessons/id/*` → `/id/`, `lessons/assets/*` → `web/public/media/lessons/`, and generates `web/src/generated/sidebar.json` (falling back to `web/src/starter-content/` when `lessons/` is absent on standalone `dev/web`).
  - GitHub Pages configured for `https://fkhrl-docs.github.io` with `base: '/learning-ai'` and `trailingSlash: 'always'`. Build runs Bun-native Pagefind (`bun ./node_modules/pagefind/lib/runner/bin.cjs --site dist`) because Node/`npx` is not installed locally.
  - All user-defined Python snippets follow Python 3.12+, explicit parameter/return type annotations, and explicit keyword arguments on calls; zero `.py` files exist in the repo.
  - Git authorship uses `Gemini Neon <gemini-neon@users.noreply.github.com>` with `Co-authored-by: Ahmad Fakhrul Bawani <ahmadfakhrulbawani2@gmail.com>` and preserved GPG signing.
- **Next Steps / Caveats**:
  - When ready to publish, merge `dev/web` and `dev/01-python-fundamental` into a shared integration branch (or `prod`) via your preferred PR/review flow; `.gitignore` and `src/.gitkeep` match identically across both branches to avoid merge conflicts.
  - `.agents/` remains untracked (user-managed). Do not add files under `src/` until Phase 02+ implementation phases begin.
