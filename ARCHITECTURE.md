# System Architecture (ARCHITECTURE.md)

**Project:** AAT Chronicle Terminal
**Last Updated:** 2026-12-28

---

## 1. Top-Level System Overview

AAT Chronicle Terminal is a zero-database Next.js App Router application deployed on Vercel. Static portfolio content and bilingual dictionaries live in typed TypeScript modules, GitHub contribution activity is fetched through a single cached Next.js Route Handler, and all AI model inference (`onnxruntime-web` and `@mediapipe/tasks-vision`) executes 100% client-side in the visitor's browser after explicit download confirmation.

```mermaid
flowchart LR
    Browser["Visitor Browser (Next.js UI + TemPad OS)"] --> StaticData["Typed Content Modules (src/data)"]
    Browser --> Prefs["localStorage (Locale, CRT FX, SFX)"]
    Browser --> API["Route Handler (/api/github-contributions)"]
    API --> GitHub["GitHub Public Contributions"]
    Browser --> Models["Lazy ML Models (/public/models/*.onnx, *.task)"]
    Browser --> WasmAI["Client-Side AI Runtime (ONNX Runtime Web + MediaPipe Tasks)"]
    Browser --> Audio["Web Audio API Synth + YouTube IFrame Player"]
```

## 2. Design Methodology & Architectural Patterns

- **Architecture Style:** Zero-database Modular Monolith using Next.js App Router with strict separation between presentation components (`src/components/`), domain/inference engines (`src/lib/`), and typed content schemas (`src/data/`).
- **Inference & Logic Isolation:** Heavy image preprocessing, tensor decoding, KCM heatmap rendering, gesture smoothing/cooldown logic, and CLI command parsing live in dedicated `src/lib/` modules, keeping React `.tsx` components lean and under 300 lines.
- **Key Patterns Used:**
  - **Lazy On-Demand Model Loading:** Neither `onnxruntime-web` nor `@mediapipe/tasks-vision` weights are loaded on initial page paint. Models are dynamically imported and fetched from `public/models/` only after the user confirms the Model Download Modal.
  - **Cached BFF Route Handler:** `/api/github-contributions` caches upstream GitHub responses in memory (TTL 1 hour) and via `Cache-Control` CDN headers, falling back gracefully to bundled snapshot data if upstream fails.
  - **Context-Driven Global Shell:** Lightweight React context manages `locale` (`en` / `id`), `crtFx`, `sfxEnabled`, and `tempadState` (open/closed, active app, fullscreen mode, preselected AI demo) synced to `localStorage`.

## 3. Directory & Module Structure

```text
my-portfolio/
├── public/
│   ├── assets/                 # AAT SVGs, CHRONO mascot, ID card portrait, CV.pdf
│   ├── models/                 # Lazy-loaded ML models (best-FCDB_iou.onnx, gesture_recognizer.task)
│   └── samples/                # Sample images for CACNet demo & RAG documents
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── github-contributions/route.ts
│   │   ├── layout.tsx          # Fonts (Bebas Neue, Space Mono, Plus Jakarta Sans, 5 Loki fonts)
│   │   ├── page.tsx            # Main portfolio assembly
│   │   └── globals.css         # TVA CRT tokens, scanlines, focus styles
│   ├── components/
│   │   ├── layout/             # TopBar, Footer, CrtOverlay
│   │   ├── hero/               # HeroSection, LokiScrambleWord, TvaIdCard3D
│   │   ├── chrono/             # ChronoCompanion (floating mascot + contextual hints)
│   │   ├── capabilities/       # SkillsMatrix, GithubHeatmap
│   │   ├── timeline/           # SacredTimeline
│   │   ├── archive/            # ProjectArchive, ProjectCard, CaseStudyModal
│   │   └── tempad/             # TemPadShell, AiLabApp, TerminalApp, FilesApp, DossierApp, ConfigApp, ModelConfirmModal
│   ├── context/                # PortfolioPreferencesContext, TemPadContext
│   ├── data/                   # Bilingual dictionaries, projects, timeline, skills, ragSamples
│   ├── lib/
│   │   ├── ai/                 # cacnetOnnxEngine.ts, sibiMediaPipeEngine.ts, ragSimulator.ts
│   │   ├── audio/              # tempadSynthSfx.ts (Web Audio API)
│   │   ├── cli/                # tempadCliParser.ts
│   │   └── github/             # fetchContributions.ts
│   └── types/                  # Shared strict TypeScript interfaces
├── tests/
│   └── e2e/                    # Playwright E2E specs per milestone
├── PRD.md
├── DESIGN.md
├── ARCHITECTURE.md
├── SCHEMA.md
├── RULES.md
└── AGENTS.md
```

