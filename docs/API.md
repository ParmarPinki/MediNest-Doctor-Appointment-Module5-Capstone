# MediNest - REST API Documentation

**Project:** MediNest Doctor Appointment Booking System  
**Frontend (Vercel):** https://medi-nest-doctor-appointment-module.vercel.app  
**Backend (Render):** https://medinest-api.onrender.com  
**Production API base URL:** `https://medinest-api.onrender.com/api`  
**Local API base URL:** `http://localhost:5000/api`  
**Health check:** https://medinest-api.onrender.com/api/health  
**API style:** JSON over HTTPS; `multipart/form-data` for uploads

> **Demo and educational use only.** The doctors and services are sample records. Do not upload actual sensitive patient information to the public capstone demo. The API does not implement doctor/admin roles, payments, or a video-consultation service.

## 1. Overview

MediNest is a full-stack patient appointment application. The React client calls an Express REST API; MongoDB Atlas stores users, doctors, services, appointments, profile images, and optional report attachments.

The backend has **no `GET /` route**. Opening `https://medinest-api.onrender.com/` may return `{ "message": "Route not found" }`. Use `/api/health` to check whether the deployment is running.

### Endpoints at a glance

| Method | Endpoint | Authentication | Purpose |
| --- | --- | --- | --- |
| GET | `/health` | Public | Check API availability |
| POST | `/auth/register` | Public | Register a patient |
| POST | `/auth/login` | Public | Log in and receive a JWT |
| GET | `/auth/me` | Bearer JWT | Read signed-in patient's profile |
| PATCH | `/users/me` | Bearer JWT | Update full editable profile |
| POST | `/users/me/avatar` | Bearer JWT | Upload profile picture |
| GET | `/services` | Public | Get healthcare services |
| GET | `/doctors` | Public | Get doctor directory |
| GET | `/doctors?department=Dentistry` | Public | Filter doctors by department |
| GET | `/appointments` | Bearer JWT | List the signed-in patient's appointments |
| GET | `/appointments?year=2027` | Bearer JWT | Filter appointments by UTC calendar year |
| POST | `/appointments` | Bearer JWT | Book an appointment and optionally upload a report |
| PATCH | `/appointments/:id/cancel` | Bearer JWT | Cancel a future booked appointment |
| GET | `/appointments/:id/report` | Bearer JWT | Download the patient's own attached report |

All endpoint paths in this table are relative to the `/api` base URL.

## 2. Authentication and request conventions

- Registration and login return a JSON Web Token (JWT) with a **7-day expiration**.
- For protected routes, include the header `Authorization: Bearer YOUR_JWT_TOKEN`.
- JSON requests use `Content-Type: application/json`. File uploads use `multipart/form-data`; let the HTTP client generate the boundary automatically.
- Errors generally return JSON in the shape `{ "message": "Explanation" }`.
- API dates use ISO 8601 and appointment timestamps are stored in UTC. The frontend displays dates in the patient's local timezone.
- Profile and appointment endpoints are scoped to the authenticated patient. A patient cannot fetch another patient's appointment or report by changing an ID.
- The client stores the JWT in browser local storage in this educational implementation. It is **not** an enterprise-grade patient-data authentication design.

### Example: Bearer header

```http
Authorization: Bearer eyJhbGciOi...YOUR_TOKEN
```

## 3. Health check

### `GET /health`

**Access:** Public  
**Example URL:** https://medinest-api.onrender.com/api/health

**Success: `200 OK`**

```json
{
  "status": "ok",
  "app": "MediNest API"
}
```

## 4. Register a patient

### `POST /auth/register`

**Access:** Public  
**Content-Type:** `application/json`

**Request:**

```json
{
  "fullName": "Aarav Kumar",
  "email": "aarav@example.com",
  "phone": "+91 9876543210",
  "password": "Health12345"
}
```

**Validation:**

- `fullName`: 2-80 characters.
- `email`: valid address, up to 254 characters; normalized to lowercase.
- `phone`: 8-18 allowed characters (digits and supported phone punctuation).
- `password`: 8-72 characters; must contain at least one letter and one number.
- Extra fields are rejected by the request validator.

**Success: `201 Created`** (representative shape; IDs, tokens, and timestamps vary)

