# MediNest — Doctor Appointment Booking Portal

A complete **Full Stack Web Development capstone project** based on the supplied Doctor Appointment specification and screen references. Patients can register, log in, manage a profile, book doctor appointments, upload reports, review their appointment cards, cancel upcoming bookings, browse hospital services, and discover doctors by department or specialty.

> **Educational/demo application.** The doctor directory and services are illustrative seeded data. This is **not** a production healthcare system, real clinic, telemedicine service, or HIPAA-compliant medical records solution. Do not upload real sensitive health information to a public demo.

## Features and requirement mapping

| Requested feature | Included implementation |
|---|---|
| Patient registration | Name, phone, email, password; server/client validation; password hashing |
| Login | JWT-based authentication, protected routes, login success toast |
| Patient dashboard | Default route after login; top nav, collapsible side menu, avatar, profile form, logout |
| My profile | Edit personal details; upload JPEG/PNG/WebP photo (2 MB max) |
| Book appointment | Department, specific doctor, date, time, comments, optional medical report, MongoDB persistence |
| My appointments | GET only authenticated patient's bookings; cards, year/status filters, cancel, download own report |
| Services | GET seeded services (healthcare, CT/X-ray, lab, gynae, Ayurveda, dental); clickable cards link to booking |
| Our Doctors | Public `/doctors` and patient `/dashboard/doctors` directories; search/department filters, featured doctor cards, doctor-specific booking |
| SPA | React 18 + Vite + React Router |
| State management | Redux Toolkit + React Redux; Redux thunk included by `configureStore` |
| UI | Tailwind CSS, purple/lavender visual identity, responsive design, service carousel, doctor cards, hover effects, FAQ accordion |
| Tests | React Testing Library / Vitest; Node built-in server-side unit tests |
| Version control & hosting | GitHub-friendly layout; Render backend configuration, Vercel frontend rewrite |

**Note:** Email/password registration is implemented rather than Google OAuth, which is optional in the assignment (“or”). Online video consultations / functional Join calls are not included because the written requirements do not specify a meeting provider or video backend. The screenshot visual language is adapted, not copied pixel-for-pixel.

## Tech stack

- Frontend: React, Vite, Redux Toolkit, React Redux, Redux thunk (included), React Router DOM, Tailwind CSS, Lucide React, React Hot Toast.
- Backend: Node.js, Express, Mongoose, MongoDB Atlas, bcryptjs, JWT, Zod, Multer, Helmet, CORS, rate limiting.
- Tests: Vitest, React Testing Library, @testing-library/user-event, Node test runner.

## Directory structure

```text
MediNest-Doctor-Appointment/
├── client/
│   ├── src/
│   │   ├── api/                 # Typed request handling / authorized report download
│   │   ├── app/                 # Redux store
│   │   ├── components/          # App shell, cards, forms, FAQ, logo
│   │   ├── features/            # Redux slices + async thunks
│   │   ├── pages/               # Home, Doctors, Login/Signup, Dashboard, Profile, Book, Appointments, Services
│   │   ├── utils/               # Date / formatting utilities
│   │   └── __tests__/           # React Testing Library tests
│   ├── vercel.json
│   └── .env.example
├── server/
│   ├── src/
│   │   ├── config/              # MongoDB connection
│   │   ├── middleware/          # JWT authentication, multipart file controls
│   │   ├── models/              # User, Doctor, Service, Appointment
│   │   ├── routes/              # REST API endpoints
│   │   └── utils/               # Zod data validation
│   ├── tests/
│   └── .env.example
├── docs/
├── render.yaml
└── package.json                # npm workspaces
```

## Capstone evaluation and submission materials

- **[Project summary](docs/PROJECT_SUMMARY.md)** — problem, target users, solution, architecture, capabilities, scope limits, and future improvements.
- **[Rubric-specific submission checklist](docs/SUBMISSION_CHECKLIST.md)** — all 13 scoring criteria, required deliverables, live verification, and screenshot checklist.
- **[15-minute recorded demo guide](docs/VIDEO_DEMO_SCRIPT.md)** — narration and screen-recording plan covering all 8 requested sections and 5 interview follow-ups.
- **[Architecture and data model](docs/ARCHITECTURE.md)** — diagram and design choices.
- **[API request examples](docs/API.md)** — endpoints, payloads and errors.

### Required links (fill in with real published URLs before submitting)

| Deliverable | Live URL |
|---|---|
| Frontend demo (Vercel or other provider) | **NOT DEPLOYED / INSERT REAL URL** |
| Backend health endpoint (Render or other provider) | **NOT DEPLOYED / INSERT REAL URL** |
| GitHub repository | **INSERT PUBLIC REPOSITORY URL** |
| Video demonstration | **NOT RECORDED / INSERT ACCESSIBLE VIDEO URL** |

Do not submit while required deliverables are missing. This package does not include an actual hosted deployment, published repository or video recording. Never claim tests or deployments passed until you verify them on your own machine/account.

## Run on your Windows PC (PowerShell)

**Prerequisites:** Node.js **20.19+** (recommended 22 LTS), npm, a MongoDB Atlas cluster, and internet for `npm install`.

**1. Extract the ZIP** and open its root folder in VS Code. Then in PowerShell:

```powershell
cd MediNest-Doctor-Appointment
npm install
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

**2. Update `server/.env`:**

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/medinest?retryWrites=true&w=majority
JWT_SECRET=PUT_A_LONG_RANDOM_SECRET_AT_LEAST_32_CHARACTERS_HERE
CORS_ORIGIN=http://localhost:5173
```

