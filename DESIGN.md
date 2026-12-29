# Design System & UI Standards (DESIGN.md)

**Project:** AAT Chronicle Terminal
**Status:** Single Source of Truth (UI/UX & Copy)
**Dial:** `ENERGY 3 / RHYTHM 2 / MOTION 3`

> Every agreed UI pattern, component convention, or terminology decision must be recorded here immediately so every screen stays consistent.

---

## 1. Brand Identity & Aesthetic Direction

- **Product Character:** 1960s/1970s retro-futuristic analog engineering terminal inspired by TVA bureaucracy and vintage CRT oscilloscopes, engineered for instant modern recruiter readability.
- **Theme Strategy:** Dark CRT only for MVP v1, paired with a user-controlled `CRT FX: ON/OFF` scanline overlay toggle. Light mode (Manila Paper) is deferred to Phase 2.
- **Identity Motif:** Four cohesive custom assets anchor the brand: custom-traced folded-ribbon **AAT** monogram, 1960s 16mm cel-animated **CHRONO** CRT mascot, 1:1 traced **TVA ID Card**, and the **TemPad OS** hardware console.
- **Focal Point Rule:** Every viewport section has one unmistakable focal point. Secondary metadata, status readouts, and decorative ticks always defer to primary content.

## 2. Color System

### Surfaces & Neutrals (TVA CRT Dark)
| Token | Dark Mode Value | Usage |
|---|---|---|
| `--bg-canvas` | `#14100C` | Main page CRT espresso-charcoal canvas |
| `--bg-surface` | `#1C1611` | Elevated cards, TemPad shell, timeline panels |
| `--bg-interactive` | `#261E17` | Hover states, active skill tiles, selected rows |
| `--bg-navy-ink` | `#111520` | ID Card dark navy backing and deep bezel wells |
| `--border-primary` | `#3A2D22` | Structural dividers and chamfered panel borders |
| `--border-accent` | `rgba(238, 125, 38, 0.45)` | Active module highlights and focus frames |
| `--text-primary` | `#F3EAD9` | Warm CRT cream headings and body text |
| `--text-muted` | `#B3A38E` | Secondary metadata and timestamps (WCAG AA on `#14100C` and `#1C1611`) |

### Brand & Semantic Colors
| Role | Token / Value | Usage |
|---|---|---|
| Primary Accent (TVA Orange) | `#EE7D26` | Primary CTAs, active tabs, AAT ribbon, ID card frame |
| Secondary Accent (Marigold) | `#F3A01E` | CHRONO body harmony, heatmap peak level, active highlights |
| Deep Rust Shadow | `#8E320B` | Secondary folded plane in AAT ribbon and low heatmap tiers |
| Success / Phosphor Green | `#34D399` | Live system status, oscilloscope readout, Loki `I` accent |
| Warning / Amber | `#FBBF24` | Pending model download notice, caution badges |
| Danger / Redline | `#E0492B` | Error states, redline alerts, destructive reset actions |

### GitHub Heatmap 5-Level TVA Scale
- Level 0: `#1E1813`
- Level 1: `#5C2E0E`
- Level 2: `#A84D12`
- Level 3: `#EE7D26`
- Level 4: `#FFC15E`

## 3. Typography & Data Formatting

- **Display / Section Headings:** `Bebas Neue` (condensed uppercase 1970s institutional display)
- **Body / Readable Copy:** `Plus Jakarta Sans` (clean, legible technical prose for recruiters)
- **Telemetry / Code / Metrics:** `Space Mono` with `font-variant-numeric: tabular-nums` for FPS, latency (`ms`), GPA, dates, and serial numbers
- **Hero `APRIO` Loki 5-Font Signature (Locked Permanently After Scramble):**
  - `A`: `Bungee` (industrial geometric display)
  - `P`: `UnifrakturMaguntia` (gothic blackletter)
  - `R`: `Shrikhand` (1960s retro poster script)
  - `I`: `Playfair Display` Italic (ornamental serif with subtle phosphor accent)
  - `O`: `Space Mono` Bold (retro CRT terminal monospace)
- **Layout Shift Rule for `APRIO`:** Every letter sits inside a fixed-width `inline-flex` slot (`w-[1.08em] h-[1.15em] justify-center items-baseline`) so font cycling causes zero horizontal reflow.
- **Date & Metric Format:** `MMM YYYY` (e.g. `Aug 2026`), latency in `ms` (e.g. `18 ms`), file sizes in `MB` (e.g. `20.6 MB`).

## 4. Layout, Spacing & Elevation