```json
{
  "token": "YOUR_SIGNED_JWT_TOKEN",
  "user": {
    "id": "REPLACE_WITH_ACTUAL_USER_ID",
    "fullName": "Aarav Kumar",
    "email": "aarav@example.com",
    "phone": "+91 9876543210",
    "gender": "",
    "dob": "",
    "address": "",
    "city": "",
    "state": "",
    "pincode": "",
    "avatar": "",
    "createdAt": "2026-11-28T00:00:00.000Z"
  }
}
```

The server stores only a **bcrypt password hash**, never the plaintext password, and never returns the hash to the client.

**Possible errors:** `400` invalid fields; `409` email already registered; `429` too many authentication attempts.

## 5. Log in

### `POST /auth/login`

**Access:** Public  
**Content-Type:** `application/json`

```json
{
  "email": "aarav@example.com",
  "password": "Health12345"
}
```

**Success: `200 OK`**

```json
{
  "token": "YOUR_SIGNED_JWT_TOKEN",
  "user": {
    "id": "REPLACE_WITH_ACTUAL_USER_ID",
    "fullName": "Aarav Kumar",
    "email": "aarav@example.com",
    "phone": "+91 9876543210",
    "gender": "",
    "dob": "",
    "address": "",
    "city": "",
    "state": "",
    "pincode": "",
    "avatar": "",
    "createdAt": "2026-11-28T00:00:00.000Z"
  }
}
```

**Possible errors:** `400` invalid request; `401` incorrect email/password; `429` rate limit.

## 6. Get the current patient

### `GET /auth/me`

**Access:** Bearer JWT

**Success: `200 OK`**

```json
{
  "user": {
    "id": "REPLACE_WITH_ACTUAL_USER_ID",
    "fullName": "Aarav Kumar",
    "email": "aarav@example.com",
    "phone": "+91 9876543210",
    "gender": "",
    "dob": "",
    "address": "",
    "city": "",
    "state": "",
    "pincode": "",
    "avatar": "",
    "createdAt": "2026-11-28T00:00:00.000Z"
  }
}
```

**Possible errors:** `401` missing, invalid, or expired JWT.

## 7. Update patient profile

### `PATCH /users/me`

**Access:** Bearer JWT  
**Content-Type:** `application/json`

The current backend expects **all editable profile fields** in this request, including optional fields as empty strings when unused. Email is not editable through this endpoint.

```json
{
  "fullName": "Aarav Kumar",
  "phone": "+91 9876543210",
  "gender": "Male",
  "dob": "2000-05-20",
  "address": "2 Lake Road",
  "city": "Bengaluru",
  "state": "Karnataka",
  "pincode": "560001"
}
```

**Validation:** `gender` is `""`, `Female`, `Male`, `Other`, or `Prefer not to say`; `dob` is an empty string or a real date formatted `YYYY-MM-DD`, not in the future. Address is limited to 200 characters; city/state to 60 each; pincode to 12. Other name/phone validations match registration.

**Success: `200 OK`**

```json
{
  "user": {
    "id": "REPLACE_WITH_ACTUAL_USER_ID",
    "fullName": "Aarav Kumar",
    "email": "aarav@example.com",
    "phone": "+91 9876543210",
    "gender": "Male",
    "dob": "2000-05-20",
    "address": "2 Lake Road",
    "city": "Bengaluru",
    "state": "Karnataka",
    "pincode": "560001",
    "avatar": "",
    "createdAt": "2026-11-28T00:00:00.000Z"
  }
}
```

**Possible errors:** `400` profile validation; `401` unauthorized.

## 8. Upload profile image

### `POST /users/me/avatar`

**Access:** Bearer JWT  
**Content-Type:** `multipart/form-data`

| Form field | Required | Value |
| --- | --- | --- |
| `avatar` | Yes | JPEG, PNG, or WebP image, maximum 2 MB |

File type is checked using MIME type and file-signature validation. The current implementation stores the image as a base64 data URI in the User document.

**Success: `200 OK`** returns `{ "user": { ... } }` with the updated `avatar` field (a `data:image/...;base64,...` string).

**Possible errors:** `400` missing/unsupported/invalid file; `401` unauthorized; `413` upload too large.

## 9. List hospital services

### `GET /services`

