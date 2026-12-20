# National Citizen Services Portal

[![CI](https://github.com/ankushrajsaha365-dotcom/Government-portal-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/ankushrajsaha365-dotcom/Government-portal-demo/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?logo=vercel&logoColor=white)](https://government-portal-demo-mx8z.vercel.app/)
![Next.js 15](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![NestJS 11](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![PostgreSQL 16](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![Accessibility WCAG 2.1 AA](https://img.shields.io/badge/Accessibility-WCAG%202.1%20AA-0B5394)

A mobile-first, accessibility-driven digital public services monorepo designed to unify government welfare scheme discovery, category-specific citizen dashboards, and department grievance redressal in one portal.

**Live Web Portal:** [https://government-portal-demo-mx8z.vercel.app/](https://government-portal-demo-mx8z.vercel.app/)

> **Disclaimer (Mock Data Environment):** This repository is a demonstration implementation aligned with [PROJECT_PLAN.md](./PROJECT_PLAN.md). All schemes, helplines, and workflows currently operate on mock/seeded data with no live government API integrations or raw identity number storage.

---

## Table of Contents

- [Overview & Citizen Segments](#overview--citizen-segments)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Repository Structure](#repository-structure)
- [Accessibility & Security](#accessibility--security)
- [Getting Started](#getting-started)
- [Routes & API Endpoints](#routes--api-endpoints)
- [Testing & Quality Checks](#testing--quality-checks)
- [Deployment](#deployment)
- [Roadmap & Progress](#roadmap--progress)

---

## Overview & Citizen Segments

The portal organizes public services around four core citizen categories alongside cross-cutting self-service modules:

| Segment / Role | Primary Needs & Capabilities | Portal Route |
|---|---|---|
| **Students** | Scholarships, exam notices, admissions, academic certificates, education loans | `/dashboard/student` |
| **Farmers** | Input subsidies, crop insurance, mandi market rates, weather alerts, agri loans | `/dashboard/farmer` |
| **Senior Citizens** | Old-age pensions, healthcare coverage, travel concessions, eldercare helplines | `/dashboard/senior` |
| **Government Employees** | Payslips, leave balances, service records, transfer orders, official circulars | `/dashboard/employee` |
| **Department Officers & Admins** | Scheme publishing, department directory management, grievance assignment (`dept_officer`, `admin`) | `/admin` |

**Implemented Highlights**
- **Interactive Schemes Directory (`/schemes`):** Keyword search, citizen category filters, and central/state/district level filtering powered by shared Zod contracts.
- **Persistent Accessibility Toolbar:** Four real-time modes ported from the initial [first.html](./first.html) prototype and persisted across routes via `localStorage`.
- **Shared Schema Validation:** End-to-end TypeScript types and Zod schemas shared between Next.js and NestJS through `@gov-portal/shared`.

---

## Architecture

```mermaid
flowchart LR
  Citizen["Citizen / Officer Browser"] --> Web["apps/web (Next.js 15 + Tailwind)"]
  Web -->|"Typed DTOs & Schemas"| Shared["packages/shared (Zod + TS)"]
  API["apps/api (NestJS 11 REST /api/v1)"] -->|"Typed DTOs & Schemas"| Shared
  Web -->|"HTTP / JSON (NEXT_PUBLIC_API_URL)"| API
  API -->|"Prisma ORM (Step 2+)"| DB[("PostgreSQL 16 (Docker)")]
```

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS | Mobile-first UI, accessible design tokens, static + client search |
| **Backend** | NestJS 11, Node.js, Express, TypeScript | Modular REST API (`/api/v1`), security headers, DTO validation |
| **Database & ORM** | PostgreSQL 16, Prisma ORM | Relational persistence (`docker-compose.yml` + `prisma/schema.prisma`) |
| **Shared Package** | `@gov-portal/shared`, Zod | Domain constants, role enums, validation schemas |
| **Testing** | Vitest (`apps/web`), Jest + Supertest (`apps/api`), `node:test` (`packages/shared`) | Unit and HTTP integration verification |
| **CI / Deployment** | GitHub Actions, Docker Compose, Vercel | Automated verification and frontend hosting |

---

## Repository Structure

```text
.
├── .github/
│   └── workflows/ci.yml             # CI pipeline: build, typecheck, lint, test
├── apps/
│   ├── api/                         # NestJS REST API (:4000)
│   │   ├── prisma/schema.prisma     # Prisma schema (Step 2 models target)
│   │   ├── src/
│   │   │   ├── common/              # Shared response builders
│   │   │   ├── modules/             # auth, users, schemes, grievances, notifications, admin
│   │   │   ├── app.controller.ts    # /api/v1/health endpoint
│   │   │   └── main.ts              # Helmet, CORS, global prefix, ValidationPipe
│   │   └── test/app.e2e-spec.ts     # Supertest HTTP integration suite
│   └── web/                         # Next.js frontend (:3000)
│       ├── app/
│       │   ├── (public)/            # Landing (/), OTP Login (/login), Schemes (/schemes)
│       │   ├── dashboard/           # Index (/dashboard) & student/farmer/senior/employee hubs
│       │   ├── grievances/          # Grievance filing & tracking view
│       │   └── admin/               # Officer & administrator console view
│       ├── components/              # AccessibilityProvider, AppHeader, AppFooter, SchemesDirectory
│       ├── lib/mock-schemes.ts      # Sample scheme catalog & filter helper
│       ├── locales/en.json          # English localization strings
│       ├── scripts/clean.mjs        # Clean prebuild & automatic @gov-portal/shared build
│       ├── tests/                   # Vitest unit suites (accessibility & scheme filtering)
│       └── vercel.json              # Vercel monorepo Next.js configuration
├── packages/
│   └── shared/                      # Shared domain constants, TS types & Zod schemas
├── docker-compose.yml               # Local PostgreSQL 16 service
├── first.html                       # Preserved standalone accessibility prototype
├── package.json                     # npm workspaces configuration
└── PROJECT_PLAN.md                  # Full architecture outlay & security checklist
```

---

## Accessibility & Security

### Accessibility (WCAG 2.1 AA Baseline)
Every page inherits persistent preferences managed by [`AccessibilityProvider`](apps/web/components/AccessibilityProvider.tsx) and CSS custom properties in [`globals.css`](apps/web/app/globals.css):
- **View Mode:** Standard View vs. High Contrast (`#000000` canvas, `#ffff00` focus/actions).
- **Typography Scale:** Normal Text (`16px`) vs. Large Text (`19px` root scale).
- **Color Mode:** Standard civic palette vs. Color-Friendly palette.
- **Assistive Captions:** Toggle inline screen-hint captions for navigation guidance.
- **Keyboard Navigation:** Skip-to-main-content link, `aria-pressed`/`aria-current` states, and high-visibility `:focus-visible` outlines.

### Security Baseline
- **API Hardening:** `helmet` HTTP security headers, environment-scoped CORS, and strict `ValidationPipe` (`whitelist: true`, `forbidNonWhitelisted: true`).
- **Privacy By Design:** No raw Aadhaar or sensitive government ID storage; mock/seeded data only until formal API onboarding.
- **Contract Integrity:** Client and server share Zod validation rules (`RequestOtpSchema`, `VerifyOtpSchema`, `CreateGrievanceSchema`, `AccessibilityPreferencesSchema`).

---

## Getting Started

### Prerequisites
- **Node.js** `>= 20.0.0`
- **npm** `>= 10`
- **Docker** (optional for Step 1; required from Step 2 onward for PostgreSQL)

### 1. Clone & Install
```bash
git clone https://github.com/ankushrajsaha365-dotcom/Government-portal-demo.git
cd Government-portal-demo
npm install
```

### 2. Environment Configuration
Copy the sample environment templates if customizing ports or origins:
```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
```

| Variable | Workspace | Default / Example | Description |
|---|---|---|---|
| `PORT` | `apps/api` | `4000` | Backend HTTP port |
| `CORS_ORIGIN` | `apps/api` | `https://government-portal-demo-mx8z.vercel.app` | Allowed frontend origin(s), comma-separated |
| `DATABASE_URL` | `apps/api` | `postgresql://postgres:postgres@localhost:5432/gov_portal?schema=public` | PostgreSQL connection URL |
| `JWT_SECRET` | `apps/api` | `dev-only-change-in-production` | Development JWT signing key |
| `NEXT_PUBLIC_API_URL` | `apps/web` | `http://localhost:4000/api/v1` | Optional API base URL (falls back to Web Preview mode on Vercel) |

### 3. Run Locally
```bash
# Optional in Step 1 (required from Step 2 onward):
docker compose up -d postgres

# Start both Next.js and NestJS (:4000) in watch mode:
npm run dev
```

- **Live Web Portal (Vercel):** [https://government-portal-demo-mx8z.vercel.app/](https://government-portal-demo-mx8z.vercel.app/)
- **API Health Endpoint:** `http://localhost:4000/api/v1/health`

---

## Routes & API Endpoints

### Web Application Routes (`apps/web`)
- `/` — Civic landing page with scheme search, live API status indicator, citizen category hubs, and national helplines
- `/schemes` — Searchable and filterable schemes directory (`?q=`, `?category=`, `?level=`)
- `/dashboard` — Citizen category dashboard selector
- `/dashboard/{student|farmer|senior|employee}` — Dedicated category hub routes
- `/grievances` — Citizen grievance submission & tracking module view
- `/login` — Mobile OTP sign-in module view
- `/admin` — Officer & administrator desk view

### REST API Endpoints (`apps/api`, prefix `/api/v1`)
- `GET /api/v1/health` — Service health metadata & registered modules list
- `GET /api/v1/{auth|users|schemes|grievances|notifications|admin}/status` — Module readiness checks

---

## Testing & Quality Checks

| Script | Scope | Description |
|---|---|---|
| `npm run dev` | Monorepo | Run API and web apps concurrently in watch mode |
| `npm run build` | All workspaces | Build `@gov-portal/shared`, `@gov-portal/api`, and `@gov-portal/web` |
| `npm run typecheck` | All workspaces | Run strict TypeScript checks (`tsc --noEmit`) |
| `npm run lint` | `apps/web` | Run Next.js ESLint checks |
| `npm test` | All workspaces | Run all unit and integration suites (20 tests across 3 workspaces) |

```bash
npm run build && npm run typecheck && npm run lint && npm test
```

---

## Deployment

### Frontend on Vercel (`apps/web`)
- **Live Production URL:** [https://government-portal-demo-mx8z.vercel.app/](https://government-portal-demo-mx8z.vercel.app/)
1. Import the repository in [Vercel](https://vercel.com/new) and set **Root Directory** to `apps/web`.
2. [`apps/web/vercel.json`](apps/web/vercel.json) and [`apps/web/scripts/clean.mjs`](apps/web/scripts/clean.mjs) ensure `@gov-portal/shared` compiles before `next build` executes.
3. *(Optional)* Set `NEXT_PUBLIC_API_URL` in Vercel Environment Variables once `apps/api` is hosted publicly. When unset, the frontend runs cleanly in **Web Preview** mode.

### Backend (`apps/api`)
Run `npm --workspace=@gov-portal/shared run build && npm --workspace=@gov-portal/api run build` and start with `npm --workspace=@gov-portal/api run start:prod` alongside a managed PostgreSQL 16 database.

---

## Roadmap & Progress

- **Phase 1 (MVP):**
  - [x] **Step 1:** Monorepo scaffold (`apps/web`, `apps/api`, `packages/shared`), CI workflow, Docker Compose, civic UI with 4 accessibility modes, and interactive mock schemes search
  - [ ] **Step 2:** Prisma schema & seed data for all 4 citizen categories
  - [ ] **Step 3:** Mock OTP authentication with JWT & RBAC (`citizen`, `dept_officer`, `admin`)
  - [ ] **Step 4–7:** Live category dashboards, database-backed schemes directory, grievance lifecycle & admin CRUD
  - [ ] **Step 8:** Localization (English + regional language via `next-intl`) and PWA manifest
- **Phase 2:** Eligibility engine, application tracking, document locker, multi-channel notifications, analytics
- **Phase 3:** Guided assistant, voice support, offline PWA mode, and approved government API integrations (e.g., Data.gov.in, IMD, API Setu / DigiLocker)

For complete requirements, data models, and compliance checklists, see [PROJECT_PLAN.md](./PROJECT_PLAN.md).