Replace the Atlas connection details, URL-encode special characters in the database password, and use a secret string with 32+ random characters. Use a dedicated Atlas database user with appropriate database permissions. Add your current IP in Atlas **Network Access** for local development. `client/.env` can stay as shown (the dev proxy points to port 5000).

**3. Start both servers:**

```powershell
npm run dev
```

- Frontend: **http://localhost:5173**
- Backend health: **http://localhost:5000/api/health**
- New services/doctors are inserted **automatically** the first time the backend connects. They are illustrative/demo records.

**4. Test the flow:** Browse the homepage and Our Doctors → filter/select a doctor → create account or log in (automatic after signup, selected doctor retained) → edit details/upload avatar → book appointment → check My appointments → filter by year → download report or cancel a future visit → open Services and FAQ.

## Doctor directory update

New in this version:

- The homepage shows three featured specialists retrieved from `GET /api/doctors`.
- **Our Doctors** lists all seven sample doctors, with name/specialty search and department filtering.
- Clicking a card navigates to `/book?doctorId=...&department=...`; the booking form validates the selected ID against the actual MongoDB doctor catalog and preselects the doctor and department.
- Visitors who aren't logged in are sent to signup with a safe return path and continue their selected doctor's booking afterward.
- Navigation includes the Doctors page in the public homepage header, signed-in top menu, patient sidebar and dashboard quick actions.
- See [Doctors update details](docs/DOCTORS_UPDATE.md) for routes, setup and test guidance.

There are no new packages, database schema changes, or additional environment variables for the doctor directory. Doctor profiles are fictional seeded data, not validated medical providers.

## Commands

| Command (from repository root) | Purpose |
|---|---|
| `npm install` | Install client and server dependencies |
| `npm run dev` | Run Express (5000) and Vite (5173) together |
| `npm run build` | Build production frontend in `client/dist/` |
| `npm test` | Run backend + frontend test suites |
| `npm run seed` | Re-run idempotent doctors/services seeds |
| `npm start` | Run production Express server |

## API overview

Base URL: `http://localhost:5000/api`. Send `Authorization: Bearer YOUR_JWT` to protected endpoints.

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | Uptime check |
| POST | `/auth/register` | Public | Patient signup |
| POST | `/auth/login` | Public | Patient login |
| GET | `/auth/me` | Protected | Get current patient |
| PATCH | `/users/me` | Protected | Edit profile |
| POST | `/users/me/avatar` | Protected | Upload patient photo, field `avatar` |
| GET | `/services` | Public | Browse hospital services |
| GET | `/doctors` | Public | Browse sample doctors, optional `department` query |
| GET | `/appointments?year=2027` | Protected | List patient appointments, optional year filter |
| POST | `/appointments` | Protected | Create booking, multipart fields: `doctorId`, `scheduledAt` (ISO timestamp), `comments`, optional `report` |
| PATCH | `/appointments/:id/cancel` | Protected | Cancel a future booked appointment |
| GET | `/appointments/:id/report` | Protected | Download the patient's attached report |

For sample request/response bodies see [docs/API.md](docs/API.md).

## Deploy to Render + Vercel

See step-by-step [docs/DEPLOY.md](docs/DEPLOY.md). The project is split into two deployable apps: Express API → **Render** and React SPA → **Vercel**. MongoDB Atlas stays external. Add environment variables in the respective hosting dashboards; do **not** commit `.env` files.

## Important implementation choices

- **Reports and avatars:** For a self-contained student demo, images and reports are stored in MongoDB rather than Render's ephemeral filesystem. Attachments are restricted by allowed MIME types and small size limits. Use private object storage and deeper content validation for a real system.
- **Authentication:** The JWT is stored in browser local storage for this demo; backend validates tokens on every private API call. For real patient data, review threat modeling, HTTPS enforcement, HTTP-only secure cookie sessions, MFA, consent, retention, audit logs, healthcare compliance, and role-based doctor/admin workflows before production use.
- **Scheduling:** Seeded doctors are examples. Bookings are prevented from using an already-booked doctor/time slot; appointment time is converted from the user's local timezone to UTC for storage.
- **Seed data:** Illustrative doctors and services, not actual availability, fees, consultation providers or clinical services.
- **No billing:** The requirements do not request payments, so no payment gateway is included.

## Verification note

The source has been statically parsed to check JS/JSX syntax. This workspace could **not** fetch npm packages because npm registry DNS queries failed, so dependency installation, automated test execution, and the Vite build **could not be run here**. Run `npm install`, `npm test`, and `npm run build` on your machine or CI and fix any environment-specific problems before submitting. See [docs/TESTING.md](docs/TESTING.md).

### Service cards and appointment flow

The service cards on the public home page and patient services page are interactive. Guests are directed to sign up. Signed-in patients are directed to appointment booking with an appropriate consultation department preselected where available. The selected service is shown in the booking page and included in the appointment notes. Diagnostic tests themselves are not directly scheduled through this demo's consultation booking form.
# MediNest-Doctor-Appointment-Module5-Capstone
MediNest is a full-stack doctor appointment booking platform built with React, Redux, Tailwind CSS, Node.js, Express.js, and MongoDB. Features include patient authentication, doctor discovery, appointment booking, profile management, healthcare services, and a responsive dashboard.