**Access:** Public

**Success: `200 OK`**

```json
{
  "services": [
    {
      "_id": "REPLACE_WITH_ACTUAL_SERVICE_ID",
      "name": "Dental Checkup",
      "description": "Routine dental consultations and oral health checkups.",
      "category": "Specialty Care",
      "icon": "smile",
      "tone": "lavender"
    }
  ]
}
```

The example shows one representative service. The deployed demo contains multiple seeded services. Results are sorted by `name` ascending. Service cards on the frontend may direct users to booking, but there is **no separate service-booking REST endpoint**.

## 10. List and filter doctors

### `GET /doctors`

**Access:** Public  
**Optional query:** `department`, an exact department name such as `Dentistry` or `Cardiology`.

**Examples:**

```text
GET /api/doctors
GET /api/doctors?department=Dentistry
```

**Success: `200 OK`**

```json
{
  "doctors": [
    {
      "_id": "REPLACE_WITH_ACTUAL_DOCTOR_ID",
      "name": "Dr. Aditi Sharma",
      "department": "Dentistry",
      "specialty": "Dental Surgeon",
      "experience": 8,
      "initials": "AS",
      "color": "#fce7f3"
    }
  ]
}
```

The excerpt omits Mongoose timestamps for brevity; doctor records also contain `createdAt` and `updatedAt`. Results are sorted by name ascending. Use the returned `_id` when booking.

## 11. Book an appointment

### `POST /appointments`

**Access:** Bearer JWT  
**Content-Type:** `multipart/form-data`

| Form field | Required | Value |
| --- | --- | --- |
| `doctorId` | Yes | Existing doctor's 24-character MongoDB ObjectId |
| `scheduledAt` | Yes | ISO 8601 date-time, e.g. `2027-05-21T09:00:00.000Z` |
| `comments` | No | Up to 1,000 characters; defaults to empty string |
| `report` | No | PDF/JPEG/PNG/WebP, maximum 3 MB |

**Booking rules:**

- Requested time must be at least **30 minutes in the future** and no more than **366 days ahead**.
- The doctor must exist in the doctor catalog.
- Two appointments with status `booked` cannot use the **same doctor and exact timestamp**. This is enforced both by a pre-check and a partial unique MongoDB index.
- The department is derived from the chosen Doctor on the server, rather than trusted from the form.
- Report content is validated before saving; the file bytes are embedded in the Appointment record.

**Success: `201 Created`** (simplified response)

```json
{
  "appointment": {
    "_id": "REPLACE_WITH_ACTUAL_APPOINTMENT_ID",
    "patient": "REPLACE_WITH_ACTUAL_USER_ID",
    "doctor": {
      "_id": "REPLACE_WITH_ACTUAL_DOCTOR_ID",
      "name": "Dr. Aditi Sharma",
      "department": "Dentistry",
      "specialty": "Dental Surgeon",
      "experience": 8,
      "initials": "AS",
      "color": "#fce7f3"
    },
    "department": "Dentistry",
    "scheduledAt": "2027-05-21T09:00:00.000Z",
    "comments": "Routine dental checkup",
    "status": "booked",
    "hasReport": false,
    "reportFilename": ""
  }
}
```

Actual records also include `createdAt`, `updatedAt`, and Mongoose version metadata; the response excludes raw report bytes.

**Possible errors:** `400` invalid doctor ID/time/report format; `401` unauthorized; `404` doctor not found; `409` conflicting slot; `413` large report.

## 12. List the patient's appointments

### `GET /appointments`

### `GET /appointments?year=2027`

**Access:** Bearer JWT  
**Optional `year` query:** integer from **2020 through 2100**, interpreted using UTC calendar-year boundaries.

**Success: `200 OK`** (simplified)

```json
{
  "appointments": [
    {
      "_id": "REPLACE_WITH_ACTUAL_APPOINTMENT_ID",
      "patient": "REPLACE_WITH_ACTUAL_USER_ID",
      "doctor": {
        "_id": "REPLACE_WITH_ACTUAL_DOCTOR_ID",
        "name": "Dr. Aditi Sharma",
        "department": "Dentistry",
        "specialty": "Dental Surgeon",
        "experience": 8,
        "initials": "AS",
        "color": "#fce7f3"
      },
      "department": "Dentistry",
      "scheduledAt": "2027-05-21T09:00:00.000Z",
      "status": "booked",
      "comments": "Routine dental checkup",
      "hasReport": false,
      "reportFilename": ""
    }
  ]
}
```

