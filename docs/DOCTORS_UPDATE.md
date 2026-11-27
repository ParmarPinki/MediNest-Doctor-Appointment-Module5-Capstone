# Doctors directory — UI upgrade

This update adds a doctor directory to the existing MediNest capstone project, without changing the MongoDB schema or the backend API.

## New user journey

1. Visit the homepage and scroll to **Meet our doctors** (three featured sample profiles).
2. Select **View all doctors** to browse the entire directory.
3. Filter doctors by department or search by name, specialty, or department.
4. Click **Book appointment** on a doctor's card.
5. If already signed in, continue to the booking form with the **department and doctor preselected**.
6. If signed out, register/sign in first; the selected doctor's booking link is preserved across that process.
7. Choose a future date/time, optionally attach a report, and confirm.

### Routes

| Path | Access | Purpose |
|---|---|---|
| `/` | Public | Homepage, featured doctors |
| `/doctors` | Public | All doctors, search and department filter |
| `/dashboard/doctors` | Signed-in patients | Same directory within patient navigation |
| `/book?doctorId=...&department=...` | Signed-in patients | Booking with selection prefilled |

The directory reads the existing `GET /api/doctors` endpoint via Redux `loadDoctors`. Each doctor's details are stored in the database's `doctors` collection. The included seven doctor profiles are **demo-only examples**; they do not indicate live availability or represent a real medical provider.

## How to apply the patch

Extract `MediNest-doctors-page-update.zip` into the existing `MediNest-Doctor-Appointment` project folder (the patch ZIP starts with `client/` paths) and allow overwriting of changed frontend files. It does **not** modify your local `server/.env`, `client/.env` or any backend files; your MongoDB connection and local DNS adjustment remain intact.

Restart `npm run dev` if necessary and open `http://localhost:5173/doctors` or select **Our doctors** in the patient sidebar. Run `npm test` and `npm run build` locally before deployment.

## Scope notes

- Filtering is client-side over doctor records loaded from MongoDB, not a new search endpoint.
- Doctor cards use initials/placeholders rather than personal photographs. There are no fabricated ratings or claimed appointment slots.
- Appointment slot conflicts continue to be validated by the backend during booking.
- No changes to MongoDB collections, `.env` configuration, or deployment setup are required for this feature.
