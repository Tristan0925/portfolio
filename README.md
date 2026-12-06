# Tristan Laquindanum React Portfolio

This portfolio is a Vite + React application in the `portfolio` folder.

## Run locally

```bash
cd portfolio
npm install
cp .env.example .env.local
# Edit .env.local and set DATABASE_URL to your PostgreSQL connection string.
# Run database/schema.sql once in your PostgreSQL database.
npm run dev
```

Open `http://localhost:5173`. The development command starts Vite and the local Node/Express API; Vite proxies `/api` requests to the API on port 3001.

## Database and API

The Projects page loads records from `GET /api/projects`. The Contact form posts validated inquiries to `POST /api/contact`, where they are stored without exposing them publicly. Both API routes use parameterized PostgreSQL queries through the `pg` package.

Run `database/schema.sql` against your PostgreSQL database to create the `projects` and `contact_messages` tables and insert or refresh the four portfolio projects. Never commit `.env.local` or put `DATABASE_URL` in client-side Vite variables such as `VITE_DATABASE_URL`.

For Vercel, add `DATABASE_URL` in **Project Settings → Environment Variables** for each environment you use, then redeploy. Vercel serves the functions in `api/` alongside the Vite frontend. The application returns a visible service error if the database is not configured or unavailable; configure the database before inviting people to use the contact form.

The contact table contains personal information. Review messages through your database provider's private console, restrict database access, and delete records when they are no longer needed. The public API does not include an endpoint for reading inquiries.

## Production build

```bash
npm run build
npm run preview
```

The generated deployment files are in `dist/`.

## Deploy to Vercel for free

1. Push this `portfolio` folder to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) with GitHub.
3. Select **Add New... → Project**.
4. Import the repository.
5. Set the following values:
   - **Framework Preset:** Vite
   - **Root Directory:** `portfolio` if the repository root contains the portfolio folder
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **Deploy**.

Vercel will build and publish the site with a free `*.vercel.app` URL. Every future push to the configured branch will trigger another deployment.

The included `vercel.json` rewrites all application routes to `index.html`, so routes such as `/contact`, `/projects`, and `/experience` work when visited directly or refreshed.

## Alternative: deploy with the Vercel CLI

```bash
npm install -g vercel
cd portfolio
vercel login
vercel
vercel --prod
```

Accept the Vercel project defaults unless prompted to change the project name or directory.
