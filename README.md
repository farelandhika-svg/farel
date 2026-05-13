# SIPEKAL - Sistem Pelaporan Kerusakan Fasilitas

SIPEKAL is a full-stack hospital facility management application built with Next.js 14, Drizzle ORM, and Neon PostgreSQL.

## 🚀 Deployment to Netlify (Recommended)

This project is pre-configured for **Netlify** with zero-configuration deployment.

### 1. Connect to Netlify
1. Log in to your [Netlify Dashboard](https://app.netlify.com/).
2. Click **"Add new site"** > **"Import an existing project"**.
3. Select **GitHub** and choose the repository where this code is pushed.

### 2. Configure Environment Variables
Netlify will automatically detect the settings from `netlify.toml`. You **MUST** add these environment variables in **Site Settings > Build & Deploy > Environment**:

| Variable | Description |
| :--- | :--- |
| `DATABASE_URL` | Your Neon PostgreSQL connection string |
| `NEXTAUTH_SECRET` | A random string for encryption |
| `NEXTAUTH_URL` | Your production URL (e.g., `https://your-site.netlify.app`) |

### 3. Build Settings
- **Build Command:** `npm run build`
- **Publish Directory:** `.next`

## 🛠 Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Database:** Neon PostgreSQL + Drizzle ORM
- **Auth:** NextAuth.js
- **Styling:** Tailwind CSS + ShadcnUI
