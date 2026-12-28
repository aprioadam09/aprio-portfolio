# AGENTS.md

Persistent instructions for AI coding agents working in **AAT Chronicle Terminal** (`d:\Project\my-portfolio`).

## 1. Document Routing (Read Before Acting)

All 6 foundation documents live at the repository root. Read the relevant file before starting work:
- **New feature, milestone, or scope check:** Read `PRD.md` (stay strictly within MVP v1 milestones `M1` to `M6`).
- **Any UI, styling, animation, or bilingual copy change:** Read `DESIGN.md` first. Record any newly agreed UI pattern or glossary term into `DESIGN.md` immediately.
- **App Router structure, AI Lab engines, or API design:** Read `ARCHITECTURE.md`.
- **Typed data modules, API payload contracts, or `localStorage` keys:** Read `SCHEMA.md`.
- **Coding standards, DoD, and Git rules:** Read `RULES.md`.

## 2. Mandatory Skills & Tools

- **Antislop (Auto-DURING):** Always apply `antislop`, `antislop-ui`, `antislop-copywriting`, `antislop-human`, and `antislop-code` automatically during planning and implementation. Do not ask the user at session start.
- **UX Copywriting & Natural Localization (`ux-copywriting`):** Always apply `ux-copywriting` when writing or translating UI copy (`EN` / `ID`), buttons, errors, modals, and empty states. Never do blind word-for-word English-to-Indonesian translation. Transcreate Indonesian copy into natural, everyday Indonesian that real users speak (keeping common tech terms like `Dashboard`, `Portfolio`, `Demo`, `Download`, `Filter`, `Terminal` when natural).
- **Modern Web Guidance:** Run `modern-web-guidance` before implementing non-trivial HTML/CSS/browser API features (modals, 3D tilt, WebGL/WASM, forms, accessibility).
- **CodeGraph:** Use `codegraph_explore` before broad codebase exploration or refactoring to trace symbols, callers, and impact.
- **Playwright E2E:** Run Playwright E2E checks on critical user flows before declaring a milestone complete.

## 3. Non-Negotiable Guardrails

- **Code Quality:** Follow SOLID, DRY (extract only when repeated **4x or more**), KISS, Engine/Data SSOT (`src/lib/` and `src/data/`), and Anti-God-Files (UI components <= 300 lines, utils/engines <= 500 lines).
- **UI & Copy Hygiene:**
  - Zero Unicode emojis and zero generic AI icons (Sparkle, Magic, Robot) in UI surfaces. Use `lucide-react` or custom monochrome SVG icons only.
  - Zero em-dashes and zero semicolons in UI text and prose.
  - Maintain full `EN / ID` bilingual parity with default `EN`.
  - Apply the **New-Information Test**: never add redundant subtitles or explanatory blurbs under headings or cards that merely restate the title.
  - Every async module must ship Loading, Empty, and Error states, plus WCAG 2.1 AA keyboard/contrast support and `prefers-reduced-motion`.
- **AI Lab & Audio Rules:**
  - Never auto-download `.onnx` or `.task` models without user confirmation in `ModelConfirmModal`.
  - Keep Web Audio SFX and YouTube soundtrack strictly muted/paused by default.
- **Security & NDA Privacy:** Never read, print, or expose `.env*` files, real Infomedia client names, internal corporate data, or user camera/image data.

## 4. Planning, `docs/` Folder & Execution Workflow

- **Plan-First Gate:** For code or feature changes, write an implementation plan first and wait for explicit user approval (**"proceed"**) before editing code.
- **Local `docs/` Directory (`.gitignore`d):**
  - Store execution plans in `docs/plans/` and summaries in `docs/walkthroughs/`.
  - **One Dynamic File per Working Day:** Within the same calendar day, maintain **only one** plan file and **one** walkthrough file (`[number]_[feature_summary].md`). Dynamically update content and rename the file as work grows that day. Create a new numbered file only on a new working day.
  - Keep `docs/` in `.gitignore` so local plans and walkthroughs are never committed.

## 5. Git Discipline

- Maintain local Git commits from initial setup onward, even before a remote repository exists.
- Iterate safely with local checkpoint commits, then consolidate into **1 clean atomic commit per completed milestone** before pushing.
- Never `--amend` or `rebase` commits already pushed to a shared branch (`main`).
- Use **English Conventional Commits** (`feat(scope): ...`, `fix(scope): ...`, `refactor:`, `docs:`, `test:`, `chore:`) with a **mandatory structured bullet-point body** detailing each changed feature, section, or module (grouped under `UI:` and `Logic & Data:` when both change, or `Frontend:` and `Backend:` if API routes change). See `RULES.md` Section 6 for the exact format.
- When a remote exists, run `git pull --rebase` before planning, upon `"proceed"`, and before committing.
- **Never run `git push`** unless the user explicitly commands it.

## 6. Project Snapshot

- **Tech Stack:** Next.js (App Router) + React + TypeScript + Tailwind CSS v4 + Framer Motion + `onnxruntime-web` + `@mediapipe/tasks-vision` + Vercel (Zero-Database)
- **Key Commands (after M1 scaffold):**
  - Dev: `npm run dev`
  - Lint / Typecheck: `npm run lint` and `npm run typecheck`
  - Test / E2E: `npm run test:e2e`
