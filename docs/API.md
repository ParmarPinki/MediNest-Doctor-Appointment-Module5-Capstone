# REST API examples

Base URL: `http://localhost:5000/api` locally; `https://your-render-service.onrender.com/api` when hosted.

## Register

`POST /auth/register`, `Content-Type: application/json`

```json
{
  "fullName": "Aarav Kumar",
  "email": "aarav@example.com",
  "phone": "+91 9876543210",
  "password": "Health12345"
}
```

Returns **201** with `{ "token": "...", "user": { "id": "...", "fullName": "...", ... } }`.

## Login

`POST /auth/login`

```json
{ "email": "aarav@example.com", "password": "Health12345" }
```

Returns **200** with a JWT + safe user details. Never send your JWT to third parties. Password hashes are never included in responses.

## Get / update profile

`GET /auth/me`: bearer token required.

`PATCH /users/me` requires **all** editable fields (empty strings accepted for optional fields):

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

`POST /users/me/avatar`: bearer token, multipart `avatar` file. JPEG/PNG/WebP, maximum 2 MB.

## Services and doctors

`GET /services`: public response `{ "services": [...] }`.

`GET /doctors`: public response `{ "doctors": [...] }`.

`GET /doctors?department=Dentistry`: restrict to the chosen department.

## Book appointment

`POST /appointments`, **multipart/form-data** with bearer token:

```text
doctorId = 24-character MongoDB ObjectId from /doctors
scheduledAt = 2027-05-21T09:00:00.000Z
comments = Regular checkup (optional)
report = PDF/JPG/PNG/WebP file (optional, 3 MB max)
```

The selected date must be at least 30 minutes in the future and within the next 366 days. A doctor cannot have two active bookings at the same instant. Appointments are saved with UTC timestamps and displayed in the patient's timezone.

## View appointments

`GET /appointments` or `GET /appointments?year=2027` with bearer token. Returns `{ "appointments": [{ "_id": "...", "doctor": { ... }, "department": "...", "scheduledAt": "...", "status": "booked", "comments": "...", "hasReport": true, "reportFilename": "..." }] }`. The authenticated patient only sees their own bookings.

`PATCH /appointments/:id/cancel` with bearer token cancels future bookings (status becomes `cancelled`).

`GET /appointments/:id/report` with bearer token downloads only the requesting patient's report. No publicly exposed file URL.

## HTTP errors

- `400`: Validation problem / invalid appointment time / invalid file type.
- `401`: Missing, invalid, or expired token.
- `403`: CORS-disallowed origin.
- `404`: Record or API route not found.
- `409`: Duplicate account or already-booked time slot.
- `413`: File too large.
- `429`: Too many authentication attempts.
- `500`: Unexpected server error (details not sent to client).
