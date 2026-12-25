<div align="center">

# 🎞️ KODEX DESIGNS — LO-FI RETRO RGB THEME PORTFOLIO

**A zero-dependency, tactile portfolio template engineered in semantic HTML5, modern CSS3, and vanilla JavaScript.**

[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Grid_&_Variables-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Dependencies](https://img.shields.io/badge/Dependencies-Zero-141311?style=for-the-badge)](#architecture--design-tokens)
[![License: MIT](https://img.shields.io/badge/License-MIT-00FFCC?style=for-the-badge)](LICENSE)

[Live Demo](#deployment) • [Core Features](#key-features) • [Design Tokens](#architecture--design-tokens) • [Customization](#customization-guide) • [Deployment](#deployment)

</div>

---

## Overview

Most developer and creative portfolios rely on heavy JavaScript frameworks or identical minimalist templates. **Kodex Designs** approaches the browser like an analog darkroom table and photocopied independent zine—pairing saturated paper-yellow stock, off-grid rotated proof cards, translucent masking tape, SVG halftone dot screens, and Risograph RGB channel misregistration with fast, accessible static engineering.

> **Built for speed and longevity:** Ships as three static files (`index.html`, `styles.css`, `script.js`) with no npm build step, no runtime bloat, and full offline compatibility.

---

## Key Features

### 🖼️ Interactive Contact-Sheet & Case-Study Lightbox
- **Tactile Card Inspection:** Tilted proof cards lift off the desk and square up on hover or click, casting hard-offset ink shadows.
- **Native `<dialog>` Case-Study Modal:** Clicking **Open Case Study** dynamically populates a full-screen lightbox with project imagery, halftone overlays, role/stack specs, challenge/outcome breakdowns, and live/source links.
- **Dual-Axis Live Filtering:** Combine instant category tabs (`All`, `Web Apps`, `Visual Design`, `Photography`) with real-time keyword search across titles, stacks, and summaries.

### 🎛️ Persistent Desk Controls (`localStorage`)
- **Paper Stock Switcher:** Toggle seamlessly between **Yellow Zine Stock** (`#E8E0C0`) and **Darkroom Charcoal** (`#1B1915`), persisting across sessions.
- **Fluid Typography Scaling:** One-click **Text Size** toggle scales root typography (`1rem` → `1.15rem`) without breaking grid proportions.

### 📑 Full-Featured Editorial Sections
| Section | Purpose | Interactive / Visual Highlights |
| :--- | :--- | :--- |
| **00. Masthead & Hero** | Brand identity & positioning | Risograph RGB offset title, status stamp, pinned featured proof card |
| **01. Selected Work** | Project archive & case studies | Category filter tabs, keyword search bar, rotatable cards, `<dialog>` modal |
| **02. Services** | Deliverables & capabilities | Three-column stapled note cards with itemized technical specs |
| **03. Experience** | Career & academic timeline | Chronological ledger with dashed ink rules |
| **04. Toolkit & Stack** | Daily software & craft stack | Interactive hover-reactive tag clouds grouped by discipline |
| **05. Collaborator Notes** | Client & partner social proof | Balanced 2×2 grid of tilted editorial quote slips |
| **06. Direct Dispatch** | Lead capture & quick contact | Validated inquiry form + one-click clipboard email copy with live feedback |

### ♿ Accessibility & Motion Discipline
- Full keyboard support (`Tab`, `Enter` / `Space` to inspect cards, `Esc` to dismiss modals).
- Screen-reader announcements via `aria-live="polite"` status regions for clipboard and form actions.
- Automatic animation reduction via `@media (prefers-reduced-motion: reduce)`.

---

## Architecture & Design Tokens

All visual styling is driven by CSS custom properties in `styles.css`, locking in a deliberate **Lo-Fi** aesthetic system:

| Token | Day Stock (`:root`) | Darkroom (`html.darkroom-mode`) | Role |
| :--- | :--- | :--- | :--- |
| `--bg-paper` | `#E8E0C0` | `#1B1915` | Primary background surface |
| `--bg-card` | `#DDD2A8` | `#26231D` | Elevated card & note stock |
| `--bg-input` | `#F2ECD4` | `#141311` | Form fields & search input |
| `--ink` | `#141311` | `#E8E0C0` | Primary typography, borders & hard shadows |
| `--riso-magenta` | `#FF006E` | `#FF006E` | Risograph right-channel text offset & focus ring |
| `--riso-cyan` | `#00FFCC` | `#00FFCC` | Risograph left-channel text offset |

**Typography System Collision:**
- **Display Headers:** `Times New Roman` / `Georgia` (heavy editorial serif with `±3px` RGB channel shadows)
- **Body Copy:** `Helvetica Neue` / `Arial` (clean grotesque readability)
- **Metadata & Controls:** `Courier New` (monospace frame numbers, dates, tags, and buttons)

---

## Repository Structure

```text
kodex-portfolio/
├── index.html      # Semantic sections, inline SVG halftone/checker patterns & case-study modal
├── styles.css      # Theme variables, responsive CSS Grid layouts, paper-lift hover animations
├── script.js       # Combined category/keyword filter, modal hydration, clipboard & form logic
└── README.md       # Documentation
