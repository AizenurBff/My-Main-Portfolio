# Supabase Setup Instructions

This portfolio uses Supabase as its backend database and storage provider.

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and create a new project.
2. Note your project's **API URL** and **anon public key** from Project Settings → API.
3. Generate a **service role key** (also in Project Settings → API) — keep this secret.

## 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_AVATAR_URL=  # optional: full URL to your profile photo
NEXT_PUBLIC_GITHUB_USERNAME=  # optional: your GitHub username for stats
```

> **Never** commit `.env.local` or expose `SUPABASE_SERVICE_ROLE_KEY` in frontend code. It is only used in server actions.

## 3. Run the Database Migration

In the Supabase Dashboard, go to **SQL Editor** and paste the entire contents of:

```
supabase/migrations/001_initial_schema.sql
```

Click **Run**. This creates:

- Tables: `profiles`, `skills`, `projects`, `experiences`, `education`, `certifications`, `social_links`, `contact_messages`
- Row Level Security (RLS) with public read policies
- Storage buckets: `profile-images`, `project-thumbnails`, `resumes`, `certificates`
- Updated-at triggers

## 4. Seed Your Content (Optional)

Insert your own data via the Supabase Dashboard Table Editor or SQL:

```sql
-- Example: insert a profile
insert into public.profiles (full_name, title, bio, email, location)
values ('Your Name', 'Full-Stack Developer', 'Your bio...', 'you@example.com', 'City');

-- Example: insert a project
insert into public.projects (title, description, category, technologies, github_url, live_url)
values ('Project Name', 'Description', 'web', ARRAY['Next.js','TypeScript'], 'https://github.com/you/repo', 'https://demo.vercel.app');
```

If you don't seed data, the site falls back to editable placeholder content in `lib/placeholder.ts`.

## 5. Profile Photo

Set `NEXT_PUBLIC_AVATAR_URL` to a public URL of your profile photo (e.g., a Supabase Storage public URL or any image CDN). Until set, a clean SVG placeholder is shown.

Upload your photo to the `profile-images` bucket (make it public) and use the public URL.

## 6. Contact Form

Contact submissions are stored in the `contact_messages` table via the server action in `lib/supabase/actions.ts`. The form uses Zod validation and runs entirely server-side — no secrets are exposed to the browser.

## 7. GitHub Statistics

Set `NEXT_PUBLIC_GITHUB_USERNAME` to your GitHub username. The `GithubStats` section fetches from the public GitHub API client-side. If unset or the API fails, it gracefully shows "--" values.

## 8. Admin Dashboard (Optional)

An admin dashboard for CRUD management can be added under `/admin` with Supabase Auth. Protected routes should verify the session server-side using `SUPABASE_SERVICE_ROLE_KEY` (server-only). Public visitors cannot access admin operations.

## 9. Deployment

- Push to GitHub and connect to [Vercel](https://vercel.com).
- Add the same environment variables in Vercel project settings.
- Point the production Supabase URL/keys at your production project.
- Run the migration against the production database.
