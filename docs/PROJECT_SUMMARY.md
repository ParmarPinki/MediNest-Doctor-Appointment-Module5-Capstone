# MediNest — Doctor Appointment Booking System

## Project overview

MediNest is a full-stack, single-page doctor appointment booking portal built as an educational capstone project. It connects a patient-facing React interface to a Node.js/Express REST API and MongoDB database. Patients register, maintain profile information, select a department and doctor, choose an appointment date and time, optionally attach a report, and review bookings from a personal dashboard.

## Real-world problem

Traditional appointment coordination can depend on repeated calls, informal records, and manual availability checks. Patients may struggle to keep track of booked visits or find the right department. A centralized digital workflow offers a more consistent way to request, review, and cancel appointments.

## Intended users

- Patients who need a straightforward self-service appointment portal.
- Developers and evaluators studying end-to-end SPA, API, database, and deployment concepts.

The current code has **patient accounts only**, not operational doctor/admin dashboards. It uses seeded fictional doctor and service data; it is not connected to a real hospital or clinical scheduling platform.

## Main capabilities

1. **Patient account:** Registration and login with client/server checks and bcrypt password hashing.
2. **Personal dashboard:** Profile editor, avatar upload and personalized navigation.
3. **Appointment workflow:** Department/doctor selection, date/time, comments, optional report upload, database persistence, and slot-conflict prevention.
4. **Patient history:** Personal appointment cards, year and status filters, report downloads, and cancellation of future bookings.
5. **Doctor discovery:** Featured doctors on the homepage, searchable/filterable directory, and preselected booking links using stored doctor records.
6. **Service discovery:** Server-provided list of sample hospital services with an accessible, responsive interface.
7. **UI enhancements:** FAQ accordion, services carousel, notification toasts and adaptable layouts.

## Technology

**Frontend:** React + Vite, Redux Toolkit, React Redux, React Router, Tailwind CSS.

**Backend:** Node.js, Express, Zod validation, bcryptjs, JWT, Multer, Helmet, rate limiting.

**Database:** MongoDB Atlas with Mongoose collections for Users, Doctors, Services and Appointments.

**Proposed deployment:** React on Vercel, API on Render, persistent database on Atlas. This repository contains deployment configuration, but **the package itself is not a deployed application**.

## Architecture and data flow

The patient interacts with a React SPA; async Redux thunks call the Express REST API; middleware checks authorization and parses files; server-side Zod validates inputs; Mongoose reads/writes collections; JSON responses update the UI. Appointments reference both the patient and the doctor. A partial unique MongoDB index prevents two currently booked appointments for the same doctor at the same instant. See `docs/ARCHITECTURE.md` for details.

## Engineering practices and scope limits

The code is organized by responsibility, validates data on the server, returns HTTP status codes, rate-limits authentication attempts, restricts file types/sizes, and requires a valid patient token to access their own appointments and reports. It includes basic component and validation tests and a CI workflow. Real healthcare use would require stronger session handling, consent and retention controls, privacy and regulatory review, audit logging, private object storage, actual doctor calendars, robust concurrency/integration tests, and monitoring. This is **not** a clinical system, not HIPAA-certified, and not a GenAI-powered application.

## Distinctive touches

- A patient-friendly department → named-doctor booking flow rather than a generic text field.
- Appointment conflict prevention at the database level.
- Restricted report downloads scoped to the current account.
- Appointment year/status filters and future-booking cancellation.

## Further improvements

Real availability slots and doctor working hours, rescheduling, notifications and reminders, admin/doctor roles, pagination, file storage outside the main document database, more automated integration/e2e tests, observability, and optional safe non-diagnostic assistance.

## Submission evidence to supply

Add links to the **public GitHub repository**, **live frontend**, **working backend API**, and **viewable 15-minute recorded demo**. Include actual, sanitized screenshots and real results from `npm test`, `npm run build` and live manual checks. See `docs/SUBMISSION_CHECKLIST.md` and `docs/VIDEO_DEMO_SCRIPT.md`.
