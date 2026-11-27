# MediNest — Capstone Submission Checklist

**Important:** Source files and documentation are not proof of a working live deployment. Complete each manual item, check actual screens, and make sure each URL can be opened without being signed in to your account. The original capstone instructions and evaluation rubric are the source of truth.

## Required deliverables (do not submit if any required item is missing)

- [ ] **Public GitHub repository URL**. Push the entire extracted project, including `client/`, `server/`, `README.md`, and `docs/`. Do not commit `.env`, passwords, MongoDB connection strings, private patient data, or real uploaded medical reports.
- [ ] **Live frontend URL** (e.g. Vercel). Test in an incognito window, and verify deep links refresh rather than returning 404.
- [ ] **Live backend API** (e.g. Render) with correct Atlas access. Verify `GET /api/health` and `GET /api/services` respond.
- [ ] **Accessible demonstration video URL**. Share the recording with the evaluator's requested viewing permissions. Ensure the file actually plays from a different browser/account.
- [ ] **README with working project information**: summary, problem, features, stack, architecture, database structure, endpoints, setup, testing, deployment links, screenshots, limitations and demo link.
- [ ] **Required form/portal submission** with all live URLs placed in the correct fields and permissions confirmed.
- [ ] **Original work and attribution**. Understand and be able to explain every feature, relevant code, and all external assets/libraries. Attribute third-party resources appropriately; don't describe AI-assisted or template-derived work as wholly original if that would be misleading.

## Evaluation rubric coverage (weights total 100)

| Criterion | Weight | Current code-level evidence | Submission gap / evidence to collect |
|---|---:|---|---|
| Responsive UI/UX | 10 | Tailwind classes, responsive layouts, hamburger navigation, toast feedback | Test 375, 768, 1440 px, capture screenshots and fix any overflow |
| Database Design | 10 | Mongoose User, Doctor, Service, Appointment schemas and unique doctor/slot index | Demonstrate actual MongoDB records and relationships |
| API Design | 10 | Express REST routes with validation, statuses, protection, endpoints documented in `docs/API.md` | Test API calls against deployed server, include sample requests/results |
| Project Summary | 10 | README introduction and `docs/ARCHITECTURE.md` | Include real-world problem, target patients, workflow, outcome, constraints |
| Other Best Practices | 10 | Helmet, CORS, rate limiting, bcrypt hashing, auth checks, schema validation, CI workflow | Run tests/build, add coverage for integration flows; review accessibility & errors |
| Deployment and Accessible Weblink | 10 | Render + Vercel config and guide, not live URLs | Deploy both, test incognito, include valid URLs |
| Output as per Scope | 10 | Auth, dashboard/profile, booking/report, appointment history, year filter, services, FAQ/carousel | Verify all requirements work end-to-end on hosted app |
| GitHub README Description | 5 | Thorough README exists | Add live URLs, screenshots, actual test outcomes and recorded demo URL |
| Out-of-the-box Thinking | 5 | Doctor selection, clash prevention, private report download, cancel/filter | Explain usefulness; do not invent unbuilt capabilities |
| Validation | 5 | HTML/client checks, Zod server validation and restricted uploads | Show invalid form, date, duplicate slot and forged file handling |
| Video Demo | 5 | A presentation outline/script in `docs/VIDEO_DEMO_SCRIPT.md` | Record, verify sound and video, upload, share link |
| Modular Coding | 5 | Separate client feature slices/pages/components; server models/routes/middleware/utils | Explain division of responsibility and one reusable component |
| Folder Structure & Comments | 5 | Clear feature folders and a few explanatory comments | Add comments where needed for non-obvious logic, not narration of obvious lines |

## Essential live smoke test — record actual results

- [ ] Homepage, Login, Signup, Profile, Booking, Appointments, Services, and FAQ render without console errors.
- [ ] Signup saves a patient; password does not appear in returned user data.
- [ ] Login shows success toast and opens patient dashboard.
- [ ] Profile edits persist after page refresh.
- [ ] Avatar upload accepts valid image and rejects invalid files.
- [ ] Booking persists to MongoDB and appears under My Appointments.
- [ ] Year filter shows correct items; selected year can be changed.
- [ ] File upload and owner-only report download work with two distinct patient accounts.
- [ ] Duplicate doctor/time booking returns a conflict, and cancelling an upcoming booking works.
- [ ] Mobile navigation and responsive layout work at 375, 768 and 1440 px widths.
- [ ] Run `npm test` and `npm run build` and capture their actual outputs. Do not claim they passed if they did not.
- [ ] Try every submitted link in incognito, including the video; check that login isn't required to *view* the demo video.

## Screenshot capture ideas for GitHub README

1. Homepage and hero banner
2. Signup/login (no real patient details)
3. Dashboard and editable profile
4. Booking form and file upload
5. My Appointments with year filter and two cards
6. Services and responsive mobile menu

Save sanitized screenshots in `docs/screenshots/` only if you capture them from the **actual running app**; don't insert reference-design images as if they were output.

## Current verification limits

At the time these files were packaged, npm packages could not be fetched in this workspace, so frontend bundling, React Testing Library suite, integration testing against a live Atlas connection, and real deployment were **not** performed here. Follow `docs/TESTING.md` and `docs/DEPLOY.md` to verify. Recording the video and publishing URLs require access to your own hosting and recording accounts.
