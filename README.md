# Brahmaputra Productivity

A React + TypeScript dashboard for productivity and appraisal workflows: user
signup/login, dashboards for individuals/teams/organizations, DPR tasks,
projects, files, reports, appeals, alerts, admin management and settings.

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Supabase (auth/data/storage client)
- Recharts for dashboard charts
- Tailwind CSS (via CDN in `index.html`)

## Getting Started

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Create `.env.local` from `.env.example` and point it at your own Supabase
   project:

   ```bash
   cp .env.example .env.local
   # edit VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
   ```

   The client fails fast with a clear message if these are missing. Only the
   **anon** key belongs in browser configuration; protect data with Supabase
   Row Level Security. Never commit `.env.local` or a service-role key.

3. Run the app:

   ```bash
   npm run dev
   ```

## Quality Checks

```bash
npm run typecheck   # TypeScript, no emit
npm run build       # production bundle
```

Both checks run automatically in GitHub Actions for pushes and pull requests.

## Project Structure

- `components/` — page-level and shared UI
- `components/dashboards/` — individual, team and organization dashboards
- `components/pages/` — routed pages (reports, files, admin, etc.)
- `lib/supabaseClient.ts` — configured Supabase client
- `types.ts`, `constants.tsx` — shared types and navigation config
