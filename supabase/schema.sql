-- ============================================================================
-- PARTH RANPARIYA — DATA ANALYTICS PORTFOLIO
-- Complete Supabase PostgreSQL Schema, RLS Policies, Storage & Seed Data
-- ============================================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ============================================================================
-- 1. ADMIN USERNAME MAPPING (Zero passwords stored in frontend)
-- ============================================================================
create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  email text unique not null,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create policy "Authenticated admins can view admin_users"
  on public.admin_users for select
  to authenticated
  using (auth.uid() = id);

-- Secure RPC to resolve username -> email for Supabase Auth login
create or replace function public.resolve_admin_email(p_username text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email text;
begin
  select email into v_email
  from public.admin_users
  where lower(username) = lower(trim(p_username))
  limit 1;

  return v_email;
end;
$$;

grant execute on function public.resolve_admin_email(text) to anon, authenticated;

-- ============================================================================
-- 2. PROFILES TABLE
-- ============================================================================
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  hero_statement text not null,
  bio text not null,
  profile_image_url text,
  cv_url text,
  email text not null,
  whatsapp text not null,
  location text not null,
  linkedin_url text default '',
  github_url text default '',
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Public can read profiles"
  on public.profiles for select
  to anon, authenticated
  using (true);

create policy "Authenticated users can modify profiles"
  on public.profiles for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 3. PROJECTS TABLE
-- ============================================================================
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  short_description text not null default '',
  full_description text not null default '',
  category text not null default 'Data Analytics',
  technologies text[] not null default '{}',
  main_image_url text default '',
  gallery_images text[] not null default '{}',
  github_url text default '',
  live_demo_url text default '',
  project_date text default '',
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

create policy "Public can read published projects"
  on public.projects for select
  to anon
  using (is_published = true);

create policy "Authenticated users can manage all projects"
  on public.projects for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 4. EXPERIENCE TABLE
-- ============================================================================
create table if not exists public.experience (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  role text not null,
  start_date text not null,
  end_date text not null,
  description text not null default '',
  bullets text[] not null default '{}',
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.experience enable row level security;

create policy "Public can read published experience"
  on public.experience for select
  to anon
  using (is_published = true);

create policy "Authenticated users can manage experience"
  on public.experience for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 5. EDUCATION TABLE
-- ============================================================================
create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  degree text not null,
  start_year text not null,
  end_year text not null,
  score text default '',
  description text default '',
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.education enable row level security;

create policy "Public can read published education"
  on public.education for select
  to anon
  using (is_published = true);

create policy "Authenticated users can manage education"
  on public.education for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 6. SKILLS TABLE
-- ============================================================================
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.skills enable row level security;

create policy "Public can read active skills"
  on public.skills for select
  to anon
  using (is_active = true);

create policy "Authenticated users can manage skills"
  on public.skills for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 7. CERTIFICATES TABLE
-- ============================================================================
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  organization text not null,
  issue_date text not null,
  image_url text default '',
  pdf_url text default '',
  verification_url text default '',
  description text default '',
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.certificates enable row level security;

create policy "Public can read published certificates"
  on public.certificates for select
  to anon
  using (is_published = true);

create policy "Authenticated users can manage certificates"
  on public.certificates for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 8. SERVICES TABLE
-- ============================================================================
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  icon text not null default 'Database',
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.services enable row level security;

create policy "Public can read active services"
  on public.services for select
  to anon
  using (is_active = true);

create policy "Authenticated users can manage services"
  on public.services for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 9. SITE SETTINGS TABLE
-- ============================================================================
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  site_title text not null default 'Parth Ranpariya | Data Analyst & Data Analytics Enthusiast',
  seo_description text not null default 'Portfolio of Parth Ranpariya — Data Analyst & Data Analytics Enthusiast based in Ahmedabad, Gujarat.',
  accent_color text not null default '#22d3ee',
  email text not null default 'ranpariya012@gmail.com',
  whatsapp text not null default 'https://wa.me/919723198913',
  location text not null default 'Ahmedabad, Gujarat',
  linkedin_url text default '',
  github_url text default '',
  hero_statement text not null default 'I turn data into insights that make decisions clearer.',
  cv_url text default '/CV-Parth-Ranpariya.pdf',
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

create policy "Public can read site_settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

create policy "Authenticated users can manage site_settings"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 10. STORAGE BUCKETS & POLICIES
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('profile-images', 'profile-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('project-images', 'project-images', true, 10485760, array['image/jpeg', 'image/png', 'image/webp']),
  ('certificate-files', 'certificate-files', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']),
  ('cv-files', 'cv-files', true, 10485760, array['application/pdf'])
on conflict (id) do nothing;

create policy "Public read access for portfolio storage"
  on storage.objects for select
  to public
  using (bucket_id in ('profile-images', 'project-images', 'certificate-files', 'cv-files'));

create policy "Authenticated upload access for portfolio storage"
  on storage.objects for insert
  to authenticated
  with check (bucket_id in ('profile-images', 'project-images', 'certificate-files', 'cv-files'));

create policy "Authenticated update access for portfolio storage"
  on storage.objects for update
  to authenticated
  using (bucket_id in ('profile-images', 'project-images', 'certificate-files', 'cv-files'));

create policy "Authenticated delete access for portfolio storage"
  on storage.objects for delete
  to authenticated
  using (bucket_id in ('profile-images', 'project-images', 'certificate-files', 'cv-files'));

-- ============================================================================
-- 11. SEED DATA (Verified from CV-Parth Ranpariya.pdf)
-- ============================================================================
insert into public.profiles (name, title, hero_statement, bio, profile_image_url, cv_url, email, whatsapp, location, linkedin_url, github_url)
values (
  'PARTH RANPARIYA',
  'DATA ANALYST / DATA ANALYTICS ENTHUSIAST',
  'I turn data into insights that make decisions clearer.',
  'Currently working as a Data Analyst with practical knowledge of SQL, Excel, and data analysis. Skilled in analysing data, preparing reports, and generating useful insights to support better decision-making. Passionate about learning new tools and continuously improving data analysis skills.',
  '/parth.png',
  '/CV-Parth-Ranpariya.pdf',
  'ranpariya012@gmail.com',
  'https://wa.me/919723198913',
  'Ahmedabad, Gujarat',
  '',
  ''
);

insert into public.site_settings (site_title, seo_description, accent_color, email, whatsapp, location, hero_statement, cv_url)
values (
  'Parth Ranpariya | Data Analyst & Data Analytics Enthusiast',
  'Portfolio of Parth Ranpariya — Data Analyst & Data Analytics Enthusiast based in Ahmedabad, Gujarat. Specializing in SQL, Excel, Data Cleaning, Data Reporting, and Data Visualization.',
  '#22d3ee',
  'ranpariya012@gmail.com',
  'https://wa.me/919723198913',
  'Ahmedabad, Gujarat',
  'I turn data into insights that make decisions clearer.',
  '/CV-Parth-Ranpariya.pdf'
);

insert into public.skills (name, category, sort_order, is_active) values
  ('SQL', 'Data Analytics', 1, true),
  ('Data Analysis', 'Data Analytics', 2, true),
  ('Data Cleaning', 'Data Analytics', 3, true),
  ('Reporting', 'Data Analytics', 4, true),
  ('Excel Formulas', 'Excel', 5, true),
  ('Pivot Tables', 'Excel', 6, true),
  ('Charts', 'Excel', 7, true),
  ('Data Reporting', 'Excel', 8, true),
  ('Shopify', 'Other', 9, true),
  ('Customer Communication', 'Other', 10, true),
  ('Problem Solving', 'Other', 11, true);

insert into public.experience (company, role, start_date, end_date, description, bullets, sort_order, is_published) values
  (
    'Ascendum',
    'Customer Care Representative — Inbound',
    '2026',
    'Present',
    'Delivering clear, structured support and resolving customer inquiries across inbound communication channels.',
    array[
      'Handled customer queries and provided clear and timely support through calls and other communication channels.',
      'Resolved customer issues by understanding their concerns and providing appropriate solutions.'
    ],
    1,
    true
  ),
  (
    'Augmetic Pvt. Ltd.',
    'Internship',
    '2025',
    '2026',
    'Customized e-commerce storefronts and improved user experience and store performance.',
    array[
      'Customised Shopify themes using HTML and CSS to meet specific client requirements',
      'Implemented new features and optimised store speed and user experience'
    ],
    2,
    true
  );

insert into public.education (institution, degree, start_year, end_year, score, description, sort_order, is_published) values
  ('Grras IT Solutions | Ahmedabad', 'Data Analytics', '2026', 'Present', 'Ongoing', 'Practical training in SQL, Excel, Data Analysis, Data Cleaning, and Reporting.', 1, true),
  ('Lokmanya College | Ahmedabad', 'B.C.A', '2023', '2026', 'CGPA: 6.2', 'Bachelor of Computer Applications.', 2, true),
  ('SDHS School - Taravda | Amreli', 'Class XII Commerce (HSC)', '2021', '2023', 'Score: 76.96%', 'Higher Secondary Certificate in Commerce.', 3, true),
  ('SDSS School - Taravda | Amreli', 'Class X (SSC)', '2020', '2021', 'Score: 69.96%', 'Secondary School Certificate.', 4, true);

insert into public.certificates (name, organization, issue_date, description, is_published, sort_order) values
  ('AI Tool Workshop', 'BE10X', '2026', 'Completed workshop focused on practical AI tools and productivity workflows.', true, 1);

insert into public.services (title, description, icon, sort_order, is_active) values
  ('DATA ENTRY', 'Accurate, structured data entry and spreadsheet organization with strict attention to consistency and formatting.', 'FileSpreadsheet', 1, true),
  ('DATA CLEANING', 'Identifying and resolving duplicates, missing values, and formatting inconsistencies to prepare reliable datasets.', 'Sparkles', 2, true),
  ('DATA REPORTING', 'Building clear, actionable reports using Excel formulas, Pivot Tables, and structured summaries for decision-making.', 'FileBarChart2', 3, true),
  ('DATA VISUALIZATION', 'Transforming raw tables into clean charts and visual summaries that highlight key patterns and trends.', 'LineChart', 4, true),
  ('SQL', 'Writing structured SQL queries for filtering, aggregating, joining, and extracting meaningful insights from databases.', 'Database', 5, true);
