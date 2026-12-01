# Supabase Setup Guide

## 1. Run Schema & Seed SQL
1. Open your Supabase project dashboard -> **SQL Editor**.
2. Copy the contents of `supabase/schema.sql` and run it.
3. This creates:
   - Tables: `profiles`, `projects`, `experience`, `education`, `skills`, `certificates`, `services`, `site_settings`, `admin_users`
   - Row Level Security (RLS) policies
   - Storage buckets: `profile-images`, `project-images`, `certificate-files`, `cv-files`
   - RPC function `resolve_admin_email(p_username)`
   - Seed data from Parth Ranpariya's CV

## 2. Create Admin User (Secure Authentication)
1. Go to **Authentication -> Providers -> Email** and disable **"Confirm email"** (or confirm manually) and disable public signups if desired (**Authentication -> Settings -> Allow new users to sign up = OFF**).
2. Go to **Authentication -> Users -> Add user -> Create new user**:
   - Email: `ranpariya012@gmail.com` (or your preferred admin email)
   - Password: set your secure password (e.g., `parth1221`, and change it anytime in Supabase)
   - Auto Confirm User: **checked**
3. Copy the created user's **UUID** (`id`), then run in **SQL Editor**:
```sql
insert into public.admin_users (id, username, email)
values ('YOUR-USER-UUID-HERE', 'admin', 'ranpariya012@gmail.com');
```
4. Now you can log in at `/admin/login` using username `admin` (or your email) and your password. No credentials are ever stored in frontend JavaScript.

## 3. Environment Variables
Create a `.env` file in the project root:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```
