# Deploy MediNest (GitHub → Render + Vercel + MongoDB Atlas)

## 1. Push to GitHub

From the extracted project root:

```powershell
git init
git add .
git commit -m "Build full-stack MediNest patient portal"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/medinest-doctor-appointment.git
git push -u origin main
```

`.gitignore` prevents committing `.env`, `node_modules`, and build output. The ZIP does not contain a Git repository; initialize your own.

## 2. Prepare MongoDB Atlas

1. Create/choose an Atlas cluster and database user under **Database Access**.
2. Under **Network Access**, allow your current IP for local testing.
3. Copy the **Drivers / Node.js** SRV URI and enter your database name (`medinest`). URL-encode reserved characters in passwords.
4. For **Render's changing outbound IPs**, Atlas may require an allowed egress IP range. On a basic/dynamic Render service, if you cannot allowlist fixed outbound IPs, adding `0.0.0.0/0` allows network access from anywhere. **This reduces network restrictions and should only be used with a strong, limited-permission database user, TLS, no public credentials, and appropriate project security controls.** Prefer fixed egress/private networking when available. This is an Atlas Network Access rule; it is **not** your backend's CORS setting.
5. The local Windows DNS workaround that may be needed for an ISP does not generally need to be copied into Render. Only investigate DNS separately if Render shows an actual DNS error.

## 3. Deploy Express backend to Render

1. Render → **New → Web Service**, connect the GitHub repo.
2. Name: `medinest-api` (or your choice).
3. **Root Directory:** `server`
4. **Runtime:** Node.
5. **Build Command:** `npm install`
6. **Start Command:** `npm start`
7. Add these environment variables:

```text
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
JWT_SECRET=<random 32+ character secret>
CORS_ORIGIN=https://YOUR-FRONTEND.vercel.app
```

Do not provide `PORT` on Render: Render assigns it. The API listens on `0.0.0.0` and uses `process.env.PORT`.

8. Deploy. Confirm `https://YOUR-BACKEND.onrender.com/api/health` responds with `{"status":"ok","app":"MediNest API"}`.
9. Automatic seed creates sample doctor/service data on first connection. If deploy fails with `MONGODB_URI is required`, invalid URI, DNS, or Atlas IP access errors, fix Atlas/Render environment and redeploy.

**Alternative:** You can deploy via `render.yaml` Blueprint. Set the two required manual environment values when prompted, review the secret generation, and verify the Root Directory.

## 4. Deploy frontend to Vercel

1. Vercel → **Add New → Project**, import the same GitHub repo.
2. **Root Directory:** `client` (important).
3. **Framework Preset:** Vite.
4. **Build Command:** `npm run build`.
5. **Output Directory:** `dist`.
6. Set one environment variable:

```text
VITE_API_URL=https://YOUR-BACKEND.onrender.com/api
```

7. Deploy. `client/vercel.json` rewrites SPA routes to `index.html`; direct refresh of `/appointments` should work.
8. Copy the **actual** frontend URL and set it on Render's `CORS_ORIGIN` exactly as shown (no ending `/`). Redeploy/restart Render backend if the env changed. For multiple allowed frontend origins, separate with commas.

`VITE_API_URL` is baked into the Vite build and must include `/api`. Rebuild Vercel after changing the value. Do not put MongoDB URI or JWT secrets into Vercel frontend env vars.

## 5. Final production smoke test

- `GET /api/health` works on Render.
- Landing page, signup, login and direct `/dashboard` route refresh work on Vercel.
- New user signup succeeds and can save profile details/photo.
- Book future appointment with a seeded doctor and optionally upload a small report.
- Appointment is visible on the user's own account, can be filtered and cancelled.
- The same doctor/time booking from another user produces a conflict response.
- Report downloads only for the logged-in owner.
- Services and FAQ load, hamburger menu works on mobile and desktop.

## Common issues

| Symptom | What to check |
|---|---|
| Vercel frontend shows network error | `VITE_API_URL` including `/api`; Render API live; CORS origin matches Vercel URL |
| Render crashes on startup | `MONGODB_URI`, `JWT_SECRET` length, database user, Atlas network access |
| MongoDB DNS/SRV error locally | Try another network or DNS resolver after confirming Atlas URI; no need for forced DNS patch on Render unless Render also fails |
| Image or report missing | Allowed MIME type and size limit; MongoDB connection working |
| Direct link `/book` 404 on Vercel | `client/vercel.json` present, project root set to `client` |
| Booking rejected | Date 30+ minutes in future, within one year, valid seeded doctor ID, slot not already taken |

A custom domain is optional. Real patient data requires additional infrastructure/security and privacy compliance before clinical use.
