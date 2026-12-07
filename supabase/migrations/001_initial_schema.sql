-- Portfolio database schema
-- Run this in the Supabase SQL Editor.

-- 1. profiles
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  title text not null,
  bio text not null default '',
  headline text,
  location text,
  email text not null,
  avatar_url text,
  resume_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. skills
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('frontend','backend','database','language','framework','tool','design')),
  icon text,
  created_at timestamptz not null default now()
);

-- 3. projects
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  short_description text,
  category text not null,
  thumbnail_url text,
  github_url text,
  live_url text,
  details_url text,
  technologies text[] not null default '{}',
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. experiences
create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  position text not null,
  company text not null,
  employment_type text not null check (employment_type in ('full-time','part-time','contract','freelance','internship')),
  location text,
  start_date date not null,
  end_date date,
  current boolean not null default false,
  summary text,
  responsibilities text[] not null default '{}',
  achievements text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. education
create table public.education (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  degree text not null,
  field_of_study text,
  start_date date not null,
  end_date date,
  current boolean not null default false,
  gpa text,
  honors text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. certifications
create table public.certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organization text not null,
  issue_date date not null,
  expiry_date date,
  credential_id text,
  credential_url text,
  certificate_url text,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. social_links
create table public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  url text not null,
  icon text,
  label text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 8. contact_messages
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new','read','replied','archived')),
  created_at timestamptz not null default now()
);

-- Updated-at triggers
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
begin
  for t in (
    select tablename from pg_tables where schemaname = 'public'
      and tablename in ('profiles','skills','projects','experiences','education','certifications','social_links','contact_messages')
  ) loop
    execute format('create trigger %I_updated_at before update on public.%I for each row execute function public.set_updated_at()', t.tablename, t.tablename);
  end loop;
end $$;

-- 9. Row Level Security
alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.projects enable row level security;
alter table public.experiences enable row level security;
alter table public.education enable row level security;
alter table public.certifications enable row level security;
alter table public.social_links enable row level security;
alter table public.contact_messages enable row level security;

-- Public read access to portfolio content
create policy "Public can view profiles" on public.profiles for select using (true);
create policy "Public can view skills" on public.skills for select using (true);
create policy "Public can view projects" on public.projects for select using (true);
create policy "Public can view experiences" on public.experiences for select using (true);
create policy "Public can view education" on public.education for select using (true);
create policy "Public can view certifications" on public.certifications for select using (true);
create policy "Public can view social links" on public.social_links for select using (true);

-- Public can submit contact messages; only authenticated can read them (admin)
create policy "Public can insert contact messages" on public.contact_messages for insert with check (true);
create policy "Authenticated can view contact messages" on public.contact_messages for select using (auth.role() = 'authenticated');

-- Admin: authenticated users can manage all portfolio content
create policy "Authenticated can manage profiles" on public.profiles for all using (auth.role() = 'authenticated');
create policy "Authenticated can manage skills" on public.skills for all using (auth.role() = 'authenticated');
create policy "Authenticated can manage projects" on public.projects for all using (auth.role() = 'authenticated');
create policy "Authenticated can manage experiences" on public.experiences for all using (auth.role() = 'authenticated');
create policy "Authenticated can manage education" on public.education for all using (auth.role() = 'authenticated');
create policy "Authenticated can manage certifications" on public.certifications for all using (auth.role() = 'authenticated');
create policy "Authenticated can manage social links" on public.social_links for all using (auth.role() = 'authenticated');
create policy "Authenticated can manage contact messages" on public.contact_messages for all using (auth.role() = 'authenticated');

-- 10. Storage buckets for images, resumes, certificates
insert into storage.buckets (id, name, public)
values ('profile-images', 'profile-images', true),
       ('project-thumbnails', 'project-thumbnails', true),
       ('resumes', 'resumes', false),
       ('certificates', 'certificates', false)
on conflict (id) do nothing;

-- Storage policies: public read for images/thumbnails; authenticated can write
create policy "Public can view profile images" on storage.objects for select
  using (bucket_id = 'profile-images');
create policy "Public can view project thumbnails" on storage.objects for select
  using (bucket_id = 'project-thumbnails');
create policy "Authenticated can upload profile images" on storage.objects for insert
  with check (bucket_id = 'profile-images' and auth.role() = 'authenticated');
create policy "Authenticated can upload project thumbnails" on storage.objects for insert
  with check (bucket_id = 'project-thumbnails' and auth.role() = 'authenticated');
create policy "Authenticated can upload resumes" on storage.objects for insert
  with check (bucket_id = 'resumes' and auth.role() = 'authenticated');
create policy "Authenticated can upload certificates" on storage.objects for insert
  with check (bucket_id = 'certificates' and auth.role() = 'authenticated');
