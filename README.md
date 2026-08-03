# Shift Swap Board

A simple board where staff can post shifts to give away, see open shifts (newest first), and claim them.

## Stack

- Vite + React
- Tailwind CSS
- Supabase (Postgres + JS client)

## Local setup

1. Install dependencies:
   ```
   npm install
   ```
2. Create a Supabase project, then open the SQL editor and run [`supabase/schema.sql`](supabase/schema.sql) to create the `shifts` table.
3. Copy `.env.example` to `.env.local` and fill in your Supabase project values:
   ```
   VITE_SUPABASE_URL=your-project-url
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
   Both values are on your Supabase project's **Settings > API** page.
4. Run the dev server:
   ```
   npm run dev
   ```

## Deploying to Vercel

When you import this project into Vercel, add these Environment Variables in the project settings (Settings > Environment Variables):

| Name | Value |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public API key |

`.env.local` is gitignored and never committed — these values must be set directly in Vercel for the deployed app to connect to Supabase.
