# SUCHETA — Odisha Unified Women, Child & Nutrition Portal

> **Department of Women & Child Development and Mission Shakti, Government of Odisha**
> Serving 1.25 Crore women, children, and frontline workers across all 30 districts.

---

## Overview

**SUCHETA** (Unified Social Protection Registry and Entitlement Architecture) is a full-stack government digital platform that unifies welfare delivery, benefit monitoring, AI-assisted citizen support, and child protection under a single portal. It integrates 9 state welfare schemes, 71,000 Anganwadi Centres, and 11 legacy department systems into a coherent, accessible interface for citizens, field workers, supervisors, and state officers alike.

---

## Features

### 10 Platform Modules

| Module | Key Function |
|---|---|
| **Citizen Portal** | Profile view, DBT payment ledger, scheme enrollment, grievance filing |
| **NIRDHARA** | Single "Golden Record" per woman/child — unifies 11 legacy systems |
| **SATHI** | Simplified Odia app for 71,000 Anganwadi Workers (tasks, home visits, growth recording) |
| **DRUSTI** | Geospatial command centre for Secretary/Collectors (district KPIs, maps) |
| **PRAHARI** | Predictive AI sentinel — detects child growth faltering 3–4 weeks early |
| **RAKHYA** | Child protection case management with masked identities by default |
| **PRAVAHA** | End-to-end payment integrity monitoring across ₹18,957 Cr outlay |
| **Schemes Catalog** | Browsable catalog of all 9 welfare schemes with eligibility and documents |
| **Integration Tower** | Real-time status dashboard of 11 external system API integrations |
| **Public Dashboard** | Transparency metrics — coverage, nutrition indicators, scheme performance |

### AI Capabilities

- **SUCHeTa Sahayak** — Floating voice + text AI assistant (Gemini-powered) supporting English, Odia (`or-IN`), and Hindi (`hi-IN`)
- **Eligibility Screener** — Form-based checker that evaluates citizen profiles against all 9 schemes and returns personalised recommendations
- **Local RAG Fallback** — Full offline fallback using a built-in scheme knowledge base when the Gemini API is unavailable

### The 9 Welfare Schemes Covered

1. **Subhadra Yojana** — ₹10,000/year DBT in two ₹5,000 installments to women aged 21–60
2. **ICDS / Anganwadi Services** — Child healthcare and pre-school education (0–6 years)
3. **Supplementary Nutrition Programme (SNP)** — Take Home Ration, morning snacks, hot meals
4. **PM POSHAN** — School mid-day meal continuation for ages 6–14
5. **Samrudhha Anganwadi** — Infrastructure upgrades for 71,000 AWCs
6. **Mukhyamantri Sampoorna Pushti Yojana** — Targeted nutrition for adolescent girls and SAM/MAM children
7. **MAMATA Yojana** — ₹5,000 maternity cash transfer in two installments
8. **PMMVY** — Central maternity benefit (₹5,000 first child / ₹6,000 second child if girl)
9. **Odisha Nutrition Mission** — State-wide convergence to reduce stunting and wasting

### Accessibility & Multilingual Support

- UI in **English**, **Odia (ଓଡ଼ିଆ)**, and **Hindi (हिंदी)**
- Adjustable font size (**A−** small / **A** standard / **A+** large) — applied globally via `html` root class
- High-contrast mode
- Voice input and text-to-speech in all three languages

---

## Tech Stack

### Frontend
- **React 19** + **TypeScript 5.8**
- **Vite 6** (build tool with HMR)
- **Tailwind CSS v4**
- **React Router DOM v7**
- **Lucide React** (icons)
- **Motion** (animations)
- **Canvas Confetti** (celebration effects)

### Backend
- **Express.js** (Node.js API server in `server.ts`)
- **tsx** for TypeScript execution in development
- **esbuild** for production server bundling

### AI & Voice
- **Google Gemini API** (`@google/genai` v2.4, model: `gemini-3.7-flash`)
- **Web Speech API** — browser-native STT (`webkitSpeechRecognition`) and TTS (`SpeechSynthesis`)

---

## Project Structure