## 4. Core Data Flows

### 4.1 Client-Side AI Lab Model Load & Inference Flow
```mermaid
sequenceDiagram
    participant U as Visitor
    participant TP as TemPad AI Lab UI
    participant M as ModelConfirmModal
    participant CDN as Vercel Static (/public/models)
    participant E as Browser Inference Engine (WASM/WebGL)
    U->>TP: Click Launch Live Demo (CACNet or SIBI)
    TP->>M: Open confirmation modal (size + privacy notice)
    U->>M: Confirm Download Model
    M->>CDN: Fetch model file with progress stream
    CDN-->>E: Initialize ONNX or MediaPipe session locally
    U->>E: Upload photo, pick sample, or enable webcam
    E-->>TP: Return crop box + KCM heatmap or SIBI gesture + latency (ms)
```

### 4.2 GitHub Contributions Heatmap Flow
```mermaid
sequenceDiagram
    participant U as Browser UI
    participant API as /api/github-contributions
    participant GH as GitHub Upstream
    U->>API: GET /api/github-contributions
    alt In-memory TTL cache hit
        API-->>U: Return cached JSON (stale-while-revalidate)
    else Cache miss
        API->>GH: Fetch contributions for aprioadam09 (5s timeout)
        alt Upstream success
            GH-->>API: Contribution grid
            API-->>U: Normalized 5-level TVA grid JSON
        else Upstream failure
            API-->>U: Bundled fallback snapshot + stale flag
        end
    end
```

## 5. External Integrations & Third-Party Services

| Service | Purpose | Failure / Fallback Strategy |
|---|---|---|
| GitHub Public Contributions | Populate live yearly commit heatmap for `aprioadam09` | 5s timeout, 1-hour in-memory + CDN cache, automatic fallback to static verified snapshot |
| YouTube IFrame API | Stream Loki/TVA soundtracks (`0KOZ3VbPB0k`, `183tEhupiSQ`) inside TemPad `SYSTEM/CONFIG` | Loaded only when user opens audio panel and clicks Play, graceful offline message if blocked |
| Web Audio API (Browser Native) | Synthesize tactile mechanical TemPad click/beep SFX | Muted by default, safely no-ops if browser AudioContext is unavailable |
| Browser MediaDevices / WebGL / WASM | Run webcam SIBI detection and ONNX CACNet inference | Clear 3-part error message with fallback to static sample images or RAG Simulator |

## 6. Key Architecture Decisions (ADRs)

| Date | Decision | Rationale | Tradeoff |
|---|---|---|---|
| 2026-12-28 | Run CACNet (ONNX) and SIBI (MediaPipe) 100% client-side in browser | Zero server GPU cost, low latency, and complete user privacy for webcam/photo uploads | Visitor downloads 8.1 MB or 20.6 MB model once per session (mitigated by explicit confirmation modal) |
| 2026-12-28 | Zero-database static TypeScript data modules | Simplest deployment on Vercel free tier with instant builds and zero cold-start DB failures | Content updates require a Git commit and redeploy instead of an admin CMS |
| 2026-12-28 | Embed TemPad OS as an expandable console with `[ FULLSCREEN OS ]` toggle | Preserves sub-10-second recruiter scannability on default landing while delivering full OS-level interactivity on demand | Requires careful keyboard focus trapping and responsive mobile drawer layout |
| 2026-12-28 | Use YouTube IFrame player + Web Audio synthesizer instead of hosted MP3 files | Avoids hosting copyrighted soundtrack files while keeping repository lightweight | Soundtrack playback requires internet access and explicit user play click |
