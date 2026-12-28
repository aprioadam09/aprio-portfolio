# Coding & Implementation Rules (RULES.md)

**Project:** AAT Chronicle Terminal
**Scope:** Engineering quality, architecture discipline, testing, and Git workflow.

---

## 1. Core Software Engineering Principles

- **SOLID:** Follow Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion across modules and components.
- **DRY (Rule of Four):** Do **not** abstract prematurely. Extract a shared helper, hook, or component only when the same logic or pattern repeats **4 times or more**.
- **KISS:** Ship the simplest, clearest implementation that satisfies the requirement. Avoid speculative abstractions.
- **Engine & Data SSOT:** Keep ML preprocessing, tensor decoding, gesture smoothing, CLI parsing, and bilingual content lookup in `src/lib/` and `src/data/`. React components stay focused on presentation and user interaction.

## 2. File Size & Code Hygiene (Anti-God-Files)

- **UI Components (`.tsx`):** Maximum **300 lines** per file.
- **Utilities, Engines & Data Modules (`.ts`):** Maximum **500 lines** per file.
- **Immediate Decomposition:** Whenever a change pushes a file over its limit, extract custom hooks, helpers, or focused sub-components immediately.
- **Clean Comments (`antislop-code`):** Code must explain *what* it does through clear naming and structure. Only keep comments that explain *why* (non-obvious tensor shapes, optical spacing math, browser workarounds). Never leave dead code or debug logs behind.

## 3. UI & Frontend Implementation Standards

- **Design SSOT:** Always check `DESIGN.md` before building or editing UI.
- **Anti-Slop (Auto-DURING):** Apply `antislop`, `antislop-ui`, `antislop-copywriting`, `antislop-human`, and `antislop-code` automatically while writing code.
- **UX Copywriting & Natural Localization (`ux-copywriting`):** Always load `ux-copywriting` for UI labels, buttons, errors, modals, empty states, and bilingual (`EN` / `ID`) copy. Never do blind word-for-word English-to-Indonesian translations. Transcreate Indonesian strings into natural, everyday Indonesian matching `DESIGN.md` (keeping familiar tech terms like `Portfolio`, `Demo`, `Terminal`, `Download`, `Filter` where natural).
- **Zero-Emoji & Zero-AI-Icons:** Never use Unicode emojis or generic AI icons (Sparkle, Magic, Robot) in UI surfaces. Use `lucide-react` or custom monochrome SVG icons only.
- **Copywriting & Anti-Clutter:** Zero em-dashes, zero semicolons in UI text, natural contextual bilingual copy (`EN` / `ID`), and zero redundant subtitles under headings or cards.
- **Component Primitives:** Use `shadcn/ui` primitives installed via `npx shadcn@latest add <component> --yes` (never `git clone`) and merge conditional classes with `cn()`.
- **Accessibility & Resilience:** Support full keyboard navigation, `Escape` and backdrop modal close, WCAG 2.1 AA contrast, `prefers-reduced-motion`, and Loading, Empty, and Error states on every async module.

## 4. Exploration, Verification & Definition of Done

- **CodeGraph First:** Use `codegraph_explore` to map symbols, callers, and blast radius before exploring or refactoring an established codebase.
- **Milestone-Based QA & Playwright E2E:** Execute and verify each milestone (`M1` through `M6`) independently before starting the next. Run Playwright E2E checks on critical user flows before declaring a milestone complete.
- **Definition of Done (DoD):** A milestone is never done until:
  1. Acceptance criteria are met and verified visually and functionally at runtime.
  2. `npm run typecheck`, `npm run lint`, and automated tests pass with zero regressions.
  3. Loading, Empty, Error, and mobile (`360px`) edge cases are verified.
  4. Relevant root docs (`PRD.md`, `DESIGN.md`, `ARCHITECTURE.md`, `SCHEMA.md`) are updated if contracts changed.

## 5. Security & Privacy

- **Zero Secret Exposure:** Never read, print, log, or paste `.env*` secrets or private keys into chat, terminal output, or code. Reference environment variables only (`process.env.*`).
- **Confidentiality & NDA Protection:** Never include real Infomedia client names, real financial/payroll figures, internal URLs, or company logos anywhere in this repository.
- **Browser Privacy:** Never transmit user webcam frames or uploaded demo photos to any external server.

## 6. Git Workflow & Commit Standards

- **Local Git From Day 1:** Maintain local Git commits from initial setup onward, even before a GitHub remote exists.
- **Local Iteration vs Final History:**
  - Commit early and often locally as safe checkpoints while iterating.
  - Consolidate messy WIP commits into **1 clean atomic commit per completed milestone** before pushing.
  - **Golden Rule:** Never `--amend` or `rebase` commits that have already been pushed to a shared branch (`main`). Fix forward with a new commit or `git revert`.
- **Commit Message Format (Title + Structured Body Required):**
  - Language: **English**.
  - Subject line: **Conventional Commits** (`feat(scope): ...`, `fix(scope): ...`, `refactor(scope): ...`, `docs:`, `test:`, `chore:`).
  - Body (MANDATORY for every non-trivial commit): Detailed bullet points per changed feature, section, or module, grouped by layer (`UI:` / `Logic & Data:`, or `Frontend:` / `Backend:` when API routes change).
  - Standard format example:
    ```text
    feat(hero): build TVA hero section and interactive ID card

    UI:
    - Add APRIO Loki-style cycling typography with fixed-width letter slots
    - Add interactive 3D tilt lanyard ID card with flip-to-contact back view

    Logic & Data:
    - Add natural EN/ID bilingual hero copy in src/data/hero.ts
    - Add prefers-reduced-motion fallback for hero font cycling
    ```
- **Pull & Push Discipline:**
  - When a remote exists, run `git pull --rebase` before planning, upon `"proceed"`, and before finalizing a commit. Never create merge commits.
  - **Never run `git push`** unless explicitly instructed by the user.

## 7. Project-Specific Rules

- **Explicit Model Download Gate:** Never auto-fetch `.onnx` or `.task` models in the background on page load. Always show `ModelConfirmModal` with exact file size and privacy notice before downloading.
- **Muted-by-Default Audio:** Both Web Audio API mechanical SFX and the YouTube IFrame soundtrack player must start muted/paused until explicit user opt-in.
- **Zero Layout Shift on Loki Hero Word:** `APRIO` letter slots must use fixed width/height `inline-flex` containers so font cycling never shifts adjacent elements.
- **Bilingual Parity:** Every user-facing string added to `src/data/` must include both `en` and `id` entries with zero missing keys.
