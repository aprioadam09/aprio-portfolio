# Data Model & Client State Schema (SCHEMA.md)

**Project:** AAT Chronicle Terminal
**Database Engine:** None (Zero-Database Static TypeScript Data Modules + Browser `localStorage`)
**Validation Tool:** Strict TypeScript Interfaces + Runtime Guards for API Responses
**Last Updated:** 2026-12-28

---

## 1. Domain Entity Relationship Diagram

```mermaid
erDiagram
    PROFILE ||--o{ TIMELINE_ENTRY : has
    PROFILE ||--o{ SKILL_GROUP : has
    PROFILE ||--o{ PROJECT_ARCHIVE_ITEM : showcases
    SKILL_GROUP ||--o{ SKILL_ITEM : contains
    PROJECT_ARCHIVE_ITEM ||--o| AI_LAB_MODEL_SPEC : configures
    TEMPAD_STATE ||--o{ CLI_HISTORY_ENTRY : records
```

## 2. Core Data Contracts (`src/types/` and `src/data/`)

### `LocalizedText`
Shared bilingual string wrapper supporting live `EN / ID` switching (default `en`).

| Field | Type | Constraints | Description |
|---|---|---|---|
| `en` | `string` | `required, non-empty` | English UI copy |
| `id` | `string` | `required, non-empty` | Indonesian UI copy |

### `ProjectArchiveItem`
Canonical record for every portfolio project displayed in the Archive grid and TemPad `FILES / ARCHIVE`.

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | `string` | `unique slug` | Stable identifier (e.g. `cacnet-edge`, `sibi-detector`) |
| `fileCode` | `string` | `required` | TVA file designation (e.g. `FILE-01`) |
| `title` | `LocalizedText` | `required` | Project display title |
| `category` | `'ai-cv' \| 'enterprise-web' \| 'iot-hardware' \| 'creative'` | `required` | Filter category |
| `tier` | `'flagship' \| 'selected' \| 'archive'` | `required` | Visual hierarchy tier |
| `summary` | `LocalizedText` | `required` | Concise 1 to 2 sentence technical summary |
| `highlights` | `LocalizedText[]` | `min 2 items` | Quantified outcomes and engineering contributions |
| `techStack` | `string[]` | `non-empty` | Technologies used |
| `demoType` | `'onnx-cacnet' \| 'mediapipe-sibi' \| 'rag-simulator' \| 'external-live' \| 'case-study-confidential' \| 'case-study'` | `required` | Determines TemPad AI Lab launch vs external link vs case study modal |
| `demoUrl` | `string \| null` | `optional` | External live site URL (e.g. `11th-intake`, `corporate-spy`) |
| `repoUrl` | `string \| null` | `optional` | Public GitHub repository URL (`null` for confidential projects) |
| `confidential` | `boolean` | `required` | True for Infomedia internal projects (blocks repo links and raw data exposure) |
| `metrics` | `{ label: LocalizedText, value: string }[]` | `optional` | Key benchmark badges (e.g. `10.35 MB`, `81.8% Acc`, `11 Pytest`) |

### `AiLabModelSpec`
Metadata shown in the mandatory **Model Download Confirmation Modal** before fetching client-side ML weights.

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | `'cacnet-onnx' \| 'sibi-mediapipe'` | `unique` | Model registry key |
| `modelPath` | `string` | `starts with /models/` | Static asset path served via Vercel CDN |
| `sizeMb` | `number` | `positive` | Exact file size shown to user (`20.6` or `8.1`) |
| `runtime` | `'onnxruntime-web' \| 'mediapipe-tasks-vision'` | `required` | Browser inference engine |
| `privacyNote` | `LocalizedText` | `required` | Guarantees 100% local in-browser processing |

### `TimelineEntry`
Represents nodes on the branching **Sacred Timeline**.

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | `string` | `unique slug` | Node identifier |
| `branch` | `'work' \| 'education' \| 'awards-org'` | `required` | Sacred Timeline branch lane |
| `organization` | `string` | `required` | Company, university, or competition name |
| `role` | `LocalizedText` | `required` | Role, degree, or award title |
| `period` | `string` | `required` | Human-readable date range (e.g. `Aug 2026 - Present`) |
| `location` | `string` | `optional` | City or remote/hybrid context |
| `bullets` | `LocalizedText[]` | `min 1 item` | Key verified achievements |

### `SkillGroup` and `SkillItem`
Drives the TVA Monochrome Tools & Skills Matrix.

| Field | Type | Constraints | Description |
|---|---|---|---|
| `groupId` | `string` | `unique` | Category key (`ai-cv`, `llm-data`, `fullstack`, `embedded-iot`, `creative`) |
| `label` | `LocalizedText` | `required` | Section title |
| `items` | `{ name: string, iconKey: string }[]` | `non-empty` | Tool name mapped to local monochrome SVG icon |

### `GithubContributionsPayload` (API Response Contract)
Returned by `GET /api/github-contributions`.

| Field | Type | Constraints | Description |
|---|---|---|---|
| `username` | `string` | `'aprioadam09'` | GitHub account handle |
| `totalContributions` | `number` | `>= 0` | Yearly total commits |
| `weeks` | `{ days: { date: string, count: number, level: 0 \| 1 \| 2 \| 3 \| 4 }[] }[]` | `52-53 weeks` | Grid cells mapped to 5-level TVA amber palette |
| `isFallback` | `boolean` | `required` | Indicates whether static snapshot fallback was served |
| `fetchedAt` | `string` | `ISO-8601` | Timestamp of last upstream refresh |

### `ClientPreferences` (`localStorage` Key: `aat_chronicle_prefs_v1`)
Persisted client-side UI settings.

| Field | Type | Default | Description |
|---|---|---|---|
| `locale` | `'en' \| 'id'` | `'en'` | Active UI language |
| `crtFx` | `boolean` | `true` | CRT scanline overlay enabled (overridden to `false` if `prefers-reduced-motion`) |
| `sfxEnabled` | `boolean` | `false` | TemPad Web Audio API mechanical SFX (strictly muted by default) |
| `chronoMinimized` | `boolean` | `false` | Floating CHRONO mascot collapsed state |

## 3. Access Control & Data Hygiene Policy

Row-Level Security (RLS) is **Not Applicable** because this project has no database or user authentication. Application-level privacy and confidentiality rules enforced in code:
- **Zero Server-Side User Media Storage:** Webcam frames (SIBI) and uploaded images (CACNet) stay strictly in browser memory (`HTMLCanvasElement` / `ImageData`) and are never transmitted over the network.
- **Confidentiality Boundary:** Infomedia projects (`siaga-naru`, `otomasi-payroll-enterprise`) must never include real client names, revenue/payroll numbers, internal URLs, or company logos in `src/data/` or `public/`.

## 4. Data Maintenance & Update Strategy

- **Content Updates:** Edit typed records in `src/data/*.ts` and verify with `npm run typecheck` and `npm run test:e2e`.
- **Fallback Refresh:** Periodically update the static GitHub contributions snapshot in `src/data/githubFallback.ts` so fallback views stay current.
- **No PII Leaks:** Never commit `.env*` files, private credentials, or unredacted corporate spreadsheets into `public/` or `src/data/`.
