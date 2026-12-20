# National Citizen Services Portal: Initial Project Outlay

## 1. Goal
A single web portal (mobile-first, installable as a PWA) where citizens across the country can find and track services, schemes, grievances and updates relevant to their category:

| Category | Core needs |
|---|---|
| Students | Scholarships, exam notices, admissions, certificates, loans |
| Farmers | Subsidies, crop insurance, market (mandi) prices, weather alerts, loan schemes |
| Senior citizens | Pensions, healthcare schemes, travel concessions, helplines |
| Government employees | Payslips, leave, service records, transfers, circulars |

Cross-cutting: grievance filing and tracking, notifications, search, multi-language, accessibility.

## 2. Recommended Tech Stack (MVP)
- **Frontend:** Next.js (React) + TypeScript + Tailwind CSS, PWA enabled
- **Backend:** Node.js with NestJS (or Express) + TypeScript, REST API
- **Database:** PostgreSQL (with Prisma ORM)
- **Auth:** JWT + OTP login (mobile number); role-based access control (RBAC)
- **Search:** PostgreSQL full-text search (upgrade to OpenSearch later)
- **File storage:** S3-compatible bucket (documents, certificates)
- **i18n:** next-intl (English + regional languages)
- **Deploy:** Docker + GitHub Actions CI/CD

## 3. User Roles
1. `citizen` (sub-type: student / farmer / senior / employee)
2. `dept_officer` (department staff who handle grievances and publish schemes)
3. `admin` (manages departments, users, content)

## 4. Core Modules
1. **Auth and Profile:** OTP signup/login, choose category, profile completion, document locker
2. **Category Dashboards:** personalised home per category (see table above)
3. **Schemes Directory:** list, filter, eligibility checker, apply or track application
4. **Grievance System:** file, attach documents, get ticket ID, track status, escalate
5. **Notifications:** in-app, SMS, email; announcements by category and region
6. **Search and Help:** global search, FAQ, chatbot (later phase)
7. **Admin Panel:** CRUD for schemes, notices, departments; analytics; grievance assignment
8. **Accessibility and Language:** large-text mode, screen-reader support, language switcher

## 5. Data Model (core tables)
```
users(id, name, phone, email, role, category, state, district, language, created_at)
profiles(user_id, dob, gender, income_band, occupation_details JSONB, aadhaar_or_id_hash)
departments(id, name, level[central/state/district], contact_info)
schemes(id, title, description, category, department_id, eligibility JSONB,
        benefits, documents_required, start_date, end_date, status)
applications(id, user_id, scheme_id, status, submitted_at, remarks)
grievances(id, user_id, department_id, subject, description, status,
           priority, assigned_to, created_at, resolved_at)
grievance_updates(id, grievance_id, actor_id, message, status, created_at)
notifications(id, user_id, title, body, channel, read, created_at)
documents(id, user_id, type, file_url, verified, uploaded_at)
audit_logs(id, actor_id, action, entity, entity_id, timestamp)
```

## 6. Suggested Folder Structure
```
gov-portal/
├── apps/
│   ├── web/                 # Next.js frontend
│   │   ├── app/
│   │   │   ├── (public)/    # landing, login, schemes
│   │   │   ├── dashboard/
│   │   │   │   ├── student/
│   │   │   │   ├── farmer/
│   │   │   │   ├── senior/
│   │   │   │   └── employee/
│   │   │   ├── grievances/
│   │   │   └── admin/
│   │   ├── components/
│   │   └── locales/
│   └── api/                 # NestJS backend
│       ├── src/modules/
│       │   ├── auth/
│       │   ├── users/
│       │   ├── schemes/
│       │   ├── grievances/
│       │   ├── notifications/
│       │   └── admin/
│       └── prisma/schema.prisma
├── packages/
│   └── shared/              # shared types and validation
├── docker-compose.yml
├── .github/workflows/ci.yml
└── README.md
```

## 7. Security and Compliance Checklist
- HTTPS everywhere; secure headers; rate limiting on OTP and login
- Hash or encrypt sensitive IDs; never store raw ID numbers
- Role-based access on every endpoint; audit logging
- Input validation; protection against XSS, CSRF, SQL injection
- Data protection and privacy law compliance; clear consent and privacy policy
- Follow government accessibility (WCAG 2.1 AA) and security guidelines
- Use mock or sample data until real integrations are formally approved

## 8. Phased Roadmap
**Phase 1 (MVP, 4-6 weeks)**
- Auth (OTP), profiles, category selection
- 4 category dashboards with static and seeded scheme data
- Schemes directory with search and filters
- Basic grievance filing and tracking
- Admin panel for schemes and grievances
- English + 1 regional language

**Phase 2**
- Eligibility checker, application tracking, document locker
- SMS/email notifications, more languages
- Analytics dashboard

**Phase 3**
- Chatbot assistant, voice support, offline mode
- Integrations with official APIs (weather, mandi prices, scholarship portals) where permitted
- Native mobile app if needed

## 9. Ready-to-Paste Prompt for Antigravity
```
Build a mobile-first national citizen services portal as a monorepo
(Next.js + TypeScript + Tailwind for the frontend, NestJS + Prisma +
PostgreSQL for the backend). Follow PROJECT_PLAN.md in this repo.

Start with Phase 1:
1. Scaffold the monorepo with the folder structure in section 6.
2. Create the Prisma schema from section 5 and seed sample data for
   schemes in each category (students, farmers, senior citizens,
   government employees).
3. Implement OTP-based auth (mock the SMS provider) with role-based access.
4. Build a landing page and four category dashboards.
5. Build the schemes directory with search and filters.
6. Build the grievance module (file, track, update status).
7. Build a simple admin panel.
8. Add i18n (English + one regional language), a PWA manifest,
   Docker Compose, and a README with setup instructions.

Work step by step, run the app and tests after each step, and show me
the results before moving to the next one. Use mock data only.
```

## 10. Next Steps
1. Create a new GitHub repo (or use your old one) and add this file as `PROJECT_PLAN.md`.
2. Open the repo in Antigravity and paste the prompt from section 9.
3. Review each step the agent completes before moving on.
4. Decide your target country and languages so content can be localised.
