# Architecture and data model

```text
                         Browser / React SPA
                    ┌──────────────────────────┐
                    │ Pages + TailwindCSS       │
                    │ React Router             │
                    │ Redux Toolkit + Thunks   │
                    └─────────────┬────────────┘
                                  │ HTTPS REST / JWT
                                  ▼
                    ┌──────────────────────────┐
                    │ Node.js / Express API    │
                    │ Auth routes + Zod        │
                    │ Ownership checks         │
                    │ Multer (memory uploads)  │
                    └─────────────┬────────────┘
                                  │ Mongoose / TLS
                                  ▼
                    ┌──────────────────────────┐
                    │ MongoDB Atlas            │
                    │ User                    │
                    │ Doctor                  │
                    │ Service                 │
                    │ Appointment + report    │
                    └──────────────────────────┘
```

## Relationships

- **User** — one patient, stored with bcrypt password hash and optional avatar.
- **Doctor** — illustrative directory, department and specialty.
- **Service** — illustrative catalog of medical services.
- **Appointment** — belongs to **one User** via `patient` and **one Doctor** via `doctor`, plus `scheduledAt` UTC, department snapshot, comments, status and optional binary report.
- Index on `(doctor, scheduledAt)` for records with status `booked` prevents simultaneous active double bookings.

## React state

- `authSlice`: signup/login/session, update profile, avatar upload, logout.
- `catalogSlice`: fetch doctors and services.
- `appointmentSlice`: fetch, create, cancel appointments.
- Redux Toolkit's default middleware contains thunk; separate `redux-thunk` wiring is unnecessary.

## Route access

Public SPA routes: `/`, `/login`, `/signup`. Private SPA routes: `/dashboard`, `/profile`, `/book`, `/appointments`, `/services`. Browser storage keeps a demo session token. `Protected` checks authentication state and redirects unauthenticated visitors to login.

## Hosting topology

- **Vercel**: static Vite build, React Router fallback for SPA refreshes.
- **Render**: persistent Node API process, automatic GitHub deploys.
- **MongoDB Atlas**: persistent document database, including reports and avatar data.

The API uses strict origin allowlisting through `CORS_ORIGIN` and validates JWTs on private routes. No Render-local file persistence is assumed.

## What a clinical-grade version would require

Dedicated patient-data policies and consent, secure cookies or managed identity, MFA, audit logging, stronger RBAC, clinical staff workflows, medical file scanning and private object storage, encryption/key-management review, scheduling rules/timezone policy, notifications, backups, rate-limited uploads, monitoring, accessibility audits and jurisdiction-specific compliance. None of these should be assumed from this student demo.