Results are sorted by `scheduledAt` descending and **only include the authenticated patient's bookings**. The `report` object and report bytes are not included in the list response.

**Possible errors:** `400` invalid year; `401` unauthorized.

## 13. Cancel a future appointment

### `PATCH /appointments/:id/cancel`

**Access:** Bearer JWT  
**Path parameter:** `id` is an appointment ObjectId owned by the patient.

Only an appointment with status `booked` **and** a scheduled time later than the current time can be cancelled.

**Success: `200 OK`**

```json
{ "message": "Appointment cancelled" }
```

The record remains in MongoDB, with `status` changed to `cancelled`. This is a soft cancellation, not deletion.

**Possible errors:** `400` invalid ID or not cancellable; `401` unauthorized; `404` not found / not owned by patient.

## 14. Download an appointment report

### `GET /appointments/:id/report`

**Access:** Bearer JWT

Returns the file **bytes**, not a JSON object, with headers similar to:

```http
Content-Type: application/pdf
Content-Disposition: attachment; filename="report.pdf"
X-Content-Type-Options: nosniff
```

The server retrieves a report only for an appointment belonging to the authenticated patient. There is no public report URL.

**Possible errors:** `400` invalid ID; `401` unauthorized; `404` no report / not owned by patient.

## 15. HTTP status and error reference

| Status | Meaning in MediNest |
| --- | --- |
| `200` | Successful GET, login, profile update, cancellation, download |
| `201` | Patient registered or appointment created |
| `400` | Validation failure, invalid IDs, appointment time, or unsupported file |
| `401` | Not signed in, invalid credentials, missing/expired bearer token |
| `403` | Browser request origin not allowed by configured CORS policy |
| `404` | Unknown route, doctor, appointment, or report |
| `409` | Duplicate email, duplicate record, or occupied appointment slot |
| `413` | Uploaded file exceeds configured size limit |
| `429` | Registration/login rate limit exceeded (20 attempts / 15 minutes per IP by default) |
| `500` | Unexpected server error; sensitive details are not sent to the client |

Typical error:

```json
{ "message": "Please log in to continue" }
```

CORS failures may appear as browser CORS errors rather than normal JSON responses because the browser refuses to expose the response to the frontend.

## 16. Hosting and environment configuration

**Render backend environment:**

```env
NODE_ENV=production
MONGODB_URI=<private MongoDB Atlas connection string>
JWT_SECRET=<private random secret at least 32 characters>
CORS_ORIGIN=https://medi-nest-doctor-appointment-module.vercel.app
```

**Vercel frontend environment:**

```env
VITE_API_URL=https://medinest-api.onrender.com/api
```

The public `VITE_API_URL` is intentionally visible in the browser. Never expose `MONGODB_URI`, `JWT_SECRET`, or real database credentials in frontend variables or this documentation. `PORT` is supplied by Render.

## 17. Useful links and scope notes

- [Live frontend](https://medi-nest-doctor-appointment-module.vercel.app)
- [Live backend health endpoint](https://medinest-api.onrender.com/api/health)
- [Doctors endpoint](https://medinest-api.onrender.com/api/doctors)
- [Services endpoint](https://medinest-api.onrender.com/api/services)
- `docs/ARCHITECTURE.md` - solution architecture and model relationships
- `docs/DATABASE_DESIGN.pdf` - database design report for capstone submission (upload to Google Drive and share a viewer link)

**Implementation-specific limitations:** Doctor and Service records are demo seed data. Appointment booking checks exact matching timestamps, not doctor working hours, consultation durations, or holidays. There is no doctor/admin management API, separate service booking, payment processing, notifications, or GenAI endpoint. Avatar files are stored as base64 inside User records; reports are stored inside Appointment documents. For an actual healthcare application, stronger patient privacy controls and private object storage would be required.

---

*Documentation prepared from the MediNest Express routes, Mongoose schemas, upload middleware, validation code, and current public deployment configuration. Example IDs and JWTs are placeholders, not actual credentials or live test output.*
