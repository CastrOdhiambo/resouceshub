# Interactive Resource & File Portal

A 100% free, production-ready dashboard for sharing downloadable resources and a schedule/timetable, with a built-in admin area — built with Next.js (App Router), React, Tailwind CSS, and Lucide icons.

## Quick Start (Local)

**Windows:** double-click `setup.bat`
**Mac/Linux:** open Terminal in this folder and run `./setup.sh`

Either script will check for Node.js, install dependencies, build the app, and open `http://localhost:3000` in your browser automatically.

Don't have Node.js? Install the free LTS version from https://nodejs.org first.

## Manual Start (for development, with hot reload)

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Project Structure

```
app/                  Pages (App Router)
  page.tsx            Resource gallery (home)
  schedule/page.tsx   Timetable view
  admin/page.tsx      Admin panel
components/           Reusable UI components
data/                 resources.json + schedule.json (source data)
lib/                  types, theme provider, data store, optional Supabase stub
setup.bat / setup.sh  1-click local setup scripts
```

## How Data & Admin Editing Works

Base data ships in `data/resources.json` and `data/schedule.json` — plain JSON files, no database required, so it works on any free host.

When you add/edit/delete items in **Admin**, changes save instantly to your browser (localStorage) as an overlay on top of the base JSON — so you see them right away. To make changes **permanent for every visitor**:

1. In Admin, click **Export JSON** for Resources and/or Schedule.
2. Replace the corresponding file in `data/` with the downloaded one.
3. Commit and push (see deployment section) — your live site updates automatically.

### Want real-time, multi-user editing instead?

Swap the localStorage calls in `lib/dataStore.ts` for Supabase (free tier) — a ready-to-fill stub is in `lib/supabase.ts` with setup steps in the comments.

## Deploying to the Internet for Free (Vercel)

### 1. Push this project to GitHub

```bash
cd resource-portal
git init
git add .
git commit -m "Initial commit: Interactive Resource Portal"
```

Create a new empty repository on https://github.com/new (do NOT initialize it with a README), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Connect GitHub to Vercel

1. Go to https://vercel.com and sign up/log in for free (you can sign in directly with GitHub).
2. Click **Add New... → Project**.
3. Select the GitHub repository you just pushed.
4. Vercel auto-detects Next.js — leave all settings as default.
5. Click **Deploy**.

In under a minute, your site is live at a free URL like `https://your-repo-name.vercel.app`, with a free SSL certificate (`https://`) already set up.

### 3. Push future updates

Any time you make changes locally (e.g. editing `data/resources.json` after exporting from Admin):

```bash
git add .
git commit -m "Update resources"
git push
```

Vercel watches your GitHub repo and automatically rebuilds and redeploys within seconds of every push — no extra steps needed.

## Customization Tips

- **Branding/colors:** edit the `brand` color palette in `tailwind.config.js`.
- **Site title:** edit `metadata` in `app/layout.tsx`.
- **Add more schedule days or categories:** just add entries to `data/schedule.json` / `data/resources.json`, or use the Admin panel.