```
wcd/
├── server.ts               # Express server + Vite middleware + Gemini API routes
├── package.json
├── vite.config.ts
├── tsconfig.json
├── index.html
├── .env.example
├── public/
│   └── hero-video.mp4      # Landing page hero video
└── src/
    ├── App.tsx              # Root component: layout, module router, floating AI button, footer
    ├── main.tsx             # React DOM entry point
    ├── index.css            # Global styles
    ├── types/
    │   └── index.ts         # TypeScript interfaces (Person, Household, Scheme, RiskAlert, etc.)
    ├── context/
    │   └── AppContext.tsx   # Global state: role, language, active module, citizen, toasts
    ├── data/
    │   ├── mockData.ts      # Synthetic citizen/household/payment data for demo
    │   ├── moduleFaqs.ts    # Per-module FAQ content
    │   ├── schemeKnowledge.ts  # AI fallback RAG knowledge base (3 languages)
    │   ├── searchKnowledge.ts  # Global search index
    │   └── translations.ts  # EN/OR/HI UI string translations (40+ keys)
    ├── services/
    │   ├── geminiService.ts # Gemini API client + local RAG fallback
    │   └── speechService.ts # Web Speech API wrapper (STT + TTS)
    └── components/
        ├── ai/
        │   ├── SuchetaSahayakModal.tsx     # Voice + text AI chat modal
        │   └── EligibilityCheckerModal.tsx # Eligibility screener UI
        ├── common/           # OdishaLogo, LanguageSelector, GlobalSearchBar, HeroVideo, AudioWaveVisualizer, etc.
        ├── layout/
        │   └── Navbar.tsx
        └── modules/          # One component per platform module (CitizenPortal, NirdharaModule, etc.)
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+ (or [Bun](https://bun.sh))
- A **Google Gemini API key** (optional — the app runs with a rich fallback if not provided)

### Installation

```bash
git clone <repository-url>
cd wcd
npm install
```

### Environment Setup

Copy the example env file and add your credentials:

```bash
copy .env.example .env
```

Then edit `.env`:

```env
GEMINI_API_KEY="your_google_gemini_api_key_here"
APP_URL="http://localhost:3000"
```

> The app runs fully without `GEMINI_API_KEY` — it returns rich hardcoded scheme information and local RAG responses as a fallback.

### Development

```bash
npm run dev
```

Opens the full-stack app at **http://localhost:3000** with Express API + Vite HMR.

### Production Build

```bash
npm run build   # Builds frontend (Vite) + bundles server (esbuild → dist/server.cjs)
npm start       # Runs the production server
```

### Type Check / Lint

```bash
npm run lint    # Runs tsc --noEmit
```

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/health` | Health check — returns app name and timestamp |
| `POST` | `/api/gemini/chat` | AI chatbot — accepts `message`, `language`, `citizenContext`, `chatHistory` |
| `POST` | `/api/gemini/potential-eligibility` | Eligibility screener — accepts citizen profile, returns per-scheme assessments |

### Chat Request Example

```json
POST /api/gemini/chat
{
  "message": "Am I eligible for Subhadra Yojana?",
  "language": "en",
  "citizenContext": {
    "name": "Sunita Devi",
    "district": "Mayurbhanj",
    "schemes": ["MAMATA"],
    "childrenCount": 2,
    "isPregnant": false
  }
}
```

### Eligibility Screener Example

```json
POST /api/gemini/potential-eligibility
{
  "age": 30,
  "isPregnant": true,
  "lactating": false,
  "hasChildUnder6": true,
  "annualIncome": 80000,
  "district": "Koraput",
  "shgMember": true,
  "hasLandlessStatus": false
}
```

---

## Role-Based Access

The platform supports 5 user roles, each seeing a different scope of functionality:

| Role | Description |
|---|---|
| `citizen` | Self-service portal — entitlements, payments, grievances |
| `anganwadi_worker` | SATHI field app — daily tasks, growth measurements, home visits |
| `supervisor` | Sector-level oversight — worker performance, nutrition alerts |
| `collector` | DRUSTI district command dashboard |
| `state_officer` | Full platform access — all 30 districts, analytics, integration tower |

---

## Compliance & Standards

- **DPDP Act §9** — Child data privacy; all child protection records masked by default
- **Juvenile Justice Act §74** — Protected disclosure protocols for RAKHYA module
- **GIGW 3.0** — Government of India Web Guidelines compliance
- **NPCI / PFMS** — Payment delivery via Direct Benefit Transfer (DBT)

---

## Helplines

| Service | Number |
|---|---|
| Women Helpline | **181** |
| Childline | **1098** |
| Subhadra Helpline | **155335** |

---

## License

© 2026 Government of Odisha. All rights reserved.
This platform is designed and maintained by the Department of Women & Child Development and Mission Shakti, Odisha.