- **Viewport & Overflow:** Zero horizontal page overflow (`overflow-x-hidden` on root). Any wide table or CLI log stays inside its own scroll container.
- **Spacing Scale:** `4px` / `8px` grid with generous breathing room (`py-20` desktop sections, `max-w-6xl` content container) so retro framing never feels cramped.
- **Border Radius:** Disciplined retro-hardware corners (`rounded-none` or `rounded-sm` for terminal blocks, `rounded-xl` for TemPad outer chassis and ID Card). Avoid excessive pill shapes except compact filter chips.
- **CRT Scanlines:** Subtle 3px horizontal scanline overlay (`pointer-events-none`, low opacity `<= 0.08`) toggleable via `CRT FX: ON/OFF` and disabled automatically under `prefers-reduced-motion`.

## 5. Motion & Interaction

- **Motion Level:** `MOTION 3` (expressive yet purposeful).
- **Signature Interactions:**
  - Hero `APRIO`: stepped hard-cut font scramble with quadratic deceleration over ~2 seconds, settling permanently into 5 distinct fonts, followed by subtle single-letter ambient glitch every 3 to 4 seconds and hover re-scramble.
  - TVA ID Card: GPU-composited 3D perspective tilt on pointer move plus smooth 180-degree Y-axis flip on click/Enter.
  - TemPad OS: crisp scale/fade open and fullscreen maximize transition.
  - CHRONO: subtle compositor-only idle float plus 6 cel-animated pose states (`wave`, `confident`, `presenting`, `double-thumbs`, `celebrate`, `hover-float`) mapped across `SEC-01` to `SEC-05` and pointer hover/click interactions with spring squash-and-stretch transitions (`public/assets/chrono/*.webp`).
- **Reduced Motion:** Under `prefers-reduced-motion: reduce`, skip continuous scramble loops, disable CRT scanline flicker, stop CHRONO idle float, and use instant state swaps for card flip, CHRONO poses, and modals.

## 6. UI Copywriting, Tone & Anti-Clutter Rules

### 6.1 Tone & Domain Glossary
- **Languages:** Bilingual `EN` (default) and `ID`, switchable live from the Top Bar.
- **Voice:** Sharp, confident, human engineering voice with light 1970s terminal flavor. Never sacrifice recruiter clarity for lore.

| Preferred Term | Avoid | Context |
|---|---|---|
| `Launch Live Demo` | `Click Here`, `View` | Opening an interactive AI Lab project |
| `Download Model (20.6 MB)` | `OK`, `Proceed` | Model confirmation dialog CTA |
| `System Capabilities` | `Things I Know` | Skills and tools matrix heading |
| `Case Study` | `Portfolio Item` | Confidential or hardware project detail |
| `TemPad Console` | `Popup Menu` | Opening TemPad OS |

### 6.2 Strict UI Copy Rules
- **Banned Characters & Symbols:** Zero em-dashes, zero semicolons in UI text, zero Unicode emojis in UI surfaces, and zero generic AI icons (Sparkle, Magic, Robot).
- **Buttons & CTAs:** 2 to 4 words using `Verb + Object` (e.g. `Download CV`, `Open TemPad`, `Copy Email`). Never `Submit`, `OK`, `Yes`, or `Click here`.
- **Error Messages (3-Part, Blame-Free):** `What happened + Why + How to fix` (e.g. `Camera access was blocked. Browser permission is required for live SIBI detection. Allow camera access in your browser bar or switch to the CACNet sample demo.`).
- **Confirmation Dialogs:** Always state exact action, download size, and privacy impact before loading `.onnx` or `.task` models.
- **Anti-Redundant Descriptions (The New-Information Test):**
  - Never place small explanatory blurbs under every section heading or card that simply restate the title.
  - Secondary text (max 1 short sentence) is allowed only for constraints, non-obvious consequences, or actionable empty states.

## 7. Component & Accessibility Standards (WCAG 2.1 AA)

- **Mandatory UI States:** Every async view (GitHub Heatmap, CACNet ONNX, SIBI MediaPipe, Local RAG Simulator) must handle **Loading**, **Empty**, and **Error** states cleanly.
- **Keyboard & Focus:** Full `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, plus `/` and `Ctrl+K` shortcuts for TemPad OS, with high-contrast `#EE7D26` focus rings.
- **Modals & TemPad:** Close on `Escape` and backdrop click, trap focus while open, and adapt cleanly on mobile (`360px` to `639px`).
- **Contrast & Targets:** Minimum 4.5:1 normal text contrast, 3:1 large text and UI controls, minimum `44x44px` touch targets on mobile.
- **Icons:** Official `lucide-react` icons plus custom monochrome SVG brand icons styled strictly in `#F3EAD9` with `#EE7D26` hover state, always paired with `aria-label` on icon-only buttons.
