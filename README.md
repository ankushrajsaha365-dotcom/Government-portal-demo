# National Citizen Services Portal

A mobile-first, accessibility-focused digital public services monorepo enabling citizens to discover welfare schemes, access category-specific dashboards, and file or track department grievances from a unified portal.

> **Demo Status:** Built with mock and seeded data in accordance with [PROJECT_PLAN.md](./PROJECT_PLAN.md). No external government APIs or live citizen records are connected.

---

## Key Capabilities

| Citizen Segment | Core Services & Information |
|---|---|
| **Students** | Scholarships, examination notices, admissions, academic certificates, education loans |
| **Farmers** | Agricultural subsidies, crop insurance, mandi market prices, weather advisories, agri loans |
| **Senior Citizens** | Pension tracking, healthcare coverage, travel concessions, eldercare helplines |
| **Government Employees** | Payslips, leave balances, service records, transfer orders, official circulars |

**Cross-Cutting Modules**
- **Accessibility First:** Standard & High-Contrast modes, Normal & Large typography, Color-Friendly palette, and assistive helper captions (ported from [first.html](./first.html) into the Next.js application).
- **Grievance Redressal:** Ticket creation, department routing, priority tracking, and status history.
- **Role-Based Access Control:** Dedicated capabilities for `citizen`, `dept_officer`, and `admin` roles.
- **Security Baseline:** `helmet` HTTP security headers, strict CORS configuration, request validation pipes, and Zod contract sharing.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS |
| **Backend** | NestJS 11, Node.js, TypeScript, REST API (`/api/v1`) |
| **Database & ORM** | PostgreSQL 16, Prisma ORM (schema placeholder ready for Step 2) |
| **Shared Contracts** | `@gov-portal/shared` (TypeScript types, constants, Zod schemas) |
| **Testing** | Vitest (`apps/web`), Jest + Supertest (`apps/api`), Node test runner (`packages/shared`) |
| **Infrastructure** | Docker Compose, GitHub Actions CI |

---

## Repository Structure

```text
.
├── apps/
│   ├── web/                     # Next.js mobile-first frontend (:3000)
│   │   ├── app/
│   │   │   ├── (public)/        # Landing (/), OTP Login (/login), Schemes (/schemes)
│   │   │   ├── dashboard/       # Category dashboards (student, farmer, senior, employee)
│   │   │   ├── grievances/      # Grievance filing and ticket tracking
│   │   │   └── admin/           # Officer and administrator portal
│   │   ├── components/          # Accessible layout, header, footer, and UI modules
│   │   ├── locales/             # Localization message bundles
│   │   └── tests/               # Frontend unit tests
│   └── api/                     # NestJS backend API (:4000/api/v1)
│       ├── prisma/              # Prisma database schema
│       ├── src/
│       │   ├── common/          # Shared API helpers
│       │   └── modules/         # auth, users, schemes, grievances, notifications, admin
│       └── test/                # API e2e integration tests
├── packages/
│   └── shared/                  # Shared constants, domain types, and Zod validation
├── .github/workflows/ci.yml     # Automated build, typecheck, lint, and test pipeline
├── docker-compose.yml           # Local PostgreSQL 16 database container
├── PROJECT_PLAN.md              # Architecture specification and phased roadmap
└── first.html                   # Preserved standalone accessibility prototype
```

---

## Getting Started

### Prerequisites
- **Node.js** `>= 20.0.0` (verified on `v26.13.1`)
- **npm** `>= 10`
- **Docker** (optional for Step 1; required from Step 2 onward for PostgreSQL)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy the sample environment templates before running database-backed modules:
```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
```

| Variable | App | Default / Example | Purpose |
|---|---|---|---|
| `PORT` | `apps/api` | `4000` | Backend HTTP port |
| `CORS_ORIGIN` | `apps/api` | `http://localhost:3000` | Allowed frontend origin |
| `DATABASE_URL` | `apps/api` | `postgresql://postgres:postgres@localhost:5432/gov_portal?schema=public` | PostgreSQL connection string |
| `JWT_SECRET` | `apps/api` | `dev-only-change-in-production` | Local JWT signing secret |
| `NEXT_PUBLIC_API_URL` | `apps/web` | `http://localhost:4000/api/v1` | Backend API base URL |

### 3. Start Local Services
Start PostgreSQL via Docker Compose (optional in Step 1):
```bash
docker compose up -d postgres
```

Run both frontend and backend in development mode:
```bash
npm run dev
```

- **Web Portal:** `http://localhost:3000`
- **API Health Check:** `http://localhost:4000/api/v1/health`

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Run `apps/api` and `apps/web` concurrently in watch mode |
| `npm run build` | Build `@gov-portal/shared`, `@gov-portal/api`, and `@gov-portal/web` |
| `npm run typecheck` | Run TypeScript type checking across all workspaces |
| `npm run lint` | Run Next.js ESLint checks (`apps/web`) |
| `npm test` | Run unit and e2e tests across all workspaces |

---

## Phased Roadmap

1. **Phase 1 (MVP):** Monorepo scaffold, Prisma schema & seed data, mock OTP authentication with RBAC, 4 category dashboards, schemes directory, grievance tracking, admin panel, i18n, and PWA manifest.
2. **Phase 2:** Interactive eligibility checker, application lifecycle tracking, document locker, multi-channel notifications, expanded regional languages, and analytics.
3. **Phase 3:** Guided assistant, voice navigation, offline PWA caching, and approved official API integrations.

See [PROJECT_PLAN.md](./PROJECT_PLAN.md) for the complete specification and security checklist.
