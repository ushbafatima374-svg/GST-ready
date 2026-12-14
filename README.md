# GST Ready

An accessible, bilingual GST registration preparation assistant for small business owners in India.

## About the Project

GST registration can be confusing for first-time applicants because of technical terminology, lengthy multi-part forms, and differing document requirements across business structures.

**GST Ready** helps small business owners understand what information they need and prepare their details before visiting the official Goods and Services Tax portal ([gst.gov.in](https://www.gst.gov.in/)). It is an independent preparation tool: it does not submit registration applications, connect to government systems, or provide tax or legal advice.

## Problem Statement

First-time GST applicants—including sole proprietors, shopkeepers, mobile-only users, and people using keyboards or screen readers—often face usability and accessibility barriers during registration:

- Unfamiliar tax and regulatory terms (such as PAN, TRN, HSN, SAC, and business constitution types) without plain-language explanations or examples.
- Multi-stage navigation and mandatory-field indicators that can be difficult to track without clear progress cues and consistent labelling.
- Potential contrast, keyboard-reachability, error-recovery, and small-screen layout challenges in online registration forms.
- Uncertainty over which ownership, rental, identity, or bank documents apply to a specific business setup before starting the portal session.

GST Ready aims to solve these pre-filing challenges with simple explanations, English and Hindi support, and accessible interface patterns.

## Current Features

Only the initial welcome experience and introductory screens are currently implemented in code:

- **Welcome Screen (`src/components/WelcomeScreen.jsx`)**
  - Hero section introducing GST Ready with **Start preparation** and **How it works** actions.
  - Three overview cards describing the planned capabilities (*Guided preparation*, *Document checklist*, and *Ready-to-use summary*).
  - Three-step **How it works** section on the same page, jumped to via smooth scrolling (respecting `prefers-reduced-motion`) and heading focus management.
  - Prominent independent-tool notice explaining that GST Ready does not register businesses, submit forms, or provide tax advice.
- **Preparation Introduction Screen (`src/components/PreparationIntro.jsx`)**
  - Opened from **Start preparation**; outlines four categories of information to gather beforehand (*Identity and PAN details*, *Business structure and trade details*, *Principal place of business*, and *Bank account details*).
  - Includes a link to the official GST portal (`https://www.gst.gov.in/`), a shortcut to **Help**, and a **Back to welcome screen** button.
- **Help Screen (`src/components/HelpScreen.jsx`)**
  - Opened from the top navigation **Help** button or from the preparation introduction screen.
  - Answers common questions about scope, government independence, tax advice, and target users, with a **Back** button returning to the previous view.
- **English and Hindi Language Selector (`src/components/Navbar.jsx`, `src/data/translations.js`)**
  - Switches all currently implemented text across the navigation bar, welcome screen, *How it works* section, preparation introduction screen, Help screen, and footer between **English** (`en`) and **हिन्दी** (`hi`).
  - Updates `<html lang>` and `document.title` dynamically in `src/App.jsx`.
- **Navigation and Layout Foundations (`src/App.jsx`, `src/index.css`, `src/App.css`)**
  - Client-side view switching using React state (`welcome`, `prepare`, `help`), skip-to-main-content link, `:focus-visible` keyboard outlines, focus transfer to the active view's `<h1>` on navigation, and responsive CSS layouts for desktop and mobile viewports.

> **Note:** The interactive multi-step preparation wizard, form inputs, validation, personalised checklist generator, and printable summary are **not yet implemented**.

## Planned Features

- Guided registration preparation
- PAN, PIN, IFSC, mobile and email validation
- Tailored document checklist
- Printable registration summary
- Browser-based local saving
- Complete keyboard and screen-reader accessibility

## Technology Stack

Verified from `package.json`, `vite.config.js`, and `src/`:

- **UI Framework:** React (`^19.3.1`) and React DOM (`^19.3.1`)
- **Build Tool & Dev Server:** Vite (`^8.4.3`) with `@vitejs/plugin-react` (`^6.3.1`)
- **Styling & Typography:** Vanilla CSS (`src/index.css`, `src/App.css`) with CSS custom properties, Flexbox/CSS Grid, and `Inter` + `Noto Sans Devanagari` fonts
- **Linting:** Oxlint (`^1.97.0`, configured in `.oxlintrc.json`)
- **Type Definitions:** `@types/react` (`^19.3.3`) and `@types/react-dom` (`^19.3.0`)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (developed with Node.js `v26.15.0` and npm `11.21.3`)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```powershell
git clone https://github.com/ushbafatima374-svg/GST-ready.git
cd GST-ready
```

### 2. Install Dependencies

```powershell
npm install
```

> **Windows PowerShell note:** If PowerShell blocks `npm` due to execution policy (`npm.ps1 cannot be loaded because running scripts is disabled on this system`), use `npm.cmd` instead (for example, `npm.cmd install`, `npm.cmd run dev`, `npm.cmd run build`).

### 3. Start the Development Server

```powershell
npm run dev
```

Vite serves the application locally (by default at `http://localhost:5173/`).

### 4. Production Build & Other Scripts

The following scripts are defined in `package.json`:

- **Production build** (outputs to `dist/`):
  ```powershell
  npm run build
  ```
- **Lint source files** (runs `oxlint`):
  ```powershell
  npm run lint
  ```
- **Preview production build locally**:
  ```powershell
  npm run preview
  ```

## Accessibility

GST Ready targets **WCAG 2.2 Level AA**.

Foundational accessibility structure implemented so far includes semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`), one `<h1>` per view, a skip-to-content link, `aria-pressed` states on language controls, visible `:focus-visible` outlines, programmatic focus management when switching views, and a high-contrast `#173B65` navy and `#F7F8FA` light palette.

**Current testing status:** Full keyboard-only testing, NVDA screen-reader verification, automated accessibility scans, and mobile viewport audits have **not yet been completed** for the application. No WCAG 2.2 Level AA conformance is claimed until full testing is carried out and documented.

## Privacy

GST Ready is intended to help users prepare business information locally on their own device and does **not** submit any data to the official GST portal or any external backend server.

**Current data-storage implementation:** Because the interactive preparation form has not been built yet, the application does **not** currently collect user input or write anything to `localStorage`, `sessionStorage`, cookies, or a backend database. Only transient React UI state (`language`, `activeView`, and `previousView` in `src/App.jsx`) is held in memory during the session and resets on page reload. *(Note: `index.html` loads `Inter` and `Noto Sans Devanagari` font stylesheets from Google Fonts.)*

## Project Documentation

- [GST Ready Accessibility & Usability Audit (PDF)](./docs/GST-Ready-Accessibility-Usability-Audit.pdf) — Desk research, official documentation review, Chrome screenshot visual inspection (`SCR-01`), WCAG 2.2 Level AA applicability notes, and evidence log.
- [Editable Audit Source (HTML)](./docs/GST-Ready-Accessibility-Usability-Audit.html) — Source document used to generate the audit PDF.

## Project Status

**Under development.** The project currently provides the bilingual welcome screen, preparation introduction overview, and help screen while the guided preparation workflow and local persistence are planned.

## Disclaimer

GST Ready is an independent preparation tool, not an official government application or tax advisory service. Users must verify information against official GST guidance.
