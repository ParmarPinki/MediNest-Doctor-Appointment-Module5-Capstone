# Testing & manual quality-assurance checklist

## Automated tests

From root:

```powershell
npm install
npm test
npm run build
```

- Client: React Testing Library + Vitest checks FAQ accordion behavior, signup/login fields, and appointment card rendering.
- Server: Node test runner checks registration/profile input validation and appointment-time validation.
- `npm run build` confirms the client can be bundled for production.

These are **unit/component tests**, not a substitute for database-backed integration tests, security testing, or complete accessibility audit.

## Manual end-to-end tests

| # | Step | Expected |
|---|---|---|
| 1 | Visit `/signup`, submit an invalid email or short password | Validation feedback; no account created |
| 2 | Sign up with valid name, phone, email and strong password | Success toast; redirected to `/dashboard` |
| 3 | Log out, attempt incorrect password, then correct password | Error, then success toast and dashboard |
| 4 | Click My profile and edit contact/address | Data remains after refresh/login |
| 5 | Upload `.png` avatar under 2 MB | Image visible in header, sidebar, profile |
| 6 | Open booking, choose department and doctor | Doctors filtered to selected department |
| 7 | Enter a past appointment time | Booking rejected with validation message |
| 8 | Choose future date/time, add comment and optional PDF below 3 MB, confirm | Toast + redirect; MongoDB record created |
| 9 | Open My appointments, filter year and status | Card(s) displayed appropriately |
| 10 | Click report download | Uploaded document downloads for account owner |
| 11 | Attempt the same doctor/time twice | Second booking blocked (HTTP 409) |
| 12 | Cancel a future booking | Status becomes Cancelled; slot available again |
| 13 | Log into a *different* patient account | Other patient's appointments and reports are not visible |
| 14 | Open Services | All 6 seeded services appear |
| 15 | Test FAQ plus/minus toggles and landing services carousel | Interactive controls work |
| 16 | Test at widths 375px, 768px and 1440px | No clipped form fields or horizontal page overflow; sidebar toggle works |
| 17 | Refresh `/dashboard` and `/appointments` after deployment | Protected SPA route works without a 404 |

## Security-oriented checks

- Password hash cannot be fetched from `/auth/me`.
- Missing/expired/invalid JWT yields 401 for protected routes.
- Appointment/report access is scoped by patient ID.
- Uploaded file type and size limits are enforced server-side.
- CORS allows only specified frontend origins.
- Verify secrets and `.env` are not in the Git commit.

The project is a demonstration and **not** security-certified for medical data.
