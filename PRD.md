# Product Requirements Document (PRD)

**Project:** AAT Chronicle Terminal (Personal Portfolio of Aprio Adam Triansyah)
**Status:** Active
**Last Updated:** 2026-12-28

---

## 1. Problem Statement & Vision

- **Problem:** Static PDF resumes and flat project grids fail to prove real-time AI inference, edge computer vision, and full-stack engineering depth to technical recruiters who typically spend under 60 seconds evaluating a candidate.
- **Target Users:** Technical recruiters, hiring managers, engineering leads, and collaborators hiring for AI Engineer, Machine Learning Engineer, RPA Engineer, or Full-Stack AI Engineer roles (both global English-speaking and Indonesian teams).
- **Value Proposition:** A fast, recruiter-friendly web portfolio themed around 1960s/1970s retro-futuristic TVA CRT terminals that pairs instant career scannability with an optional interactive **TemPad OS** running real client-side AI models (`onnxruntime-web` and `@mediapipe/tasks-vision`) directly in the browser.

## 2. Project Goals & Success Metrics

| Goal | Measurable Metric | Target |
|---|---|---|
| Instant recruiter clarity | Time from page load to reading role, experience, and downloading CV | Under 10 seconds with zero blocking splash screens |
| Proof of real AI engineering | Client-side AI demos executing live inference in-browser without backend servers | 3 interactive demos in TemPad AI Lab (CACNet ONNX, SIBI MediaPipe, Local RAG Simulator) |
| Fast initial load despite heavy ML weights | Initial page bundle download size before user opts into AI Lab | Zero MB of `.onnx` or `.task` models fetched until explicit user confirmation |
| Visual stability and accessibility | Lighthouse Performance and Accessibility scores plus zero layout shift on Hero `APRIO` animation | CLS < 0.05, WCAG 2.1 AA contrast, full keyboard navigation |

## 3. Scope Definition

