# MediNest - Doctor Appointment Booking Portal

MediNest is a full-stack doctor appointment booking application built as a Full Stack Web Development capstone project. Patients can create an account, explore doctors and healthcare services, manage their profile, book appointments, upload reports, and view or cancel upcoming appointments from a responsive dashboard.

> **Educational demo:** Doctors and services are illustrative sample records, not real providers. MediNest is not a production healthcare or telemedicine system. Please do not upload real medical records or other sensitive health information to the public demo.

## Live application

| Resource | Link |
|---|---|
| **Frontend - Vercel** | [Open MediNest](https://medi-nest-doctor-appointment-module.vercel.app/) |
| **Backend - Render** | [API health check](https://medinest-api.onrender.com/api/health) |
| **Doctors API** | [View doctors JSON](https://medinest-api.onrender.com/api/doctors) |
| **Services API** | [View services JSON](https://medinest-api.onrender.com/api/services) |
| **API documentation** | [docs/API.md](docs/API.md) |

**Production API base URL:** `https://medinest-api.onrender.com/api`

The backend root URL (`https://medinest-api.onrender.com/`) may return `Route not found` because API routes are available under `/api`. Use the health-check link above to verify the service.

## Features

| Feature | Implementation |
|---|---|
| Patient registration | Name, phone, email, password; client/server validation and hashed passwords |
| Login | JWT-based authentication, protected routes, and success notifications |
| Patient dashboard | Profile summary, navigation, sidebar, and appointment access |
| My profile | Update personal details and upload a profile photo (JPEG/PNG/WebP, up to 2 MB) |
| Our Doctors | Public doctor directory, search and department filters, and featured doctors |
| Doctor-specific booking | Select a doctor to open the booking form with doctor and department preselected |
| Book appointment | Select date/time, department and doctor; add comments or upload an optional report |
| My appointments | View appointment cards, filter by year/status, cancel eligible bookings, and download own reports |
| Healthcare services | Browse services with clickable cards that guide users toward consultation booking |
| Responsive interface | Tailwind CSS, mobile navigation, hover effects, service carousel, and FAQ accordion |

Registration uses email and password rather than Google OAuth. Consultation booking is implemented; video consultations and direct diagnostic test scheduling are not included.

## Tech stack

- **Frontend:** React 18, Vite, Redux Toolkit, React Redux, React Router DOM, Tailwind CSS, Lucide React, React Hot Toast.
- **Backend:** Node.js, Express.js, Mongoose, MongoDB Atlas, bcryptjs, JWT, Zod, Multer, Helmet, CORS, and rate limiting.
- **Testing:** Vitest, React Testing Library, and Node.js built-in test runner.
- **Deployment:** Vercel (frontend), Render (backend), and MongoDB Atlas (database).

## Project structure

```text
MediNest-Doctor-Appointment-Module5-Capstone/
|-- client/
|   |-- src/
|   |   |-- api/           # API client and authorized requests
|   |   |-- app/           # Redux store
|   |   |-- components/    # Reusable UI components
|   |   |-- features/      # Redux slices and async thunks
|   |   |-- pages/         # Application pages
|   |   |-- utils/         # Shared utilities
|   |   `-- __tests__/     # Frontend tests
|   |-- vercel.json
|   `-- .env.example
|-- server/
|   |-- src/
|   |   |-- config/        # MongoDB configuration
|   |   |-- middleware/    # Authentication and upload middleware
|   |   |-- models/        # User, Doctor, Service, Appointment
|   |   |-- routes/        # REST endpoints
|   |   `-- utils/         # Input validation helpers
|   |-- tests/
|   `-- .env.example
|-- docs/
|   |-- API.md
|   |-- ARCHITECTURE.md
|   |-- DEPLOY.md
|   |-- PROJECT_SUMMARY.md
|   `-- TESTING.md
|-- render.yaml
`-- package.json          # npm workspaces
```

## Run locally

**Requirements:** Node.js 20.19+ (Node 22 LTS recommended), npm, and a MongoDB Atlas cluster.

1. Clone the repository and open its root directory in VS Code.
2. Install dependencies and create local environment files:

```powershell
npm install
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

3. Set these variables in `server/.env` (replace placeholders with your own values):

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/medinest?retryWrites=true&w=majority
JWT_SECRET=GENERATE_A_SECURE_RANDOM_SECRET_AT_LEAST_32_CHARACTERS_LONG
CORS_ORIGIN=http://localhost:5173
```

For local development, `client/.env` can leave `VITE_API_URL` empty so Vite proxies `/api` to the backend on port 5000. Keep `.env` files out of Git.

4. Start the frontend and backend together:

```powershell
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend health:** http://localhost:5000/api/health

Sample doctors and services are seeded automatically when the backend initializes. After signing up, try **Our Doctors -> Choose doctor -> Book Appointment -> My Appointments**.

## Available commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start client and server in development mode |
| `npm run build` | Create the frontend production build |
| `npm test` | Run configured frontend and backend tests |
| `npm run seed` | Seed the sample doctors and services |
| `npm start` | Start the Express server |

## API overview

- **Local base URL:** `http://localhost:5000/api`
- **Production base URL:** `https://medinest-api.onrender.com/api`
- **Protected endpoints:** Pass `Authorization: Bearer YOUR_JWT`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | API health check |
| POST | `/auth/register` | Public | Register patient |
| POST | `/auth/login` | Public | Login |
| GET | `/auth/me` | Protected | Current patient profile |
| PATCH | `/users/me` | Protected | Update profile |
| POST | `/users/me/avatar` | Protected | Upload profile photo |
| GET | `/services` | Public | List healthcare services |
| GET | `/doctors` | Public | List/filter doctors |
| GET | `/appointments` | Protected | List patient's appointments (optional `year` query) |
| POST | `/appointments` | Protected | Book appointment with optional `report` |
| PATCH | `/appointments/:id/cancel` | Protected | Cancel an eligible appointment |
| GET | `/appointments/:id/report` | Protected | Download own medical report |

See [API documentation](docs/API.md) for request formats, responses, validation, and error codes.

## Deployment configuration

The application is deployed as two services connected to the same MongoDB Atlas database:

| Platform | Root directory | Build/start | Configuration |
|---|---|---|---|
| **Render** | `server` | `npm install` / `npm start` | `NODE_ENV`, `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN` |
| **Vercel** | `client` | `npm run build`, output `dist` | `VITE_API_URL` |

Production environment variable values:

```env
# Render
CORS_ORIGIN=https://medi-nest-doctor-appointment-module.vercel.app

# Vercel
VITE_API_URL=https://medinest-api.onrender.com/api
```

The Vercel API URL is public configuration, not a secret. Never expose `MONGODB_URI`, `JWT_SECRET`, or database passwords in frontend environment variables. Full setup details are in [docs/DEPLOY.md](docs/DEPLOY.md).

## Security and implementation notes

- Passwords are hashed, while protected routes use JWT authentication and patient-specific authorization.
- Booking validation and database indexing help prevent duplicate active appointments for the same doctor and time.
- Profile images and reports have file-type and size restrictions. Reports are downloaded only through an authenticated API endpoint.
- Medical files and avatars are stored in MongoDB for this educational demo, avoiding reliance on Render's ephemeral filesystem.
- The demo stores JWTs in browser local storage. A real patient-facing system would need additional safeguards such as secure cookie sessions, access controls, audit logs, stronger data governance, and compliance review.
- Doctors and services are fictional demonstration data. No payments, real medical consultations, or doctor/admin portals are provided.

## Documentation and testing

- [Project summary](docs/PROJECT_SUMMARY.md)
- [Architecture and database model](docs/ARCHITECTURE.md)
- [REST API documentation](docs/API.md)
- [Deployment guide](docs/DEPLOY.md)
- [Testing guide](docs/TESTING.md)

The project includes automated test files. Run `npm test` and `npm run build` locally or in CI to verify the current revision before submission. For the capstone demonstration, test signup/login, doctor search, appointment booking, profile updates, and appointment retrieval on the live website.