### 3.1 In Scope (MVP v1, Split Into 6 QA Milestones)
- [ ] **M1 · Foundation, Top Bar & Bilingual Shell:** Next.js App Router scaffold, TVA CRT dark design tokens, custom-traced `AAT` SVG logos, sticky terminal header (`01 DOSSIER`, `02 TIMELINE`, `03 ARCHIVES`, `04 LAB`, `05 CONTACT`), live `GMT+7` clock, `EN / ID` bilingual toggle (default `EN`), `CRT FX` scanline toggle, and direct `CV.PDF` download link.
- [ ] **M2 · Hero Dossier, Interactive ID Card & CHRONO Companion:** Hero section featuring the 5-letter **Loki-inspired font-shifting animation** on `APRIO` (scrambling on entry and settling permanently into 5 distinct typefaces with ambient micro-glitch and hover re-scramble), an **Interactive 3D Tilt & Flip TVA ID Card** (custom-traced SVG front with Aprio's portrait and easter egg serial `616-004116-015236`, flip back for quick contact and LinkedIn QR), and the collapsible floating **CHRONO** 1960s cel-animated CRT mascot with contextual section hints.
- [ ] **M3 · Capabilities Matrix, GitHub Heatmap & Sacred Timeline:** TVA-styled monochrome SVG Skills & Tools matrix (AI/Edge CV, LLM/RAG, Full-Stack Web, Embedded/IoT, Creative), live GitHub Contributions Heatmap for `aprioadam09` via `/api/github-contributions` with 5-level TVA amber scale and fallback data, and an interactive branching **Sacred Timeline** covering Work Experience (`PT Infomedia Nusantara`, `PT Quipper Edukasi Indonesia`, `PT Formulatrix Indonesia`, `PT Maleo Edukasi`), Education (`Universitas Prasetiya Mulya`, `SMAN Sumatera Selatan`), and Awards/Organizations (`2nd Winner AI-Driven Bot Competition`, `SISO`, `Perspective 2024`).
- [ ] **M4 · TemPad OS Core & Dispatch Contact Footer:** Interactive **TemPad OS** modal/drawer (accessible via Navbar `TEMPAD`, `/` or `Ctrl+K`, or `Launch Live Demo`) with `[ FULLSCREEN OS ]` maximize toggle and 5 internal apps: `AI LAB`, `TERMINAL` (interactive CLI supporting `help`, `whoami`, `ls projects`, `open sibi`, `open cacnet`, `open rag`, `cv`, `616`, `prune`), `FILES / ARCHIVE` (filterable project & case study explorer), `DOSSIER / CV` (quick bio, CV preview/download, copy contact), and `SYSTEM / CONFIG` (CRT FX toggle, Web Audio API mechanical SFX toggle muted by default, YouTube IFrame mini-player for Loki/TVA soundtracks `0KOZ3VbPB0k` and `183tEhupiSQ`, and WebGL/WASM capability readout). Contact footer with direct links, one-click copy, and `mailto:`.
- [ ] **M5 · TemPad AI Lab Live Client-Side Demos:** Three working interactive demos inside TemPad `AI LAB`:
  1. **Lightweight CACNet (Thesis):** Client-side image auto-crop, Key Composition Map (KCM) heatmap overlay, and composition class readout using `onnxruntime-web` and `best-FCDB_iou.onnx` (20.6 MB) with sample photos and custom upload.
  2. **SIBI Sign Language Detector:** Client-side real-time webcam gesture recognition, confidence threshold/cooldown controls, sentence builder, and detection log using `@mediapipe/tasks-vision` and `gesture_recognizer.task` (8.1 MB).
  3. **Local RAG Platform Simulator:** Interactive pipeline visualizer simulating document chunking, Qdrant cosine similarity retrieval scores, and grounded answers with citations plus GitHub/Docker links.
  - Mandatory **Model Download Confirmation Modal** displaying exact file size and client-side privacy notice before fetching `.onnx` or `.task` assets.
- [ ] **M6 · End-to-End QA & Production Release:** Playwright E2E suite across all 6 milestones, responsive mobile verification (`360px` to `1440px`), `prefers-reduced-motion` checks, CLS/performance verification, and Vercel production deployment.

### 3.2 Out of Scope (Post-MVP / Phase 2)
- Light Mode (Manila Paper theme).
- Backend database or server-side contact email submission (Resend/Formspree).
- Sanitized Interactive Sandboxes for internal Infomedia projects (**Siaga NARU Operational Dashboard** and **Enterprise Payroll Automation**), which appear in MVP v1 strictly as confidential Architecture Case Study cards pending mentor approval.
- Hosting copyrighted `.mp3` soundtrack files directly in the repository or CDN.
- WIP personal finance projects (`my-budget-gweh`, `ease`, `fintrack`).

## 4. Core User Flows

1. **Recruiter Fast Scan Flow:** Visitor lands on Hero (zero splash screen) -> sees `APRIO` Loki animation, role summary, and 3D Tilt ID Card -> flips ID Card or clicks `Download CV` -> scrolls Sacred Timeline and Project Archive -> copies email or opens LinkedIn in under 60 seconds.
2. **TemPad Live AI Demo Flow:** Visitor clicks `Launch Live Demo` on CACNet or SIBI (or opens TemPad via `Ctrl+K` / `TEMPAD` button) -> TemPad OS opens on `AI LAB` -> **Model Download Confirmation Modal** appears stating exact size (`20.6 MB` or `8.1 MB`) and privacy guarantee -> user confirms -> progress bar loads model from `public/models/` -> user tests live auto-crop or webcam recognition. Failure path: if WebGL/WASM or camera permission is denied, show a clear 3-part error message and allow switching to sample images or another TemPad app.
3. **TemPad OS Exploration Flow:** Visitor opens TemPad and toggles `[ FULLSCREEN OS ]` -> switches between `TERMINAL` (runs commands like `ls projects` or `open cacnet`), `FILES / ARCHIVE`, `DOSSIER / CV`, and `SYSTEM / CONFIG` (enables mechanical SFX or plays YouTube soundtrack) -> presses `Escape` or `Close` to return seamlessly to the page.

## 5. Technical Requirements & Constraints

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React + custom monochrome SVG icons.
- **Backend / API:** Zero-database architecture. Single lightweight Next.js Route Handler (`/api/github-contributions`) with in-memory TTL and CDN cache headers.
- **Database & Storage:** No database. Typed static TypeScript modules (`src/data/*.ts`) for content and bilingual dictionaries, `public/models/` for lazy-loaded ML weights, and browser `localStorage` for UI preferences.
- **Authentication & Authorization:** Public read-only portfolio with no user accounts or login.
- **Hosting & Deployment:** Vercel (free tier, static assets + edge/serverless route handler).
- **Non-Functional Constraints:**
  - Zero horizontal overflow across `360px` to `1440px`.
  - Respect `prefers-reduced-motion` across Hero scramble, 3D tilt, CRT scanlines, and TemPad transitions.
  - All audio (SFX and YouTube soundtrack) must be muted/paused by default until explicit user interaction.
  - Strict NDA hygiene: zero real Infomedia client names, financial numbers, logos, or internal URLs anywhere in code or assets.

## 6. Milestones & Delivery Phases

| Milestone | Deliverable | Exit Criteria |
|---|---|---|
| M1 | Scaffold, TVA Design Tokens, Navbar, Bilingual `EN/ID`, Logo AAT | Clean build, typecheck, bilingual switch, and CRT FX toggle verified |
| M2 | Hero (`APRIO` Loki 5-font + 3D Tilt/Flip ID Card) & Floating CHRONO | Zero CLS on Hero animation, smooth 3D flip, collapsible CHRONO |
| M3 | Monochrome Skills Matrix, Live GitHub Heatmap & Sacred Timeline | Live GitHub data + fallback verified, all timeline branches interactive |
| M4 | TemPad OS Core (Terminal, Files, Dossier, Config, SFX, YouTube, Fullscreen) & Contact | All 5 TemPad tabs, CLI commands, fullscreen toggle, and copy actions verified |
| M5 | TemPad AI Lab (CACNet ONNX, SIBI MediaPipe, Local RAG Simulator) | Model download confirmation modal, live client-side inference, and error fallbacks verified |
| M6 | Full Playwright E2E, Mobile/A11y Audit & Vercel Production Deploy | All E2E specs green, WCAG AA contrast verified, live production URL healthy |
